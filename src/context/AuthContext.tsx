import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  deriveUsernameFromGoogle,
  normalizeUsername,
  safePublicLabel,
  validateUsernameFormat,
} from '../lib/userDisplay';
import type {
  GradeLevel,
  NodeKind,
  NodeProgress,
  SchoolStage,
  TrackLang,
  UnitProgress,
  UserProfile,
  UserRole,
} from '../types';

export interface SignupOptions {
  role: UserRole;
  schoolStage: SchoolStage;
  selectedGrade: GradeLevel;
  subjectBranch?: string;
  username?: string;
  displayName?: string;
  fullName?: string;
  age?: number;
}

export interface EmailSignupInput extends SignupOptions {
  email: string;
  password: string;
  username: string;
}

export interface EmailLoginInput {
  identifier: string;
  password: string;
}

interface AwardXpInput {
  amount: number;
  stage?: SchoolStage;
  lang?: TrackLang;
  vocabDelta?: number;
  completedNodeDelta?: number;
}

interface MarkNodeCompleteInput {
  nodeId: string;
  trackKey: string;
  stage: SchoolStage;
  lang: TrackLang;
  kind: NodeKind;
  score: number;
  xpReward: number;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  progressMap: Record<string, UnitProgress>;
  nodeProgressMap: Record<string, NodeProgress>;
  loading: boolean;
  isAdmin: boolean;
  isTeacher: boolean;
  needsOnboarding: boolean;
  needsEmailVerification: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: (options?: SignupOptions) => Promise<boolean>;
  signInWithEmail: (input: EmailLoginInput) => Promise<{ ok: boolean; unverified?: boolean; role?: UserRole }>;
  signUpWithEmail: (input: EmailSignupInput) => Promise<{ ok: boolean; verificationSent?: boolean }>;
  checkUsernameAvailable: (username: string) => Promise<boolean>;
  resendVerificationEmail: () => Promise<{ ok: boolean; message: string }>;
  checkEmailVerified: () => Promise<boolean>;
  sendPasswordReset: (identifier: string) => Promise<{ ok: boolean; message: string }>;
  signOutUser: () => Promise<void>;
  completeOnboarding: (options: SignupOptions) => Promise<boolean>;
  updateDisplayName: (newName: string) => Promise<{ ok: boolean; error?: string }>;
  updateSelectedGrade: (grade: GradeLevel) => Promise<void>;
  saveUnitProgress: (input: {
    unitKey: string;
    grade: GradeLevel;
    completedTabs: string[];
    quizScore: number;
    completed: boolean;
    xpDelta: number;
    lang?: TrackLang;
  }) => Promise<void>;
  awardXp: (input: AwardXpInput) => Promise<void>;
  markNodeComplete: (input: MarkNodeCompleteInput) => Promise<void>;
  refreshProgress: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const GUEST_NODES_KEY = 'izzethoca_guest_nodes_v1';

const getTodayIso = (): string => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const getYesterdayIso = (): string => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const stageFromGrade = (grade: GradeLevel): SchoolStage => {
  if (grade <= 4) return 'primary';
  if (grade <= 8) return 'middle';
  return 'high';
};

const formatTimestamp = (value: unknown): string | undefined => {
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (typeof value === 'string') return value;
  return undefined;
};

const loadGuestNodes = (): Record<string, NodeProgress> => {
  try {
    const raw = window.localStorage.getItem(GUEST_NODES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, NodeProgress>) : {};
  } catch {
    return {};
  }
};

const saveGuestNodes = (map: Record<string, NodeProgress>) => {
  try {
    window.localStorage.setItem(GUEST_NODES_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
};

const clampInt = (n: unknown, min = 0, max = 1000000): number => {
  const num = typeof n === 'number' && Number.isFinite(n) ? Math.round(n) : 0;
  return Math.max(min, Math.min(max, num));
};

const sanitizeDisplayName = (raw?: string | null): string => {
  if (!raw) return '';
  return raw.replace(/\s+/g, ' ').trim().slice(0, 80);
};

const sanitizeAge = (raw?: number | null): number | undefined => {
  if (typeof raw !== 'number' || !Number.isFinite(raw)) return undefined;
  const n = Math.round(raw);
  if (n < 5 || n > 120) return undefined;
  return n;
};

const getPublicDisplayName = (p: UserProfile): string => {
  const roleFallback = p.role === 'teacher' ? 'Öğretmen' : p.role === 'member' ? 'Üye' : 'Öğrenci';
  if (p.username && !p.username.includes('@')) {
    return p.username.slice(0, 80);
  }
  return safePublicLabel(p.displayName, roleFallback);
};

const normalizeRole = (role: unknown): UserRole | undefined => {
  if (role === 'student' || role === 'teacher' || role === 'member') return role;
  return undefined;
};

const mapAuthErrorMessage = (code?: string, context: 'google' | 'email' = 'google'): string => {
  const host = typeof window !== 'undefined' ? window.location.hostname : '';
  switch (code) {
    case 'auth/popup-blocked':
      return 'Açılır pencere tarayıcı tarafından engellendi. Lütfen bu site için açılır pencerelere izin verip tekrar deneyin.';
    case 'auth/cancelled-popup-request':
      return 'Önceki giriş penceresi kapatıldı. Lütfen tekrar deneyin.';
    case 'auth/unauthorized-domain':
      return `Bu alan adı (${host}) Google girişi için yetkilendirilmemiş. Firebase Console > Authentication > Settings > Authorized domains listesine "${host}" adresini ekleyin.`;
    case 'auth/operation-not-allowed':
      return context === 'email'
        ? 'E-posta ve şifre ile giriş yöntemi Firebase projesinde henüz etkin değil. Lütfen Firebase Console > Authentication > Sign-in method bölümünden Email/Password seçeneğini etkinleştirin.'
        : 'Google ile giriş yöntemi Firebase projesinde etkin değil. Firebase Console üzerinden etkinleştirilmelidir.';
    case 'auth/email-already-in-use':
      return 'Bu e-posta adresi ile zaten bir hesap var. Lütfen Giriş Yap sekmesini kullanın.';
    case 'auth/invalid-email':
      return 'Geçerli bir e-posta adresi girin.';
    case 'auth/weak-password':
      return 'Şifreniz en az 8 karakterden oluşmalıdır.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Kullanıcı adı, e-posta adresi veya şifre hatalı. Lütfen kontrol edip tekrar deneyin.';
    case 'auth/user-disabled':
      return 'Bu hesap devre dışı bırakılmış.';
    case 'auth/too-many-requests':
      return 'Çok fazla deneme yapıldı. Lütfen birkaç dakika sonra tekrar deneyin.';
    case 'auth/invalid-api-key':
      return 'Firebase API anahtarı geçersiz görünüyor. Proje yapılandırmasını kontrol edin.';
    case 'auth/internal-error':
      return 'Kimlik doğrulama penceresi başlatılamadı. Tarayıcı ayarlarını kontrol edip tekrar deneyin.';
    case 'auth/network-request-failed':
      return 'İnternet bağlantısı sağlanamadı. Bağlantınızı kontrol edip tekrar deneyin.';
    default:
      return context === 'email'
        ? 'İşlem tamamlanamadı. Bilgilerinizi kontrol edip tekrar deneyin.'
        : 'Google ile giriş yapılamadı. Lütfen tekrar deneyin.';
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [progressMap, setProgressMap] = useState<Record<string, UnitProgress>>({});
  const [nodeProgressMap, setNodeProgressMap] = useState<Record<string, NodeProgress>>(() =>
    loadGuestNodes()
  );
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const pendingSignupRef = useRef<SignupOptions | null>(null);
  const ensureProfileInFlightRef = useRef<Promise<void> | null>(null);

  const isAdmin = useMemo(
    () => Boolean(user && user.emailVerified && user.email === ADMIN_EMAIL),
    [user]
  );

  const isTeacher = useMemo(
    () => Boolean(profile?.role === 'teacher' || isAdmin),
    [profile?.role, isAdmin]
  );

  // Google accounts already provide verified email and auto-derived username/name,
  // so no onboarding or email verification modal blocks access.
  const needsOnboarding = false;
  const needsEmailVerification = false;

  const syncLeaderboard = useCallback(async (uid: string, p: UserProfile) => {
    const safeXp = clampInt(p.xp);
    if (safeXp <= 0) {
      return;
    }
    const lbRef = doc(db, 'leaderboard', uid);
    const safeRole: UserRole = normalizeRole(p.role) || 'student';
    try {
      await setDoc(lbRef, {
        uid,
        displayName: getPublicDisplayName(p),
        role: safeRole,
        schoolStage: p.schoolStage || stageFromGrade(p.selectedGrade || 5),
        selectedGrade: p.selectedGrade || 5,
        xp: safeXp,
        primaryXp: clampInt(p.primaryXp),
        middleXp: clampInt(p.middleXp),
        highXp: clampInt(p.highXp),
        cefrXp: clampInt(p.cefrXp),
        englishXp: clampInt(p.englishXp),
        germanXp: clampInt(p.germanXp),
        streakDays: clampInt(p.streakDays, 0, 3650),
        completedNodesCount: clampInt(p.completedNodesCount, 0, 5000),
        vocabMasteredCount: clampInt(p.vocabMasteredCount, 0, 50000),
        updatedAt: serverTimestamp(),
      });
    } catch {
      // Non-fatal: leaderboard projection will retry on next XP update
    }
  }, []);

  const syncEnrolledClassMembers = useCallback(async (uid: string, p: UserProfile) => {
    const memberLabel = getPublicDisplayName(p);
    try {
      const enrollSnap = await getDocs(collection(db, 'users', uid, 'enrollments'));
      const tasks: Promise<unknown>[] = [];
      enrollSnap.forEach((d) => {
        const classId = d.id;
        const memberRef = doc(db, 'classes', classId, 'members', uid);
        tasks.push(
          updateDoc(memberRef, {
            displayName: memberLabel,
            gradeLevel: p.selectedGrade || 5,
            xp: clampInt(p.xp),
            updatedAt: serverTimestamp(),
          }).catch(() => undefined)
        );
      });
      await Promise.all(tasks);
    } catch {
      // ignore enrollment sync errors
    }
  }, []);

  const fetchUserProgress = useCallback(async (uid: string) => {
    try {
      const snap = await getDocs(collection(db, 'users', uid, 'progress'));
      const next: Record<string, UnitProgress> = {};
      snap.forEach((docSnap) => {
        const data = docSnap.data();
        next[docSnap.id] = {
          unitKey: data.unitKey,
          grade: data.grade as GradeLevel,
          completedTabs: Array.isArray(data.completedTabs) ? data.completedTabs : [],
          quizScore: typeof data.quizScore === 'number' ? data.quizScore : 0,
          bestScore: typeof data.bestScore === 'number' ? data.bestScore : 0,
          xpEarned: typeof data.xpEarned === 'number' ? data.xpEarned : 0,
          completed: Boolean(data.completed),
          updatedAt: formatTimestamp(data.updatedAt),
        };
      });
      setProgressMap(next);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, `users/${uid}/progress`);
    }

    try {
      const nodeSnap = await getDocs(collection(db, 'users', uid, 'nodeProgress'));
      const nodes: Record<string, NodeProgress> = {};
      nodeSnap.forEach((docSnap) => {
        const d = docSnap.data();
        nodes[docSnap.id] = {
          nodeId: d.nodeId,
          uid: d.uid,
          trackKey: d.trackKey,
          stage: d.stage as SchoolStage,
          lang: d.lang as TrackLang,
          kind: d.kind as NodeKind,
          score: typeof d.score === 'number' ? d.score : 0,
          xpEarned: typeof d.xpEarned === 'number' ? d.xpEarned : 0,
          stars: typeof d.stars === 'number' ? d.stars : 0,
          completed: Boolean(d.completed),
          updatedAt: formatTimestamp(d.updatedAt),
        };
      });
      setNodeProgressMap(nodes);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, `users/${uid}/nodeProgress`);
    }
  }, []);

  const mapDocToProfile = (data: Record<string, unknown>, fallbackName: string): UserProfile => {
    const selectedGrade = ((data.selectedGrade as GradeLevel) || 5) as GradeLevel;
    const rawUsername = typeof data.username === 'string' ? normalizeUsername(data.username) : '';
    const safeUsername = rawUsername && !rawUsername.includes('@') ? rawUsername : undefined;
    const rawDisplay = typeof data.displayName === 'string' ? data.displayName : '';
    const resolvedDisplay = safeUsername || safePublicLabel(rawDisplay, fallbackName);
    return {
      uid: String(data.uid || ''),
      username: safeUsername,
      displayName: resolvedDisplay.slice(0, 80),
      selectedGrade,
      xp: clampInt(data.xp),
      streakDays: clampInt(data.streakDays, 0, 3650),
      lastActiveDate: String(data.lastActiveDate || getTodayIso()),
      completedCount: clampInt(data.completedCount, 0, 500),
      role: normalizeRole(data.role),
      fullName: typeof data.fullName === 'string' && data.fullName.trim() ? data.fullName.trim().slice(0, 80) : undefined,
      age: typeof data.age === 'number' && Number.isFinite(data.age) ? Math.round(data.age) : undefined,
      schoolStage:
        data.schoolStage === 'primary' ||
        data.schoolStage === 'middle' ||
        data.schoolStage === 'high' ||
        data.schoolStage === 'cefr'
          ? data.schoolStage
          : undefined,
      subjectBranch: typeof data.subjectBranch === 'string' ? data.subjectBranch : undefined,
      primaryXp: clampInt(data.primaryXp),
      middleXp: clampInt(data.middleXp),
      highXp: clampInt(data.highXp),
      cefrXp: clampInt(data.cefrXp),
      englishXp: clampInt(data.englishXp),
      germanXp: clampInt(data.germanXp),
      completedNodesCount: clampInt(data.completedNodesCount, 0, 5000),
      vocabMasteredCount: clampInt(data.vocabMasteredCount, 0, 50000),
      createdAt: formatTimestamp(data.createdAt),
      updatedAt: formatTimestamp(data.updatedAt),
    };
  };

  const resolveUniqueGoogleUsername = useCallback(
    async (firebaseUser: User): Promise<string> => {
      const base = deriveUsernameFromGoogle(
        firebaseUser.displayName,
        firebaseUser.email,
        firebaseUser.uid
      );
      const tryClaimable = async (candidate: string): Promise<boolean> => {
        const check = validateUsernameFormat(candidate);
        if (!check.ok) return false;
        try {
          const uSnap = await getDoc(doc(db, 'usernames', check.normalized));
          return !uSnap.exists() || uSnap.data()?.uid === firebaseUser.uid;
        } catch {
          return false;
        }
      };

      if (await tryClaimable(base)) {
        return base;
      }

      for (let i = 2; i <= 20; i += 1) {
        const suffix = String(i);
        const trimmedBase = base.slice(0, 24 - suffix.length).replace(/[._]+$/g, '');
        const candidate = `${trimmedBase}${suffix}`;
        if (await tryClaimable(candidate)) {
          return candidate;
        }
      }

      const uidTail = firebaseUser.uid
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '')
        .slice(0, 6) || 'usr1';
      return `${base.slice(0, 24 - uidTail.length - 1).replace(/[._]+$/g, '')}_${uidTail}`;
    },
    []
  );

  const ensureProfile = useCallback(
    async (firebaseUser: User) => {
      if (ensureProfileInFlightRef.current) {
        await ensureProfileInFlightRef.current;
        return;
      }
      const task = (async () => {
        const userRef = doc(db, 'users', firebaseUser.uid);
        const pending = pendingSignupRef.current;
        try {
          const snap = await getDoc(userRef);
          const googleDisplayName = sanitizeDisplayName(
            firebaseUser.displayName && !firebaseUser.displayName.includes('@')
              ? firebaseUser.displayName
              : ''
          );
          const requestedFullName =
            sanitizeDisplayName(pending?.fullName) || googleDisplayName;
          const requestedAge = sanitizeAge(pending?.age);
          const fallbackName = safePublicLabel(firebaseUser.displayName, 'Kullanıcı');
          const safeEmail = (firebaseUser.email || '').trim().toLowerCase();

          let claimableUsername: string | undefined;
          const needsNewUsername =
            !snap.exists() ||
            !(snap.data() as Record<string, unknown>)?.username ||
            String((snap.data() as Record<string, unknown>)?.username || '').includes('@');

          if (needsNewUsername) {
            claimableUsername = await resolveUniqueGoogleUsername(firebaseUser);
          }

          if (!snap.exists()) {
            const initialRole: UserRole = normalizeRole(pending?.role) || 'student';
            const initialGrade: GradeLevel = pending?.selectedGrade || 6;
            const initialStage: SchoolStage = pending?.schoolStage || stageFromGrade(initialGrade);
            const today = getTodayIso();
            const initialDisplayName = claimableUsername || fallbackName;

            const createPayload: Record<string, unknown> = {
              uid: firebaseUser.uid,
              displayName: initialDisplayName,
              selectedGrade: initialGrade,
              role: initialRole,
              schoolStage: initialStage,
              xp: 0,
              primaryXp: 0,
              middleXp: 0,
              highXp: 0,
              cefrXp: 0,
              englishXp: 0,
              germanXp: 0,
              completedNodesCount: 0,
              vocabMasteredCount: 0,
              streakDays: 1,
              lastActiveDate: today,
              completedCount: 0,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            };
            if (claimableUsername) {
              createPayload.username = claimableUsername;
            }
            if (requestedFullName.length >= 2) {
              createPayload.fullName = requestedFullName;
            }
            if (requestedAge !== undefined) {
              createPayload.age = requestedAge;
            }
            if (pending?.subjectBranch) {
              createPayload.subjectBranch = pending.subjectBranch.slice(0, 60);
            }

            const batch = writeBatch(db);
            if (claimableUsername && safeEmail) {
              batch.set(doc(db, 'usernames', claimableUsername), {
                username: claimableUsername,
                uid: firebaseUser.uid,
                email: safeEmail,
                createdAt: serverTimestamp(),
              });
            }
            batch.set(userRef, createPayload);
            await batch.commit();

            const newProfile: UserProfile = {
              uid: firebaseUser.uid,
              username: claimableUsername,
              displayName: initialDisplayName,
              selectedGrade: initialGrade,
              role: initialRole,
              fullName: requestedFullName.length >= 2 ? requestedFullName : undefined,
              age: requestedAge,
              schoolStage: initialStage,
              subjectBranch: pending?.subjectBranch?.slice(0, 60),
              xp: 0,
              primaryXp: 0,
              middleXp: 0,
              highXp: 0,
              cefrXp: 0,
              englishXp: 0,
              germanXp: 0,
              completedNodesCount: 0,
              vocabMasteredCount: 0,
              streakDays: 1,
              lastActiveDate: today,
              completedCount: 0,
            };
            setProfile(newProfile);
            await syncLeaderboard(firebaseUser.uid, newProfile);
          } else {
            const loaded = mapDocToProfile(snap.data() as Record<string, unknown>, fallbackName);
            let metaChanged = false;

            const needRoleUpdate = !loaded.role && Boolean(pending?.role);
            const needUsernameClaim = !loaded.username && Boolean(claimableUsername && safeEmail);
            const needFullNameUpdate = !loaded.fullName && requestedFullName.length >= 2;

            if (needRoleUpdate || needUsernameClaim) {
              const updatePayload: Record<string, unknown> = {
                updatedAt: serverTimestamp(),
              };
              if (needRoleUpdate && pending) {
                updatePayload.role = pending.role;
                updatePayload.schoolStage = pending.schoolStage;
                updatePayload.selectedGrade = pending.selectedGrade;
                loaded.role = pending.role;
                loaded.schoolStage = pending.schoolStage;
                loaded.selectedGrade = pending.selectedGrade;
                if (pending.subjectBranch) {
                  updatePayload.subjectBranch = pending.subjectBranch.slice(0, 60);
                  loaded.subjectBranch = pending.subjectBranch.slice(0, 60);
                }
              }
              const batch = writeBatch(db);
              if (needUsernameClaim && claimableUsername && safeEmail) {
                batch.set(doc(db, 'usernames', claimableUsername), {
                  username: claimableUsername,
                  uid: firebaseUser.uid,
                  email: safeEmail,
                  createdAt: serverTimestamp(),
                });
                updatePayload.username = claimableUsername;
                updatePayload.displayName = claimableUsername;
                loaded.username = claimableUsername;
                loaded.displayName = claimableUsername;
                metaChanged = true;
              }
              batch.update(userRef, updatePayload);
              await batch.commit();
            }

            if (needFullNameUpdate) {
              await updateDoc(userRef, {
                fullName: requestedFullName,
                updatedAt: serverTimestamp(),
              });
              loaded.fullName = requestedFullName;
            }

            setProfile(loaded);
            if (loaded.role && loaded.username) {
              await syncLeaderboard(firebaseUser.uid, loaded);
            }
            if (metaChanged) {
              await syncEnrolledClassMembers(firebaseUser.uid, loaded);
            }
          }
          pendingSignupRef.current = null;
        } catch (error) {
          console.error('ensureProfile error:', error);
          setAuthError('Profil bilgileri kaydedilirken bir sorun oluştu. Lütfen tekrar deneyin.');
        } finally {
          ensureProfileInFlightRef.current = null;
        }
      })();
      ensureProfileInFlightRef.current = task;
      await task;
    },
    [syncLeaderboard, syncEnrolledClassMembers, resolveUniqueGoogleUsername]
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        await ensureProfile(firebaseUser);
        await fetchUserProgress(firebaseUser.uid);
      } else {
        setProfile(null);
        setProgressMap({});
        setNodeProgressMap(loadGuestNodes());
      }
      setLoading(false);
    });
    return () => unsub();
  }, [ensureProfile, fetchUserProgress]);

  const checkUsernameAvailable = useCallback(async (raw: string): Promise<boolean> => {
    const check = validateUsernameFormat(raw);
    if (!check.ok) return false;
    try {
      const snap = await getDoc(doc(db, 'usernames', check.normalized));
      return !snap.exists();
    } catch {
      return false;
    }
  }, []);

  const resolveEmailForIdentifier = useCallback(async (identifier: string): Promise<{ email?: string; error?: string }> => {
    const trimmed = identifier.trim();
    if (!trimmed) {
      return { error: 'Kullanıcı adı veya e-posta adresinizi girin.' };
    }
    if (trimmed.includes('@')) {
      return { email: trimmed.toLowerCase() };
    }
    const check = validateUsernameFormat(trimmed);
    if (!check.ok) {
      return { error: check.error || 'Geçersiz kullanıcı adı.' };
    }
    try {
      const snap = await getDoc(doc(db, 'usernames', check.normalized));
      if (!snap.exists()) {
        return { error: 'Bu kullanıcı adı ile kayıtlı bir hesap bulunamadı.' };
      }
      const data = snap.data();
      const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
      if (!email || !email.includes('@')) {
        return { error: 'Bu kullanıcı adına bağlı e-posta bilgisi bulunamadı.' };
      }
      return { email };
    } catch {
      return { error: 'Kullanıcı adı sorgulanamadı. Lütfen tekrar deneyin.' };
    }
  }, []);

  const signInWithGoogle = useCallback(
    async (options?: SignupOptions): Promise<boolean> => {
      setAuthError(null);
      if (options) {
        pendingSignupRef.current = {
          ...options,
          role: options.role,
          schoolStage: options.schoolStage || 'middle',
          selectedGrade: options.selectedGrade || 6,
        };
      } else {
        pendingSignupRef.current = null;
      }
      try {
        const result = await signInWithPopup(auth, googleProvider);
        if (result.user) {
          await ensureProfile(result.user);
        }
        return true;
      } catch (error: unknown) {
        pendingSignupRef.current = null;
        const errObj = error as { code?: string; message?: string };
        if (errObj?.code === 'auth/popup-closed-by-user') {
          return false;
        }
        setAuthError(mapAuthErrorMessage(errObj?.code, 'google'));
        console.error('Google sign-in error:', errObj?.code, errObj?.message);
        return false;
      }
    },
    [ensureProfile]
  );

  const signUpWithEmail = useCallback(
    async (input: EmailSignupInput): Promise<{ ok: boolean; verificationSent?: boolean }> => {
      setAuthError(null);
      const uCheck = validateUsernameFormat(input.username);
      if (!uCheck.ok) {
        setAuthError(uCheck.error || 'Geçerli bir kullanıcı adı girin.');
        return { ok: false };
      }
      const email = input.email.trim().toLowerCase();
      if (!email || !email.includes('@')) {
        setAuthError('Geçerli bir e-posta adresi girin.');
        return { ok: false };
      }
      if (!input.password || input.password.length < 8) {
        setAuthError('Şifreniz en az 8 karakterden oluşmalıdır.');
        return { ok: false };
      }
      const cleanFullName = sanitizeDisplayName(input.fullName);
      const cleanAge = sanitizeAge(input.age);
      if (input.role === 'student') {
        if (cleanFullName.length < 2) {
          setAuthError('Öğrenci üyeliği için ad soyad bilgisi zorunludur.');
          return { ok: false };
        }
        if (cleanAge === undefined) {
          setAuthError('Öğrenci üyeliği için geçerli bir yaş (5–120) girilmelidir.');
          return { ok: false };
        }
      }

      const available = await checkUsernameAvailable(uCheck.normalized);
      if (!available) {
        setAuthError('Bu kullanıcı adı zaten alınmış. Lütfen farklı bir kullanıcı adı seçin.');
        return { ok: false };
      }

      pendingSignupRef.current = {
        role: input.role,
        schoolStage: input.schoolStage,
        selectedGrade: input.selectedGrade,
        subjectBranch: input.subjectBranch,
        username: uCheck.normalized,
        displayName: uCheck.normalized,
        fullName: cleanFullName || undefined,
        age: cleanAge,
      };

      try {
        const cred = await createUserWithEmailAndPassword(auth, email, input.password);
        let verificationSent = false;
        try {
          await sendEmailVerification(cred.user);
          verificationSent = true;
        } catch (verifyErr) {
          console.error('sendEmailVerification error:', verifyErr);
        }
        await ensureProfile(cred.user);
        return { ok: true, verificationSent };
      } catch (error: unknown) {
        pendingSignupRef.current = null;
        const errObj = error as { code?: string; message?: string };
        setAuthError(mapAuthErrorMessage(errObj?.code, 'email'));
        console.error('Email sign-up error:', errObj?.code, errObj?.message);
        return { ok: false };
      }
    },
    [ensureProfile, checkUsernameAvailable]
  );

  const signInWithEmail = useCallback(
    async (input: EmailLoginInput): Promise<{ ok: boolean; unverified?: boolean; role?: UserRole }> => {
      setAuthError(null);
      if (!input.password || input.password.length < 8) {
        setAuthError('Şifreniz en az 8 karakterden oluşmalıdır.');
        return { ok: false };
      }
      const resolved = await resolveEmailForIdentifier(input.identifier);
      if (!resolved.email) {
        setAuthError(resolved.error || 'Kullanıcı adı veya e-posta adresi bulunamadı.');
        return { ok: false };
      }
      try {
        const cred = await signInWithEmailAndPassword(auth, resolved.email, input.password);
        await ensureProfile(cred.user);
        let resolvedRole: UserRole | undefined;
        try {
          const snap = await getDoc(doc(db, 'users', cred.user.uid));
          if (snap.exists()) {
            resolvedRole = normalizeRole(snap.data().role);
          }
        } catch {
          // non-fatal
        }
        const unverified = !cred.user.emailVerified && cred.user.providerData.some((p) => p.providerId === 'password');
        return { ok: true, unverified, role: resolvedRole };
      } catch (error: unknown) {
        const errObj = error as { code?: string; message?: string };
        setAuthError(mapAuthErrorMessage(errObj?.code, 'email'));
        console.error('Email sign-in error:', errObj?.code, errObj?.message);
        return { ok: false };
      }
    },
    [ensureProfile, resolveEmailForIdentifier]
  );

  const resendVerificationEmail = useCallback(async (): Promise<{ ok: boolean; message: string }> => {
    const current = auth.currentUser;
    if (!current) {
      return { ok: false, message: 'Aktif kullanıcı oturumu bulunamadı.' };
    }
    try {
      await sendEmailVerification(current);
      return { ok: true, message: `Doğrulama bağlantısı ${current.email} adresine yeniden gönderildi.` };
    } catch (error: unknown) {
      const errObj = error as { code?: string };
      return { ok: false, message: mapAuthErrorMessage(errObj?.code, 'email') };
    }
  }, []);

  const checkEmailVerified = useCallback(async (): Promise<boolean> => {
    const current = auth.currentUser;
    if (!current) return false;
    try {
      await current.reload();
      const refreshed = auth.currentUser;
      if (refreshed) {
        setUser(refreshed);
        return Boolean(refreshed.emailVerified);
      }
      return false;
    } catch {
      return false;
    }
  }, []);

  const sendPasswordReset = useCallback(
    async (identifier: string): Promise<{ ok: boolean; message: string }> => {
      const resolved = await resolveEmailForIdentifier(identifier);
      if (!resolved.email) {
        return { ok: false, message: resolved.error || 'Şifre sıfırlamak için geçerli bir kullanıcı adı veya e-posta girin.' };
      }
      try {
        await sendPasswordResetEmail(auth, resolved.email);
        return { ok: true, message: 'Şifre sıfırlama bağlantısı kayıtlı e-posta adresinize gönderildi.' };
      } catch (error: unknown) {
        const errObj = error as { code?: string };
        return { ok: false, message: mapAuthErrorMessage(errObj?.code, 'email') };
      }
    },
    [resolveEmailForIdentifier]
  );

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    try {
      await signOut(auth);
      setProfile(null);
      setProgressMap({});
      setNodeProgressMap(loadGuestNodes());
    } catch (error) {
      console.error('Sign out error:', error);
    }
  }, []);

  const updateDisplayName = useCallback(
    async (newName: string): Promise<{ ok: boolean; error?: string }> => {
      if (!user || !profile) {
        return { ok: false, error: 'Önce giriş yapmalısınız.' };
      }
      const uCheck = validateUsernameFormat(newName);
      if (!uCheck.ok) {
        return { ok: false, error: uCheck.error || 'Geçersiz kullanıcı adı.' };
      }
      const normalized = uCheck.normalized;
      if (normalized === profile.username && normalized === profile.displayName) {
        return { ok: true };
      }
      const email = (user.email || '').trim().toLowerCase();
      if (!email) {
        return { ok: false, error: 'Hesaba bağlı e-posta adresi bulunamadı.' };
      }
      try {
        const existingSnap = await getDoc(doc(db, 'usernames', normalized));
        if (existingSnap.exists() && existingSnap.data()?.uid !== user.uid) {
          return { ok: false, error: 'Bu kullanıcı adı zaten alınmış. Başka bir kullanıcı adı deneyin.' };
        }
        const batch = writeBatch(db);
        if (!existingSnap.exists()) {
          batch.set(doc(db, 'usernames', normalized), {
            username: normalized,
            uid: user.uid,
            email,
            createdAt: serverTimestamp(),
          });
        }
        if (profile.username && profile.username !== normalized) {
          batch.delete(doc(db, 'usernames', profile.username));
        }
        batch.update(doc(db, 'users', user.uid), {
          username: normalized,
          displayName: normalized,
          updatedAt: serverTimestamp(),
        });
        await batch.commit();

        updateProfile(user, { displayName: normalized }).catch(() => undefined);
        const updated: UserProfile = {
          ...profile,
          username: normalized,
          displayName: normalized,
        };
        setProfile(updated);
        await syncLeaderboard(user.uid, updated);
        await syncEnrolledClassMembers(user.uid, updated);
        return { ok: true };
      } catch (error) {
        console.error('updateDisplayName error:', error);
        return { ok: false, error: 'Kullanıcı adı kaydedilemedi. Lütfen tekrar deneyin.' };
      }
    },
    [user, profile, syncLeaderboard, syncEnrolledClassMembers]
  );

  const completeOnboarding = useCallback(
    async (options: SignupOptions): Promise<boolean> => {
      if (!user || !profile) return false;
      setAuthError(null);

      let chosenUsername = profile.username;
      if (!chosenUsername) {
        const uCheck = validateUsernameFormat(options.username || '');
        if (!uCheck.ok) {
          setAuthError(uCheck.error || 'Devam etmek için bir kullanıcı adı belirlemeniz zorunludur.');
          return false;
        }
        const existingSnap = await getDoc(doc(db, 'usernames', uCheck.normalized));
        if (existingSnap.exists() && existingSnap.data()?.uid !== user.uid) {
          setAuthError('Bu kullanıcı adı zaten alınmış. Lütfen farklı bir kullanıcı adı seçin.');
          return false;
        }
        chosenUsername = uCheck.normalized;
      }

      const cleanFullName = sanitizeDisplayName(options.fullName);
      const cleanAge = sanitizeAge(options.age);
      if (!profile.role && options.role === 'student') {
        if (cleanFullName.length < 2) {
          setAuthError('Öğrenci üyeliği için ad soyad bilgisi zorunludur.');
          return false;
        }
        if (cleanAge === undefined) {
          setAuthError('Öğrenci üyeliği için geçerli bir yaş (5–120) girilmelidir.');
          return false;
        }
      }

      const userRef = doc(db, 'users', user.uid);
      const email = (user.email || '').trim().toLowerCase();
      const payload: Record<string, unknown> = {
        updatedAt: serverTimestamp(),
      };
      if (!profile.role) {
        payload.role = options.role;
        payload.schoolStage = options.schoolStage;
        payload.selectedGrade = options.selectedGrade;
        if (options.subjectBranch) {
          payload.subjectBranch = options.subjectBranch.slice(0, 60);
        }
        if (cleanFullName.length >= 2) {
          payload.fullName = cleanFullName;
        }
        if (cleanAge !== undefined) {
          payload.age = cleanAge;
        }
      }

      try {
        const batch = writeBatch(db);
        if (!profile.username && chosenUsername) {
          if (!email) {
            setAuthError('Hesaba bağlı e-posta adresi bulunamadı.');
            return false;
          }
          const uRef = doc(db, 'usernames', chosenUsername);
          const uCheckSnap = await getDoc(uRef);
          if (!uCheckSnap.exists()) {
            batch.set(uRef, {
              username: chosenUsername,
              uid: user.uid,
              email,
              createdAt: serverTimestamp(),
            });
          }
          payload.username = chosenUsername;
          payload.displayName = chosenUsername;
        }
        batch.update(userRef, payload);
        await batch.commit();

        if (chosenUsername && user.displayName !== chosenUsername) {
          updateProfile(user, { displayName: chosenUsername }).catch(() => undefined);
        }
        const updated: UserProfile = {
          ...profile,
          username: chosenUsername,
          displayName: chosenUsername || profile.displayName,
          fullName: !profile.role && cleanFullName.length >= 2 ? cleanFullName : profile.fullName,
          age: !profile.role && cleanAge !== undefined ? cleanAge : profile.age,
          role: profile.role || options.role,
          schoolStage: profile.role ? profile.schoolStage : options.schoolStage,
          selectedGrade: profile.role ? profile.selectedGrade : options.selectedGrade,
          subjectBranch: profile.role ? profile.subjectBranch : options.subjectBranch?.slice(0, 60),
        };
        setProfile(updated);
        await syncLeaderboard(user.uid, updated);
        await syncEnrolledClassMembers(user.uid, updated);
        return true;
      } catch (error) {
        console.error('completeOnboarding error:', error);
        setAuthError('Profil bilgileri kaydedilemedi. Lütfen tekrar deneyin.');
        return false;
      }
    },
    [user, profile, syncLeaderboard, syncEnrolledClassMembers]
  );

  const updateSelectedGrade = useCallback(
    async (grade: GradeLevel) => {
      if (!user || !profile) return;
      const userRef = doc(db, 'users', user.uid);
      const nextStage = stageFromGrade(grade);
      try {
        await updateDoc(userRef, {
          selectedGrade: grade,
          schoolStage: nextStage,
          updatedAt: serverTimestamp(),
        });
        const updated: UserProfile = {
          ...profile,
          selectedGrade: grade,
          schoolStage: nextStage,
        };
        setProfile(updated);
        await syncLeaderboard(user.uid, updated);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [user, profile, syncLeaderboard]
  );

  const applyXpUpdate = useCallback(
    async ({
      amount,
      stage,
      lang = 'en',
      vocabDelta = 0,
      completedNodeDelta = 0,
      completedCountOverride,
    }: AwardXpInput & { completedCountOverride?: number }) => {
      if (!user || !profile) return;
      const safeDelta = clampInt(amount, 0, 5000);
      const today = getTodayIso();
      let nextStreak = profile.streakDays || 1;
      if (profile.lastActiveDate !== today) {
        nextStreak = profile.lastActiveDate === getYesterdayIso() ? nextStreak + 1 : 1;
      }

      const resolvedStage: SchoolStage = stage || profile.schoolStage || stageFromGrade(profile.selectedGrade);
      const nextXp = clampInt((profile.xp || 0) + safeDelta);
      const nextPrimary = clampInt((profile.primaryXp || 0) + (resolvedStage === 'primary' ? safeDelta : 0));
      const nextMiddle = clampInt((profile.middleXp || 0) + (resolvedStage === 'middle' ? safeDelta : 0));
      const nextHigh = clampInt((profile.highXp || 0) + (resolvedStage === 'high' ? safeDelta : 0));
      const nextCefr = clampInt((profile.cefrXp || 0) + (resolvedStage === 'cefr' ? safeDelta : 0));
      const nextEnglish = clampInt((profile.englishXp || 0) + (lang === 'en' ? safeDelta : 0));
      const nextGerman = clampInt((profile.germanXp || 0) + (lang === 'de' ? safeDelta : 0));
      const nextNodes = clampInt((profile.completedNodesCount || 0) + completedNodeDelta, 0, 5000);
      const nextVocab = clampInt((profile.vocabMasteredCount || 0) + vocabDelta, 0, 50000);
      const nextCompleted = clampInt(
        completedCountOverride !== undefined ? completedCountOverride : profile.completedCount || 0,
        0,
        500
      );

      const userRef = doc(db, 'users', user.uid);
      try {
        await updateDoc(userRef, {
          xp: nextXp,
          primaryXp: nextPrimary,
          middleXp: nextMiddle,
          highXp: nextHigh,
          cefrXp: nextCefr,
          englishXp: nextEnglish,
          germanXp: nextGerman,
          completedNodesCount: nextNodes,
          vocabMasteredCount: nextVocab,
          streakDays: nextStreak,
          lastActiveDate: today,
          completedCount: nextCompleted,
          updatedAt: serverTimestamp(),
        });

        const updated: UserProfile = {
          ...profile,
          xp: nextXp,
          primaryXp: nextPrimary,
          middleXp: nextMiddle,
          highXp: nextHigh,
          cefrXp: nextCefr,
          englishXp: nextEnglish,
          germanXp: nextGerman,
          completedNodesCount: nextNodes,
          vocabMasteredCount: nextVocab,
          streakDays: nextStreak,
          lastActiveDate: today,
          completedCount: nextCompleted,
        };
        setProfile(updated);
        await syncLeaderboard(user.uid, updated);
        await syncEnrolledClassMembers(user.uid, updated);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [user, profile, syncLeaderboard, syncEnrolledClassMembers]
  );

  const awardXp = useCallback(
    async (input: AwardXpInput) => {
      if (!user || !profile) return;
      await applyXpUpdate(input);
    },
    [user, profile, applyXpUpdate]
  );

  const saveUnitProgress = useCallback(
    async ({
      unitKey,
      grade,
      completedTabs,
      quizScore,
      completed,
      xpDelta,
      lang = 'en',
    }: {
      unitKey: string;
      grade: GradeLevel;
      completedTabs: string[];
      quizScore: number;
      completed: boolean;
      xpDelta: number;
      lang?: TrackLang;
    }) => {
      if (!user || !profile) return;

      const existingUnit = progressMap[unitKey];
      const mergedTabs = Array.from(new Set([...(existingUnit?.completedTabs || []), ...completedTabs]));
      const bestScore = Math.max(existingUnit?.bestScore || 0, Math.round(quizScore));
      const newUnitXp = Math.min(2000, (existingUnit?.xpEarned || 0) + Math.max(0, Math.round(xpDelta)));
      const nowCompleted = Boolean(existingUnit?.completed || completed);

      const progRef = doc(db, 'users', user.uid, 'progress', unitKey);
      try {
        await setDoc(progRef, {
          uid: user.uid,
          unitKey,
          grade,
          completedTabs: mergedTabs.slice(0, 16),
          quizScore: Math.round(quizScore),
          bestScore,
          xpEarned: newUnitXp,
          completed: nowCompleted,
          updatedAt: serverTimestamp(),
        });

        const updatedMap: Record<string, UnitProgress> = {
          ...progressMap,
          [unitKey]: {
            unitKey,
            grade,
            completedTabs: mergedTabs,
            quizScore: Math.round(quizScore),
            bestScore,
            xpEarned: newUnitXp,
            completed: nowCompleted,
            updatedAt: new Date().toISOString(),
          },
        };
        setProgressMap(updatedMap);

        const totalCompleted = Object.values(updatedMap).filter((p) => p.completed).length;
        await applyXpUpdate({
          amount: Math.max(0, Math.round(xpDelta)),
          stage: stageFromGrade(grade),
          lang,
          completedCountOverride: totalCompleted,
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/progress/${unitKey}`);
      }
    },
    [user, profile, progressMap, applyXpUpdate]
  );

  const markNodeComplete = useCallback(
    async ({ nodeId, trackKey, stage, lang, kind, score, xpReward }: MarkNodeCompleteInput) => {
      const clampedScore = Math.max(0, Math.min(100, Math.round(score)));
      const stars = clampedScore >= 90 ? 3 : clampedScore >= 70 ? 2 : 1;
      const existingNode = nodeProgressMap[nodeId];
      const isFirstCompletion = !existingNode?.completed;
      const awardedXp = isFirstCompletion ? Math.max(10, Math.round(xpReward)) : 5;

      const localEntry: NodeProgress = {
        nodeId,
        uid: user?.uid || 'guest',
        trackKey,
        stage,
        lang,
        kind,
        score: Math.max(existingNode?.score || 0, clampedScore),
        xpEarned: Math.min(2000, (existingNode?.xpEarned || 0) + awardedXp),
        stars: Math.max(existingNode?.stars || 0, stars),
        completed: true,
        updatedAt: new Date().toISOString(),
      };

      const nextMap = { ...nodeProgressMap, [nodeId]: localEntry };
      setNodeProgressMap(nextMap);

      if (!user || !profile) {
        saveGuestNodes(nextMap);
        return;
      }

      const nodeRef = doc(db, 'users', user.uid, 'nodeProgress', nodeId);
      try {
        await setDoc(nodeRef, {
          uid: user.uid,
          nodeId,
          trackKey: trackKey.slice(0, 64),
          stage,
          lang,
          kind,
          score: localEntry.score,
          xpEarned: localEntry.xpEarned,
          stars: localEntry.stars,
          completed: true,
          updatedAt: serverTimestamp(),
        });
        await applyXpUpdate({
          amount: awardedXp,
          stage,
          lang,
          completedNodeDelta: isFirstCompletion ? 1 : 0,
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/nodeProgress/${nodeId}`);
      }
    },
    [user, profile, nodeProgressMap, applyXpUpdate]
  );

  const refreshProgress = useCallback(async () => {
    if (user) {
      await fetchUserProgress(user.uid);
    }
  }, [user, fetchUserProgress]);

  const value: AuthContextValue = {
    user,
    profile,
    progressMap,
    nodeProgressMap,
    loading,
    isAdmin,
    isTeacher,
    needsOnboarding,
    needsEmailVerification,
    authError,
    clearAuthError: () => setAuthError(null),
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    checkUsernameAvailable,
    resendVerificationEmail,
    checkEmailVerified,
    sendPasswordReset,
    signOutUser,
    completeOnboarding,
    updateDisplayName,
    updateSelectedGrade,
    saveUnitProgress,
    awardXp,
    markNodeComplete,
    refreshProgress,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};
