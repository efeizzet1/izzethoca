# Security Specification — İzzet Hoca

## 1. Data Invariants
1. User profiles (`/users/{userId}`) are strictly private to their owner (`request.auth.uid == userId`). No user can read, list, create, or modify another user's profile.
2. Per-unit progress (`/users/{userId}/progress/{unitKey}`) belongs strictly to the parent user (`userId`). The `uid` field must match `request.auth.uid`, and `list` queries enforce `resource.data.uid == request.auth.uid`.
3. Public open-access resources (`/customExams/{examId}` and `/customWorksheets/{worksheetId}`) are readable without authentication (`allow get, list: if true;`), but writable ONLY by the verified bootstrapped admin (`izzettinefe7@gmail.com` with `email_verified == true`).
4. All document IDs are validated against `^[a-zA-Z0-9_\-]+$` with length ≤ 128 on single-document operations (`get`, `create`, `update`, `delete`).
5. Timestamps (`createdAt`, `updatedAt`) strictly enforce `request.time`.

## 2. Adversarial Payloads ("Dirty Dozen")
1. Reading `/users/otherUserId` as signed-in student A → `PERMISSION_DENIED`.
2. Creating `/users/userA` with `uid: "userB"` (identity spoofing) → `PERMISSION_DENIED`.
3. Creating `/users/userA` with extra shadow field `isAdmin: true` → `PERMISSION_DENIED`.
4. Updating `/users/userA` with `selectedGrade: 99` (out-of-range grade) → `PERMISSION_DENIED`.
5. Updating `/users/userA` changing immutable `createdAt` → `PERMISSION_DENIED`.
6. Writing `/users/userA/progress/invalid$id` (ID poisoning) → `PERMISSION_DENIED`.
7. Creating progress with `bestScore: 500` (out of 0..100 bounds) → `PERMISSION_DENIED`.
8. Non-admin creating `/customExams/exam1` → `PERMISSION_DENIED`.
9. Spoofed admin email with `email_verified: false` creating `/customExams/exam1` → `PERMISSION_DENIED`.
10. Admin creating `/customExams/exam1` with `questionPrompt` length > 1000 → `PERMISSION_DENIED`.
11. Admin updating `/customExams/exam1` altering `authorUid` → `PERMISSION_DENIED`.
12. Listing `/users` collection without owner scope → `PERMISSION_DENIED`.
