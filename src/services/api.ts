import { auth } from '../firebase';
import type { JudgeResult, ParsedExamBundle, TestCaseDoc } from '../types';

async function getAuthHeaders(): Promise<Record<string, string>> {
  const user = auth.currentUser;
  if (!user) throw new Error('Vui lòng đăng nhập lại để thực hiện thao tác.');
  const token = await user.getIdToken();
  return { Authorization: `Bearer ${token}` };
}

async function parseJsonOrThrow<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `Lỗi máy chủ (${res.status})`);
  }
  return data as T;
}

export async function runJudgeApi(payload: {
  problemId: string;
  language: 'python' | 'cpp';
  code: string;
  themisCode: string;
  timeLimitMs: number;
  maxScore: number;
  fallbackSampleInput?: string;
  fallbackSampleOutput?: string;
}): Promise<JudgeResult> {
  const headers = await getAuthHeaders();
  const res = await fetch('/api/judge/run', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJsonOrThrow<JudgeResult>(res);
}

export async function syncProblemTestsApi(payload: {
  problemId: string;
  themisCode: string;
  timeLimitMs: number;
  maxScore: number;
  tests: TestCaseDoc[];
}): Promise<{ ok: boolean; count: number }> {
  const headers = await getAuthHeaders();
  const res = await fetch('/api/judge/sync-tests', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJsonOrThrow<{ ok: boolean; count: number }>(res);
}

export async function generateSolutionApi(payload: {
  themisCode: string;
  title: string;
  statement: string;
  inputFormat: string;
  outputFormat: string;
  constraintsText: string;
  sampleInput: string;
  sampleOutput: string;
  timeLimitMs: number;
}): Promise<{
  solutionPython: string;
  solutionCpp: string;
  solutionExplanation: string;
  verification: {
    cppVerified: boolean;
    pythonVerified: boolean;
    cppTimeMs: number;
    pythonTimeMs: number;
  };
}> {
  const headers = await getAuthHeaders();
  const res = await fetch('/api/admin/generate-solution', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJsonOrThrow(res);
}

export async function generateTestsApi(payload: {
  problemId?: string;
  problem: {
    themisCode: string;
    title: string;
    statement: string;
    inputFormat: string;
    outputFormat: string;
    constraintsText: string;
    sampleInput: string;
    sampleOutput: string;
    timeLimitMs: number;
  };
  solutionCpp?: string;
  solutionPython?: string;
  count?: number;
  maxScore?: number;
}): Promise<{
  tests: TestCaseDoc[];
  generatedSolutions?: {
    solutionPython: string;
    solutionCpp: string;
    solutionExplanation: string;
  } | null;
}> {
  const headers = await getAuthHeaders();
  const res = await fetch('/api/admin/generate-tests', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJsonOrThrow(res);
}

export async function parseWordExamApi(file: File): Promise<{
  bundle: ParsedExamBundle;
  extractedLength: number;
}> {
  const headers = await getAuthHeaders();
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch('/api/admin/parse-word', {
    method: 'POST',
    headers,
    body: formData,
  });
  return parseJsonOrThrow(res);
}

export async function searchWebExamsApi(query: string): Promise<{
  summary: string;
  sources: Array<{ title: string; uri: string }>;
  bundle: ParsedExamBundle;
}> {
  const headers = await getAuthHeaders();
  const res = await fetch('/api/admin/search-web-exams', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  });
  return parseJsonOrThrow(res);
}

export async function exportThemisTestsZipApi(payload: {
  items: Array<{
    themisCode: string;
    tests: Array<{ inputData: string; expectedOutput: string }>;
  }>;
  archiveName: string;
}): Promise<Blob> {
  const headers = await getAuthHeaders();
  const res = await fetch('/api/admin/themis/export-tests', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error((data as { error?: string }).error || 'Lỗi xuất tệp ZIP Themis.');
  }
  return res.blob();
}

export async function importThemisTestsZipApi(file: File): Promise<{ tests: TestCaseDoc[] }> {
  const headers = await getAuthHeaders();
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch('/api/admin/themis/import-tests', {
    method: 'POST',
    headers,
    body: formData,
  });
  return parseJsonOrThrow(res);
}

export async function exportThemisSubmissionsZipApi(payload: {
  submissions: Array<{
    studentSlug: string;
    themisCode: string;
    language: string;
    code: string;
  }>;
  archiveName: string;
}): Promise<Blob> {
  const headers = await getAuthHeaders();
  const res = await fetch('/api/admin/themis/export-submissions', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error((data as { error?: string }).error || 'Lỗi xuất bài làm chuẩn Themis.');
  }
  return res.blob();
}
