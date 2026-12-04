import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileCode2,
  History,
  Lock,
  Play,
  RotateCcw,
  Upload,
  XCircle,
} from 'lucide-react';
import { generateSolutionApi, runJudgeApi } from '../services/api';
import {
  checkProblemUnlocked,
  fetchGatedSolution,
  recordGradedSubmission,
  updateProblemSolutionOnly,
} from '../services/firestoreService';
import {
  LEVEL_LABELS,
  VERDICT_LABELS,
  type JudgeResult,
  type LeaderboardEntryDoc,
  type ProblemDoc,
  type SolutionDoc,
  type SubmissionDoc,
  type UserPrivate,
} from '../types';

const PYTHON_TEMPLATE = (code: string) => `# Mã bài Themis: ${code}
# Hệ thống hỗ trợ cả nhập/xuất chuẩn (stdin/stdout) lẫn tệp ${code}.INP / ${code}.OUT
import sys

data = sys.stdin.read().split()
# Viết lời giải của bạn bên dưới
`;

const CPP_TEMPLATE = (code: string) => `// Mã bài Themis: ${code}
// Hệ thống hỗ trợ cả cin/cout lẫn freopen("${code}.INP", "r", stdin)
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // Viết lời giải của bạn bên dưới
    return 0;
}
`;

function parseAlgorithmSections(text: string): Array<{ heading: string; body: string }> {
  const trimmed = text.trim();
  if (!trimmed) return [];
  const blocks = trimmed.split(/\n(?=\d+\.\s+)/);
  if (blocks.length <= 1) {
    return [{ heading: 'Hướng dẫn thuật toán', body: trimmed }];
  }
  return blocks.map((block) => {
    const lines = block.trim().split('\n');
    const first = lines[0].trim();
    const rest = lines.slice(1).join('\n').trim();
    return { heading: first, body: rest || first };
  });
}

interface ProblemWorkspaceProps {
  problem: ProblemDoc;
  user: UserPrivate;
  topicName: string;
  examName: string;
  mySubmissions: SubmissionDoc[];
  existingBest: LeaderboardEntryDoc | null;
  onBack: () => void;
  onSubmissionRecorded: () => Promise<void>;
}

export function ProblemWorkspace({
  problem,
  user,
  topicName,
  examName,
  mySubmissions,
  existingBest,
  onBack,
  onSubmissionRecorded,
}: ProblemWorkspaceProps) {
  const [leftTab, setLeftTab] = useState<'statement' | 'solution' | 'history'>('statement');
  const [language, setLanguage] = useState<'python' | 'cpp'>('cpp');
  const [code, setCode] = useState<string>(() => CPP_TEMPLATE(problem.themisCode));
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);

  const [grading, setGrading] = useState(false);
  const [judgeError, setJudgeError] = useState('');
  const [judgeResult, setJudgeResult] = useState<JudgeResult | null>(null);

  const [solutionLocked, setSolutionLocked] = useState<boolean>(user.role !== 'admin');
  const [solutionDoc, setSolutionDoc] = useState<SolutionDoc | null>(null);
  const [solutionLoading, setSolutionLoading] = useState(false);
  const [generatingGuide, setGeneratingGuide] = useState(false);
  const [solutionLangTab, setSolutionLangTab] = useState<'cpp' | 'python'>('cpp');
  const [copiedKey, setCopiedKey] = useState<string>('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const problemSubs = mySubmissions.filter((s) => s.problemId === problem.id);

  // Reset editor and check unlock status when problem changes
  useEffect(() => {
    setCode(language === 'cpp' ? CPP_TEMPLATE(problem.themisCode) : PYTHON_TEMPLATE(problem.themisCode));
    setUploadedFileName('');
    setJudgeResult(null);
    setJudgeError('');
    setLeftTab('statement');
    setSolutionDoc(null);

    let active = true;
    const loadUnlockState = async () => {
      if (user.role === 'admin') {
        setSolutionLocked(false);
        return;
      }
      const unlocked = await checkProblemUnlocked(problem.id, user.uid);
      if (active) setSolutionLocked(!unlocked);
    };
    void loadUnlockState();
    return () => {
      active = false;
    };
  }, [problem.id, problem.themisCode, user.role, user.uid]);

  const loadSolution = async () => {
    setSolutionLoading(true);
    try {
      const res = await fetchGatedSolution(problem.id);
      setSolutionLocked(res.locked);
      setSolutionDoc(res.solution);
    } catch {
      setSolutionLocked(true);
    } finally {
      setSolutionLoading(false);
    }
  };

  const handleAdminGenerateGuide = async () => {
    if (user.role !== 'admin') return;
    setGeneratingGuide(true);
    setJudgeError('');
    try {
      const generated = await generateSolutionApi({
        themisCode: problem.themisCode,
        title: problem.title,
        statement: problem.statement,
        inputFormat: problem.inputFormat,
        outputFormat: problem.outputFormat,
        constraintsText: problem.constraintsText,
        sampleInput: problem.sampleInput,
        sampleOutput: problem.sampleOutput,
        timeLimitMs: problem.timeLimitMs,
      });
      await updateProblemSolutionOnly(problem.id, {
        solutionPython: generated.solutionPython,
        solutionCpp: generated.solutionCpp,
        solutionExplanation: generated.solutionExplanation,
      });
      setSolutionDoc({
        solutionPython: generated.solutionPython,
        solutionCpp: generated.solutionCpp,
        solutionExplanation: generated.solutionExplanation,
      });
    } catch (err) {
      setJudgeError(err instanceof Error ? err.message : 'Không thể sinh hướng dẫn thuật toán.');
    } finally {
      setGeneratingGuide(false);
    }
  };

  useEffect(() => {
    if (leftTab === 'solution' && !solutionLocked && !solutionDoc) {
      void loadSolution();
    }
  }, [leftTab, solutionLocked, solutionDoc]);

  const handleLanguageChange = (nextLang: 'python' | 'cpp') => {
    if (nextLang === language) return;
    setLanguage(nextLang);
    // Replace only if user hasn't modified default template significantly
    if (
      code.trim() === '' ||
      code === CPP_TEMPLATE(problem.themisCode) ||
      code === PYTHON_TEMPLATE(problem.themisCode)
    ) {
      setCode(nextLang === 'cpp' ? CPP_TEMPLATE(problem.themisCode) : PYTHON_TEMPLATE(problem.themisCode));
    }
  };

  const handleCodeFile = async (file: File) => {
    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.py') && !lower.endsWith('.cpp') && !lower.endsWith('.cc') && !lower.endsWith('.cxx')) {
      setJudgeError('Chỉ hỗ trợ tải lên tệp mã nguồn Python (.py) hoặc C++ (.cpp).');
      return;
    }
    if (file.size > 128 * 1024) {
      setJudgeError('Tệp mã nguồn vượt quá giới hạn 128 KB.');
      return;
    }
    const text = await file.text();
    const detectedLang: 'python' | 'cpp' = lower.endsWith('.py') ? 'python' : 'cpp';
    setLanguage(detectedLang);
    setCode(text);
    setUploadedFileName(file.name);
    setJudgeError('');
  };

  const handleSubmitCode = async () => {
    if (!code.trim()) {
      setJudgeError('Vui lòng viết mã nguồn hoặc tải tệp .py / .cpp lên trước khi chấm.');
      return;
    }
    setGrading(true);
    setJudgeError('');
    try {
      const res = await runJudgeApi({
        problemId: problem.id,
        language,
        code,
        themisCode: problem.themisCode,
        timeLimitMs: problem.timeLimitMs,
        maxScore: problem.maxScore,
        fallbackSampleInput: problem.sampleInput,
        fallbackSampleOutput: problem.sampleOutput,
      });
      setJudgeResult(res);

      await recordGradedSubmission({
        user,
        problem,
        language,
        code,
        judgeResult: res,
        existingBest,
      });

      // Immediately unlock gated reference solution after first submission!
      setSolutionLocked(false);
      await onSubmissionRecorded();
    } catch (err) {
      setJudgeError(err instanceof Error ? err.message : 'Lỗi khi chấm bài.');
    } finally {
      setGrading(false);
    }
  };

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1500);
    } catch {
      // ignore clipboard errors
    }
  };

  const verdictTone = (v: string) => {
    if (v === 'AC') return 'text-emerald-700';
    if (v === 'PARTIAL' || v === 'TLE') return 'text-amber-700';
    return 'text-red-700';
  };

  return (
    <div className="space-y-4">
      {/* Top Contextual Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Quay lại
          </button>
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">
              {problem.themisCode} — {problem.title}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5 truncate">
              {topicName} · {LEVEL_LABELS[problem.difficulty]} · Tối đa {problem.maxScore} điểm ·{' '}
              {(problem.timeLimitMs / 1000).toFixed(1)}s / {problem.memoryLimitMb}MB
              {examName ? ` · Thuộc đề: ${examName}` : ''}
            </p>
          </div>
        </div>

        <div className="text-right text-xs text-slate-600 font-mono tabular-nums whitespace-nowrap shrink-0">
          {existingBest ? (
            <span>
              Điểm cao nhất:{' '}
              <strong className={verdictTone(existingBest.verdict)}>
                {existingBest.bestScore.toFixed(2)} / {problem.maxScore} ({existingBest.verdict})
              </strong>
            </span>
          ) : (
            <span>Chưa có bài nộp</span>
          )}
        </div>
      </div>

      {/* Balanced Two-Zone Split IDE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Zone: Statement / Locked Reference Solution / Submission History */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50/70 flex items-center gap-1">
            <button
              type="button"
              onClick={() => setLeftTab('statement')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                leftTab === 'statement'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Đề bài
            </button>
            <button
              type="button"
              onClick={() => setLeftTab('solution')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                leftTab === 'solution'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {solutionLocked && <Lock className="w-3 h-3 text-amber-600" />}
              Thuật toán & Code mẫu
            </button>
            <button
              type="button"
              onClick={() => setLeftTab('history')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                leftTab === 'history'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <History className="w-3 h-3" />
              Lịch sử ({problemSubs.length})
            </button>
          </div>

          <div className="p-5 max-h-[760px] overflow-y-auto space-y-5 text-sm leading-relaxed text-slate-700">
            {leftTab === 'statement' && (
              <>
                <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
                  Tệp chuẩn Themis:{' '}
                  <code className="font-mono font-semibold text-slate-900">
                    {problem.themisCode}.INP
                  </code>{' '}
                  /{' '}
                  <code className="font-mono font-semibold text-slate-900">
                    {problem.themisCode}.OUT
                  </code>{' '}
                  (máy chấm tự động nhận cả nhập/xuất tệp Themis và stdin/stdout).
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-2">Yêu cầu bài toán</h3>
                  <div className="whitespace-pre-line">{problem.statement}</div>
                </div>

                {problem.inputFormat && (
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 mb-1.5">Dữ liệu vào</h3>
                    <div className="whitespace-pre-line text-slate-700">{problem.inputFormat}</div>
                  </div>
                )}

                {problem.outputFormat && (
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 mb-1.5">Dữ liệu ra</h3>
                    <div className="whitespace-pre-line text-slate-700">{problem.outputFormat}</div>
                  </div>
                )}

                {problem.constraintsText && (
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                      Ràng buộc & Phân bổ điểm
                    </h3>
                    <div className="whitespace-pre-line text-slate-700">{problem.constraintsText}</div>
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-2">Ví dụ minh họa</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="border border-slate-200 rounded-lg overflow-hidden">
                      <div className="px-3 py-1.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs font-medium text-slate-600">
                        <span>{problem.themisCode}.INP</span>
                        <button
                          type="button"
                          onClick={() => void handleCopy(problem.sampleInput, 'inp')}
                          className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900"
                        >
                          {copiedKey === 'inp' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          {copiedKey === 'inp' ? 'Đã chép' : 'Chép'}
                        </button>
                      </div>
                      <pre className="p-3 text-xs font-mono text-slate-900 bg-white overflow-x-auto whitespace-pre">
                        {problem.sampleInput}
                      </pre>
                    </div>

                    <div className="border border-slate-200 rounded-lg overflow-hidden">
                      <div className="px-3 py-1.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs font-medium text-slate-600">
                        <span>{problem.themisCode}.OUT</span>
                        <button
                          type="button"
                          onClick={() => void handleCopy(problem.sampleOutput, 'out')}
                          className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900"
                        >
                          {copiedKey === 'out' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          {copiedKey === 'out' ? 'Đã chép' : 'Chép'}
                        </button>
                      </div>
                      <pre className="p-3 text-xs font-mono text-slate-900 bg-white overflow-x-auto whitespace-pre">
                        {problem.sampleOutput}
                      </pre>
                    </div>
                  </div>
                </div>
              </>
            )}

            {leftTab === 'solution' && (
              <div>
                {solutionLocked ? (
                  <div className="py-10 px-4 text-center">
                    <Lock className="w-8 h-8 text-amber-600 mx-auto mb-3" />
                    <h3 className="text-base font-semibold text-slate-900 mb-2">
                      Code mẫu đang bị khóa
                    </h3>
                    <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                      Theo quy định ôn luyện, bạn cần tự viết hoặc tải tệp và{' '}
                      <strong>nộp bài ít nhất 1 lần</strong> cho bài{' '}
                      <code className="font-mono text-slate-900">{problem.themisCode}</code> để mở
                      khóa lời giải mẫu Python và C++.
                    </p>
                  </div>
                ) : solutionLoading ? (
                  <div className="py-8 text-center text-sm text-slate-500">
                    Đang tải lời giải mẫu tối ưu...
                  </div>
                ) : !solutionDoc || (!solutionDoc.solutionCpp && !solutionDoc.solutionPython) ? (
                  <div className="py-8 text-center space-y-3">
                    <p className="text-sm text-slate-500">
                      Bài tập này chưa có hướng dẫn thuật toán và code mẫu.
                    </p>
                    {user.role === 'admin' && (
                      <button
                        type="button"
                        disabled={generatingGuide}
                        onClick={() => void handleAdminGenerateGuide()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        {generatingGuide
                          ? 'Đang tạo hướng dẫn thuật toán & Code mẫu...'
                          : 'Tạo hướng dẫn thuật toán & Code mẫu ngay'}
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="bg-blue-50/40 border border-blue-200/80 rounded-xl p-4 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-blue-200/70">
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-blue-700 shrink-0" />
                          <h3 className="text-sm font-bold text-slate-900">
                            Hướng dẫn thuật toán · {problem.themisCode}
                          </h3>
                        </div>
                        {user.role === 'admin' &&
                          (!solutionDoc.solutionExplanation ||
                            !solutionDoc.solutionExplanation.includes('1. Ý tưởng thuật toán')) && (
                            <button
                              type="button"
                              disabled={generatingGuide}
                              onClick={() => void handleAdminGenerateGuide()}
                              className="text-xs font-semibold text-blue-700 hover:underline disabled:opacity-60"
                            >
                              {generatingGuide ? 'Đang tạo...' : 'Bổ sung hướng dẫn 4 bước'}
                            </button>
                          )}
                      </div>

                      {solutionDoc.solutionExplanation ? (
                        <div className="space-y-3">
                          {parseAlgorithmSections(solutionDoc.solutionExplanation).map((sec, i) => (
                            <div
                              key={i}
                              className="bg-white border border-slate-200/90 rounded-lg p-3.5 space-y-1.5"
                            >
                              <h4 className="text-xs font-bold text-blue-800">{sec.heading}</h4>
                              <p className="text-[13px] leading-relaxed text-slate-700 whitespace-pre-line">
                                {sec.body}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-600">
                          Chưa có mô tả thuật toán cho bài này.
                        </p>
                      )}
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                          <button
                            type="button"
                            onClick={() => setSolutionLangTab('cpp')}
                            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                              solutionLangTab === 'cpp'
                                ? 'bg-white text-slate-900 shadow-xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            C++ 17 tối ưu
                          </button>
                          <button
                            type="button"
                            onClick={() => setSolutionLangTab('python')}
                            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                              solutionLangTab === 'python'
                                ? 'bg-white text-slate-900 shadow-xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Python 3 tối ưu
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            void handleCopy(
                              solutionLangTab === 'cpp'
                                ? solutionDoc.solutionCpp
                                : solutionDoc.solutionPython,
                              'sol'
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:underline"
                        >
                          {copiedKey === 'sol' ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          {copiedKey === 'sol' ? 'Đã sao chép' : 'Sao chép code'}
                        </button>
                      </div>

                      <pre className="p-4 text-xs font-mono bg-slate-900 text-slate-100 rounded-lg overflow-x-auto leading-relaxed">
                        {solutionLangTab === 'cpp'
                          ? solutionDoc.solutionCpp
                          : solutionDoc.solutionPython}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            )}

            {leftTab === 'history' && (
              <div>
                {problemSubs.length === 0 ? (
                  <p className="py-8 text-center text-sm text-slate-500">
                    Bạn chưa nộp bài nào cho {problem.themisCode}.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {problemSubs.map((sub) => (
                      <div
                        key={sub.id}
                        className="py-3 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className={`font-mono text-xs font-semibold ${verdictTone(sub.verdict)}`}>
                            {VERDICT_LABELS[sub.verdict]} · {sub.score.toFixed(2)}/{sub.maxScore}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
                            {sub.language === 'cpp'
                              ? 'C++ 17'
                              : sub.language === 'python'
                              ? 'Python 3'
                              : 'Nhập từ Themis'}{' '}
                            · {sub.passedTests}/{sub.totalTests} test · {sub.maxTimeMs} ms
                          </div>
                        </div>
                        {sub.language !== 'themis_import' && (
                          <button
                            type="button"
                            onClick={() => {
                              setLanguage(sub.language === 'python' ? 'python' : 'cpp');
                              setCode(sub.code);
                            }}
                            className="text-xs font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0"
                          >
                            Mở lại code
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Zone: Code Editor, File Upload (.py/.cpp) & Real-time Judge Panel */}
        <div className="lg:col-span-7 space-y-4">
          <div
            className={`bg-white border rounded-xl overflow-hidden transition-colors ${
              isDragging ? 'border-blue-600 bg-blue-50/30' : 'border-slate-200'
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              const f = e.dataTransfer.files?.[0];
              if (f) void handleCodeFile(f);
            }}
          >
            {/* Editor Toolbar */}
            <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                  <button
                    type="button"
                    onClick={() => handleLanguageChange('cpp')}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      language === 'cpp'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    C++ 17 (g++)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLanguageChange('python')}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      language === 'python'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Python 3
                  </button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".py,.cpp,.cc,.cxx"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void handleCodeFile(f);
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Tải tệp .py / .cpp
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCode(
                      language === 'cpp'
                        ? CPP_TEMPLATE(problem.themisCode)
                        : PYTHON_TEMPLATE(problem.themisCode)
                    );
                    setUploadedFileName('');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg whitespace-nowrap"
                  title="Khôi phục khung mẫu"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Mẫu
                </button>
                <button
                  type="button"
                  onClick={() => void handleSubmitCode()}
                  disabled={grading}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" />
                  {grading ? 'Đang chấm chuẩn Themis...' : 'Nộp bài & Chấm điểm'}
                </button>
              </div>
            </div>

            {uploadedFileName && (
              <div className="px-4 py-2 bg-blue-50/70 border-b border-blue-100 flex items-center justify-between text-xs text-blue-900">
                <span className="inline-flex items-center gap-1.5">
                  <FileCode2 className="w-3.5 h-3.5" />
                  Đã nạp tệp: <strong className="font-mono">{uploadedFileName}</strong>
                </span>
                <span>Kéo thả tệp mới để thay thế</span>
              </div>
            )}

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Tab') {
                  e.preventDefault();
                  const el = e.currentTarget;
                  const start = el.selectionStart;
                  const end = el.selectionEnd;
                  const next = code.substring(0, start) + '    ' + code.substring(end);
                  setCode(next);
                  requestAnimationFrame(() => {
                    el.selectionStart = el.selectionEnd = start + 4;
                  });
                }
              }}
              spellCheck={false}
              rows={18}
              placeholder="Nhập mã nguồn Python / C++ tại đây hoặc kéo thả tệp .py / .cpp vào khung này..."
              className="code-editor w-full p-4 text-[13px] leading-6 bg-slate-950 text-slate-100 focus:outline-none resize-y"
            />
          </div>

          {judgeError && (
            <div className="p-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl">
              {judgeError}
            </div>
          )}

          {/* Real-Time Themis Grading Result */}
          {judgeResult && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  {judgeResult.verdict === 'AC' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : judgeResult.verdict === 'TLE' || judgeResult.verdict === 'PARTIAL' ? (
                    <Clock className="w-5 h-5 text-amber-600 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                  )}
                  <div>
                    <p className={`text-sm font-bold ${verdictTone(judgeResult.verdict)}`}>
                      {VERDICT_LABELS[judgeResult.verdict]}
                    </p>
                    <p className="text-xs text-slate-500">
                      Đã mở khóa hướng dẫn thuật toán & code mẫu bài {problem.themisCode}.{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setLeftTab('solution');
                          void loadSolution();
                        }}
                        className="font-semibold text-blue-700 hover:underline"
                      >
                        Xem hướng dẫn thuật toán & Code mẫu
                      </button>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 font-mono text-xs tabular-nums">
                  <div className="text-right">
                    <span className="block text-slate-500 font-sans">Điểm số</span>
                    <span className="text-base font-bold text-slate-900">
                      {judgeResult.score.toFixed(2)} / {judgeResult.maxScore}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-slate-500 font-sans">Số test đúng</span>
                    <span className="text-base font-bold text-slate-900">
                      {judgeResult.passedTests} / {judgeResult.totalTests}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-slate-500 font-sans">Thời gian max</span>
                    <span className="text-base font-bold text-slate-900">
                      {judgeResult.maxTimeMs} ms
                    </span>
                  </div>
                </div>
              </div>

              {judgeResult.compileError && (
                <div className="p-4 bg-red-50/70 border-b border-red-100">
                  <p className="text-xs font-semibold text-red-800 mb-1.5">Chi tiết lỗi biên dịch</p>
                  <pre className="text-xs font-mono text-red-900 whitespace-pre-wrap overflow-x-auto">
                    {judgeResult.compileError}
                  </pre>
                </div>
              )}

              {judgeResult.details.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-500">
                        <th className="py-2.5 px-4">Bộ Test</th>
                        <th className="py-2.5 px-4">Kết quả</th>
                        <th className="py-2.5 px-4 text-right">Thời gian</th>
                        <th className="py-2.5 px-4">Chi tiết</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                      {judgeResult.details.map((d) => (
                        <tr key={d.testIndex}>
                          <td className="py-2.5 px-4 text-slate-800">
                            Test{String(d.testIndex).padStart(2, '0')}
                            {d.isSample ? ' (Mẫu)' : ''}
                          </td>
                          <td className={`py-2.5 px-4 font-semibold ${verdictTone(d.verdict)}`}>
                            {d.verdict}
                          </td>
                          <td className="py-2.5 px-4 text-right text-slate-600">{d.timeMs} ms</td>
                          <td className="py-2.5 px-4 font-sans text-slate-600">
                            {d.verdict === 'AC'
                              ? 'Khớp đáp án chuẩn Themis'
                              : d.errorMsg
                              ? d.errorMsg
                              : d.isSample
                              ? `Kỳ vọng: ${d.expectedPreview} · Đầu ra: ${d.actualPreview}`
                              : d.actualPreview}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
