import 'dotenv/config';
import express from 'express';
import path from 'path';
import multer from 'multer';
import mammoth from 'mammoth';
import { SEED_PROBLEMS } from './src/data/seedCatalog.ts';
import {
  getProblemTestCache,
  upsertProblemTestCache,
  type CachedTestCase,
} from './server/db.ts';
import {
  buildThemisContestantsZip,
  getJudgeQueueStats,
  buildThemisTestZip,
  computeReferenceOutputs,
  parseThemisTestZip,
  runCodeOnTests,
  sanitizeThemisCode,
  type TestCaseRow,
} from './server/judge.ts';
import {
  generateOptimalSolutions,
  generateTestInputs,
  parseWordExamText,
  searchWebThcsExams,
  type ProblemInputForAI,
} from './server/gemini.ts';
import {
  requireFirebaseAdmin,
  requireFirebaseAuth,
} from './server/verifyFirebaseToken.ts';

// Pre-populate server judge cache with seeded problems so grading works immediately
for (const p of SEED_PROBLEMS) {
  if (!getProblemTestCache(p.id)) {
    upsertProblemTestCache({
      problemId: p.id,
      themisCode: p.themisCode,
      timeLimitMs: p.timeLimitMs,
      maxScore: p.maxScore,
      tests: p.tests,
    });
  }
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 },
});

async function startServer() {
  const app = express();
  const portFlagIdx = process.argv.indexOf('--port');
  const cliPort = portFlagIdx !== -1 ? Number(process.argv[portFlagIdx + 1]) : NaN;
  const PORT = Number.isFinite(cliPort) && cliPort > 0 ? cliPort : Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '5mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, compilers: ['python3', 'g++17'], queue: getJudgeQueueStats() });
  });

  // 1. Real Themis-compatible Python 3 & C++ 17 Judge
  app.post('/api/judge/run', requireFirebaseAuth, async (req, res) => {
    try {
      const {
        problemId,
        language,
        code,
        themisCode,
        timeLimitMs,
        maxScore,
        fallbackSampleInput,
        fallbackSampleOutput,
      } = req.body as {
        problemId?: string;
        language?: string;
        code?: string;
        themisCode?: string;
        timeLimitMs?: number;
        maxScore?: number;
        fallbackSampleInput?: string;
        fallbackSampleOutput?: string;
      };

      if (!problemId || typeof problemId !== 'string' || !/^[a-zA-Z0-9_-]{1,128}$/.test(problemId)) {
        res.status(400).json({ error: 'Mã bài tập không hợp lệ.' });
        return;
      }
      if (language !== 'python' && language !== 'cpp') {
        res.status(400).json({ error: 'Ngôn ngữ chỉ hỗ trợ Python hoặc C++.' });
        return;
      }
      if (typeof code !== 'string' || code.trim().length === 0) {
        res.status(400).json({ error: 'Vui lòng nhập hoặc tải lên tệp mã nguồn trước khi chấm.' });
        return;
      }

      const cached = getProblemTestCache(problemId);
      let tests: TestCaseRow[] = [];
      let effectiveCode = sanitizeThemisCode(themisCode || problemId);
      let effectiveLimit = typeof timeLimitMs === 'number' && timeLimitMs >= 100 ? timeLimitMs : 1000;
      let effectiveMaxScore = typeof maxScore === 'number' && maxScore > 0 ? maxScore : 10;

      if (cached && cached.tests.length > 0) {
        effectiveCode = cached.themisCode;
        effectiveLimit = cached.timeLimitMs;
        effectiveMaxScore = cached.maxScore;
        tests = cached.tests.map((t, i) => ({
          id: i + 1,
          order_index: t.orderIndex ?? i + 1,
          input_data: t.inputData,
          expected_output: t.expectedOutput,
          is_sample: t.isSample ? 1 : 0,
          weight: t.weight > 0 ? t.weight : 1,
        }));
      } else if (typeof fallbackSampleInput === 'string' && typeof fallbackSampleOutput === 'string') {
        tests = [
          {
            id: 1,
            order_index: 1,
            input_data: fallbackSampleInput,
            expected_output: fallbackSampleOutput,
            is_sample: 1,
            weight: 1,
          },
        ];
      } else {
        res.status(404).json({
          error: 'Bài tập này chưa có bộ test trên máy chấm. Admin vui lòng đồng bộ hoặc sinh bộ test.',
        });
        return;
      }

      const result = await runCodeOnTests({
        language,
        code,
        themisCode: effectiveCode,
        timeLimitMs: effectiveLimit,
        maxScore: effectiveMaxScore,
        tests,
      });

      res.json(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Lỗi máy chấm bài.';
      res.status(500).json({ error: message });
    }
  });

  // 2. Sync Admin-saved problem tests to the server judge cache
  app.post('/api/judge/sync-tests', requireFirebaseAdmin, (req, res) => {
    try {
      const { problemId, themisCode, timeLimitMs, maxScore, tests } = req.body as {
        problemId?: string;
        themisCode?: string;
        timeLimitMs?: number;
        maxScore?: number;
        tests?: CachedTestCase[];
      };

      if (!problemId || !/^[a-zA-Z0-9_-]{1,128}$/.test(problemId)) {
        res.status(400).json({ error: 'problemId không hợp lệ.' });
        return;
      }
      if (!Array.isArray(tests) || tests.length === 0 || tests.length > 200) {
        res.status(400).json({ error: 'Danh sách test không hợp lệ (1–200 test).' });
        return;
      }

      const sanitizedTests: CachedTestCase[] = tests.map((t, idx) => ({
        orderIndex: typeof t.orderIndex === 'number' ? t.orderIndex : idx + 1,
        inputData: String(t.inputData ?? ''),
        expectedOutput: String(t.expectedOutput ?? ''),
        isSample: Boolean(t.isSample),
        weight: typeof t.weight === 'number' && t.weight > 0 ? t.weight : 1,
      }));

      upsertProblemTestCache({
        problemId,
        themisCode: sanitizeThemisCode(themisCode || problemId),
        timeLimitMs: typeof timeLimitMs === 'number' ? timeLimitMs : 1000,
        maxScore: typeof maxScore === 'number' ? maxScore : 10,
        tests: sanitizedTests,
      });

      res.json({ ok: true, count: sanitizedTests.length });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Lỗi đồng bộ test.' });
    }
  });

  // 3. Gemini AI: Generate concise, optimal Python & C++ solutions + verify on sample test
  app.post('/api/admin/generate-solution', requireFirebaseAdmin, async (req, res) => {
    try {
      const body = req.body as ProblemInputForAI;
      if (!body.title || !body.statement) {
        res.status(400).json({ error: 'Cần nhập tên bài và đề bài để sinh code mẫu.' });
        return;
      }

      const generated = await generateOptimalSolutions({
        themisCode: sanitizeThemisCode(body.themisCode || 'BAI1'),
        title: body.title,
        statement: body.statement,
        inputFormat: body.inputFormat || '',
        outputFormat: body.outputFormat || '',
        constraintsText: body.constraintsText || '',
        sampleInput: body.sampleInput || '',
        sampleOutput: body.sampleOutput || '',
        timeLimitMs: body.timeLimitMs || 1000,
      });

      // Automatically verify both generated solutions against sample input/output
      let cppVerified = false;
      let pythonVerified = false;
      let cppTimeMs = 0;
      let pythonTimeMs = 0;

      if (body.sampleInput?.trim() && body.sampleOutput?.trim()) {
        const sampleRow: TestCaseRow[] = [
          {
            id: 1,
            order_index: 1,
            input_data: body.sampleInput,
            expected_output: body.sampleOutput,
            is_sample: 1,
            weight: 1,
          },
        ];
        if (generated.solutionCpp) {
          const cppCheck = await runCodeOnTests({
            language: 'cpp',
            code: generated.solutionCpp,
            themisCode: sanitizeThemisCode(body.themisCode || 'BAI1'),
            timeLimitMs: body.timeLimitMs || 1000,
            maxScore: 10,
            tests: sampleRow,
          });
          cppVerified = cppCheck.verdict === 'AC';
          cppTimeMs = cppCheck.maxTimeMs;
        }
        if (generated.solutionPython) {
          const pyCheck = await runCodeOnTests({
            language: 'python',
            code: generated.solutionPython,
            themisCode: sanitizeThemisCode(body.themisCode || 'BAI1'),
            timeLimitMs: body.timeLimitMs || 1000,
            maxScore: 10,
            tests: sampleRow,
          });
          pythonVerified = pyCheck.verdict === 'AC';
          pythonTimeMs = pyCheck.maxTimeMs;
        }
      }

      res.json({
        ...generated,
        verification: { cppVerified, pythonVerified, cppTimeMs, pythonTimeMs },
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Không thể sinh code mẫu bằng AI.';
      res.status(500).json({ error: msg });
    }
  });

  // 4. Gemini AI + Real Reference Execution: Auto-generate verified Themis test suite
  app.post('/api/admin/generate-tests', requireFirebaseAdmin, async (req, res) => {
    try {
      const {
        problemId,
        problem,
        solutionCpp,
        solutionPython,
        count,
        maxScore,
      } = req.body as {
        problemId?: string;
        problem: ProblemInputForAI;
        solutionCpp?: string;
        solutionPython?: string;
        count?: number;
        maxScore?: number;
      };

      if (!problem || !problem.title || !problem.statement) {
        res.status(400).json({ error: 'Thiếu nội dung đề bài để sinh bộ test.' });
        return;
      }

      const safeCode = sanitizeThemisCode(problem.themisCode || 'BAI1');

      // Ensure we have a working reference solution to compute 100% exact outputs
      let refCpp = (solutionCpp || '').trim();
      let refPy = (solutionPython || '').trim();
      let generatedSolutions: {
        solutionPython: string;
        solutionCpp: string;
        solutionExplanation: string;
      } | null = null;

      if (!refCpp && !refPy) {
        generatedSolutions = await generateOptimalSolutions({
          ...problem,
          themisCode: safeCode,
        });
        refCpp = generatedSolutions.solutionCpp;
        refPy = generatedSolutions.solutionPython;
      }

      const rawInputs = await generateTestInputs({ ...problem, themisCode: safeCode }, count || 8);
      if (rawInputs.length === 0) {
        res.status(500).json({ error: 'AI chưa sinh được bộ dữ liệu đầu vào hợp lệ.' });
        return;
      }

      const inputStrings = rawInputs.map((item) => item.input);
      let computed = refCpp
        ? await computeReferenceOutputs({
            language: 'cpp',
            code: refCpp,
            themisCode: safeCode,
            inputs: inputStrings,
            timeLimitMs: problem.timeLimitMs || 1500,
          })
        : { outputs: [], error: 'No C++ solution' };

      if (computed.outputs.length === 0 && refPy) {
        computed = await computeReferenceOutputs({
          language: 'python',
          code: refPy,
          themisCode: safeCode,
          inputs: inputStrings,
          timeLimitMs: problem.timeLimitMs || 2000,
        });
      }

      if (computed.outputs.length === 0) {
        res.status(500).json({
          error:
            computed.error ||
            'Code mẫu không thể biên dịch/chạy để tạo file đáp án .OUT. Vui lòng kiểm tra lại code mẫu.',
        });
        return;
      }

      const tests: CachedTestCase[] = computed.outputs.map((item, idx) => ({
        orderIndex: idx + 1,
        inputData: item.input,
        expectedOutput: item.output,
        isSample: idx === 0,
        weight: 1,
      }));

      if (problemId && /^[a-zA-Z0-9_-]{1,128}$/.test(problemId)) {
        upsertProblemTestCache({
          problemId,
          themisCode: safeCode,
          timeLimitMs: problem.timeLimitMs || 1000,
          maxScore: maxScore || 10,
          tests,
        });
      }

      res.json({
        tests,
        generatedSolutions,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Lỗi khi tự động sinh bộ test.';
      res.status(500).json({ error: msg });
    }
  });

  // 5. Parse Microsoft Word (.docx) Exam File into structured THCS Exam + Problems
  app.post(
    '/api/admin/parse-word',
    requireFirebaseAdmin,
    upload.single('file'),
    async (req, res) => {
      try {
        if (!req.file) {
          res.status(400).json({ error: 'Vui lòng chọn tệp Word (.docx).' });
          return;
        }
        const originalName = req.file.originalname || 'de_thi.docx';
        if (!originalName.toLowerCase().endsWith('.docx')) {
          res.status(400).json({ error: 'Chỉ hỗ trợ tệp định dạng Word (.docx).' });
          return;
        }

        const extracted = await mammoth.extractRawText({ buffer: req.file.buffer });
        const rawText = (extracted.value || '').trim();
        if (rawText.length < 20) {
          res.status(400).json({
            error: 'Không đọc được nội dung văn bản từ tệp Word. Hãy kiểm tra xem đề có bị lưu dưới dạng ảnh không.',
          });
          return;
        }

        const bundle = await parseWordExamText(rawText, originalName);
        res.json({ bundle, extractedLength: rawText.length });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Không thể phân tích tệp Word.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // 6. Search Vietnamese THCS Informatics Olympiad Exams from Web Sources (Google Search Grounding)
  app.post('/api/admin/search-web-exams', requireFirebaseAdmin, async (req, res) => {
    try {
      const { query } = req.body as { query?: string };
      if (!query || typeof query !== 'string' || query.trim().length < 3) {
        res.status(400).json({ error: 'Vui lòng nhập từ khóa đề thi THCS cần tìm.' });
        return;
      }
      const result = await searchWebThcsExams(query.trim().slice(0, 200));
      res.json(result);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Lỗi khi tìm đề thi từ web.';
      res.status(500).json({ error: msg });
    }
  });

  // 7. Export Official Themis Test Pack (.zip)
  app.post('/api/admin/themis/export-tests', requireFirebaseAdmin, async (req, res) => {
    try {
      const { items, archiveName } = req.body as {
        items?: Array<{
          themisCode: string;
          tests: Array<{ inputData: string; expectedOutput: string }>;
        }>;
        archiveName?: string;
      };

      if (!Array.isArray(items) || items.length === 0) {
        res.status(400).json({ error: 'Không có bộ test nào để xuất chuẩn Themis.' });
        return;
      }

      const zipBuf = await buildThemisTestZip(
        items.map((it) => ({
          themisCode: sanitizeThemisCode(it.themisCode),
          tests: (it.tests || []).map((t) => ({
            input_data: String(t.inputData ?? ''),
            expected_output: String(t.expectedOutput ?? ''),
          })),
        }))
      );

      const safeName = (archiveName || 'Themis_Tests').replace(/[^a-zA-Z0-9_-]/g, '_');
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', `attachment; filename="${safeName}.zip"`);
      res.send(zipBuf);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Lỗi xuất ZIP Themis.' });
    }
  });

  // 8. Import Themis Test Pack (.zip)
  app.post(
    '/api/admin/themis/import-tests',
    requireFirebaseAdmin,
    upload.single('file'),
    async (req, res) => {
      try {
        if (!req.file) {
          res.status(400).json({ error: 'Vui lòng chọn tệp nén Themis (.zip).' });
          return;
        }
        const pairs = await parseThemisTestZip(req.file.buffer);
        if (pairs.length === 0) {
          res.status(400).json({
            error: 'Không tìm thấy cặp tệp .INP/.OUT hợp lệ trong tệp ZIP Themis.',
          });
          return;
        }
        const tests: CachedTestCase[] = pairs.map((pair, idx) => ({
          orderIndex: idx + 1,
          inputData: pair.input,
          expectedOutput: pair.output,
          isSample: idx === 0,
          weight: 1,
        }));
        res.json({ tests });
      } catch (err) {
        res.status(400).json({ error: err instanceof Error ? err.message : 'Lỗi đọc ZIP Themis.' });
      }
    }
  );

  // 9. Export Student Submissions in Desktop Themis Contestants/ Folder Structure (.zip)
  app.post('/api/admin/themis/export-submissions', requireFirebaseAdmin, async (req, res) => {
    try {
      const { submissions, archiveName } = req.body as {
        submissions?: Array<{
          studentSlug: string;
          themisCode: string;
          language: string;
          code: string;
        }>;
        archiveName?: string;
      };
      if (!Array.isArray(submissions) || submissions.length === 0) {
        res.status(400).json({ error: 'Chưa có bài nộp nào để xuất sang Themis.' });
        return;
      }
      const zipBuf = await buildThemisContestantsZip(submissions);
      const safeName = (archiveName || 'BaiLam_Themis').replace(/[^a-zA-Z0-9_-]/g, '_');
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', `attachment; filename="${safeName}.zip"`);
      res.send(zipBuf);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Lỗi xuất bài làm Themis.' });
    }
  });

  // Mount Vite dev middleware in development or static dist/ in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`HSG Tin THCS server listening on http://localhost:${PORT}`);
  });
}

startServer();
