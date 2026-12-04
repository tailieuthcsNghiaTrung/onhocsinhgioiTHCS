import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, ExternalLink, Trophy } from 'lucide-react';
import type { ExamDoc, LeaderboardEntryDoc, ProblemDoc } from '../types';

interface ExamBankProps {
  exams: ExamDoc[];
  problems: ProblemDoc[];
  myBestByProblem: Map<string, LeaderboardEntryDoc>;
  onSelectProblem: (problem: ProblemDoc) => void;
  onViewExamLeaderboard: (examId: string) => void;
}

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function ExamBank({
  exams,
  problems,
  myBestByProblem,
  onSelectProblem,
  onViewExamLeaderboard,
}: ExamBankProps) {
  const [selectedExamId, setSelectedExamId] = useState<string>(exams[0]?.id || '');

  const problemsByExam = useMemo(() => {
    const map = new Map<string, ProblemDoc[]>();
    for (const p of problems) {
      if (!p.examId) continue;
      const arr = map.get(p.examId) || [];
      arr.push(p);
      map.set(p.examId, arr);
    }
    return map;
  }, [problems]);

  const activeExam =
    exams.find((e) => e.id === selectedExamId) || exams[0] || null;
  const activeProblems = activeExam ? problemsByExam.get(activeExam.id) || [] : [];

  const activeMyScore = useMemo(() => {
    return activeProblems.reduce(
      (sum, p) => sum + (myBestByProblem.get(p.id)?.bestScore ?? 0),
      0
    );
  }, [activeProblems, myBestByProblem]);

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-slate-200">
        <p className="text-xs font-medium text-blue-700 mb-1.5">
          Kho đề thi Học sinh giỏi Tin học cấp THCS
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Đề thi cấp Huyện, cấp Tỉnh & Đề giáo viên biên soạn
        </h1>
      </div>

      {exams.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
          Chưa có đề thi nào trong kho. Quản trị viên có thể tải đề từ tệp Word (.docx) hoặc tìm từ
          nguồn web trong mục Quản trị.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Exam List Column */}
          <div className="lg:col-span-5 space-y-3">
            {exams.map((exam) => {
              const examProblems = problemsByExam.get(exam.id) || [];
              const myTotal = examProblems.reduce(
                (sum, p) => sum + (myBestByProblem.get(p.id)?.bestScore ?? 0),
                0
              );
              const isSelected = activeExam?.id === exam.id;

              return (
                <button
                  key={exam.id}
                  type="button"
                  onClick={() => setSelectedExamId(exam.id)}
                  className={`w-full text-left p-5 rounded-xl border transition-colors ${
                    isSelected
                      ? 'bg-blue-50/50 border-blue-600'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                    <span className="truncate">
                      {exam.gradeLevel} · Năm {exam.year}
                    </span>
                    <span className="font-mono tabular-nums text-slate-700 whitespace-nowrap shrink-0">
                      {exam.durationMinutes} phút
                    </span>
                  </div>
                  <h2 className="text-base font-semibold text-slate-900 mb-1.5">{exam.title}</h2>
                  <p className="text-xs text-slate-600 line-clamp-2 mb-3">{exam.description}</p>
                  <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-100">
                    <span className="text-slate-500 truncate">{exam.sourceLabel}</span>
                    <span className="font-mono font-semibold text-blue-700 tabular-nums whitespace-nowrap shrink-0">
                      {myTotal.toFixed(2)} / {exam.totalPoints.toFixed(0)} điểm
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Exam Detail & Problems Table */}
          {activeExam && (
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="p-6 border-b border-slate-200">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">
                      {activeExam.sourceLabel} · {activeExam.gradeLevel} · {activeExam.durationMinutes}{' '}
                      phút · Thang điểm {activeExam.totalPoints}
                    </p>
                    <h2 className="text-xl font-bold text-slate-900">{activeExam.title}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onViewExamLeaderboard(activeExam.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Trophy className="w-3.5 h-3.5" />
                    Bảng xếp hạng đề này
                  </button>
                </div>

                {activeExam.description && (
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    {activeExam.description}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="font-mono text-slate-700 tabular-nums">
                    Điểm hiện tại của bạn:{' '}
                    <strong className="text-blue-700">
                      {activeMyScore.toFixed(2)} / {activeExam.totalPoints.toFixed(0)}
                    </strong>
                  </span>
                  {activeExam.sourceUrl && isSafeHttpUrl(activeExam.sourceUrl) && (
                    <a
                      href={activeExam.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                    >
                      Nguồn tham khảo
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              {activeProblems.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  Đề thi này chưa có bài tập nào được gắn.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                        <th className="py-3 px-5">Bài / Mã Themis</th>
                        <th className="py-3 px-4">Tên bài toán</th>
                        <th className="py-3 px-4 text-right">Điểm của bạn</th>
                        <th className="py-3 px-5 text-right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {activeProblems.map((p, idx) => {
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
                            <td className="py-3.5 px-5 font-mono text-xs whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                {isFull ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                ) : (
                                  <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                                )}
                                <span className="font-semibold text-slate-900">
                                  Bài {idx + 1} · {p.themisCode}
                                </span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="font-medium text-slate-900">{p.title}</div>
                              <div className="text-xs text-slate-500">
                                {(p.timeLimitMs / 1000).toFixed(1)}s · {p.testCount} test · Tối đa{' '}
                                {p.maxScore} điểm
                              </div>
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
                                  {best.bestScore.toFixed(2)} / {p.maxScore}
                                </span>
                              ) : (
                                <span className="text-slate-400">—</span>
                              )}
                            </td>
                            <td className="py-3.5 px-5 text-right whitespace-nowrap">
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                                Giải bài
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
        </div>
      )}
    </div>
  );
}
