import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { LogOut } from 'lucide-react';
import { ADMIN_EMAIL, auth, googleProvider } from './firebase';
import {
  fetchAllExams,
  fetchAllLeaderboardEntries,
  fetchAllProblems,
  fetchAllTopics,
  fetchAllUsersAdmin,
  fetchUserSubmissions,
  getUserPrivateProfile,
  registerUserProfile,
  seedInitialCatalogIfEmpty,
  syncAllAdminProblemsToJudge,
  syncMissingSeedCatalog,
  upgradeSeedAlgorithmGuidesIfNeeded,
} from './services/firestoreService';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthGate } from './components/AuthGate';
import { TopicExplorer } from './components/TopicExplorer';
import { TheoryHub } from './components/TheoryHub';
import { ProblemWorkspace } from './components/ProblemWorkspace';
import { ExamBank } from './components/ExamBank';
import { LeaderboardView } from './components/LeaderboardView';
import { AdminConsole } from './components/AdminConsole';
import type {
  ExamDoc,
  LeaderboardEntryDoc,
  ProblemDoc,
  SubmissionDoc,
  TopicDoc,
  UserPrivate,
} from './types';

type ActiveView = 'theory' | 'topics' | 'exams' | 'leaderboard' | 'admin' | 'problem';

function MainApp() {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [profile, setProfile] = useState<UserPrivate | null>(null);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState('');

  const [topics, setTopics] = useState<TopicDoc[]>([]);
  const [exams, setExams] = useState<ExamDoc[]>([]);
  const [problems, setProblems] = useState<ProblemDoc[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionDoc[]>([]);
  const [leaderboardEntries, setLeaderboardEntries] = useState<LeaderboardEntryDoc[]>([]);
  const [allUsers, setAllUsers] = useState<UserPrivate[]>([]);

  const [activeView, setActiveView] = useState<ActiveView>('topics');
  const [returnView, setReturnView] = useState<'theory' | 'topics' | 'exams'>('topics');
  const [theoryTopicId, setTheoryTopicId] = useState<string>('cau-lenh-if-then');
  const [theoryTab, setTheoryTab] = useState<'lesson' | 'exercises'>('lesson');
  const [selectedProblemId, setSelectedProblemId] = useState<string>('');
  const [lbInitialMode, setLbInitialMode] = useState<'overall' | 'topic' | 'exam'>('overall');
  const [lbInitialExamId, setLbInitialExamId] = useState<string>('');

  const loadWorkspaceData = useCallback(async (userProfile: UserPrivate) => {
    const isAdmin = userProfile.role === 'admin';
    setDataLoading(true);
    setDataError('');
    try {
      if (isAdmin) {
        const freshlySeeded = await seedInitialCatalogIfEmpty();
        if (!freshlySeeded) {
          await syncMissingSeedCatalog();
          await upgradeSeedAlgorithmGuidesIfNeeded();
        }
      }
      const [tList, eList, pList, sList, lbList, uList] = await Promise.all([
        fetchAllTopics(),
        fetchAllExams(isAdmin),
        fetchAllProblems(isAdmin),
        fetchUserSubmissions(userProfile.uid, isAdmin),
        fetchAllLeaderboardEntries(),
        isAdmin ? fetchAllUsersAdmin() : Promise.resolve([]),
      ]);
      setTopics(tList);
      setExams(eList);
      setProblems(pList);
      setSubmissions(sList);
      setLeaderboardEntries(lbList);
      setAllUsers(uList);

      if (isAdmin && pList.length > 0) {
        // Sync admin test suites to the server judge cache in background
        void syncAllAdminProblemsToJudge(pList);
      }
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Không thể tải dữ liệu học tập.');
    } finally {
      setDataLoading(false);
    }
  }, []);

  const loadUserProfile = useCallback(
    async (fbUser: User) => {
      try {
        let userProf = await getUserPrivateProfile(fbUser.uid);
        // Auto-initialize bootstrapped admin profile on first login
        if (!userProf && fbUser.email?.toLowerCase() === ADMIN_EMAIL && fbUser.emailVerified) {
          userProf = await registerUserProfile({
            uid: fbUser.uid,
            email: fbUser.email,
            fullName: fbUser.displayName || 'Giáo viên Quản trị',
            className: 'Ban bồi dưỡng HSG',
            schoolName: 'Trường THCS Nghĩa Trung',
          });
        }
        setProfile(userProf);
        if (userProf && (userProf.role === 'admin' || userProf.status === 'approved')) {
          await loadWorkspaceData(userProf);
        }
      } catch (err) {
        setAuthError(err instanceof Error ? err.message : 'Lỗi tải hồ sơ tài khoản.');
      }
    },
    [loadWorkspaceData]
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (fbUser) => {
      setFirebaseUser(fbUser);
      setAuthReady(true);
      if (fbUser) {
        void loadUserProfile(fbUser);
      } else {
        setProfile(null);
        setTopics([]);
        setExams([]);
        setProblems([]);
        setSubmissions([]);
        setLeaderboardEntries([]);
        setAllUsers([]);
      }
    });
    return () => unsub();
  }, [loadUserProfile]);

  const handleGoogleLogin = async () => {
    setAuthLoading(true);
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Không thể đăng nhập bằng Google.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError(msg);
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleCompleteRegistration = async (info: {
    fullName: string;
    className: string;
    schoolName: string;
  }) => {
    if (!firebaseUser || !firebaseUser.email) return;
    const created = await registerUserProfile({
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      fullName: info.fullName,
      className: info.className,
      schoolName: info.schoolName,
    });
    setProfile(created);
    if (created.role === 'admin' || created.status === 'approved') {
      await loadWorkspaceData(created);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setProfile(null);
    setActiveView('topics');
    setSelectedProblemId('');
  };

  const myBestByProblem = useMemo(() => {
    const map = new Map<string, LeaderboardEntryDoc>();
    if (!profile) return map;
    for (const entry of leaderboardEntries) {
      if (entry.userId === profile.uid) {
        map.set(entry.problemId, entry);
      }
    }
    return map;
  }, [leaderboardEntries, profile]);

  const mySubmissions = useMemo(() => {
    if (!profile) return [];
    return submissions.filter((s) => s.userId === profile.uid);
  }, [submissions, profile]);

  const activeProblem = useMemo(
    () => problems.find((p) => p.id === selectedProblemId) || null,
    [problems, selectedProblemId]
  );

  const pendingStudentCount = useMemo(
    () => allUsers.filter((u) => u.role === 'student' && u.status === 'pending').length,
    [allUsers]
  );

  if (!authReady) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm text-slate-500">
        Đang khởi tạo hệ thống HSG Tin THCS...
      </div>
    );
  }

  // Gate unauthenticated, unregistered, or pending/rejected students
  if (
    !firebaseUser ||
    !profile ||
    (profile.role !== 'admin' && profile.status !== 'approved')
  ) {
    return (
      <AuthGate
        firebaseUser={firebaseUser}
        profile={profile}
        authLoading={authLoading}
        authError={authError}
        onGoogleLogin={handleGoogleLogin}
        onCompleteRegistration={handleCompleteRegistration}
        onRefreshStatus={async () => {
          if (firebaseUser) await loadUserProfile(firebaseUser);
        }}
        onLogout={handleLogout}
      />
    );
  }

  const isAdmin = profile.role === 'admin';
  const topicNameMap = new Map(topics.map((t) => [t.id, t.title]));
  const examNameMap = new Map(exams.map((e) => [e.id, e.title]));

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element brand wordmark */}
          <button
            type="button"
            onClick={() => {
              setActiveView('topics');
              setSelectedProblemId('');
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            HSG Tin THCS
          </button>

          {/* Zone 2: 4-5 clean single-line navigation links */}
          <nav className="flex items-center gap-6 text-sm font-medium overflow-x-auto">
            <button
              type="button"
              onClick={() => {
                setTheoryTab('lesson');
                setActiveView('theory');
                setSelectedProblemId('');
              }}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'theory' || (activeView === 'problem' && returnView === 'theory')
                  ? 'border-blue-700 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Lý thuyết
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveView('topics');
                setSelectedProblemId('');
              }}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'topics' || (activeView === 'problem' && returnView === 'topics')
                  ? 'border-blue-700 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Chuyên đề
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveView('exams');
                setSelectedProblemId('');
              }}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'exams'
                  ? 'border-blue-700 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Kho đề thi
            </button>
            <button
              type="button"
              onClick={() => {
                setLbInitialMode('overall');
                setActiveView('leaderboard');
                setSelectedProblemId('');
              }}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'leaderboard'
                  ? 'border-blue-700 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Xếp hạng
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  setActiveView('admin');
                  setSelectedProblemId('');
                }}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  activeView === 'admin'
                    ? 'border-blue-700 text-slate-900'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {pendingStudentCount > 0 ? `Quản trị (${pendingStudentCount})` : 'Quản trị'}
              </button>
            )}
          </nav>

          {/* Zone 3: Single primary account/logout action */}
          <button
            type="button"
            onClick={() => void handleLogout()}
            title={`${profile.fullName} (${profile.email}) — Bấm để đăng xuất`}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span className="hidden sm:inline max-w-[140px] truncate">{profile.fullName}</span>
            <LogOut className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 py-8">
        {dataError && (
          <div className="mb-6 p-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl">
            {dataError}
          </div>
        )}

        {dataLoading && problems.length === 0 ? (
          <div className="py-16 text-center text-sm text-slate-500">
            Đang tải dữ liệu chuyên đề, kho đề thi và bảng xếp hạng...
          </div>
        ) : activeView === 'problem' && activeProblem ? (
          <ProblemWorkspace
            problem={activeProblem}
            user={profile}
            topicName={topicNameMap.get(activeProblem.topicId) || 'Chuyên đề tổng hợp'}
            examName={examNameMap.get(activeProblem.examId) || ''}
            mySubmissions={mySubmissions}
            existingBest={myBestByProblem.get(activeProblem.id) || null}
            onBack={() => {
              setActiveView(returnView);
              setSelectedProblemId('');
            }}
            onSubmissionRecorded={async () => {
              await loadWorkspaceData(profile);
            }}
          />
        ) : activeView === 'theory' ? (
          <TheoryHub
            key={`${theoryTopicId}_${theoryTab}`}
            problems={problems}
            myBestByProblem={myBestByProblem}
            initialTopicId={theoryTopicId}
            initialTab={theoryTab}
            onSelectProblem={(p) => {
              setTheoryTopicId(p.topicId || theoryTopicId);
              setTheoryTab('exercises');
              setReturnView('theory');
              setSelectedProblemId(p.id);
              setActiveView('problem');
            }}
          />
        ) : activeView === 'exams' ? (
          <ExamBank
            exams={exams}
            problems={problems}
            myBestByProblem={myBestByProblem}
            onSelectProblem={(p) => {
              setReturnView('exams');
              setSelectedProblemId(p.id);
              setActiveView('problem');
            }}
            onViewExamLeaderboard={(examId) => {
              setLbInitialMode('exam');
              setLbInitialExamId(examId);
              setActiveView('leaderboard');
            }}
          />
        ) : activeView === 'leaderboard' ? (
          <LeaderboardView
            key={`${lbInitialMode}_${lbInitialExamId}`}
            topics={topics}
            exams={exams}
            problems={problems}
            entries={leaderboardEntries}
            currentUserId={profile.uid}
            initialMode={lbInitialMode}
            initialExamId={lbInitialExamId}
          />
        ) : activeView === 'admin' && isAdmin ? (
          <AdminConsole
            users={allUsers}
            topics={topics}
            exams={exams}
            problems={problems}
            allSubmissions={submissions}
            onRefreshAll={async () => {
              await loadWorkspaceData(profile);
            }}
          />
        ) : (
          <TopicExplorer
            topics={topics}
            problems={problems}
            myBestByProblem={myBestByProblem}
            onSelectProblem={(p) => {
              setReturnView('topics');
              setSelectedProblemId(p.id);
              setActiveView('problem');
            }}
            onOpenTheory={(topicId) => {
              setTheoryTopicId(topicId);
              setTheoryTab('lesson');
              setActiveView('theory');
            }}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 px-5 sm:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>HSG Tin THCS · Nền tảng ôn luyện Python 3 & C++ 17 chuẩn Themis</span>
          <span>
            {profile.fullName} · {isAdmin ? 'Giáo viên Quản trị' : `${profile.className} · ${profile.schoolName}`}
          </span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MainApp />
    </ErrorBoundary>
  );
}
