import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  Code2,
  Download,
  ExternalLink,
  FileArchive,
  FileText,
  FlaskConical,
  Globe,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  Upload,
  UserCheck,
  UserX,
  X,
} from 'lucide-react';
import {
  exportThemisSubmissionsZipApi,
  exportThemisTestsZipApi,
  generateSolutionApi,
  generateTestsApi,
  importThemisTestsZipApi,
  parseWordExamApi,
  searchWebExamsApi,
} from '../services/api';
import {
  createAdminExam,
  deleteAdminProblem,
  fetchGatedSolution,
  fetchProblemTestsAdmin,
  recordThemisImportedScore,
  sanitizeThemisCode,
  saveAdminProblemFull,
  syncAllAdminProblemsToJudge,
  updateStudentStatus,
} from '../services/firestoreService';
import type {
  DifficultyLevel,
  ExamDoc,
  ParsedExamBundle,
  ProblemDoc,
  SubmissionDoc,
  TestCaseDoc,
  TopicDoc,
  UserPrivate,
} from '../types';

interface AdminConsoleProps {
  users: UserPrivate[];
  topics: TopicDoc[];
  exams: ExamDoc[];
  problems: ProblemDoc[];
  allSubmissions: SubmissionDoc[];
  onRefreshAll: () => Promise<void>;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function AdminConsole({
  users,
  topics,
  exams,
  problems,
  allSubmissions,
  onRefreshAll,
}: AdminConsoleProps) {
  const [activeTab, setActiveTab] = useState<'students' | 'problems' | 'import' | 'themis'>(
    'students'
  );
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // --- Tab 1: Student Approval State ---
  const [studentBusyId, setStudentBusyId] = useState<string>('');
  const pendingCount = users.filter((u) => u.role === 'student' && u.status === 'pending').length;

  // --- Tab 2: Problem Editor, AI Code & Auto Test State ---
  const [editingProblemId, setEditingProblemId] = useState<string>('');
  const [themisCode, setThemisCode] = useState('BAI1');
  const [title, setTitle] = useState('');
  const [topicId, setTopicId] = useState(topics[0]?.id || '');
  const [examId, setExamId] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('co_ban');
  const [maxScore, setMaxScore] = useState(10);
  const [timeLimitMs, setTimeLimitMs] = useState(1000);
  const [statement, setStatement] = useState('');
  const [inputFormat, setInputFormat] = useState('');
  const [outputFormat, setOutputFormat] = useState('');
  const [constraintsText, setConstraintsText] = useState('');
  const [sampleInput, setSampleInput] = useState('');
  const [sampleOutput, setSampleOutput] = useState('');
  const [solutionPython, setSolutionPython] = useState('');
  const [solutionCpp, setSolutionCpp] = useState('');
  const [solutionExplanation, setSolutionExplanation] = useState('');
  const [tests, setTests] = useState<TestCaseDoc[]>([]);
  const [testGenCount, setTestGenCount] = useState(8);
  const [busyAction, setBusyAction] = useState<string>('');

  const themisZipInputRef = useRef<HTMLInputElement | null>(null);

  // --- Tab 3: Word (.docx) & Web Exam Import State ---
  const wordFileRef = useRef<HTMLInputElement | null>(null);
  const [webQuery, setWebQuery] = useState('Đề thi HSG Tin học lớp 9 cấp Tỉnh năm 2024');
  const [webSources, setWebSources] = useState<Array<{ title: string; uri: string }>>([]);
  const [parsedBundle, setParsedBundle] = useState<ParsedExamBundle | null>(null);
  const [autoGenAfterImport, setAutoGenAfterImport] = useState(true);
  const [importProgress, setImportProgress] = useState('');

  // --- Tab 4: Themis Desktop Integration State ---
  const [themisExamId, setThemisExamId] = useState<string>(exams[0]?.id || '');
  const [themisCsvText, setThemisCsvText] = useState('');

  const studentUsers = useMemo(() => users.filter((u) => u.role === 'student'), [users]);

  const showNotice = (type: 'ok' | 'err', text: string) => {
    setNotice({ type, text });
  };

  // --- Student Approval Handlers ---
  const handleStatusChange = async (uid: string, status: 'approved' | 'rejected' | 'pending') => {
    setStudentBusyId(uid);
    try {
      await updateStudentStatus(uid, status);
      await onRefreshAll();
      showNotice(
        'ok',
        status === 'approved'
          ? 'Đã phê duyệt học sinh vào lớp thành công.'
          : status === 'rejected'
          ? 'Đã từ chối tài khoản học sinh.'
          : 'Đã chuyển học sinh về trạng thái chờ duyệt.'
      );
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Lỗi cập nhật trạng thái học sinh.');
    } finally {
      setStudentBusyId('');
    }
  };

  // --- Problem Editor Handlers ---
  const resetProblemForm = () => {
    setEditingProblemId('');
    setThemisCode('BAI_MOI');
    setTitle('');
    setTopicId(topics[0]?.id || '');
    setExamId('');
    setDifficulty('co_ban');
    setMaxScore(10);
    setTimeLimitMs(1000);
    setStatement('');
    setInputFormat('');
    setOutputFormat('');
    setConstraintsText('');
    setSampleInput('');
    setSampleOutput('');
    setSolutionPython('');
    setSolutionCpp('');
    setSolutionExplanation('');
    setTests([]);
  };

  const loadProblemForEdit = async (p: ProblemDoc) => {
    setBusyAction('load');
    try {
      setEditingProblemId(p.id);
      setThemisCode(p.themisCode);
      setTitle(p.title);
      setTopicId(p.topicId);
      setExamId(p.examId);
      setDifficulty(p.difficulty);
      setMaxScore(p.maxScore);
      setTimeLimitMs(p.timeLimitMs);
      setStatement(p.statement);
      setInputFormat(p.inputFormat);
      setOutputFormat(p.outputFormat);
      setConstraintsText(p.constraintsText);
      setSampleInput(p.sampleInput);
      setSampleOutput(p.sampleOutput);

      const [solRes, loadedTests] = await Promise.all([
        fetchGatedSolution(p.id),
        fetchProblemTestsAdmin(p.id),
      ]);
      setSolutionPython(solRes.solution?.solutionPython || '');
      setSolutionCpp(solRes.solution?.solutionCpp || '');
      setSolutionExplanation(solRes.solution?.solutionExplanation || '');
      setTests(loadedTests);
      showNotice('ok', `Đã mở bài ${p.themisCode} (${loadedTests.length} bộ test).`);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Không thể tải dữ liệu bài tập.');
    } finally {
      setBusyAction('');
    }
  };

  const handleGenerateSolutions = async () => {
    if (!title.trim() || !statement.trim()) {
      showNotice('err', 'Hãy nhập Tên bài và Đề bài trước khi sinh code mẫu.');
      return;
    }
    setBusyAction('gen_code');
    try {
      const res = await generateSolutionApi({
        themisCode: sanitizeThemisCode(themisCode),
        title,
        statement,
        inputFormat,
        outputFormat,
        constraintsText,
        sampleInput,
        sampleOutput,
        timeLimitMs,
      });
      setSolutionPython(res.solutionPython);
      setSolutionCpp(res.solutionCpp);
      setSolutionExplanation(res.solutionExplanation);
      const verNote =
        sampleInput.trim() && sampleOutput.trim()
          ? ` Kiểm thử trên ví dụ mẫu: C++ ${res.verification.cppVerified ? `ĐẠT (${res.verification.cppTimeMs}ms)` : 'cần kiểm tra'}, Python ${res.verification.pythonVerified ? `ĐẠT (${res.verification.pythonTimeMs}ms)` : 'cần kiểm tra'}.`
          : '';
      showNotice('ok', `Đã sinh code mẫu Python & C++ tối ưu ngắn gọn!${verNote}`);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Không thể sinh code mẫu.');
    } finally {
      setBusyAction('');
    }
  };

  const handleGenerateTests = async () => {
    if (!title.trim() || !statement.trim()) {
      showNotice('err', 'Hãy nhập Tên bài và Đề bài trước khi sinh bộ test.');
      return;
    }
    setBusyAction('gen_tests');
    try {
      const res = await generateTestsApi({
        problemId: editingProblemId || undefined,
        problem: {
          themisCode: sanitizeThemisCode(themisCode),
          title,
          statement,
          inputFormat,
          outputFormat,
          constraintsText,
          sampleInput,
          sampleOutput,
          timeLimitMs,
        },
        solutionCpp,
        solutionPython,
        count: testGenCount,
        maxScore,
      });
      setTests(res.tests);
      if (res.generatedSolutions) {
        if (!solutionCpp) setSolutionCpp(res.generatedSolutions.solutionCpp);
        if (!solutionPython) setSolutionPython(res.generatedSolutions.solutionPython);
        if (!solutionExplanation) setSolutionExplanation(res.generatedSolutions.solutionExplanation);
      }
      showNotice(
        'ok',
        `Đã tự động sinh và chạy kiểm chứng chính xác ${res.tests.length} bộ test chuẩn Themis (.INP / .OUT). Hãy bấm "Lưu bài tập" để lưu lên hệ thống.`
      );
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Lỗi khi tự động sinh bộ test.');
    } finally {
      setBusyAction('');
    }
  };

  const handleSaveProblem = async () => {
    if (!title.trim() || !statement.trim()) {
      showNotice('err', 'Tên bài và Nội dung đề bài không được để trống.');
      return;
    }
    setBusyAction('save_prob');
    try {
      const effectiveTests: TestCaseDoc[] =
        tests.length > 0
          ? tests
          : sampleInput.trim() && sampleOutput.trim()
          ? [
              {
                orderIndex: 1,
                inputData: sampleInput,
                expectedOutput: sampleOutput,
                isSample: true,
                weight: 1,
              },
            ]
          : [];

      const savedId = await saveAdminProblemFull({
        problemId: editingProblemId || undefined,
        themisCode: sanitizeThemisCode(themisCode),
        title,
        topicId,
        examId,
        difficulty,
        maxScore,
        timeLimitMs,
        memoryLimitMb: 256,
        statement,
        inputFormat,
        outputFormat,
        constraintsText,
        sampleInput,
        sampleOutput,
        solutionPython,
        solutionCpp,
        solutionExplanation,
        tests: effectiveTests,
      });
      setEditingProblemId(savedId);
      setTests(effectiveTests);
      await onRefreshAll();
      showNotice(
        'ok',
        `Đã lưu bài ${sanitizeThemisCode(themisCode)} kèm ${effectiveTests.length} bộ test và đồng bộ sang máy chấm Themis.`
      );
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Lỗi khi lưu bài tập.');
    } finally {
      setBusyAction('');
    }
  };

  const handleDeleteProblem = async (id: string, code: string) => {
    setBusyAction('delete');
    try {
      await deleteAdminProblem(id);
      if (editingProblemId === id) resetProblemForm();
      await onRefreshAll();
      showNotice('ok', `Đã xóa bài ${code}.`);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Lỗi khi xóa bài tập.');
    } finally {
      setBusyAction('');
    }
  };

  const handleExportCurrentProblemThemis = async () => {
    if (tests.length === 0) {
      showNotice('err', 'Bài này chưa có bộ test nào để xuất Themis.');
      return;
    }
    setBusyAction('export_zip');
    try {
      const code = sanitizeThemisCode(themisCode);
      const blob = await exportThemisTestsZipApi({
        items: [{ themisCode: code, tests }],
        archiveName: `Themis_${code}`,
      });
      downloadBlob(blob, `Themis_${code}.zip`);
      showNotice('ok', `Đã tải xuống bộ test chuẩn Themis (${code}/Test01..Test${String(tests.length).padStart(2, '0')}).`);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Lỗi xuất ZIP Themis.');
    } finally {
      setBusyAction('');
    }
  };

  const handleImportThemisZip = async (file: File) => {
    setBusyAction('import_zip');
    try {
      const res = await importThemisTestsZipApi(file);
      setTests(res.tests);
      if (res.tests[0] && !sampleInput.trim()) {
        setSampleInput(res.tests[0].inputData);
        setSampleOutput(res.tests[0].expectedOutput);
      }
      showNotice('ok', `Đã nhập ${res.tests.length} bộ test từ tệp ZIP Themis. Bấm "Lưu bài tập" để lưu.`);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Không thể đọc tệp ZIP Themis.');
    } finally {
      setBusyAction('');
    }
  };

  // --- Word & Web Exam Import Handlers ---
  const handleWordFileUpload = async (file: File) => {
    setBusyAction('parse_word');
    setWebSources([]);
    try {
      const res = await parseWordExamApi(file);
      setParsedBundle(res.bundle);
      showNotice(
        'ok',
        `Đã đọc tệp Word (${res.extractedLength} ký tự) và tách thành công ${res.bundle.problems.length} bài tập.`
      );
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Lỗi khi đọc tệp Word (.docx).');
    } finally {
      setBusyAction('');
    }
  };

  const handleWebExamSearch = async () => {
    if (!webQuery.trim()) return;
    setBusyAction('search_web');
    try {
      const res = await searchWebExamsApi(webQuery);
      setWebSources(res.sources);
      setParsedBundle(res.bundle);
      showNotice(
        'ok',
        `Đã tìm thấy đề thi THCS từ ${res.sources.length} nguồn web với ${res.bundle.problems.length} bài tập sẵn sàng nhập kho.`
      );
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Không thể tìm đề thi từ nguồn web.');
    } finally {
      setBusyAction('');
    }
  };

  const handleCommitParsedBundle = async () => {
    if (!parsedBundle || parsedBundle.problems.length === 0) return;
    setBusyAction('commit_bundle');
    try {
      setImportProgress('Đang tạo đề thi trong kho...');
      const createdExamId = await createAdminExam({
        title: parsedBundle.exam.title,
        sourceLabel: parsedBundle.exam.sourceLabel || 'Nhập từ Word / Web',
        sourceUrl: webSources[0]?.uri || '',
        year: parsedBundle.exam.year || 2026,
        gradeLevel: parsedBundle.exam.gradeLevel || 'THCS - Lớp 8/9',
        durationMinutes: parsedBundle.exam.durationMinutes || 120,
        totalPoints: parsedBundle.exam.totalPoints || 20,
        description: parsedBundle.exam.description || '',
      });

      const validTopicIds = new Set(topics.map((t) => t.id));
      for (let i = 0; i < parsedBundle.problems.length; i++) {
        const p = parsedBundle.problems[i];
        const code = sanitizeThemisCode(p.themisCode || `BAI${i + 1}`);
        const mappedTopic = validTopicIds.has(p.topicSlug)
          ? p.topicSlug
          : topics[0]?.id || '';
        const diff: DifficultyLevel =
          p.difficulty === 'trung_cap' || p.difficulty === 'nang_cao' ? p.difficulty : 'co_ban';

        let solPy = '';
        let solCpp = '';
        let solExp = '';
        let generatedTests: TestCaseDoc[] =
          p.sampleInput?.trim() && p.sampleOutput?.trim()
            ? [
                {
                  orderIndex: 1,
                  inputData: p.sampleInput,
                  expectedOutput: p.sampleOutput,
                  isSample: true,
                  weight: 1,
                },
              ]
            : [];

        if (autoGenAfterImport) {
          setImportProgress(
            `Bài ${i + 1}/${parsedBundle.problems.length} (${code}): Đang sinh code mẫu Python/C++ & bộ test chuẩn Themis...`
          );
          try {
            const solRes = await generateSolutionApi({
              themisCode: code,
              title: p.title,
              statement: p.statement,
              inputFormat: p.inputFormat,
              outputFormat: p.outputFormat,
              constraintsText: p.constraintsText,
              sampleInput: p.sampleInput,
              sampleOutput: p.sampleOutput,
              timeLimitMs: p.timeLimitMs || 1000,
            });
            solPy = solRes.solutionPython;
            solCpp = solRes.solutionCpp;
            solExp = solRes.solutionExplanation;

            const testRes = await generateTestsApi({
              problem: {
                themisCode: code,
                title: p.title,
                statement: p.statement,
                inputFormat: p.inputFormat,
                outputFormat: p.outputFormat,
                constraintsText: p.constraintsText,
                sampleInput: p.sampleInput,
                sampleOutput: p.sampleOutput,
                timeLimitMs: p.timeLimitMs || 1000,
              },
              solutionCpp: solCpp,
              solutionPython: solPy,
              count: 6,
              maxScore: p.maxScore || 6,
            });
            if (testRes.tests.length > 0) {
              generatedTests = testRes.tests;
            }
          } catch {
            // Keep sample test if AI generation fails on one problem
          }
        }

        await saveAdminProblemFull({
          themisCode: code,
          title: p.title,
          topicId: mappedTopic,
          examId: createdExamId,
          difficulty: diff,
          maxScore: p.maxScore || 6,
          timeLimitMs: p.timeLimitMs || 1000,
          memoryLimitMb: 256,
          statement: p.statement,
          inputFormat: p.inputFormat,
          outputFormat: p.outputFormat,
          constraintsText: p.constraintsText,
          sampleInput: p.sampleInput,
          sampleOutput: p.sampleOutput,
          solutionPython: solPy,
          solutionCpp: solCpp,
          solutionExplanation: solExp,
          tests: generatedTests,
        });
      }

      await onRefreshAll();
      setParsedBundle(null);
      setImportProgress('');
      showNotice(
        'ok',
        `Đã lưu đề thi "${parsedBundle.exam.title}" cùng ${parsedBundle.problems.length} bài tập vào kho đề thi!`
      );
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Lỗi khi lưu đề thi vào hệ thống.');
    } finally {
      setBusyAction('');
      setImportProgress('');
    }
  };

  // --- Themis Desktop Integration Handlers ---
  const handleExportExamTestsZip = async () => {
    const examProbs = problems.filter((p) => p.examId === themisExamId);
    if (examProbs.length === 0) {
      showNotice('err', 'Đề thi được chọn chưa có bài tập nào.');
      return;
    }
    setBusyAction('export_exam_tests');
    try {
      const items = [];
      for (const p of examProbs) {
        const t = await fetchProblemTestsAdmin(p.id);
        if (t.length > 0) {
          items.push({ themisCode: p.themisCode, tests: t });
        }
      }
      if (items.length === 0) {
        showNotice('err', 'Các bài trong đề này chưa có bộ test nào.');
        return;
      }
      const blob = await exportThemisTestsZipApi({
        items,
        archiveName: `Themis_Exam_${themisExamId}`,
      });
      downloadBlob(blob, `Themis_Exam_${themisExamId}.zip`);
      showNotice('ok', `Đã xuất trọn bộ Test chuẩn Themis cho ${items.length} bài thi.`);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Lỗi xuất bộ test đề thi.');
    } finally {
      setBusyAction('');
    }
  };

  const handleExportExamSubmissionsZip = async () => {
    const examProbs = new Set(problems.filter((p) => p.examId === themisExamId).map((p) => p.id));
    // Pick latest submission per (userId, problemId)
    const latestMap = new Map<string, SubmissionDoc>();
    for (const s of allSubmissions) {
      if (!examProbs.has(s.problemId) || s.language === 'themis_import') continue;
      const key = `${s.userId}_${s.problemId}`;
      if (!latestMap.has(key)) latestMap.set(key, s);
    }
    const payload = Array.from(latestMap.values()).map((s) => ({
      studentSlug: `${s.className || 'HS'}_${s.studentName}`,
      themisCode: s.themisCode,
      language: s.language,
      code: s.code,
    }));

    if (payload.length === 0) {
      showNotice('err', 'Chưa có bài nộp Python/C++ nào của học sinh cho đề thi này.');
      return;
    }
    setBusyAction('export_exam_subs');
    try {
      const blob = await exportThemisSubmissionsZipApi({
        submissions: payload,
        archiveName: `BaiLam_Themis_${themisExamId}`,
      });
      downloadBlob(blob, `BaiLam_Themis_${themisExamId}.zip`);
      showNotice('ok', `Đã xuất ${payload.length} tệp bài làm theo chuẩn thư mục Themis.`);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Lỗi xuất bài làm Themis.');
    } finally {
      setBusyAction('');
    }
  };

  const handleImportThemisScoresCsv = async () => {
    const lines = themisCsvText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) {
      showNotice('err', 'Hãy dán danh sách điểm từ Themis (mỗi dòng: email_hoặc_tên, mã_bài, điểm).');
      return;
    }
    setBusyAction('import_csv');
    let imported = 0;
    try {
      for (const line of lines) {
        const cols = line.split(/[,;\t]/).map((c) => c.trim());
        if (cols.length < 3) continue;
        const [studentKey, codeKey, scoreStr] = cols;
        const scoreVal = Number(scoreStr.replace(',', '.'));
        if (Number.isNaN(scoreVal)) continue;

        const student = users.find(
          (u) =>
            u.email.toLowerCase() === studentKey.toLowerCase() ||
            u.fullName.toLowerCase() === studentKey.toLowerCase()
        );
        const problem = problems.find(
          (p) => p.themisCode.toUpperCase() === codeKey.toUpperCase()
        );
        if (student && problem) {
          await recordThemisImportedScore({ student, problem, score: scoreVal });
          imported++;
        }
      }
      await onRefreshAll();
      setThemisCsvText('');
      showNotice(
        imported > 0 ? 'ok' : 'err',
        imported > 0
          ? `Đã đồng bộ thành công ${imported} đầu điểm từ Themis vào bảng xếp hạng.`
          : 'Không khớp được học sinh hoặc mã bài Themis nào. Hãy kiểm tra đúng email/họ tên và mã bài.'
      );
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Lỗi nhập điểm Themis.');
    } finally {
      setBusyAction('');
    }
  };

  const handleSyncAllTestsToJudge = async () => {
    setBusyAction('sync_all');
    try {
      const count = await syncAllAdminProblemsToJudge(problems);
      showNotice('ok', `Đã đồng bộ bộ test của ${count} bài tập lên máy chấm thực thi Python/C++.`);
    } catch (err) {
      showNotice('err', err instanceof Error ? err.message : 'Lỗi đồng bộ bộ test.');
    } finally {
      setBusyAction('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Admin Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1.5">
            Bảng điều khiển Giáo viên Quản trị
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Quản lý lớp học, Đề thi & Tích hợp Themis
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {(
            [
              ['students', `Duyệt học sinh (${pendingCount})`],
              ['problems', 'Bài tập · Code mẫu · Test'],
              ['import', 'Nhập Word (.docx) & Web'],
              ['themis', 'Tích hợp Themis'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setActiveTab(key);
                setNotice(null);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === key
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {notice && (
        <div
          className={`px-4 py-3 rounded-xl border text-sm flex items-center justify-between gap-4 ${
            notice.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          <span>{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-current opacity-70 hover:opacity-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* TAB 1: STUDENT APPROVAL */}
      {activeTab === 'students' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
            <div className="text-sm font-semibold text-slate-900">
              Danh sách học sinh đăng ký bằng Email ({studentUsers.length})
            </div>
            <button
              type="button"
              onClick={() => void onRefreshAll()}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Làm mới
            </button>
          </div>

          {studentUsers.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              Chưa có học sinh nào đăng ký bằng email. Khi học sinh đăng nhập Google Mail lần đầu,
              hồ sơ chờ duyệt sẽ xuất hiện ngay tại đây.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                    <th className="py-3 px-5">Họ và tên</th>
                    <th className="py-3 px-4">Email</th>
                    <th className="py-3 px-4">Lớp · Trường</th>
                    <th className="py-3 px-4">Trạng thái</th>
                    <th className="py-3 px-5 text-right">Phê duyệt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {studentUsers.map((st) => (
                    <tr key={st.uid} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-5 font-medium text-slate-900 whitespace-nowrap">
                        {st.fullName}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-600">{st.email}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                        {st.className || '—'} · {st.schoolName || 'THCS'}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-semibold whitespace-nowrap">
                        {st.status === 'approved' ? (
                          <span className="text-emerald-700">Đã duyệt</span>
                        ) : st.status === 'rejected' ? (
                          <span className="text-red-700">Đã từ chối</span>
                        ) : (
                          <span className="text-amber-700">Chờ duyệt</span>
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          {st.status !== 'approved' && (
                            <button
                              type="button"
                              disabled={studentBusyId === st.uid}
                              onClick={() => void handleStatusChange(st.uid, 'approved')}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 rounded-lg"
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                              Duyệt vào lớp
                            </button>
                          )}
                          {st.status !== 'rejected' && (
                            <button
                              type="button"
                              disabled={studentBusyId === st.uid}
                              onClick={() => void handleStatusChange(st.uid, 'rejected')}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-red-700 bg-white border border-red-200 hover:bg-red-50 disabled:opacity-60 rounded-lg"
                            >
                              <UserX className="w-3.5 h-3.5" />
                              {st.status === 'approved' ? 'Thu hồi' : 'Từ chối'}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PROBLEM MANAGER + AI CODE & AUTO TEST GENERATOR */}
      {activeTab === 'problems' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left sidebar list of existing problems */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-4 py-3.5 border-b border-slate-200 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">
                Kho bài tập ({problems.length})
              </span>
              <button
                type="button"
                onClick={resetProblemForm}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                Tạo bài mới
              </button>
            </div>

            <div className="divide-y divide-slate-100 max-h-[720px] overflow-y-auto">
              {problems.map((p) => (
                <div
                  key={p.id}
                  className={`px-4 py-3 flex items-center justify-between gap-2 transition-colors ${
                    editingProblemId === p.id ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => void loadProblemForEdit(p)}
                    className="flex-1 text-left min-w-0"
                  >
                    <p className="font-mono text-xs font-semibold text-slate-900">{p.themisCode}</p>
                    <p className="text-xs text-slate-600 truncate mt-0.5">{p.title}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5 tabular-nums">
                      {p.testCount} test · {p.maxScore} điểm
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteProblem(p.id, p.themisCode)}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded"
                    title="Xóa bài tập"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right editor form */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <h2 className="text-base font-bold text-slate-900">
                {editingProblemId ? `Chỉnh sửa bài: ${themisCode}` : 'Thêm bài tập mới'}
              </h2>
              <button
                type="button"
                disabled={busyAction !== ''}
                onClick={() => void handleSaveProblem()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg whitespace-nowrap"
              >
                <Save className="w-3.5 h-3.5" />
                {busyAction === 'save_prob' ? 'Đang lưu...' : 'Lưu bài tập & Đồng bộ Test'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Mã bài Themis (IN HOA)
                </label>
                <input
                  type="text"
                  value={themisCode}
                  onChange={(e) => setThemisCode(e.target.value.toUpperCase())}
                  placeholder="VD: CATGO"
                  className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">Tên bài toán</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="VD: Tìm số đẹp chia hết cho K"
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Chuyên đề</label>
                <select
                  value={topicId}
                  onChange={(e) => setTopicId(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                >
                  {topics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Thuộc đề thi</label>
                <select
                  value={examId}
                  onChange={(e) => setExamId(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                >
                  <option value="">Bài luyện tập chuyên đề</option>
                  {exams.map((ex) => (
                    <option key={ex.id} value={ex.id}>
                      {ex.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Mức độ</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                >
                  <option value="co_ban">Cơ bản</option>
                  <option value="trung_cap">Trung cấp</option>
                  <option value="nang_cao">Nâng cao</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Điểm</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    step={0.5}
                    value={maxScore}
                    onChange={(e) => setMaxScore(Number(e.target.value))}
                    className="w-full px-2.5 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">TL (ms)</label>
                  <input
                    type="number"
                    min={100}
                    max={10000}
                    step={100}
                    value={timeLimitMs}
                    onChange={(e) => setTimeLimitMs(Number(e.target.value))}
                    className="w-full px-2.5 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Nội dung đề bài</label>
              <textarea
                rows={4}
                value={statement}
                onChange={(e) => setStatement(e.target.value)}
                placeholder="Mô tả chi tiết yêu cầu bài toán..."
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Dữ liệu vào</label>
                <textarea
                  rows={2}
                  value={inputFormat}
                  onChange={(e) => setInputFormat(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Dữ liệu ra</label>
                <textarea
                  rows={2}
                  value={outputFormat}
                  onChange={(e) => setOutputFormat(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Ràng buộc</label>
                <textarea
                  rows={2}
                  value={constraintsText}
                  onChange={(e) => setConstraintsText(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Ví dụ Input ({sanitizeThemisCode(themisCode)}.INP)
                </label>
                <textarea
                  rows={3}
                  value={sampleInput}
                  onChange={(e) => setSampleInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Ví dụ Output ({sanitizeThemisCode(themisCode)}.OUT)
                </label>
                <textarea
                  rows={3}
                  value={sampleOutput}
                  onChange={(e) => setSampleOutput(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            {/* AI Reference Code Generator Section */}
            <div className="pt-5 border-t border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Code mẫu tối ưu (Chỉ mở cho học sinh sau khi nộp bài)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Lệnh ngắn gọn, dễ hiểu cho học sinh THCS, thuật toán tối ưu chống TLE.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={busyAction !== ''}
                  onClick={() => void handleGenerateSolutions()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 disabled:opacity-60 rounded-lg whitespace-nowrap"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  {busyAction === 'gen_code'
                    ? 'Đang sinh & kiểm chứng code...'
                    : 'Tự động sinh Code mẫu Python & C++'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Code mẫu C++ 17
                  </label>
                  <textarea
                    rows={8}
                    value={solutionCpp}
                    onChange={(e) => setSolutionCpp(e.target.value)}
                    spellCheck={false}
                    className="w-full px-3 py-2 text-xs font-mono bg-slate-950 text-slate-100 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Code mẫu Python 3
                  </label>
                  <textarea
                    rows={8}
                    value={solutionPython}
                    onChange={(e) => setSolutionPython(e.target.value)}
                    spellCheck={false}
                    className="w-full px-3 py-2 text-xs font-mono bg-slate-950 text-slate-100 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Hướng dẫn thuật toán chi tiết (1. Ý tưởng · 2. Các bước · 3. Minh họa · 4. Độ phức tạp & Lưu ý)
                </label>
                <textarea
                  rows={6}
                  value={solutionExplanation}
                  onChange={(e) => setSolutionExplanation(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg leading-relaxed"
                />
              </div>
            </div>

            {/* Auto Test Case Generator & Themis ZIP Section */}
            <div className="pt-5 border-t border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Bộ Test chấm bài chuẩn Themis ({tests.length} test)
                  </h3>
                  <p className="text-xs text-slate-500">
                    AI sinh dữ liệu biên & dữ liệu lớn, máy chủ chạy trực tiếp code mẫu để tạo tệp
                    .OUT chính xác 100%.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={testGenCount}
                    onChange={(e) => setTestGenCount(Number(e.target.value))}
                    className="px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                  >
                    <option value={5}>5 test</option>
                    <option value={8}>8 test</option>
                    <option value={10}>10 test</option>
                    <option value={12}>12 test</option>
                  </select>
                  <button
                    type="button"
                    disabled={busyAction !== ''}
                    onClick={() => void handleGenerateTests()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-60 rounded-lg whitespace-nowrap"
                  >
                    <FlaskConical className="w-3.5 h-3.5" />
                    {busyAction === 'gen_tests' ? 'Đang sinh & chạy test...' : 'Sinh Test tự động'}
                  </button>

                  <input
                    ref={themisZipInputRef}
                    type="file"
                    accept=".zip"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void handleImportThemisZip(f);
                      e.target.value = '';
                    }}
                  />
                  <button
                    type="button"
                    disabled={busyAction !== ''}
                    onClick={() => themisZipInputRef.current?.click()}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg whitespace-nowrap"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Nhập ZIP Themis
                  </button>
                  <button
                    type="button"
                    disabled={busyAction !== '' || tests.length === 0}
                    onClick={() => void handleExportCurrentProblemThemis()}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-50 rounded-lg whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Xuất ZIP Themis
                  </button>
                </div>
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto">
                {tests.map((tc, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-3 bg-slate-50 border border-slate-200 rounded-lg items-start"
                  >
                    <div className="sm:col-span-2 text-xs font-mono text-slate-700 pt-1">
                      Test{String(idx + 1).padStart(2, '0')}
                      <label className="flex items-center gap-1.5 mt-1 font-sans text-[11px] text-slate-500">
                        <input
                          type="checkbox"
                          checked={tc.isSample}
                          onChange={(e) => {
                            const next = [...tests];
                            next[idx] = { ...tc, isSample: e.target.checked };
                            setTests(next);
                          }}
                        />
                        Test mẫu
                      </label>
                    </div>
                    <div className="sm:col-span-5">
                      <textarea
                        rows={2}
                        value={tc.inputData}
                        onChange={(e) => {
                          const next = [...tests];
                          next[idx] = { ...tc, inputData: e.target.value };
                          setTests(next);
                        }}
                        placeholder="Input (.INP)"
                        className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-200 rounded"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <textarea
                        rows={2}
                        value={tc.expectedOutput}
                        onChange={(e) => {
                          const next = [...tests];
                          next[idx] = { ...tc, expectedOutput: e.target.value };
                          setTests(next);
                        }}
                        placeholder="Output (.OUT)"
                        className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-200 rounded"
                      />
                    </div>
                    <div className="sm:col-span-1 text-right">
                      <button
                        type="button"
                        onClick={() => setTests(tests.filter((_, i) => i !== idx))}
                        className="p-1 text-slate-400 hover:text-red-600"
                        title="Xóa test này"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setTests([
                    ...tests,
                    {
                      orderIndex: tests.length + 1,
                      inputData: '',
                      expectedOutput: '',
                      isSample: tests.length === 0,
                      weight: 1,
                    },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" />
                Thêm 1 bộ test thủ công
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: IMPORT EXAM FROM WORD (.DOCX) OR WEB SOURCES */}
      {activeTab === 'import' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Word Upload Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-slate-900 font-bold text-base mb-1.5">
                  <FileText className="w-4 h-4 text-blue-700" />
                  Đưa đề thi lên từ tệp Word (.docx)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-5">
                  Tải lên tệp đề thi HSG Tin học dạng Microsoft Word (`.docx`). Hệ thống tự động
                  bóc tách tiêu đề đề, các bài toán, tệp Themis `.INP/.OUT`, ví dụ mẫu và phân loại
                  chuyên đề.
                </p>
              </div>

              <div>
                <input
                  ref={wordFileRef}
                  type="file"
                  accept=".docx"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void handleWordFileUpload(f);
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  disabled={busyAction !== ''}
                  onClick={() => wordFileRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg whitespace-nowrap"
                >
                  <Upload className="w-4 h-4" />
                  {busyAction === 'parse_word'
                    ? 'Đang bóc tách đề từ tệp Word...'
                    : 'Chọn tệp Word (.docx) để bóc tách'}
                </button>
              </div>
            </div>

            {/* Web THCS Exam Search Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-slate-900 font-bold text-base mb-1.5">
                  <Globe className="w-4 h-4 text-blue-700" />
                  Tìm & Tạo kho đề thi THCS từ nguồn Web
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Tìm kiếm các đề thi chọn Học sinh giỏi Tin học cấp THCS (cấp Huyện, Tỉnh, Thành
                  phố) trên web và chuyển thành bộ bài tập chuẩn Themis.
                </p>

                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={webQuery}
                    onChange={(e) => setWebQuery(e.target.value)}
                    placeholder="Nhập tên đề thi cần tìm (VD: Đề thi HSG Tin học lớp 9 Nghệ An 2024)"
                    className="flex-1 px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                  />
                  <button
                    type="button"
                    disabled={busyAction !== ''}
                    onClick={() => void handleWebExamSearch()}
                    className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-60 rounded-lg whitespace-nowrap shrink-0"
                  >
                    {busyAction === 'search_web' ? 'Đang tìm...' : 'Tìm đề'}
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 text-[11px] text-slate-600">
                  {[
                    'Đề thi HSG Tin học lớp 9 Hà Nội',
                    'Đề thi HSG Tin học lớp 9 Nghệ An',
                    'Đề thi HSG Tin học lớp 9 TP HCM',
                  ].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setWebQuery(preset)}
                      className="underline hover:text-blue-700"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Grounded Web Sources */}
          {webSources.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs font-semibold text-slate-700 mb-2">
                Nguồn web đã tra cứu ({webSources.length})
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
                {webSources.map((src, i) =>
                  isSafeHttpUrl(src.uri) ? (
                    <a
                      key={i}
                      href={src.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                    >
                      {src.title}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : null
                )}
              </div>
            </div>
          )}

          {/* Parsed Bundle Preview & Commit */}
          {parsedBundle && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <p className="text-xs text-blue-700 font-medium">Xem trước đề thi vừa trích xuất</p>
                  <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                    {parsedBundle.exam.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {parsedBundle.exam.gradeLevel} · {parsedBundle.exam.durationMinutes} phút ·{' '}
                    {parsedBundle.exam.totalPoints} điểm · {parsedBundle.problems.length} bài tập
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                    <input
                      type="checkbox"
                      checked={autoGenAfterImport}
                      onChange={(e) => setAutoGenAfterImport(e.target.checked)}
                    />
                    Tự động sinh Code mẫu Python/C++ & 6 bộ Test cho từng bài
                  </label>
                  <button
                    type="button"
                    disabled={busyAction !== ''}
                    onClick={() => void handleCommitParsedBundle()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 rounded-lg whitespace-nowrap"
                  >
                    <Check className="w-4 h-4" />
                    {busyAction === 'commit_bundle' ? 'Đang nhập kho...' : 'Lưu vào Kho đề thi'}
                  </button>
                </div>
              </div>

              {importProgress && (
                <div className="p-3.5 text-xs font-medium text-blue-900 bg-blue-50 border border-blue-200 rounded-lg">
                  {importProgress}
                </div>
              )}

              <div className="space-y-4">
                {parsedBundle.problems.map((p, idx) => (
                  <div key={idx} className="p-4 border border-slate-200 rounded-lg space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-bold text-slate-900">
                        Bài {idx + 1} · {sanitizeThemisCode(p.themisCode)} — {p.title}
                      </span>
                      <span className="text-slate-500 font-mono">
                        {p.maxScore} điểm · {p.timeLimitMs}ms
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 whitespace-pre-line">{p.statement}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-[11px] font-mono">
                      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                        <span className="block text-slate-400 mb-1">Sample Input</span>
                        <pre className="whitespace-pre-wrap">{p.sampleInput}</pre>
                      </div>
                      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                        <span className="block text-slate-400 mb-1">Sample Output</span>
                        <pre className="whitespace-pre-wrap">{p.sampleOutput}</pre>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: THEMIS DESKTOP INTEGRATION */}
      {activeTab === 'themis' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div>
              <div className="flex items-center gap-2 text-base font-bold text-slate-900 mb-1">
                <FileArchive className="w-4 h-4 text-blue-700" />
                Xuất bộ Test & Bài làm cho Themis Desktop
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Xuất trọn bộ thư mục <code className="font-mono">&lt;MABAI&gt;/Test01/&lt;MABAI&gt;.INP/.OUT</code>{' '}
                và thư mục bài làm thí sinh <code className="font-mono">BaiLam_Themis/&lt;HocSinh&gt;/&lt;MABAI&gt;.cpp|.py</code>{' '}
                để mở và chấm trực tiếp trên phần mềm Themis (TS. Lê Minh Hoàng).
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Chọn đề thi cần xuất dữ liệu Themis
              </label>
              <select
                value={themisExamId}
                onChange={(e) => setThemisExamId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
              >
                {exams.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {ex.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={busyAction !== '' || !themisExamId}
                onClick={() => void handleExportExamTestsZip()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                {busyAction === 'export_exam_tests' ? 'Đang nén ZIP...' : 'Tải bộ Test Themis (.zip)'}
              </button>
              <button
                type="button"
                disabled={busyAction !== '' || !themisExamId}
                onClick={() => void handleExportExamSubmissionsZip()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-60 rounded-lg whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                {busyAction === 'export_exam_subs'
                  ? 'Đang xuất bài làm...'
                  : 'Tải bài nộp học sinh (.zip)'}
              </button>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <p className="text-xs text-slate-600 mb-2">
                Đồng bộ toàn bộ bộ test từ Firestore sang máy chấm thực thi trực tuyến (Python 3 &
                g++ 17):
              </p>
              <button
                type="button"
                disabled={busyAction !== ''}
                onClick={() => void handleSyncAllTestsToJudge()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                {busyAction === 'sync_all'
                  ? 'Đang đồng bộ...'
                  : 'Đồng bộ lại toàn bộ Test lên máy chấm'}
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                Nhập bảng điểm từ Themis Desktop vào Bảng xếp hạng
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Sau khi chấm trên Themis Desktop (hoặc thi trực tiếp tại phòng máy), dán dữ liệu
                điểm theo mẫu mỗi dòng <code className="font-mono">Email_hoặc_HọTên, MãBài, Điểm</code>{' '}
                để cập nhật đồng bộ lên bảng xếp hạng.
              </p>
            </div>

            <textarea
              rows={7}
              value={themisCsvText}
              onChange={(e) => setThemisCsvText(e.target.value)}
              placeholder={`Ví dụ:\nhocsinh1@gmail.com, TONGCHAN, 6.0\nNguyễn Minh Anh, CATGO, 7.0`}
              className="w-full px-3 py-2.5 text-xs font-mono bg-white border border-slate-300 rounded-lg"
            />

            <button
              type="button"
              disabled={busyAction !== ''}
              onClick={() => void handleImportThemisScoresCsv()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-60 rounded-lg"
            >
              <Upload className="w-3.5 h-3.5" />
              {busyAction === 'import_csv' ? 'Đang nhập điểm...' : 'Đồng bộ điểm vào Bảng xếp hạng'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
