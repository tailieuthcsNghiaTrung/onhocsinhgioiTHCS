import { spawn } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import JSZip from 'jszip';

export interface TestCaseRow {
  id: number;
  order_index: number;
  input_data: string;
  expected_output: string;
  is_sample: number;
  weight: number;
}

export interface TestRunResult {
  testIndex: number;
  verdict: 'AC' | 'WA' | 'TLE' | 'RE';
  timeMs: number;
  expectedPreview: string;
  actualPreview: string;
  isSample: boolean;
  errorMsg?: string;
}

export interface JudgeResult {
  verdict: 'AC' | 'PARTIAL' | 'WA' | 'TLE' | 'RE' | 'CE';
  score: number;
  maxScore: number;
  passedTests: number;
  totalTests: number;
  maxTimeMs: number;
  compileError: string;
  details: TestRunResult[];
}

// ============================================================================
// Low-RAM Concurrency Queue (Concurrency = 1 for Render Free 512MB RAM)
// ============================================================================
const MAX_QUEUE_SIZE = Number(process.env.JUDGE_MAX_QUEUE) || 20;
const CPP_OPT_FLAG = process.env.JUDGE_CPP_OPT || '-O1';
const CPP_COMPILE_TIMEOUT_MS = Number(process.env.JUDGE_COMPILE_TIMEOUT_MS) || 10000;
const MEM_LIMIT_CPP_MB = Number(process.env.JUDGE_MEM_LIMIT_MB) || 192;
const MEM_LIMIT_PY_MB = Number(process.env.JUDGE_PY_MEM_LIMIT_MB) || 256;
const MAX_OUTPUT_BYTES = 1024 * 1024; // 1 MB cap for stdout/stderr/.OUT

let queueTail: Promise<unknown> = Promise.resolve();
let queuedCount = 0;

export function getJudgeQueueStats() {
  return { queued: queuedCount, maxQueue: MAX_QUEUE_SIZE };
}

function enqueueJudgeTask<T>(task: () => Promise<T>): Promise<T> {
  if (queuedCount >= MAX_QUEUE_SIZE) {
    return Promise.reject(
      new Error('Hệ thống chấm bài đang bận (nhiều học sinh nộp cùng lúc). Vui lòng thử lại sau vài giây.')
    );
  }
  queuedCount++;
  const next = queueTail.then(
    () => task(),
    () => task()
  );
  queueTail = next.then(
    () => {
      queuedCount = Math.max(0, queuedCount - 1);
    },
    () => {
      queuedCount = Math.max(0, queuedCount - 1);
    }
  );
  return next;
}

export function sanitizeThemisCode(code: string): string {
  const cleaned = code
    .toUpperCase()
    .replace(/[^A-Z0-9_]/g, '')
    .slice(0, 24);
  return cleaned || 'BAI1';
}

function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

function compareTokens(actual: string, expected: string): boolean {
  const normA = normalizeOutput(actual);
  const normE = normalizeOutput(expected);
  if (normA === normE) return true;
  // Themis standard comparison ignores extra whitespace between tokens
  const tokensA = normA.split(/\s+/).filter(Boolean);
  const tokensE = normE.split(/\s+/).filter(Boolean);
  if (tokensA.length !== tokensE.length) return false;
  for (let i = 0; i < tokensA.length; i++) {
    if (tokensA[i] !== tokensE[i]) return false;
  }
  return true;
}

function validateSourceSafety(language: 'python' | 'cpp', code: string): string | null {
  if (code.length > 128 * 1024) {
    return 'Tệp mã nguồn vượt quá giới hạn cho phép (128 KB).';
  }
  if (language === 'cpp') {
    // Prevent arbitrary file inclusion via #include with path traversal or absolute paths
    if (/^\s*#\s*include\s*["<](\/|.*\.\.)/m.test(code)) {
      return 'Mã C++ chứa đường dẫn #include không hợp lệ.';
    }
  }
  return null;
}

function safeJoinInside(baseDir: string, ...segments: string[]): string {
  const resolved = path.resolve(baseDir, ...segments);
  const normalizedBase = path.resolve(baseDir) + path.sep;
  if (!resolved.startsWith(normalizedBase)) {
    throw new Error('Path traversal blocked');
  }
  return resolved;
}

function readFileCapped(filePath: string, maxBytes = MAX_OUTPUT_BYTES): string {
  let fd: number | null = null;
  try {
    fd = fs.openSync(filePath, 'r');
    const stat = fs.fstatSync(fd);
    const bytesToRead = Math.min(stat.size, maxBytes);
    if (bytesToRead <= 0) return '';
    const buf = Buffer.allocUnsafe(bytesToRead);
    const bytesRead = fs.readSync(fd, buf, 0, bytesToRead, 0);
    return buf.subarray(0, bytesRead).toString('utf8');
  } catch {
    return '';
  } finally {
    if (fd !== null) {
      try {
        fs.closeSync(fd);
      } catch {
        // ignore close error
      }
    }
  }
}

interface ExecResult {
  stdout: string;
  stderr: string;
  exitCode: number | null;
  timedOut: boolean;
  timeMs: number;
}

interface RunProcessOptions {
  memLimitMb?: number;
  maxTimeoutMs?: number;
}

function killProcessTree(pid: number | undefined, detached: boolean) {
  if (!pid) return;
  try {
    if (detached && process.platform !== 'win32') {
      process.kill(-pid, 'SIGKILL');
    } else {
      process.kill(pid, 'SIGKILL');
    }
  } catch {
    // Process already exited
  }
}

function runProcess(
  command: string,
  args: string[],
  cwd: string,
  stdinData: string,
  timeoutMs: number,
  options: RunProcessOptions = {}
): Promise<ExecResult> {
  return new Promise((resolve) => {
    const start = Date.now();
    // Strictly isolated environment: never leak server secrets or GEMINI_API_KEY
    const cleanEnv: NodeJS.ProcessEnv = {
      PATH: '/usr/local/bin:/usr/bin:/bin',
      HOME: cwd,
      TMPDIR: cwd,
      LANG: 'C.UTF-8',
      PYTHONUNBUFFERED: '1',
    };

    const isLinux = process.platform === 'linux';
    let spawnCmd = command;
    let spawnArgs = args;

    // On Linux (Render Docker), apply ulimit for virtual memory & max file size (2MB) safely via positional args
    if (isLinux && options.memLimitMb && options.memLimitMb > 0) {
      const memKb = Math.round(options.memLimitMb * 1024);
      spawnCmd = '/bin/sh';
      spawnArgs = [
        '-c',
        'ulimit -v "$1" 2>/dev/null; ulimit -f 4096 2>/dev/null; shift; exec "$@"',
        '--',
        String(memKb),
        command,
        ...args,
      ];
    }

    const detached = process.platform !== 'win32';
    const child = spawn(spawnCmd, spawnArgs, {
      cwd,
      env: cleanEnv,
      shell: false,
      detached,
      stdio: ['pipe', 'pipe', 'pipe'],
    });

    let stdoutBytes = 0;
    let stderrBytes = 0;
    const stdoutChunks: Buffer[] = [];
    const stderrChunks: Buffer[] = [];
    let timedOut = false;
    let finished = false;

    const maxBound = options.maxTimeoutMs ?? 6000;
    const boundedTimeout = Math.min(Math.max(timeoutMs, 200), maxBound);

    const timer = setTimeout(() => {
      if (!finished) {
        timedOut = true;
        killProcessTree(child.pid, detached);
      }
    }, boundedTimeout);

    child.stdout.on('data', (chunk: Buffer) => {
      if (stdoutBytes < MAX_OUTPUT_BYTES) {
        const remaining = MAX_OUTPUT_BYTES - stdoutBytes;
        const slice = chunk.length > remaining ? chunk.subarray(0, remaining) : chunk;
        stdoutChunks.push(slice);
        stdoutBytes += slice.length;
      }
    });

    child.stderr.on('data', (chunk: Buffer) => {
      if (stderrBytes < MAX_OUTPUT_BYTES) {
        const remaining = MAX_OUTPUT_BYTES - stderrBytes;
        const slice = chunk.length > remaining ? chunk.subarray(0, remaining) : chunk;
        stderrChunks.push(slice);
        stderrBytes += slice.length;
      }
    });

    child.on('error', (err) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      killProcessTree(child.pid, detached);
      resolve({
        stdout: '',
        stderr: err.message,
        exitCode: 1,
        timedOut: false,
        timeMs: Date.now() - start,
      });
    });

    child.on('close', (code) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      // Ensure no orphan child process remains in the process group
      killProcessTree(child.pid, detached);
      resolve({
        stdout: Buffer.concat(stdoutChunks).toString('utf8'),
        stderr: Buffer.concat(stderrChunks).toString('utf8'),
        exitCode: code,
        timedOut,
        timeMs: Date.now() - start,
      });
    });

    try {
      child.stdin.write(stdinData);
      child.stdin.end();
    } catch {
      // ignore EPIPE if process exits early
    }
  });
}

function getCppCompileArgs(srcPath: string, binPath: string): string[] {
  // Low-RAM g++ flags: avoid -pipe, use -O1 by default, and tighten GCC garbage collector
  return [
    CPP_OPT_FLAG,
    '-std=c++17',
    '--param=ggc-min-expand=10',
    '--param=ggc-min-heapsize=16384',
    srcPath,
    '-o',
    binPath,
  ];
}

export function runCodeOnTests(params: {
  language: 'python' | 'cpp';
  code: string;
  themisCode: string;
  timeLimitMs: number;
  maxScore: number;
  tests: TestCaseRow[];
}): Promise<JudgeResult> {
  return enqueueJudgeTask(() => executeCodeOnTests(params));
}

async function executeCodeOnTests(params: {
  language: 'python' | 'cpp';
  code: string;
  themisCode: string;
  timeLimitMs: number;
  maxScore: number;
  tests: TestCaseRow[];
}): Promise<JudgeResult> {
  const { language, code, timeLimitMs, maxScore, tests } = params;
  const safeCode = sanitizeThemisCode(params.themisCode);

  const safetyIssue = validateSourceSafety(language, code);
  if (safetyIssue) {
    return {
      verdict: 'CE',
      score: 0,
      maxScore,
      passedTests: 0,
      totalTests: tests.length,
      maxTimeMs: 0,
      compileError: safetyIssue,
      details: [],
    };
  }

  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hsg-judge-'));
  try {
    let runCmd = '';
    let runArgs: string[] = [];

    if (language === 'cpp') {
      const srcPath = safeJoinInside(workDir, `${safeCode}.cpp`);
      const binPath = safeJoinInside(workDir, `${safeCode}.out`);
      fs.writeFileSync(srcPath, code, 'utf8');

      const compileRes = await runProcess(
        '/usr/bin/g++',
        getCppCompileArgs(srcPath, binPath),
        workDir,
        '',
        CPP_COMPILE_TIMEOUT_MS,
        { maxTimeoutMs: Math.max(CPP_COMPILE_TIMEOUT_MS, 12000) }
      );

      if (compileRes.timedOut || compileRes.exitCode !== 0) {
        return {
          verdict: 'CE',
          score: 0,
          maxScore,
          passedTests: 0,
          totalTests: tests.length,
          maxTimeMs: 0,
          compileError: (
            compileRes.timedOut
              ? 'Quá thời gian biên dịch C++ (Compile Timeout).'
              : compileRes.stderr || 'Lỗi biên dịch C++ (Compile Error).'
          ).slice(0, 2000),
          details: [],
        };
      }
      runCmd = binPath;
      runArgs = [];
    } else {
      const srcPath = safeJoinInside(workDir, `${safeCode}.py`);
      fs.writeFileSync(srcPath, code, 'utf8');
      // Syntax check quickly
      const syntaxCheck = await runProcess(
        '/usr/bin/python3',
        ['-m', 'py_compile', srcPath],
        workDir,
        '',
        4000,
        { maxTimeoutMs: 5000 }
      );
      if (syntaxCheck.exitCode !== 0) {
        return {
          verdict: 'CE',
          score: 0,
          maxScore,
          passedTests: 0,
          totalTests: tests.length,
          maxTimeMs: 0,
          compileError: (syntaxCheck.stderr || 'Lỗi cú pháp Python.').slice(0, 2000),
          details: [],
        };
      }
      runCmd = '/usr/bin/python3';
      runArgs = ['-I', srcPath];
    }

    const details: TestRunResult[] = [];
    let passedTests = 0;
    let passedWeight = 0;
    let totalWeight = 0;
    let maxTimeMs = 0;
    let hasTLE = false;
    let hasRE = false;

    const inpFile = safeJoinInside(workDir, `${safeCode}.INP`);
    const inpFileLower = safeJoinInside(workDir, `${safeCode.toLowerCase()}.inp`);
    const outFile = safeJoinInside(workDir, `${safeCode}.OUT`);
    const outFileLower = safeJoinInside(workDir, `${safeCode.toLowerCase()}.out`);
    const memLimitMb = language === 'cpp' ? MEM_LIMIT_CPP_MB : MEM_LIMIT_PY_MB;

    for (let idx = 0; idx < tests.length; idx++) {
      const tc = tests[idx];
      const weight = tc.weight > 0 ? tc.weight : 1;
      totalWeight += weight;

      // Support both Themis File I/O (CODE.INP / code.inp) and standard stdin/stdout
      fs.writeFileSync(inpFile, tc.input_data, 'utf8');
      if (inpFileLower !== inpFile) {
        fs.writeFileSync(inpFileLower, tc.input_data, 'utf8');
      }
      if (fs.existsSync(outFile)) fs.unlinkSync(outFile);
      if (fs.existsSync(outFileLower)) fs.unlinkSync(outFileLower);

      const effectiveLimit = language === 'python' ? Math.max(timeLimitMs, 1500) : timeLimitMs;
      const execRes = await runProcess(
        runCmd,
        runArgs,
        workDir,
        tc.input_data,
        effectiveLimit + 150,
        { memLimitMb, maxTimeoutMs: 6000 }
      );

      if (execRes.timeMs > maxTimeMs) maxTimeMs = execRes.timeMs;

      let actualOutput = execRes.stdout;
      if (fs.existsSync(outFile)) {
        const fileOut = readFileCapped(outFile);
        if (fileOut.trim().length > 0 || actualOutput.trim().length === 0) {
          actualOutput = fileOut;
        }
      } else if (fs.existsSync(outFileLower)) {
        const fileOut = readFileCapped(outFileLower);
        if (fileOut.trim().length > 0 || actualOutput.trim().length === 0) {
          actualOutput = fileOut;
        }
      }

      if (execRes.timedOut || execRes.timeMs > effectiveLimit) {
        hasTLE = true;
        details.push({
          testIndex: idx + 1,
          verdict: 'TLE',
          timeMs: execRes.timeMs,
          expectedPreview: tc.is_sample ? tc.expected_output.slice(0, 120) : '(Test ẩn)',
          actualPreview: 'Quá thời gian chạy',
          isSample: Boolean(tc.is_sample),
        });
      } else if (execRes.exitCode !== 0) {
        hasRE = true;
        details.push({
          testIndex: idx + 1,
          verdict: 'RE',
          timeMs: execRes.timeMs,
          expectedPreview: tc.is_sample ? tc.expected_output.slice(0, 120) : '(Test ẩn)',
          actualPreview: 'Lỗi thực thi (Runtime Error)',
          isSample: Boolean(tc.is_sample),
          errorMsg: execRes.stderr.slice(0, 300),
        });
      } else if (compareTokens(actualOutput, tc.expected_output)) {
        passedTests++;
        passedWeight += weight;
        details.push({
          testIndex: idx + 1,
          verdict: 'AC',
          timeMs: execRes.timeMs,
          expectedPreview: tc.is_sample ? tc.expected_output.slice(0, 120) : 'Khớp đáp án',
          actualPreview: tc.is_sample ? actualOutput.trim().slice(0, 120) : 'Khớp đáp án',
          isSample: Boolean(tc.is_sample),
        });
      } else {
        details.push({
          testIndex: idx + 1,
          verdict: 'WA',
          timeMs: execRes.timeMs,
          expectedPreview: tc.is_sample ? tc.expected_output.slice(0, 120) : '(Test ẩn)',
          actualPreview: tc.is_sample ? actualOutput.trim().slice(0, 120) : 'Sai kết quả',
          isSample: Boolean(tc.is_sample),
        });
      }
    }

    const score =
      totalWeight > 0 ? Math.round((passedWeight / totalWeight) * maxScore * 100) / 100 : 0;

    let verdict: JudgeResult['verdict'] = 'WA';
    if (tests.length > 0 && passedTests === tests.length) {
      verdict = 'AC';
    } else if (passedTests > 0) {
      verdict = 'PARTIAL';
    } else if (hasTLE) {
      verdict = 'TLE';
    } else if (hasRE) {
      verdict = 'RE';
    }

    return {
      verdict,
      score,
      maxScore,
      passedTests,
      totalTests: tests.length,
      maxTimeMs,
      compileError: '',
      details,
    };
  } finally {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
}

/**
 * Executes a verified reference solution (C++ preferred, fallback Python)
 * over raw test inputs to generate 100% exact expected outputs for Themis tests.
 */
export function computeReferenceOutputs(params: {
  language: 'cpp' | 'python';
  code: string;
  themisCode: string;
  inputs: string[];
  timeLimitMs?: number;
}): Promise<{ outputs: Array<{ input: string; output: string; timeMs: number }>; error?: string }> {
  return enqueueJudgeTask(() => executeReferenceOutputs(params));
}

async function executeReferenceOutputs(params: {
  language: 'cpp' | 'python';
  code: string;
  themisCode: string;
  inputs: string[];
  timeLimitMs?: number;
}): Promise<{ outputs: Array<{ input: string; output: string; timeMs: number }>; error?: string }> {
  const safeCode = sanitizeThemisCode(params.themisCode);
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hsg-ref-'));
  try {
    let runCmd = '';
    let runArgs: string[] = [];

    if (params.language === 'cpp') {
      const srcPath = safeJoinInside(workDir, `${safeCode}.cpp`);
      const binPath = safeJoinInside(workDir, `${safeCode}.out`);
      fs.writeFileSync(srcPath, params.code, 'utf8');
      const compileRes = await runProcess(
        '/usr/bin/g++',
        getCppCompileArgs(srcPath, binPath),
        workDir,
        '',
        CPP_COMPILE_TIMEOUT_MS,
        { maxTimeoutMs: Math.max(CPP_COMPILE_TIMEOUT_MS, 12000) }
      );
      if (compileRes.timedOut || compileRes.exitCode !== 0) {
        return {
          outputs: [],
          error: `Lỗi biên dịch code mẫu C++: ${compileRes.timedOut ? 'Compile Timeout' : compileRes.stderr}`,
        };
      }
      runCmd = binPath;
      runArgs = [];
    } else {
      const srcPath = safeJoinInside(workDir, `${safeCode}.py`);
      fs.writeFileSync(srcPath, params.code, 'utf8');
      runCmd = '/usr/bin/python3';
      runArgs = ['-I', srcPath];
    }

    const inpFile = safeJoinInside(workDir, `${safeCode}.INP`);
    const outFile = safeJoinInside(workDir, `${safeCode}.OUT`);
    const memLimitMb = params.language === 'cpp' ? MEM_LIMIT_CPP_MB : MEM_LIMIT_PY_MB;
    const results: Array<{ input: string; output: string; timeMs: number }> = [];

    for (const input of params.inputs) {
      fs.writeFileSync(inpFile, input, 'utf8');
      if (fs.existsSync(outFile)) fs.unlinkSync(outFile);

      const execRes = await runProcess(
        runCmd,
        runArgs,
        workDir,
        input,
        Math.max(params.timeLimitMs ?? 1500, 2000),
        { memLimitMb, maxTimeoutMs: 6000 }
      );

      if (execRes.timedOut || execRes.exitCode !== 0) {
        continue;
      }

      let out = execRes.stdout;
      if (fs.existsSync(outFile)) {
        const fileOut = readFileCapped(outFile);
        if (fileOut.trim().length > 0) out = fileOut;
      }
      const trimmed = out.trim();
      if (trimmed.length > 0) {
        results.push({ input: input.trim(), output: trimmed, timeMs: execRes.timeMs });
      }
    }

    return { outputs: results };
  } finally {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
}

/**
 * Generates an official Themis-compatible ZIP test suite:
 * <THEMIS_CODE>/Test01/<THEMIS_CODE>.INP & <THEMIS_CODE>.OUT
 */
export async function buildThemisTestZip(
  problemsWithTests: Array<{
    themisCode: string;
    tests: Array<{ input_data: string; expected_output: string }>;
  }>
): Promise<Buffer> {
  const zip = new JSZip();
  for (const item of problemsWithTests) {
    const code = sanitizeThemisCode(item.themisCode);
    const probFolder = zip.folder(code);
    if (!probFolder) continue;
    item.tests.forEach((tc, index) => {
      const testNum = String(index + 1).padStart(2, '0');
      const testFolder = probFolder.folder(`Test${testNum}`);
      if (testFolder) {
        testFolder.file(`${code}.INP`, tc.input_data);
        testFolder.file(`${code}.OUT`, tc.expected_output);
      }
    });
  }
  return zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
}

/**
 * Parses an uploaded Themis ZIP test pack into (input, output) pairs.
 */
export async function parseThemisTestZip(
  zipBuffer: Buffer
): Promise<Array<{ input: string; output: string }>> {
  const zip = await JSZip.loadAsync(zipBuffer);
  const grouped = new Map<string, { inp?: string; out?: string }>();
  const entries = Object.values(zip.files);

  if (entries.length > 250) {
    throw new Error('File ZIP Themis có quá nhiều tệp (tối đa 250 tệp).');
  }

  for (const entry of entries) {
    if (entry.dir) continue;
    const normName = entry.name.replace(/\\/g, '/');
    if (normName.includes('..') || normName.startsWith('/')) continue;

    const lower = normName.toLowerCase();
    const isInp = lower.endsWith('.inp') || lower.endsWith('.in');
    const isOut = lower.endsWith('.out') || lower.endsWith('.ans');
    if (!isInp && !isOut) continue;

    const content = await entry.async('string');
    if (content.length > 2 * 1024 * 1024) continue;

    const parts = normName.split('/');
    // Group by parent folder (e.g. Test01) or filename stem
    const folderKey =
      parts.length >= 2 ? parts.slice(0, -1).join('/') : parts[0].replace(/\.[^.]+$/, '');
    const record = grouped.get(folderKey) || {};
    if (isInp) record.inp = content;
    if (isOut) record.out = content;
    grouped.set(folderKey, record);
  }

  const sortedKeys = Array.from(grouped.keys()).sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true })
  );

  const pairs: Array<{ input: string; output: string }> = [];
  for (const key of sortedKeys) {
    const rec = grouped.get(key);
    if (rec && typeof rec.inp === 'string' && typeof rec.out === 'string') {
      pairs.push({ input: rec.inp.trim(), output: rec.out.trim() });
    }
  }
  return pairs;
}

/**
 * Generates a Themis Contestants/ folder ZIP of student submissions
 * so teachers can also run desktop Themis.exe directly.
 */
export async function buildThemisContestantsZip(
  submissions: Array<{
    studentSlug: string;
    themisCode: string;
    language: string;
    code: string;
  }>
): Promise<Buffer> {
  const zip = new JSZip();
  const root = zip.folder('BaiLam_Themis');
  if (root) {
    for (const sub of submissions) {
      const safeStudent = sub.studentSlug.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 40) || 'HocSinh';
      const safeCode = sanitizeThemisCode(sub.themisCode);
      const ext = sub.language === 'cpp' ? 'cpp' : 'py';
      const studentFolder = root.folder(safeStudent);
      if (studentFolder) {
        studentFolder.file(`${safeCode}.${ext}`, sub.code);
      }
    }
  }
  return zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
}
