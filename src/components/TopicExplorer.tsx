import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Circle, Search } from 'lucide-react';
import { THEORY_MODULES } from '../data/theoryCurriculum';
import {
  LEVEL_LABELS,
  type DifficultyLevel,
  type LeaderboardEntryDoc,
  type ProblemDoc,
  type TopicDoc,
} from '../types';

const THEORY_TOPIC_IDS = new Set(THEORY_MODULES.map((m) => m.topicId));

interface TopicExplorerProps {
  topics: TopicDoc[];
  problems: ProblemDoc[];
  myBestByProblem: Map<string, LeaderboardEntryDoc>;
  onSelectProblem: (problem: ProblemDoc) => void;
  onOpenTheory?: (topicId: string) => void;
}

export function TopicExplorer({
  topics,
  problems,
  myBestByProblem,
  onSelectProblem,
  onOpenTheory,
}: TopicExplorerProps) {
  const [levelFilter, setLevelFilter] = useState<'all' | DifficultyLevel>('all');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const topicMap = useMemo(() => new Map(topics.map((t) => [t.id, t])), [topics]);

  const filteredTopics = useMemo(() => {
    if (levelFilter === 'all') return topics;
    return topics.filter((t) => t.level === levelFilter);
  }, [topics, levelFilter]);

  const filteredProblems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return problems.filter((p) => {
      if (levelFilter !== 'all' && p.difficulty !== levelFilter) return false;
      if (selectedTopicId !== 'all' && p.topicId !== selectedTopicId) return false;
      if (q) {
        const matchCode = p.themisCode.toLowerCase().includes(q);
        const matchTitle = p.title.toLowerCase().includes(q);
        if (!matchCode && !matchTitle) return false;
      }
      return true;
    });
  }, [problems, levelFilter, selectedTopicId, searchQuery]);

  const overallStats = useMemo(() => {
    let solvedFull = 0;
    let attempted = 0;
    let totalScore = 0;
    let totalMax = 0;
    for (const p of problems) {
      totalMax += p.maxScore;
      const best = myBestByProblem.get(p.id);
      if (best) {
        attempted++;
        totalScore += best.bestScore;
        if (best.verdict === 'AC' || best.bestScore >= p.maxScore) {
          solvedFull++;
        }
      }
    }
    return { solvedFull, attempted, totalScore, totalMax };
  }, [problems, myBestByProblem]);

  return (
    <div className="space-y-8">
      {/* Header & Progress Summary Strip */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1.5">
            Lộ trình bồi dưỡng đội tuyển Tin học THCS
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Bài tập theo chuyên đề từ Cơ bản đến Nâng cao
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-8 text-sm">
          <div>
            <p className="text-xs text-slate-500">Hoàn thành điểm tuyệt đối</p>
            <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums mt-0.5">
              {overallStats.solvedFull} / {problems.length} bài
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden sm:block" />
          <div>
            <p className="text-xs text-slate-500">Tổng điểm tích lũy</p>
            <p className="font-mono text-lg font-semibold text-blue-700 tabular-nums mt-0.5">
              {overallStats.totalScore.toFixed(2)} / {overallStats.totalMax.toFixed(0)}
            </p>
          </div>
        </div>
      </div>

      {/* Topic Selector Cards (flat single-elevation grid) */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(
              [
                ['all', 'Tất cả mức độ'],
                ['co_ban', 'Cơ bản'],
                ['trung_cap', 'Trung cấp'],
                ['nang_cao', 'Nâng cao'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setLevelFilter(key);
                  setSelectedTopicId('all');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  levelFilter === key
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm mã Themis hoặc tên bài..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTopics.map((topic, idx) => {
            const topicProblems = problems.filter((p) => p.topicId === topic.id);
            const solvedCount = topicProblems.filter((p) => {
              const b = myBestByProblem.get(p.id);
              return b && (b.verdict === 'AC' || b.bestScore >= p.maxScore);
            }).length;
            const pct =
              topicProblems.length > 0 ? Math.round((solvedCount / topicProblems.length) * 100) : 0;
            const isSelected = selectedTopicId === topic.id;

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedTopicId(isSelected ? 'all' : topic.id)}
                className={`text-left p-5 rounded-xl border transition-colors ${
                  isSelected
                    ? 'bg-blue-50/50 border-blue-600'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                  <span>
                    Chuyên đề {String(idx + 1).padStart(2, '0')} · {LEVEL_LABELS[topic.level]}
                  </span>
                  <span className="font-mono tabular-nums text-slate-700">
                    {solvedCount}/{topicProblems.length}
                  </span>
                </div>
                <h2 className="text-base font-semibold text-slate-900 mb-1.5">{topic.title}</h2>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 mb-4">
                  {topic.description}
                </p>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* High-density Problem Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="text-sm font-semibold text-slate-900">
            {selectedTopicId === 'all'
              ? `Danh sách bài tập (${filteredProblems.length})`
              : `${topicMap.get(selectedTopicId)?.title || 'Chuyên đề'} (${filteredProblems.length} bài)`}
          </div>
          <div className="flex items-center gap-4">
            {onOpenTheory && THEORY_TOPIC_IDS.has(selectedTopicId) && (
              <button
                type="button"
                onClick={() => onOpenTheory(selectedTopicId)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Đọc lý thuyết chuyên đề này
              </button>
            )}
            {selectedTopicId !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedTopicId('all')}
                className="text-xs font-medium text-slate-600 hover:text-slate-900 hover:underline whitespace-nowrap"
              >
                Xem tất cả chuyên đề
              </button>
            )}
          </div>
        </div>

        {filteredProblems.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Không tìm thấy bài tập phù hợp với bộ lọc hiện tại.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 bg-slate-50/70">
                  <th className="py-3 px-5">Mã Themis</th>
                  <th className="py-3 px-4">Tên bài & Chuyên đề</th>
                  <th className="py-3 px-4">Mức độ</th>
                  <th className="py-3 px-4 text-right">Giới hạn</th>
                  <th className="py-3 px-4 text-right">Điểm cao nhất</th>
                  <th className="py-3 px-5 text-right">Thực hành</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredProblems.map((p) => {
                  const best = myBestByProblem.get(p.id);
                  const isFull = Boolean(best && (best.verdict === 'AC' || best.bestScore >= p.maxScore));
                  const topic = topicMap.get(p.topicId);

                  return (
                    <tr
                      key={p.id}
                      onClick={() => onSelectProblem(p)}
                      className="hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <td className="py-3.5 px-5 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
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
                          {topic ? topic.title : 'Tổng hợp'} · {p.testCount} bộ test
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
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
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
      </section>
    </div>
  );
}
