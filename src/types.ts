import type { Timestamp } from 'firebase/firestore';

export type DifficultyLevel = 'co_ban' | 'trung_cap' | 'nang_cao';
export type UserRole = 'admin' | 'student';
export type UserStatus = 'pending' | 'approved' | 'rejected';
export type CodeLanguage = 'python' | 'cpp' | 'themis_import';
export type JudgeVerdict = 'AC' | 'PARTIAL' | 'WA' | 'TLE' | 'RE' | 'CE';

export interface UserPrivate {
  uid: string;
  email: string;
  fullName: string;
  className: string;
  schoolName: string;
  role: UserRole;
  status: UserStatus;
  createdAt?: Timestamp | null;
}

export interface PublicProfile {
  uid: string;
  fullName: string;
  className: string;
  schoolName: string;
  status: UserStatus;
  createdAt?: Timestamp | null;
}

export interface TopicDoc {
  id: string;
  slug: string;
  title: string;
  level: DifficultyLevel;
  description: string;
  sortOrder: number;
  isActive: boolean;
}

export interface ExamDoc {
  id: string;
  title: string;
  sourceLabel: string;
  sourceUrl: string;
  year: number;
  gradeLevel: string;
  durationMinutes: number;
  totalPoints: number;
  description: string;
  isPublished: boolean;
  createdAt?: Timestamp | null;
}

export interface ProblemDoc {
  id: string;
  themisCode: string;
  title: string;
  topicId: string;
  examId: string;
  difficulty: DifficultyLevel;
  maxScore: number;
  timeLimitMs: number;
  memoryLimitMb: number;
  statement: string;
  inputFormat: string;
  outputFormat: string;
  constraintsText: string;
  sampleInput: string;
  sampleOutput: string;
  testCount: number;
  isPublished: boolean;
  createdAt?: Timestamp | null;
}

export interface SolutionDoc {
  solutionPython: string;
  solutionCpp: string;
  solutionExplanation: string;
  updatedAt?: Timestamp | null;
}

export interface TestCaseDoc {
  id?: string;
  orderIndex: number;
  inputData: string;
  expectedOutput: string;
  isSample: boolean;
  weight: number;
}

export interface SubmissionDoc {
  id: string;
  userId: string;
  studentName: string;
  className: string;
  problemId: string;
  problemTitle: string;
  themisCode: string;
  topicId: string;
  examId: string;
  language: CodeLanguage;
  code: string;
  verdict: JudgeVerdict;
  score: number;
  maxScore: number;
  passedTests: number;
  totalTests: number;
  maxTimeMs: number;
  compileError: string;
  createdAt?: Timestamp | null;
}

export interface LeaderboardEntryDoc {
  id: string;
  userId: string;
  studentName: string;
  className: string;
  schoolName: string;
  problemId: string;
  themisCode: string;
  topicId: string;
  examId: string;
  bestScore: number;
  maxScore: number;
  bestTimeMs: number;
  language: CodeLanguage;
  verdict: JudgeVerdict;
  updatedAt?: Timestamp | null;
}

export interface TestRunDetail {
  testIndex: number;
  verdict: 'AC' | 'WA' | 'TLE' | 'RE';
  timeMs: number;
  expectedPreview: string;
  actualPreview: string;
  isSample: boolean;
  errorMsg?: string;
}

export interface JudgeResult {
  verdict: JudgeVerdict;
  score: number;
  maxScore: number;
  passedTests: number;
  totalTests: number;
  maxTimeMs: number;
  compileError: string;
  details: TestRunDetail[];
}

export interface ParsedExamBundle {
  exam: {
    title: string;
    sourceLabel: string;
    year: number;
    gradeLevel: string;
    durationMinutes: number;
    totalPoints: number;
    description: string;
  };
  problems: Array<{
    themisCode: string;
    title: string;
    topicSlug: string;
    difficulty: DifficultyLevel;
    maxScore: number;
    timeLimitMs: number;
    statement: string;
    inputFormat: string;
    outputFormat: string;
    constraintsText: string;
    sampleInput: string;
    sampleOutput: string;
  }>;
}

export const LEVEL_LABELS: Record<DifficultyLevel, string> = {
  co_ban: 'Cơ bản',
  trung_cap: 'Trung cấp',
  nang_cao: 'Nâng cao',
};

export const VERDICT_LABELS: Record<JudgeVerdict, string> = {
  AC: 'Đạt tuyệt đối (AC)',
  PARTIAL: 'Đúng một phần',
  WA: 'Sai kết quả (WA)',
  TLE: 'Quá thời gian (TLE)',
  RE: 'Lỗi thực thi (RE)',
  CE: 'Lỗi biên dịch (CE)',
};
