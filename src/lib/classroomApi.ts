import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { safePublicLabel } from './userDisplay';
import type {
  AppView,
  AssignmentSubmission,
  ClassAssignment,
  ClassEnrollment,
  ClassMaterial,
  ClassMember,
  Classroom,
  GradeLevel,
  JoinCodeEntry,
  LeaderboardEntry,
  SchoolStage,
  SubmissionStatus,
  TrackLang,
} from '../types';

const toIso = (val: unknown): string | undefined => {
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'string') return val;
  return undefined;
};

const generateJoinCode = (): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
};

const makeId = (prefix: string): string => {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
};

// =========================================================================
// Leaderboards (public, strictly non-PII)
// =========================================================================
export type LeaderboardSortField =
  | 'xp'
  | 'primaryXp'
  | 'middleXp'
  | 'highXp'
  | 'cefrXp'
  | 'englishXp'
  | 'germanXp';

function getLeaderboardFieldScore(entry: LeaderboardEntry, field: LeaderboardSortField): number {
  switch (field) {
    case 'primaryXp':
      return entry.primaryXp ?? 0;
    case 'middleXp':
      return entry.middleXp ?? 0;
    case 'highXp':
      return entry.highXp ?? 0;
    case 'cefrXp':
      return entry.cefrXp ?? 0;
    case 'englishXp':
      return entry.englishXp ?? 0;
    case 'germanXp':
      return entry.germanXp ?? 0;
    default:
      return entry.xp ?? 0;
  }
}

export async function fetchLeaderboard(options?: {
  orderByField?: LeaderboardSortField;
  grade?: GradeLevel;
  schoolStage?: SchoolStage;
  maxResults?: number;
}): Promise<LeaderboardEntry[]> {
  const orderField = options?.orderByField || 'xp';
  const maxResults = Math.min(50, Math.max(1, options?.maxResults || 30));

  try {
    const q = query(
      collection(db, 'leaderboard'),
      where(orderField, '>', 0),
      orderBy(orderField, 'desc'),
      limit(50)
    );
    const snap = await getDocs(q);
    let items: LeaderboardEntry[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      items.push({
        uid: String(d.uid || docSnap.id),
        displayName: safePublicLabel(
          String(d.displayName || ''),
          d.role === 'teacher' ? 'Öğretmen' : d.role === 'member' ? 'Üye' : 'Öğrenci'
        ),
        role: d.role === 'teacher' ? 'teacher' : 'student',
        schoolStage: (d.schoolStage as SchoolStage) || 'middle',
        selectedGrade: (d.selectedGrade as GradeLevel) || 5,
        xp: typeof d.xp === 'number' ? d.xp : 0,
        primaryXp: typeof d.primaryXp === 'number' ? d.primaryXp : 0,
        middleXp: typeof d.middleXp === 'number' ? d.middleXp : 0,
        highXp: typeof d.highXp === 'number' ? d.highXp : 0,
        cefrXp: typeof d.cefrXp === 'number' ? d.cefrXp : 0,
        englishXp: typeof d.englishXp === 'number' ? d.englishXp : 0,
        germanXp: typeof d.germanXp === 'number' ? d.germanXp : 0,
        streakDays: typeof d.streakDays === 'number' ? d.streakDays : 0,
        completedNodesCount: typeof d.completedNodesCount === 'number' ? d.completedNodesCount : 0,
        vocabMasteredCount: typeof d.vocabMasteredCount === 'number' ? d.vocabMasteredCount : 0,
        updatedAt: toIso(d.updatedAt),
      });
    });

    items = items.filter((e) => e.xp > 0 && getLeaderboardFieldScore(e, orderField) > 0);
    if (options?.grade !== undefined) {
      items = items.filter((e) => e.selectedGrade === options.grade);
    }
    if (options?.schoolStage !== undefined) {
      items = items.filter((e) => e.schoolStage === options.schoolStage);
    }
    return items.slice(0, maxResults);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'leaderboard');
    return [];
  }
}

// =========================================================================
// Teacher Classrooms
// =========================================================================
export async function createClass(input: {
  teacherUid: string;
  teacherName: string;
  name: string;
  gradeLevel: GradeLevel;
  schoolStage: SchoolStage;
  language: TrackLang | 'both';
  description: string;
}): Promise<Classroom> {
  const classId = makeId('cls');
  const joinCode = generateJoinCode();

  const classPayload = {
    id: classId,
    teacherUid: input.teacherUid,
    teacherName: input.teacherName.slice(0, 80),
    name: input.name.trim().slice(0, 80),
    gradeLevel: input.gradeLevel,
    schoolStage: input.schoolStage,
    language: input.language,
    joinCode,
    description: input.description.trim().slice(0, 300),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const joinPayload = {
    code: joinCode,
    classId,
    className: classPayload.name,
    teacherUid: input.teacherUid,
    teacherName: classPayload.teacherName,
    gradeLevel: input.gradeLevel,
    schoolStage: input.schoolStage,
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'classes', classId), classPayload);
    await setDoc(doc(db, 'joinCodes', joinCode), joinPayload);
    return {
      ...classPayload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `classes/${classId}`);
    throw error;
  }
}

export async function fetchTeacherClasses(teacherUid: string): Promise<Classroom[]> {
  try {
    const q = query(
      collection(db, 'classes'),
      where('teacherUid', '==', teacherUid),
      limit(40)
    );
    const snap = await getDocs(q);
    const items: Classroom[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      items.push({
        id: docSnap.id,
        teacherUid: String(d.teacherUid),
        teacherName: String(d.teacherName || 'Öğretmen'),
        name: String(d.name),
        gradeLevel: (d.gradeLevel as GradeLevel) || 5,
        schoolStage: (d.schoolStage as SchoolStage) || 'middle',
        language: (d.language as TrackLang | 'both') || 'both',
        joinCode: String(d.joinCode),
        description: String(d.description || ''),
        createdAt: toIso(d.createdAt),
        updatedAt: toIso(d.updatedAt),
      });
    });
    return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'classes');
    return [];
  }
}

export async function deleteClass(classId: string, joinCode: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'joinCodes', joinCode)).catch(() => undefined);
    await deleteDoc(doc(db, 'classes', classId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `classes/${classId}`);
    throw error;
  }
}

// =========================================================================
// Student Enrollment via Exact Join Code
// =========================================================================
export async function joinClassByCode(input: {
  code: string;
  studentUid: string;
  studentName: string;
  studentGrade: GradeLevel;
  studentXp: number;
}): Promise<JoinCodeEntry> {
  const normalized = input.code.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (normalized.length < 6 || normalized.length > 12) {
    throw new Error('Geçersiz sınıf kodu. Lütfen 6 haneli kodu kontrol edin.');
  }

  const codeRef = doc(db, 'joinCodes', normalized);
  let snap;
  try {
    snap = await getDoc(codeRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `joinCodes/${normalized}`);
    throw error;
  }

  if (!snap.exists()) {
    throw new Error('Bu kodla eşleşen bir sınıf bulunamadı.');
  }

  const data = snap.data();
  const entry: JoinCodeEntry = {
    code: String(data.code),
    classId: String(data.classId),
    className: String(data.className),
    teacherUid: String(data.teacherUid),
    teacherName: String(data.teacherName),
    gradeLevel: (data.gradeLevel as GradeLevel) || 5,
    schoolStage: (data.schoolStage as SchoolStage) || 'middle',
    createdAt: toIso(data.createdAt),
  };

  try {
    await setDoc(doc(db, 'classes', entry.classId, 'members', input.studentUid), {
      uid: input.studentUid,
      classId: entry.classId,
      joinCode: normalized,
      displayName: safePublicLabel(input.studentName, 'Öğrenci').slice(0, 80),
      gradeLevel: input.studentGrade,
      xp: Math.max(0, Math.round(input.studentXp)),
      completedAssignments: 0,
      joinedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    await setDoc(doc(db, 'users', input.studentUid, 'enrollments', entry.classId), {
      classId: entry.classId,
      uid: input.studentUid,
      className: entry.className,
      teacherName: entry.teacherName,
      joinCode: normalized,
      gradeLevel: entry.gradeLevel,
      schoolStage: entry.schoolStage,
      enrolledAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `classes/${entry.classId}/members/${input.studentUid}`);
    throw error;
  }

  return entry;
}

export async function leaveClass(studentUid: string, classId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'classes', classId, 'members', studentUid));
    await deleteDoc(doc(db, 'users', studentUid, 'enrollments', classId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `users/${studentUid}/enrollments/${classId}`);
    throw error;
  }
}

export async function fetchStudentEnrollments(studentUid: string): Promise<ClassEnrollment[]> {
  try {
    const snap = await getDocs(collection(db, 'users', studentUid, 'enrollments'));
    const items: ClassEnrollment[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      items.push({
        classId: String(d.classId || docSnap.id),
        uid: String(d.uid || studentUid),
        className: String(d.className),
        teacherName: String(d.teacherName || 'Öğretmen'),
        joinCode: String(d.joinCode),
        gradeLevel: (d.gradeLevel as GradeLevel) || 5,
        schoolStage: (d.schoolStage as SchoolStage) || 'middle',
        enrolledAt: toIso(d.enrolledAt),
      });
    });
    return items;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `users/${studentUid}/enrollments`);
    return [];
  }
}

export async function fetchClassMembers(classId: string): Promise<ClassMember[]> {
  try {
    const q = query(collection(db, 'classes', classId, 'members'), limit(100));
    const snap = await getDocs(q);
    const items: ClassMember[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      items.push({
        uid: String(d.uid || docSnap.id),
        classId: String(d.classId || classId),
        joinCode: String(d.joinCode || ''),
        displayName: safePublicLabel(String(d.displayName || ''), 'Öğrenci'),
        gradeLevel: (d.gradeLevel as GradeLevel) || 5,
        xp: typeof d.xp === 'number' ? d.xp : 0,
        completedAssignments: typeof d.completedAssignments === 'number' ? d.completedAssignments : 0,
        joinedAt: toIso(d.joinedAt),
        updatedAt: toIso(d.updatedAt),
      });
    });
    return items.sort((a, b) => b.xp - a.xp);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `classes/${classId}/members`);
    return [];
  }
}

// =========================================================================
// Classroom Materials
// =========================================================================
export async function createMaterial(input: {
  classId: string;
  teacherUid: string;
  title: string;
  content: string;
  category: ClassMaterial['category'];
  linkUrl?: string;
  targetView?: AppView;
  targetGrade?: GradeLevel;
  targetUnitKey?: string;
}): Promise<ClassMaterial> {
  const id = makeId('mat');
  const payload: Record<string, unknown> = {
    id,
    classId: input.classId,
    teacherUid: input.teacherUid,
    title: input.title.trim().slice(0, 140),
    content: input.content.trim().slice(0, 2000),
    category: input.category,
    createdAt: serverTimestamp(),
  };
  if (input.linkUrl?.trim()) payload.linkUrl = input.linkUrl.trim().slice(0, 500);
  if (input.targetView) payload.targetView = input.targetView;
  if (input.targetGrade) payload.targetGrade = input.targetGrade;
  if (input.targetUnitKey) payload.targetUnitKey = input.targetUnitKey;

  try {
    await setDoc(doc(db, 'classes', input.classId, 'materials', id), payload);
    return {
      id,
      classId: input.classId,
      teacherUid: input.teacherUid,
      title: input.title.trim(),
      content: input.content.trim(),
      category: input.category,
      linkUrl: input.linkUrl?.trim(),
      targetView: input.targetView,
      targetGrade: input.targetGrade,
      targetUnitKey: input.targetUnitKey,
      createdAt: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `classes/${input.classId}/materials/${id}`);
    throw error;
  }
}

export async function deleteMaterial(classId: string, materialId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'classes', classId, 'materials', materialId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `classes/${classId}/materials/${materialId}`);
    throw error;
  }
}

export async function fetchClassMaterials(classId: string): Promise<ClassMaterial[]> {
  try {
    const q = query(collection(db, 'classes', classId, 'materials'), limit(60));
    const snap = await getDocs(q);
    const items: ClassMaterial[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      items.push({
        id: docSnap.id,
        classId: String(d.classId || classId),
        teacherUid: String(d.teacherUid),
        title: String(d.title),
        content: String(d.content || ''),
        category: (d.category as ClassMaterial['category']) || 'reading',
        linkUrl: typeof d.linkUrl === 'string' ? d.linkUrl : undefined,
        targetView: typeof d.targetView === 'string' ? (d.targetView as AppView) : undefined,
        targetGrade: typeof d.targetGrade === 'number' ? (d.targetGrade as GradeLevel) : undefined,
        targetUnitKey: typeof d.targetUnitKey === 'string' ? d.targetUnitKey : undefined,
        createdAt: toIso(d.createdAt),
      });
    });
    return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `classes/${classId}/materials`);
    return [];
  }
}

// =========================================================================
// Classroom Assignments & Submissions
// =========================================================================
export async function createAssignment(input: {
  classId: string;
  teacherUid: string;
  title: string;
  instructions: string;
  targetType: ClassAssignment['targetType'];
  targetView: AppView;
  targetGrade?: GradeLevel;
  targetUnitKey?: string;
  targetLang?: TrackLang;
  dueDate: string;
  xpReward: number;
}): Promise<ClassAssignment> {
  const id = makeId('asg');
  const safeXp = Math.max(10, Math.min(500, Math.round(input.xpReward)));
  const payload: Record<string, unknown> = {
    id,
    classId: input.classId,
    teacherUid: input.teacherUid,
    title: input.title.trim().slice(0, 140),
    instructions: input.instructions.trim().slice(0, 1000),
    targetType: input.targetType,
    targetView: input.targetView,
    dueDate: input.dueDate,
    xpReward: safeXp,
    createdAt: serverTimestamp(),
  };
  if (input.targetGrade) payload.targetGrade = input.targetGrade;
  if (input.targetUnitKey) payload.targetUnitKey = input.targetUnitKey;
  if (input.targetLang) payload.targetLang = input.targetLang;

  try {
    await setDoc(doc(db, 'classes', input.classId, 'assignments', id), payload);
    return {
      id,
      classId: input.classId,
      teacherUid: input.teacherUid,
      title: input.title.trim(),
      instructions: input.instructions.trim(),
      targetType: input.targetType,
      targetView: input.targetView,
      targetGrade: input.targetGrade,
      targetUnitKey: input.targetUnitKey,
      targetLang: input.targetLang,
      dueDate: input.dueDate,
      xpReward: safeXp,
      createdAt: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `classes/${input.classId}/assignments/${id}`);
    throw error;
  }
}

export async function deleteAssignment(classId: string, assignmentId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'classes', classId, 'assignments', assignmentId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `classes/${classId}/assignments/${assignmentId}`);
    throw error;
  }
}

export async function fetchClassAssignments(classId: string): Promise<ClassAssignment[]> {
  try {
    const q = query(collection(db, 'classes', classId, 'assignments'), limit(60));
    const snap = await getDocs(q);
    const items: ClassAssignment[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      items.push({
        id: docSnap.id,
        classId: String(d.classId || classId),
        teacherUid: String(d.teacherUid),
        title: String(d.title),
        instructions: String(d.instructions || ''),
        targetType: (d.targetType as ClassAssignment['targetType']) || 'custom',
        targetView: (d.targetView as AppView) || 'units',
        targetGrade: typeof d.targetGrade === 'number' ? (d.targetGrade as GradeLevel) : undefined,
        targetUnitKey: typeof d.targetUnitKey === 'string' ? d.targetUnitKey : undefined,
        targetLang: d.targetLang === 'en' || d.targetLang === 'de' ? d.targetLang : undefined,
        dueDate: String(d.dueDate || '2026-12-31'),
        xpReward: typeof d.xpReward === 'number' ? d.xpReward : 50,
        createdAt: toIso(d.createdAt),
      });
    });
    return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `classes/${classId}/assignments`);
    return [];
  }
}

export async function upsertSubmission(input: {
  classId: string;
  assignmentId: string;
  studentUid: string;
  studentName: string;
  status: SubmissionStatus;
  score: number;
}): Promise<AssignmentSubmission> {
  const ref = doc(
    db,
    'classes',
    input.classId,
    'assignments',
    input.assignmentId,
    'submissions',
    input.studentUid
  );
  const completedAt = input.status === 'completed' ? new Date().toISOString() : undefined;
  const payload: Record<string, unknown> = {
    studentUid: input.studentUid,
    classId: input.classId,
    assignmentId: input.assignmentId,
    studentName: safePublicLabel(input.studentName, 'Öğrenci').slice(0, 80),
    status: input.status,
    score: Math.max(0, Math.min(100, Math.round(input.score))),
    updatedAt: serverTimestamp(),
  };
  if (completedAt) payload.completedAt = completedAt;

  try {
    await setDoc(ref, payload);
    return {
      studentUid: input.studentUid,
      classId: input.classId,
      assignmentId: input.assignmentId,
      studentName: safePublicLabel(input.studentName, 'Öğrenci').slice(0, 80),
      status: input.status,
      score: Math.max(0, Math.min(100, Math.round(input.score))),
      completedAt,
      updatedAt: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.WRITE,
      `classes/${input.classId}/assignments/${input.assignmentId}/submissions/${input.studentUid}`
    );
    throw error;
  }
}

export async function fetchMySubmission(
  classId: string,
  assignmentId: string,
  studentUid: string
): Promise<AssignmentSubmission | null> {
  try {
    const ref = doc(
      db,
      'classes',
      classId,
      'assignments',
      assignmentId,
      'submissions',
      studentUid
    );
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      studentUid: String(d.studentUid || studentUid),
      classId: String(d.classId || classId),
      assignmentId: String(d.assignmentId || assignmentId),
      studentName: safePublicLabel(String(d.studentName || ''), 'Öğrenci'),
      status: (d.status as SubmissionStatus) || 'not_started',
      score: typeof d.score === 'number' ? d.score : 0,
      completedAt: typeof d.completedAt === 'string' ? d.completedAt : undefined,
      updatedAt: toIso(d.updatedAt),
    };
  } catch {
    return null;
  }
}

export async function fetchAssignmentSubmissions(
  classId: string,
  assignmentId: string
): Promise<AssignmentSubmission[]> {
  try {
    const q = query(
      collection(db, 'classes', classId, 'assignments', assignmentId, 'submissions'),
      limit(120)
    );
    const snap = await getDocs(q);
    const items: AssignmentSubmission[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      items.push({
        studentUid: String(d.studentUid || docSnap.id),
        classId: String(d.classId || classId),
        assignmentId: String(d.assignmentId || assignmentId),
        studentName: safePublicLabel(String(d.studentName || ''), 'Öğrenci'),
        status: (d.status as SubmissionStatus) || 'not_started',
        score: typeof d.score === 'number' ? d.score : 0,
        completedAt: typeof d.completedAt === 'string' ? d.completedAt : undefined,
        updatedAt: toIso(d.updatedAt),
      });
    });
    return items;
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.LIST,
      `classes/${classId}/assignments/${assignmentId}/submissions`
    );
    return [];
  }
}

export async function fetchClassAllSubmissions(
  classId: string,
  assignments: ClassAssignment[]
): Promise<Record<string, AssignmentSubmission[]>> {
  const result: Record<string, AssignmentSubmission[]> = {};
  await Promise.all(
    assignments.map(async (asg) => {
      result[asg.id] = await fetchAssignmentSubmissions(classId, asg.id);
    })
  );
  return result;
}
