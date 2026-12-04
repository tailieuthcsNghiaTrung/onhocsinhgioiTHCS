import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Code2,
  Copy,
  ListChecks,
} from 'lucide-react';
import { THEORY_MODULES, type TheoryModule } from '../data/theoryCurriculum';
import {
  LEVEL_LABELS,
  type DifficultyLevel,
  type LeaderboardEntryDoc,
  type ProblemDoc,
} from '../types';

interface TheoryHubProps {
  problems: ProblemDoc[];
  myBestByProblem: Map<string, LeaderboardEntryDoc>;
  initialTopicId?: string;
  initialTab?: 'lesson' | 'exercises';
  onSelectProblem: (problem: ProblemDoc) => void;
}

type CodeViewMode = 'both' | 'python' | 'cpp';

export function TheoryHub({
  problems,
  myBestByProblem,
  initialTopicId,
  initialTab = 'lesson',
  onSelectProblem,
}: TheoryHubProps) {
  const validInitialTopic = THEORY_MODULES.some((m) => m.topicId === initialTopicId)
    ? (initialTopicId as string)
    : THEORY_MODULES[0].topicId;

  const [selectedTopicId, setSelectedTopicId] = useState<string>(validInitialTopic);
  const [sectionTab, setSectionTab] = useState<'lesson' | 'exercises'>(initialTab);
  const [codeViewMode, setCodeViewMode] = useState<CodeViewMode>('both');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | DifficultyLevel>('all');
  const [traceIndex, setTraceIndex] = useState<number>(0);
  const [copiedKey, setCopiedKey] = useState<string>('');

  const activeModule: TheoryModule = useMemo(
    () => THEORY_MODULES.find((m) => m.topicId === selectedTopicId) || THEORY_MODULES[0],
    [selectedTopicId]
  );

  const problemsByModule = useMemo(() => {
    const map = new Map<string, ProblemDoc[]>();
    for (const mod of THEORY_MODULES) {
      const list = problems
        .filter((p) => p.topicId === mod.topicId)
        .sort((a, b) => a.themisCode.localeCompare(b.themisCode));
      map.set(mod.topicId, list);
    }
    return map;
  }, [problems]);

  const activeProblems = useMemo(() => {
    const all = problemsByModule.get(activeModule.topicId) || [];
    if (difficultyFilter === 'all') return all;
    return all.filter((p) => p.difficulty === difficultyFilter);
  }, [problemsByModule, activeModule.topicId, difficultyFilter]);

  const totalCurriculumStats = useMemo(() => {
    let total = 0;
    let solved = 0;
    for (const mod of THEORY_MODULES) {
      const list = problemsByModule.get(mod.topicId) || [];
      total += list.length;
      for (const p of list) {
        const best = myBestByProblem.get(p.id);
        if (best && (best.verdict === 'AC' || best.bestScore >= p.maxScore)) {
          solved++;
        }
      }
    }
    return { total, solved };
  }, [problemsByModule, myBestByProblem]);

  const handleSelectModule = (topicId: string) => {
    setSelectedTopicId(topicId);
    setTraceIndex(0);
    setDifficultyFilter('all');
  };

  const handleCopyCode = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? '' : prev)), 1600);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  const currentStep = activeModule.traceSteps[traceIndex] || activeModule.traceSteps[0];
  const activeModuleAllProblems = problemsByModule.get(activeModule.topicId) || [];

  return (
    <div className="space-y-8">
      {/* Header & Overall Mastery Summary */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1.5">
            Giáo trình Python 3 & C++ 17 chuẩn bồi dưỡng HSG Tin học THCS
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Lý thuyết trọng tâm & Bài tập theo chuyên đề
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-8 text-sm">
          <div>
            <p className="text-xs text-slate-500">Chuyên đề lý thuyết</p>
            <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums mt-0.5">
              {THEORY_MODULES.length} chuyên đề
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden sm:block" />
          <div>
            <p className="text-xs text-slate-500">Hoàn thành điểm tuyệt đối</p>
            <p className="font-mono text-lg font-semibold text-blue-700 tabular-nums mt-0.5">
              {totalCurriculumStats.solved} / {totalCurriculumStats.total} bài
            </p>
          </div>
        </div>
      </div>

      {/* 7-Module Sidebar + Active Lesson/Exercise Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Navigation: All Theory Modules */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/70">
            <p className="text-xs font-semibold text-slate-900">
              Danh mục {THEORY_MODULES.length} chuyên đề lý thuyết
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Mỗi chuyên đề gồm lý thuyết & 10 bài tập
            </p>
          </div>
          <div className="divide-y divide-slate-100 max-h-[65vh] lg:max-h-[calc(100vh-11.5rem)] overflow-y-auto">
            {THEORY_MODULES.map((mod) => {
              const modProblems = problemsByModule.get(mod.topicId) || [];
              const solvedCount = modProblems.filter((p) => {
                const best = myBestByProblem.get(p.id);
                return best && (best.verdict === 'AC' || best.bestScore >= p.maxScore);
              }).length;
              const pct =
                modProblems.length > 0 ? Math.round((solvedCount / modProblems.length) * 100) : 0;
              const isSelected = mod.topicId === activeModule.topicId;

              return (
                <button
                  key={mod.topicId}
                  type="button"
                  onClick={() => handleSelectModule(mod.topicId)}
                  className={`w-full text-left px-4 py-3 transition-colors ${
                    isSelected ? 'bg-blue-50/70' : 'bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-1">
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        isSelected ? 'text-blue-700' : 'text-slate-400'
                      }`}
                    >
                      Chuyên đề {mod.orderLabel}
                    </span>
                    <span className="font-mono tabular-nums text-slate-600">
                      {solvedCount}/{modProblems.length}
                    </span>
                  </div>
                  <div
                    className={`text-sm font-semibold leading-snug mb-1.5 ${
                      isSelected ? 'text-blue-900' : 'text-slate-900'
                    }`}
                  >
                    {mod.shortTitle}
                  </div>
                  <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        isSelected ? 'bg-blue-700' : 'bg-slate-400'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Stage: Active Module Lesson vs 10 Exercises */}
        <section className="lg:col-span-9 bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-500">
              Chuyên đề {activeModule.orderLabel} · {activeModule.levelLabel} · {activeModuleAllProblems.length} bài tập thực hành
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5">{activeModule.title}</h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setSectionTab('lesson')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                sectionTab === 'lesson'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Lý thuyết bài học
            </button>
            <button
              type="button"
              onClick={() => setSectionTab('exercises')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                sectionTab === 'exercises'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ListChecks className="w-3.5 h-3.5" />
              Bài tập chuyên đề ({activeModuleAllProblems.length})
            </button>
          </div>
        </div>

        {sectionTab === 'lesson' ? (
          <div className="p-6 sm:p-8 space-y-10">
            {/* 1. Overview & Objectives */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-100">
              <div className="lg:col-span-7 space-y-3">
                <h3 className="text-base font-semibold text-slate-900">
                  Khái niệm trọng tâm
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activeModule.conceptIntro}
                </p>
              </div>
              <div className="lg:col-span-5 space-y-3">
                <h3 className="text-base font-semibold text-slate-900">
                  Mục tiêu cần đạt
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {activeModule.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="font-mono text-xs font-semibold text-blue-700 mt-0.5 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 2. Syntax Comparison Blocks (Python 3 vs C++ 17) */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Cú pháp chuẩn Python 3 và C++ 17
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    So sánh trực tiếp hai ngôn ngữ thi HSG THCS để nắm chắc cách viết ngắn gọn và chuẩn xác.
                  </p>
                </div>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(
                    [
                      ['both', 'Song song Python & C++'],
                      ['python', 'Python 3'],
                      ['cpp', 'C++ 17'],
                    ] as const
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setCodeViewMode(mode)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        codeViewMode === mode
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                {activeModule.syntaxBlocks.map((block, bIdx) => (
                  <div key={bIdx} className="space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">{block.title}</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {block.summary}
                      </p>
                    </div>

                    <div
                      className={`grid grid-cols-1 gap-4 ${
                        codeViewMode === 'both' ? 'lg:grid-cols-2' : ''
                      }`}
                    >
                      {(codeViewMode === 'both' || codeViewMode === 'python') && (
                        <div className="rounded-lg border border-slate-200 overflow-hidden bg-slate-950">
                          <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs text-slate-300">
                            <span className="inline-flex items-center gap-1.5 font-medium">
                              <Code2 className="w-3.5 h-3.5 text-blue-400" />
                              Python 3
                            </span>
                            <button
                              type="button"
                              onClick={() => void handleCopyCode(`py-${bIdx}`, block.pythonCode)}
                              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors"
                            >
                              {copiedKey === `py-${bIdx}` ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                  Đã sao chép
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  Sao chép
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="p-4 text-xs font-mono text-slate-100 leading-relaxed overflow-x-auto">
                            <code>{block.pythonCode}</code>
                          </pre>
                        </div>
                      )}

                      {(codeViewMode === 'both' || codeViewMode === 'cpp') && (
                        <div className="rounded-lg border border-slate-200 overflow-hidden bg-slate-950">
                          <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs text-slate-300">
                            <span className="inline-flex items-center gap-1.5 font-medium">
                              <Code2 className="w-3.5 h-3.5 text-emerald-400" />
                              C++ 17
                            </span>
                            <button
                              type="button"
                              onClick={() => void handleCopyCode(`cpp-${bIdx}`, block.cppCode)}
                              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors"
                            >
                              {copiedKey === `cpp-${bIdx}` ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                  Đã sao chép
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  Sao chép
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="p-4 text-xs font-mono text-slate-100 leading-relaxed overflow-x-auto">
                            <code>{block.cppCode}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Interactive Step-by-Step Trace Stage */}
            <div className="pt-8 border-t border-slate-100 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {activeModule.traceTitle}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 mt-0.5">
                    {activeModule.traceInput}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={traceIndex === 0}
                    onClick={() => setTraceIndex((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Bước trước
                  </button>
                  <span className="font-mono text-xs text-slate-600 tabular-nums px-1">
                    {traceIndex + 1} / {activeModule.traceSteps.length}
                  </span>
                  <button
                    type="button"
                    disabled={traceIndex >= activeModule.traceSteps.length - 1}
                    onClick={() =>
                      setTraceIndex((i) => Math.min(activeModule.traceSteps.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Bước tiếp
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeModule.traceSteps.map((step, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setTraceIndex(idx)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      idx === traceIndex
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {step.stepLabel}
                  </button>
                ))}
              </div>

              {currentStep && (
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-blue-700">{currentStep.stepLabel}</span>
                    <span className="font-mono text-slate-800 font-medium">
                      {currentStep.stateSummary}
                    </span>
                  </div>
                  <div className="px-3.5 py-2.5 rounded-lg bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">
                    {currentStep.highlightLine}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {currentStep.explanation}
                  </p>
                </div>
              )}
            </div>

            {/* 4. Quick Syntax Reference Table */}
            <div className="pt-8 border-t border-slate-100 space-y-3">
              <h3 className="text-base font-semibold text-slate-900">
                {activeModule.referenceTableTitle}
              </h3>
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
                      <th className="py-2.5 px-4">Nội dung</th>
                      <th className="py-2.5 px-4">Python 3</th>
                      <th className="py-2.5 px-4">C++ 17</th>
                      <th className="py-2.5 px-4">Ghi chú</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeModule.referenceRows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/70">
                        <td className="py-2.5 px-4 font-medium text-slate-900 whitespace-nowrap">
                          {row.syntax}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-blue-800 whitespace-nowrap">
                          {row.pythonForm}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-emerald-800 whitespace-nowrap">
                          {row.cppForm}
                        </td>
                        <td className="py-2.5 px-4 text-slate-600">{row.meaning}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 5. Exam Pitfalls & Action CTA */}
            <div className="pt-8 border-t border-slate-100 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2.5 max-w-3xl">
                <h3 className="text-base font-semibold text-slate-900">
                  Lưu ý tránh mất điểm khi chấm Themis
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {activeModule.examTips.map((tip, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="font-mono text-xs font-semibold text-slate-400 mt-0.5 shrink-0">
                        {tIdx + 1}.
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setSectionTab('exercises')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Luyện {activeModuleAllProblems.length} bài tập chuyên đề này
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* 10 Progressive Exercises Tab */
          <div>
            <div className="px-6 py-3.5 bg-slate-50/70 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                {(
                  [
                    ['all', `Tất cả (${activeModuleAllProblems.length})`],
                    ['co_ban', 'Cơ bản (Bài 01–05)'],
                    ['trung_cap', 'Trung cấp (Bài 06–08)'],
                    ['nang_cao', 'Nâng cao (Bài 09–10)'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDifficultyFilter(key)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      difficultyFilter === key
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSectionTab('lesson')}
                className="text-xs font-medium text-blue-700 hover:underline whitespace-nowrap"
              >
                Xem lại lý thuyết chuyên đề này
              </button>
            </div>

            {activeProblems.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                Chưa có bài tập nào khớp bộ lọc. Nếu mới cập nhật bộ đề, Giáo viên Quản trị vui lòng tải lại trang để đồng bộ tự động.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 bg-slate-50/50">
                      <th className="py-3 px-6">Mã bài</th>
                      <th className="py-3 px-4">Tên bài tập (từ Dễ đến Khó)</th>
                      <th className="py-3 px-4">Mức độ</th>
                      <th className="py-3 px-4 text-right">Giới hạn</th>
                      <th className="py-3 px-4 text-right">Điểm cao nhất</th>
                      <th className="py-3 px-6 text-right">Thực hành</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {activeProblems.map((p) => {
                      const best = myBestByProblem.get(p.id);
                      const isFull = Boolean(
                        best && (best.verdict === 'AC' || best.bestScore >= p.maxScore)
                      );
                      return (
                        <tr
                          key={p.id}
                          onClick={() => onSelectProblem(p)}
                          className="hover:bg-slate-50 cursor-pointer transition-colors"
                        >
                          <td className="py-3.5 px-6 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              {isFull ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                              ) : (
                                <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                              )}
                              <span>{p.themisCode}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-medium text-slate-900">{p.title}</div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {p.testCount} bộ test chuẩn Themis · Có hướng dẫn thuật toán 4 bước sau khi nộp
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                            {LEVEL_LABELS[p.difficulty]}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                            {(p.timeLimitMs / 1000).toFixed(1)}s · {p.memoryLimitMb}MB
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums whitespace-nowrap">
                            {best ? (
                              <span
                                className={`font-semibold ${
                                  isFull
                                    ? 'text-emerald-700'
                                    : best.bestScore > 0
                                    ? 'text-amber-700'
                                    : 'text-red-700'
                                }`}
                              >
                                {best.bestScore.toFixed(2)} / {p.maxScore.toFixed(0)} · {best.verdict}
                              </span>
                            ) : (
                              <span className="text-slate-400">Chưa nộp</span>
                            )}
                          </td>
                          <td className="py-3.5 px-6 text-right whitespace-nowrap">
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                              Làm bài
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
        </section>
      </div>
    </div>
  );
}
