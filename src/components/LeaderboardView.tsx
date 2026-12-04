import React, { useMemo, useState } from 'react';
import { Award } from 'lucide-react';
import type { ExamDoc, LeaderboardEntryDoc, ProblemDoc, TopicDoc } from '../types';

interface LeaderboardViewProps {
  topics: TopicDoc[];
  exams: ExamDoc[];
  problems: ProblemDoc[];
  entries: LeaderboardEntryDoc[];
  currentUserId: string;
  initialMode?: 'overall' | 'topic' | 'exam';
  initialExamId?: string;
}

interface RankedStudent {
  userId: string;
  studentName: string;
  className: string;
  schoolName: string;
  totalScore: number;
  solvedFull: number;
  attemptedCount: number;
  totalTimeMs: number;
  scoreByProblem: Map<string, number>;
}

export function LeaderboardView({
  topics,
  exams,
  problems,
  entries,
  currentUserId,
  initialMode = 'overall',
  initialExamId = '',
}: LeaderboardViewProps) {
  const [mode, setMode] = useState<'overall' | 'topic' | 'exam'>(initialMode);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(topics[0]?.id || '');
  const [selectedExamId, setSelectedExamId] = useState<string>(
    initialExamId || exams[0]?.id || ''
  );

  const scopedProblems = useMemo(() => {
    if (mode === 'topic') {
      return problems.filter((p) => p.topicId === selectedTopicId);
    }
    if (mode === 'exam') {
      return problems.filter((p) => p.examId === selectedExamId);
    }
    return problems;
  }, [mode, problems, selectedTopicId, selectedExamId]);

  const maxPossibleScore = useMemo(
    () => scopedProblems.reduce((sum, p) => sum + p.maxScore, 0),
    [scopedProblems]
  );

  const rankings = useMemo<RankedStudent[]>(() => {
    const allowedIds = new Set(scopedProblems.map((p) => p.id));
    const maxByProb = new Map(scopedProblems.map((p) => [p.id, p.maxScore]));
    const studentMap = new Map<string, RankedStudent>();

    for (const entry of entries) {
      if (!allowedIds.has(entry.problemId)) continue;
      let st = studentMap.get(entry.userId);
      if (!st) {
        st = {
          userId: entry.userId,
          studentName: entry.studentName,
          className: entry.className,
          schoolName: entry.schoolName,
          totalScore: 0,
          solvedFull: 0,
          attemptedCount: 0,
          totalTimeMs: 0,
          scoreByProblem: new Map<string, number>(),
        };
        studentMap.set(entry.userId, st);
      }

      const prev = st.scoreByProblem.get(entry.problemId);
      if (prev === undefined || entry.bestScore > prev) {
        if (prev !== undefined) st.totalScore -= prev;
        else st.attemptedCount += 1;

        st.scoreByProblem.set(entry.problemId, entry.bestScore);
        st.totalScore += entry.bestScore;
        st.totalTimeMs += entry.bestTimeMs;
      }
    }

    // Recompute solvedFull cleanly
    for (const st of studentMap.values()) {
      let full = 0;
      for (const [pid, sc] of st.scoreByProblem.entries()) {
        const m = maxByProb.get(pid) ?? 10;
        if (sc >= m - 0.001) full++;
      }
      st.solvedFull = full;
    }

    return Array.from(studentMap.values()).sort(
      (a, b) =>
        b.totalScore - a.totalScore ||
        b.solvedFull - a.solvedFull ||
        a.totalTimeMs - b.totalTimeMs ||
        a.studentName.localeCompare(b.studentName)
    );
  }, [entries, scopedProblems]);

  const showMatrixColumns = (mode === 'exam' || mode === 'topic') && scopedProblems.length <= 6;

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1.5">
            Theo dõi tiến độ & Xếp hạng thi đua
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Bảng xếp hạng học sinh
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(
              [
                ['overall', 'Tổng hợp toàn khóa'],
                ['topic', 'Theo nội dung học'],
                ['exam', 'Theo đề thi'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  mode === key
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === 'topic' && (
            <select
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          )}

          {mode === 'exam' && (
            <select
              value={selectedExamId}
              onChange={(e) => setSelectedExamId(e.target.value)}
              className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 max-w-xs"
            >
              {exams.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.title}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Ranking Summary */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            Phạm vi xếp hạng: <strong className="text-slate-900">{scopedProblems.length} bài</strong>{' '}
            · Thang điểm tối đa{' '}
            <strong className="font-mono text-slate-900 tabular-nums">
              {maxPossibleScore.toFixed(0)}
            </strong>
          </span>
          <span className="font-mono tabular-nums">{rankings.length} học sinh có điểm</span>
        </div>

        {rankings.length === 0 ? (
          <div className="p-12 text-center">
            <Award className="w-8 h-8 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-700 mb-1">
              Chưa có bài nộp nào trong mục xếp hạng này
            </p>
            <p className="text-xs text-slate-500">
              Khi học sinh nộp bài Python hoặc C++, điểm cao nhất và thứ hạng sẽ tự động cập nhật
              tại đây.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="py-3 px-5 w-16">Hạng</th>
                  <th className="py-3 px-4">Học sinh</th>
                  <th className="py-3 px-4">Lớp · Trường</th>
                  {showMatrixColumns &&
                    scopedProblems.map((p) => (
                      <th
                        key={p.id}
                        className="py-3 px-3 text-right font-mono text-[11px] whitespace-nowrap"
                        title={p.title}
                      >
                        {p.themisCode}
                      </th>
                    ))}
                  <th className="py-3 px-4 text-right whitespace-nowrap">Đạt 100%</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Thời gian</th>
                  <th className="py-3 px-5 text-right whitespace-nowrap">Tổng điểm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {rankings.map((st, idx) => {
                  const isMe = st.userId === currentUserId;
                  return (
                    <tr
                      key={st.userId}
                      className={isMe ? 'bg-blue-50/40' : 'hover:bg-slate-50/70'}
                    >
                      <td className="py-3.5 px-5 font-mono text-xs font-bold tabular-nums text-slate-700">
                        #{idx + 1}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-900 whitespace-nowrap">
                        {st.studentName}
                        {isMe && (
                          <span className="ml-2 text-xs font-normal text-blue-700">(Bạn)</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                        {st.className || '—'} · {st.schoolName || 'THCS'}
                      </td>
                      {showMatrixColumns &&
                        scopedProblems.map((p) => {
                          const sc = st.scoreByProblem.get(p.id);
                          const isFull = sc !== undefined && sc >= p.maxScore - 0.001;
                          return (
                            <td
                              key={p.id}
                              className={`py-3.5 px-3 text-right font-mono text-xs tabular-nums ${
                                sc === undefined
                                  ? 'text-slate-300'
                                  : isFull
                                  ? 'text-emerald-700 font-semibold'
                                  : sc > 0
                                  ? 'text-amber-700'
                                  : 'text-red-600'
                              }`}
                            >
                              {sc !== undefined ? sc.toFixed(2) : '—'}
                            </td>
                          );
                        })}
                      <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                        {st.solvedFull}/{scopedProblems.length}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                        {st.totalTimeMs} ms
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono text-sm font-bold text-blue-700 tabular-nums whitespace-nowrap">
                        {st.totalScore.toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
