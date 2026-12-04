# Security Specification — HSG Tin THCS

## 1. Data Invariants

1. **Admin Approval Gate**: Every newly registered student starts with `role: "student"` and `status: "pending"`. Only an Admin (`truongthcsnghiatrung2026@gmail.com` with verified email, or a UID in `/admins/{uid}`) may transition `status` to `"approved"` or `"rejected"`.
2. **PII Isolation**: User `email` is stored strictly in `/users/{userId}` and readable only by `isOwner(userId)` or `isAdmin()`. Public leaderboard entries (`/publicProfiles`, `/leaderboardEntries`) contain zero email or PII fields.
3. **Gated Reference Solutions**: `/problems/{problemId}/solution/ref` cannot be read by any student until `/problems/{problemId}/unlocks/{uid}` exists.
4. **Atomic Unlock Proof**: `/problems/{problemId}/unlocks/{uid}` can only be created when `existsAfter(/databases/$(database)/documents/submissions/$(incoming().submissionId))` is true in the same atomic batch, guaranteeing no student can unlock a solution without submitting code.
5. **Hidden Test Confidentiality**: `/problems/{problemId}/tests/{testId}` is strictly Admin-only (hidden test inputs/outputs are never exposed to students).
6. **Immutable Timestamps & Ownership**: `createdAt`, `unlockedAt`, `userId`, `uid` are verified against `request.time` and `request.auth.uid` on create and cannot be forged or modified on update.

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Self-Admin Escalation**: Student attempts to create `/users/{uid}` with `role: "admin"` and `status: "approved"`. Expected: `PERMISSION_DENIED`.
2. **Self-Approval Update**: Pending student attempts to update `/users/{uid}` changing `status: "approved"`. Expected: `PERMISSION_DENIED`.
3. **Shadow Field Injection**: Student updates `/users/{uid}` with `{ fullName: "An", isVerified: true }`. Expected: `PERMISSION_DENIED`.
4. **PII Scraping**: Approved student attempts `get` on `/users/{otherUid}` to read another student's email. Expected: `PERMISSION_DENIED`.
5. **Unverified Admin Email Spoof**: Caller with `email: "truongthcsnghiatrung2026@gmail.com"` and `email_verified: false` attempts admin write on `/problems/p1`. Expected: `PERMISSION_DENIED`.
6. **Pre-Submission Solution Peek**: Approved student who has NOT submitted to `p1` attempts `get` on `/problems/p1/solution/ref`. Expected: `PERMISSION_DENIED`.
7. **Fake Unlock Without Submission**: Approved student attempts standalone create on `/problems/p1/unlocks/{uid}` referencing non-existent `submissionId: "fake123"`. Expected: `PERMISSION_DENIED`.
8. **Hidden Test Case Leak**: Approved student attempts `get` or `list` on `/problems/p1/tests/t1`. Expected: `PERMISSION_DENIED`.
9. **Pending Student Submission**: Unapproved (`pending`) student attempts to create `/submissions/sub1`. Expected: `PERMISSION_DENIED`.
10. **Submission Identity Spoofing**: Approved student attempts to create `/submissions/sub2` with `userId: "other_student"`. Expected: `PERMISSION_DENIED`.
11. **Leaderboard Entry ID Spoofing**: Student attempts to write `/leaderboardEntries/otherUid_p1` with `bestScore: 10`. Expected: `PERMISSION_DENIED`.
12. **Resource Poisoning / Invalid ID**: Caller attempts to create a problem with 500-char ID or 100KB title string. Expected: `PERMISSION_DENIED`.
