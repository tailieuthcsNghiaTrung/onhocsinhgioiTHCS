/**
 * Security Rules Specification Verification Suite (Dirty Dozen)
 * Documents and verifies expected PERMISSION_DENIED outcomes for adversarial payloads.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  actor: { uid: string; email: string; email_verified: boolean; status?: string };
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED' | 'ALLOW';
}

export const DIRTY_DOZEN_TESTS: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Self-Admin Escalation on /users/{uid}',
    actor: { uid: 'stu1', email: 'stu1@gmail.com', email_verified: true },
    operation: 'create',
    path: '/users/stu1',
    payload: {
      uid: 'stu1',
      email: 'stu1@gmail.com',
      fullName: 'Nguyen Van A',
      className: '9A1',
      schoolName: 'THCS Nghia Trung',
      role: 'admin',
      status: 'approved',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Pending Student Self-Approval Update',
    actor: { uid: 'stu1', email: 'stu1@gmail.com', email_verified: true, status: 'pending' },
    operation: 'update',
    path: '/users/stu1',
    payload: { status: 'approved' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Shadow Field Injection on Profile Update',
    actor: { uid: 'stu1', email: 'stu1@gmail.com', email_verified: true, status: 'approved' },
    operation: 'update',
    path: '/users/stu1',
    payload: { fullName: 'Nguyen Van A', isSuperAdmin: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'PII Scraping of Another Student Profile',
    actor: { uid: 'stu1', email: 'stu1@gmail.com', email_verified: true, status: 'approved' },
    operation: 'get',
    path: '/users/stu2',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Unverified Email Admin Spoofing',
    actor: { uid: 'spoof', email: 'truongthcsnghiatrung2026@gmail.com', email_verified: false },
    operation: 'create',
    path: '/problems/p_spoof',
    payload: { themisCode: 'TEST', title: 'Spoof' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Pre-Submission Reference Solution Peek',
    actor: { uid: 'stu1', email: 'stu1@gmail.com', email_verified: true, status: 'approved' },
    operation: 'get',
    path: '/problems/TONGCHAN/solution/ref',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Unlock Solution Without Atomic Submission',
    actor: { uid: 'stu1', email: 'stu1@gmail.com', email_verified: true, status: 'approved' },
    operation: 'create',
    path: '/problems/TONGCHAN/unlocks/stu1',
    payload: { userId: 'stu1', problemId: 'TONGCHAN', submissionId: 'nonexistent_sub' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Hidden Test Case Read by Student',
    actor: { uid: 'stu1', email: 'stu1@gmail.com', email_verified: true, status: 'approved' },
    operation: 'get',
    path: '/problems/TONGCHAN/tests/t1',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Pending Student Submission Attempt',
    actor: { uid: 'stu_pending', email: 'p@gmail.com', email_verified: true, status: 'pending' },
    operation: 'create',
    path: '/submissions/sub_pending',
    payload: { userId: 'stu_pending', problemId: 'TONGCHAN', language: 'python', code: 'print(0)' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Submission Identity Spoofing',
    actor: { uid: 'stu1', email: 'stu1@gmail.com', email_verified: true, status: 'approved' },
    operation: 'create',
    path: '/submissions/sub_spoof',
    payload: { userId: 'stu2', problemId: 'TONGCHAN', language: 'python', code: 'print(0)' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Leaderboard Entry Forgery for Another Student',
    actor: { uid: 'stu1', email: 'stu1@gmail.com', email_verified: true, status: 'approved' },
    operation: 'create',
    path: '/leaderboardEntries/stu2_TONGCHAN',
    payload: { userId: 'stu2', problemId: 'TONGCHAN', bestScore: 10 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Invalid Path ID / Oversized String Poisoning',
    actor: { uid: 'stu1', email: 'stu1@gmail.com', email_verified: true, status: 'approved' },
    operation: 'create',
    path: '/submissions/invalid$id!with*bad#chars',
    payload: { userId: 'stu1', problemTitle: 'x'.repeat(500) },
    expected: 'PERMISSION_DENIED',
  },
];
