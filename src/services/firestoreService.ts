import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { ADMIN_EMAIL, db, handleFirestoreError, OperationType } from '../firebase';
import { SEED_EXAMS, SEED_PROBLEMS, SEED_TOPICS } from '../data/seedCatalog';
import { syncProblemTestsApi } from './api';
import type {
  CodeLanguage,
  DifficultyLevel,
  ExamDoc,
  JudgeResult,
  LeaderboardEntryDoc,
  ProblemDoc,
  SolutionDoc,
  SubmissionDoc,
  TestCaseDoc,
  TopicDoc,
  UserPrivate,
  UserStatus,
} from '../types';

export function sanitizeDocId(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 64);
  return cleaned || `doc_${Date.now()}`;
}

export function sanitizeThemisCode(raw: string): string {
  const cleaned = raw
    .toUpperCase()
    .replace(/[^A-Z0-9_]/g, '')
    .slice(0, 24);
  return cleaned || 'BAI1';
}

export async function getUserPrivateProfile(uid: string): Promise<UserPrivate | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    return snap.data() as UserPrivate;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function registerUserProfile(params: {
  uid: string;
  email: string;
  fullName: string;
  className: string;
  schoolName: string;
}): Promise<UserPrivate> {
  const isBootAdmin = params.email.toLowerCase() === ADMIN_EMAIL;
  const role = isBootAdmin ? 'admin' : 'student';
  const status: UserStatus = isBootAdmin ? 'approved' : 'pending';

  const cleanFullName = params.fullName.trim().slice(0, 100) || 'Học sinh';
  const cleanClass = params.className.trim().slice(0, 40);
  const cleanSchool = params.schoolName.trim().slice(0, 120);

  const batch = writeBatch(db);
  const userRef = doc(db, 'users', params.uid);
  const pubRef = doc(db, 'publicProfiles', params.uid);

  batch.set(userRef, {
    uid: params.uid,
    email: params.email,
    fullName: cleanFullName,
    className: cleanClass,
    schoolName: cleanSchool,
    role,
    status,
    createdAt: serverTimestamp(),
  });

  batch.set(pubRef, {
    uid: params.uid,
    fullName: cleanFullName,
    className: cleanClass,
    schoolName: cleanSchool,
    status,
    createdAt: serverTimestamp(),
  });

  if (isBootAdmin) {
    batch.set(doc(db, 'admins', params.uid), {
      uid: params.uid,
      grantedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `users/${params.uid}`);
  }

  return {
    uid: params.uid,
    email: params.email,
    fullName: cleanFullName,
    className: cleanClass,
    schoolName: cleanSchool,
    role,
    status,
  };
}

export async function updateStudentStatus(uid: string, status: UserStatus): Promise<void> {
  const batch = writeBatch(db);
  batch.update(doc(db, 'users', uid), { status });
  batch.update(doc(db, 'publicProfiles', uid), { status });
  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
  }
}

export async function seedInitialCatalogIfEmpty(): Promise<boolean> {
  try {
    const existingTopics = await getDocs(query(collection(db, 'topics'), where('isActive', '==', true)));
    if (!existingTopics.empty) return false;

    const batch1 = writeBatch(db);
    for (const t of SEED_TOPICS) {
      batch1.set(doc(db, 'topics', t.id), {
        slug: t.slug,
        title: t.title,
        level: t.level,
        description: t.description,
        sortOrder: t.sortOrder,
        isActive: true,
      });
    }
    for (const e of SEED_EXAMS) {
      batch1.set(doc(db, 'exams', e.id), {
        title: e.title,
        sourceLabel: e.sourceLabel,
        sourceUrl: e.sourceUrl,
        year: e.year,
        gradeLevel: e.gradeLevel,
        durationMinutes: e.durationMinutes,
        totalPoints: e.totalPoints,
        description: e.description,
        isPublished: true,
        createdAt: serverTimestamp(),
      });
    }
    await batch1.commit();

    // Write problems, locked solutions, and tests in clean batches
    for (const p of SEED_PROBLEMS) {
      await setDoc(doc(db, 'problems', p.id), {
        themisCode: p.themisCode,
        title: p.title,
        topicId: p.topicId,
        examId: p.examId,
        difficulty: p.difficulty,
        maxScore: p.maxScore,
        timeLimitMs: p.timeLimitMs,
        memoryLimitMb: p.memoryLimitMb,
        statement: p.statement,
        inputFormat: p.inputFormat,
        outputFormat: p.outputFormat,
        constraintsText: p.constraintsText,
        sampleInput: p.sampleInput,
        sampleOutput: p.sampleOutput,
        testCount: p.tests.length,
        isPublished: true,
        createdAt: serverTimestamp(),
      });

      const subBatch = writeBatch(db);
      subBatch.set(doc(db, 'problems', p.id, 'solution', 'ref'), {
        solutionPython: p.solutionPython,
        solutionCpp: p.solutionCpp,
        solutionExplanation: p.solutionExplanation,
        updatedAt: serverTimestamp(),
      });
      for (const tc of p.tests) {
        const testId = `test_${String(tc.orderIndex).padStart(2, '0')}`;
        subBatch.set(doc(db, 'problems', p.id, 'tests', testId), {
          orderIndex: tc.orderIndex,
          inputData: tc.inputData,
          expectedOutput: tc.expectedOutput,
          isSample: tc.isSample,
          weight: tc.weight,
        });
      }
      await subBatch.commit();
    }
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'topics/seed');
  }
}

export async function syncMissingSeedCatalog(): Promise<number> {
  try {
    const [existingTopicsSnap, existingProblemsSnap] = await Promise.all([
      getDocs(collection(db, 'topics')),
      getDocs(collection(db, 'problems')),
    ]);

    const existingTopicMap = new Map(
      existingTopicsSnap.docs.map((d) => [d.id, d.data() as { sortOrder?: number }])
    );
    const existingProblemIds = new Set(existingProblemsSnap.docs.map((d) => d.id));

    // 1. Create missing topics & sync sortOrder cleanly
    const topicBatch = writeBatch(db);
    let topicChanges = 0;
    for (const t of SEED_TOPICS) {
      const existing = existingTopicMap.get(t.id);
      if (!existing) {
        topicBatch.set(doc(db, 'topics', t.id), {
          slug: t.slug,
          title: t.title,
          level: t.level,
          description: t.description,
          sortOrder: t.sortOrder,
          isActive: true,
        });
        topicChanges++;
      } else if (existing.sortOrder !== t.sortOrder) {
        topicBatch.update(doc(db, 'topics', t.id), { sortOrder: t.sortOrder });
        topicChanges++;
      }
    }
    if (topicChanges > 0) {
      await topicBatch.commit();
    }

    // 2. Create any missing seeded problems (commit problem docs first so subcollection rules pass exists())
    const missingProblems = SEED_PROBLEMS.filter((p) => !existingProblemIds.has(p.id));
    if (missingProblems.length === 0) return 0;

    // Batch 1: Parent problem documents (max 400 per batch)
    const probBatch = writeBatch(db);
    for (const p of missingProblems) {
      probBatch.set(doc(db, 'problems', p.id), {
        themisCode: p.themisCode,
        title: p.title,
        topicId: p.topicId,
        examId: p.examId,
        difficulty: p.difficulty,
        maxScore: p.maxScore,
        timeLimitMs: p.timeLimitMs,
        memoryLimitMb: p.memoryLimitMb,
        statement: p.statement,
        inputFormat: p.inputFormat,
        outputFormat: p.outputFormat,
        constraintsText: p.constraintsText,
        sampleInput: p.sampleInput,
        sampleOutput: p.sampleOutput,
        testCount: p.tests.length,
        isPublished: true,
        createdAt: serverTimestamp(),
      });
    }
    await probBatch.commit();

    // Batch 2+: Gated solutions and test cases (chunked cleanly under Firestore 500-op limit)
    let subBatch = writeBatch(db);
    let opCount = 0;
    for (const p of missingProblems) {
      const neededOps = 1 + p.tests.length;
      if (opCount + neededOps > 420) {
        await subBatch.commit();
        subBatch = writeBatch(db);
        opCount = 0;
      }
      subBatch.set(doc(db, 'problems', p.id, 'solution', 'ref'), {
        solutionPython: p.solutionPython,
        solutionCpp: p.solutionCpp,
        solutionExplanation: p.solutionExplanation,
        updatedAt: serverTimestamp(),
      });
      opCount++;
      for (const tc of p.tests) {
        const testId = `test_${String(tc.orderIndex).padStart(2, '0')}`;
        subBatch.set(doc(db, 'problems', p.id, 'tests', testId), {
          orderIndex: tc.orderIndex,
          inputData: tc.inputData,
          expectedOutput: tc.expectedOutput,
          isSample: tc.isSample,
          weight: tc.weight,
        });
        opCount++;
      }
    }
    if (opCount > 0) {
      await subBatch.commit();
    }

    return missingProblems.length;
  } catch (err) {
    console.warn('Could not sync missing seed catalog:', err);
    return 0;
  }
}

export async function upgradeSeedAlgorithmGuidesIfNeeded(): Promise<void> {
  try {
    const batch = writeBatch(db);
    let dirty = 0;
    for (const p of SEED_PROBLEMS) {
      const solRef = doc(db, 'problems', p.id, 'solution', 'ref');
      const snap = await getDoc(solRef);
      if (!snap.exists()) continue;
      const existingExp = String(
        (snap.data() as { solutionExplanation?: string }).solutionExplanation || ''
      );
      if (!existingExp.includes('1. Ý tưởng thuật toán')) {
        batch.update(solRef, {
          solutionExplanation: p.solutionExplanation,
          updatedAt: serverTimestamp(),
        });
        dirty++;
      }
    }
    if (dirty > 0) {
      await batch.commit();
    }
  } catch (err) {
    console.warn('Could not batch-upgrade seeded guides:', err);
  }
}

export async function updateProblemSolutionOnly(
  problemId: string,
  solution: {
    solutionPython: string;
    solutionCpp: string;
    solutionExplanation: string;
  }
): Promise<void> {
  const solRef = doc(db, 'problems', problemId, 'solution', 'ref');
  try {
    await setDoc(solRef, {
      solutionPython: solution.solutionPython.slice(0, 20000),
      solutionCpp: solution.solutionCpp.slice(0, 20000),
      solutionExplanation: solution.solutionExplanation.slice(0, 6000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `problems/${problemId}/solution/ref`);
  }
}

export async function fetchAllTopics(): Promise<TopicDoc[]> {
  try {
    const snap = await getDocs(query(collection(db, 'topics'), where('isActive', '==', true)));
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<TopicDoc, 'id'>) }))
      .sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'topics');
  }
}

export async function fetchAllExams(isAdmin: boolean): Promise<ExamDoc[]> {
  try {
    const q = isAdmin
      ? collection(db, 'exams')
      : query(collection(db, 'exams'), where('isPublished', '==', true));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<ExamDoc, 'id'>) }))
      .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'exams');
  }
}

export async function fetchAllProblems(isAdmin: boolean): Promise<ProblemDoc[]> {
  try {
    const q = isAdmin
      ? collection(db, 'problems')
      : query(collection(db, 'problems'), where('isPublished', '==', true));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<ProblemDoc, 'id'>) }))
      .sort((a, b) => a.themisCode.localeCompare(b.themisCode));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'problems');
  }
}

export async function fetchAllUsersAdmin(): Promise<UserPrivate[]> {
  try {
    const snap = await getDocs(collection(db, 'users'));
    return snap.docs
      .map((d) => d.data() as UserPrivate)
      .sort((a, b) => {
        const order: Record<UserStatus, number> = { pending: 0, approved: 1, rejected: 2 };
        return (order[a.status] ?? 9) - (order[b.status] ?? 9) || a.fullName.localeCompare(b.fullName);
      });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'users');
  }
}

export async function fetchUserSubmissions(
  uid: string,
  isAdmin: boolean
): Promise<SubmissionDoc[]> {
  try {
    const q = isAdmin
      ? collection(db, 'submissions')
      : query(collection(db, 'submissions'), where('userId', '==', uid));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<SubmissionDoc, 'id'>) }))
      .sort((a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'submissions');
  }
}

export async function fetchAllLeaderboardEntries(): Promise<LeaderboardEntryDoc[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'leaderboardEntries'), where('maxScore', '>', 0))
    );
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<LeaderboardEntryDoc, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'leaderboardEntries');
  }
}

export async function checkProblemUnlocked(problemId: string, uid: string): Promise<boolean> {
  try {
    const snap = await getDoc(doc(db, 'problems', problemId, 'unlocks', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

/**
 * Fetches the gated reference solution. Firestore Security Rules strictly enforce
 * that non-admin users CANNOT read this doc unless they have submitted at least once.
 */
export async function fetchGatedSolution(
  problemId: string
): Promise<{ locked: boolean; solution: SolutionDoc | null }> {
  try {
    const snap = await getDoc(doc(db, 'problems', problemId, 'solution', 'ref'));
    if (!snap.exists()) return { locked: false, solution: null };
    const data = snap.data() as SolutionDoc;
    // Ensure seeded problems always display the complete 4-part algorithm guide immediately
    if (!data.solutionExplanation || !data.solutionExplanation.includes('1. Ý tưởng thuật toán')) {
      const seeded = SEED_PROBLEMS.find((p) => p.id === problemId);
      if (seeded) {
        return {
          locked: false,
          solution: {
            ...data,
            solutionExplanation: seeded.solutionExplanation,
          },
        };
      }
    }
    return { locked: false, solution: data };
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes('permission-denied') || msg.includes('Missing or insufficient permissions')) {
      return { locked: true, solution: null };
    }
    handleFirestoreError(error, OperationType.GET, `problems/${problemId}/solution/ref`);
  }
}

export async function fetchProblemTestsAdmin(problemId: string): Promise<TestCaseDoc[]> {
  try {
    const snap = await getDocs(collection(db, 'problems', problemId, 'tests'));
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<TestCaseDoc, 'id'>) }))
      .sort((a, b) => a.orderIndex - b.orderIndex);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `problems/${problemId}/tests`);
  }
}

export async function recordGradedSubmission(params: {
  user: UserPrivate;
  problem: ProblemDoc;
  language: 'python' | 'cpp';
  code: string;
  judgeResult: JudgeResult;
  existingBest?: LeaderboardEntryDoc | null;
}): Promise<SubmissionDoc> {
  const { user, problem, language, code, judgeResult, existingBest } = params;
  const submissionId = `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const batch = writeBatch(db);
  const subRef = doc(db, 'submissions', submissionId);
  const unlockRef = doc(db, 'problems', problem.id, 'unlocks', user.uid);

  const subPayload = {
    userId: user.uid,
    studentName: user.fullName.slice(0, 100),
    className: user.className.slice(0, 40),
    problemId: problem.id,
    problemTitle: problem.title.slice(0, 180),
    themisCode: problem.themisCode,
    topicId: problem.topicId || '',
    examId: problem.examId || '',
    language,
    code: code.slice(0, 65000),
    verdict: judgeResult.verdict,
    score: judgeResult.score,
    maxScore: problem.maxScore,
    passedTests: judgeResult.passedTests,
    totalTests: judgeResult.totalTests,
    maxTimeMs: judgeResult.maxTimeMs,
    compileError: (judgeResult.compileError || '').slice(0, 2500),
    createdAt: serverTimestamp(),
  };

  batch.set(subRef, subPayload);

  // Atomically unlock the reference solution for this student & problem
  batch.set(unlockRef, {
    userId: user.uid,
    problemId: problem.id,
    submissionId,
    unlockedAt: serverTimestamp(),
  });

  // Update leaderboard best entry if score improved (or tied with faster runtime, or first attempt)
  const shouldUpdateBest =
    !existingBest ||
    judgeResult.score > existingBest.bestScore ||
    (judgeResult.score === existingBest.bestScore &&
      judgeResult.maxTimeMs < existingBest.bestTimeMs);

  if (shouldUpdateBest) {
    const lbId = `${user.uid}_${problem.id}`;
    batch.set(doc(db, 'leaderboardEntries', lbId), {
      userId: user.uid,
      studentName: user.fullName.slice(0, 100),
      className: user.className.slice(0, 40),
      schoolName: user.schoolName.slice(0, 120),
      problemId: problem.id,
      themisCode: problem.themisCode,
      topicId: problem.topicId || '',
      examId: problem.examId || '',
      bestScore: judgeResult.score,
      maxScore: problem.maxScore,
      bestTimeMs: judgeResult.maxTimeMs,
      language,
      verdict: judgeResult.verdict,
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `submissions/${submissionId}`);
  }

  return {
    id: submissionId,
    ...subPayload,
    createdAt: null,
  };
}

export async function saveAdminProblemFull(params: {
  problemId?: string;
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
  solutionPython: string;
  solutionCpp: string;
  solutionExplanation: string;
  tests: TestCaseDoc[];
}): Promise<string> {
  const safeCode = sanitizeThemisCode(params.themisCode);
  const problemId = params.problemId
    ? sanitizeDocId(params.problemId)
    : sanitizeDocId(`${safeCode}_${Date.now().toString(36)}`);

  const probRef = doc(db, 'problems', problemId);
  const existingSnap = await getDoc(probRef);

  const probFields = {
    themisCode: safeCode,
    title: params.title.trim().slice(0, 180) || safeCode,
    topicId: params.topicId || '',
    examId: params.examId || '',
    difficulty: params.difficulty,
    maxScore: Math.max(1, Math.min(1000, Number(params.maxScore) || 10)),
    timeLimitMs: Math.max(100, Math.min(10000, Number(params.timeLimitMs) || 1000)),
    memoryLimitMb: Math.max(16, Math.min(2048, Number(params.memoryLimitMb) || 256)),
    statement: params.statement.trim().slice(0, 12000) || 'Đề bài đang cập nhật.',
    inputFormat: params.inputFormat.trim().slice(0, 2000),
    outputFormat: params.outputFormat.trim().slice(0, 2000),
    constraintsText: params.constraintsText.trim().slice(0, 2000),
    sampleInput: params.sampleInput.slice(0, 4000),
    sampleOutput: params.sampleOutput.slice(0, 4000),
    testCount: params.tests.length,
    isPublished: true,
  };

  try {
    if (existingSnap.exists()) {
      await updateDoc(probRef, probFields);
    } else {
      await setDoc(probRef, {
        ...probFields,
        createdAt: serverTimestamp(),
      });
    }

    // Save gated reference solution
    await setDoc(doc(db, 'problems', problemId, 'solution', 'ref'), {
      solutionPython: params.solutionPython.slice(0, 20000),
      solutionCpp: params.solutionCpp.slice(0, 20000),
      solutionExplanation: params.solutionExplanation.slice(0, 6000),
      updatedAt: serverTimestamp(),
    });

    // Replace tests in Firestore subcollection
    const oldTests = await getDocs(collection(db, 'problems', problemId, 'tests'));
    const batch = writeBatch(db);
    oldTests.docs.forEach((d) => batch.delete(d.ref));

    params.tests.slice(0, 200).forEach((tc, idx) => {
      const testDocId = `test_${String(idx + 1).padStart(2, '0')}`;
      batch.set(doc(db, 'problems', problemId, 'tests', testDocId), {
        orderIndex: idx + 1,
        inputData: tc.inputData.slice(0, 80000),
        expectedOutput: tc.expectedOutput.slice(0, 80000),
        isSample: Boolean(tc.isSample),
        weight: tc.weight > 0 ? tc.weight : 1,
      });
    });
    await batch.commit();

    // Sync to server Themis judge cache
    if (params.tests.length > 0) {
      await syncProblemTestsApi({
        problemId,
        themisCode: safeCode,
        timeLimitMs: probFields.timeLimitMs,
        maxScore: probFields.maxScore,
        tests: params.tests,
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `problems/${problemId}`);
  }

  return problemId;
}

export async function createAdminExam(params: {
  title: string;
  sourceLabel: string;
  sourceUrl: string;
  year: number;
  gradeLevel: string;
  durationMinutes: number;
  totalPoints: number;
  description: string;
}): Promise<string> {
  const examId = sanitizeDocId(`exam_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`);
  try {
    await setDoc(doc(db, 'exams', examId), {
      title: params.title.trim().slice(0, 180) || 'Đề thi HSG Tin học THCS',
      sourceLabel: params.sourceLabel.trim().slice(0, 160),
      sourceUrl: params.sourceUrl.trim().slice(0, 500),
      year: Number(params.year) || 2026,
      gradeLevel: params.gradeLevel.trim().slice(0, 80) || 'Lớp 8 – 9',
      durationMinutes: Math.max(10, Math.min(600, Number(params.durationMinutes) || 120)),
      totalPoints: Math.max(1, Math.min(1000, Number(params.totalPoints) || 20)),
      description: params.description.trim().slice(0, 1000),
      isPublished: true,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `exams/${examId}`);
  }
  return examId;
}

export async function deleteAdminProblem(problemId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'problems', problemId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `problems/${problemId}`);
  }
}

export async function recordThemisImportedScore(params: {
  student: UserPrivate;
  problem: ProblemDoc;
  score: number;
}): Promise<void> {
  const clampedScore = Math.max(0, Math.min(params.problem.maxScore, Number(params.score) || 0));
  const verdict =
    clampedScore >= params.problem.maxScore
      ? 'AC'
      : clampedScore > 0
      ? 'PARTIAL'
      : 'WA';
  const subId = `themis_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const lbId = `${params.student.uid}_${params.problem.id}`;
  const language: CodeLanguage = 'themis_import';

  const batch = writeBatch(db);
  batch.set(doc(db, 'submissions', subId), {
    userId: params.student.uid,
    studentName: params.student.fullName.slice(0, 100),
    className: params.student.className.slice(0, 40),
    problemId: params.problem.id,
    problemTitle: params.problem.title.slice(0, 180),
    themisCode: params.problem.themisCode,
    topicId: params.problem.topicId || '',
    examId: params.problem.examId || '',
    language,
    code: '// Điểm được nhập trực tiếp từ bảng chấm Themis Desktop bởi Quản trị viên',
    verdict,
    score: clampedScore,
    maxScore: params.problem.maxScore,
    passedTests: clampedScore >= params.problem.maxScore ? Math.max(1, params.problem.testCount) : 0,
    totalTests: Math.max(1, params.problem.testCount),
    maxTimeMs: 0,
    compileError: '',
    createdAt: serverTimestamp(),
  });

  batch.set(doc(db, 'leaderboardEntries', lbId), {
    userId: params.student.uid,
    studentName: params.student.fullName.slice(0, 100),
    className: params.student.className.slice(0, 40),
    schoolName: params.student.schoolName.slice(0, 120),
    problemId: params.problem.id,
    themisCode: params.problem.themisCode,
    topicId: params.problem.topicId || '',
    examId: params.problem.examId || '',
    bestScore: clampedScore,
    maxScore: params.problem.maxScore,
    bestTimeMs: 0,
    language,
    verdict,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `submissions/${subId}`);
  }
}

export async function syncAllAdminProblemsToJudge(problems: ProblemDoc[]): Promise<number> {
  let synced = 0;
  for (const p of problems) {
    try {
      const tests = await fetchProblemTestsAdmin(p.id);
      if (tests.length > 0) {
        await syncProblemTestsApi({
          problemId: p.id,
          themisCode: p.themisCode,
          timeLimitMs: p.timeLimitMs,
          maxScore: p.maxScore,
          tests,
        });
        synced++;
      }
    } catch {
      // continue syncing remaining problems
    }
  }
  return synced;
}
