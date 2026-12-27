import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import type { GradeLevel, UnitProgress, UserProfile } from '../types';

interface StageFlags {
  visualDone?: boolean;
  listeningDone?: boolean;
  readingDone?: boolean;
  writingDone?: boolean;
  speakingDone?: boolean;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  progressMap: Record<string, UnitProgress>;
  authReady: boolean;
  isAdmin: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<boolean>;
  signOutUser: () => Promise<void>;
  updateSelectedGrade: (grade: GradeLevel) => Promise<void>;
  saveUnitProgress: (
    unitKey: string,
    grade: GradeLevel,
    themeNumber: number,
    flags: StageFlags,
    scorePercent: number
  ) => Promise<void>;
  refreshProgress: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function todayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function sanitizeDisplayName(raw: string | null | undefined): string {
  const cleaned = (raw || 'Öğrenci').trim().slice(0, 80);
  return cleaned.length > 0 ? cleaned : 'Öğrenci';
}

function isYesterday(prev: string, curr: string): boolean {
  const prevMs = Date.parse(`${prev}T00:00:00Z`);
  const currMs = Date.parse(`${curr}T00:00:00Z`);
  if (Number.isNaN(prevMs) || Number.isNaN(currMs)) return false;
  const diffDays = Math.round((currMs - prevMs) / 86400000);
  return diffDays === 1;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [progressMap, setProgressMap] = useState<Record<string, UnitProgress>>({});
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const loadUserData = useCallback(async (firebaseUser: User) => {
    const uid = firebaseUser.uid;
    const userPath = `users/${uid}`;
    try {
      const userRef = doc(db, 'users', uid);
      const snap = await getDoc(userRef);

      if (snap.exists()) {
        const data = snap.data() as UserProfile;
        setProfile(data);
      } else {
        const initial: UserProfile = {
          uid,
          displayName: sanitizeDisplayName(firebaseUser.displayName),
          selectedGrade: 5,
          xp: 0,
          streakDays: 1,
          lastActiveDate: todayIsoDate(),
          completedCount: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        await setDoc(userRef, initial);
        setProfile({
          ...initial,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, userPath);
    }

    const progressPath = `users/${uid}/progress`;
    try {
      const q = query(
        collection(db, progressPath),
        where('uid', '==', uid),
        limit(60)
      );
      const snaps = await getDocs(q);
      const map: Record<string, UnitProgress> = {};
      snaps.forEach((docSnap) => {
        const item = docSnap.data() as UnitProgress;
        map[item.unitKey] = item;
      });
      setProgressMap(map);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, progressPath);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        try {
          await loadUserData(nextUser);
        } catch {
          // Structured error already logged inside loadUserData
        }
      } else {
        setProfile(null);
        setProgressMap({});
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, [loadUserData]);

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      return true;
    } catch (error) {
      const err = error as { code?: string; message?: string };
      if (err.code === 'auth/popup-closed-by-user') {
        setAuthError('Giriş penceresi kapatıldı. Hazır olduğunuzda tekrar deneyebilirsiniz.');
      } else {
        setAuthError('Google ile giriş yapılamadı. Lütfen tekrar deneyin.');
      }
      return false;
    }
  }, []);

  const signOutUser = useCallback(async (): Promise<void> => {
    await signOut(auth);
    setProfile(null);
    setProgressMap({});
  }, []);

  const updateSelectedGrade = useCallback(
    async (grade: GradeLevel): Promise<void> => {
      if (!user || !profile) return;
      if (profile.selectedGrade === grade) return;
      const path = `users/${user.uid}`;
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          selectedGrade: grade,
          updatedAt: serverTimestamp(),
        });
        setProfile((prev) => (prev ? { ...prev, selectedGrade: grade } : prev));
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [user, profile]
  );

  const saveUnitProgress = useCallback(
    async (
      unitKey: string,
      grade: GradeLevel,
      themeNumber: number,
      flags: StageFlags,
      scorePercent: number
    ): Promise<void> => {
      if (!user || !profile) return;
      const safeScore = Math.max(0, Math.min(100, Math.round(scorePercent)));
      const existing = progressMap[unitKey];

      const merged: UnitProgress = {
        uid: user.uid,
        unitKey,
        grade,
        themeNumber,
        visualDone: Boolean(existing?.visualDone || flags.visualDone),
        listeningDone: Boolean(existing?.listeningDone || flags.listeningDone),
        readingDone: Boolean(existing?.readingDone || flags.readingDone),
        writingDone: Boolean(existing?.writingDone || flags.writingDone),
        speakingDone: Boolean(existing?.speakingDone || flags.speakingDone),
        bestScore: Math.max(existing?.bestScore ?? 0, safeScore),
        attempts: Math.min(999, (existing?.attempts ?? 0) + 1),
        completed: false,
        updatedAt: serverTimestamp(),
      };
      merged.completed =
        merged.visualDone &&
        merged.listeningDone &&
        merged.readingDone &&
        merged.writingDone &&
        merged.speakingDone;

      const progPath = `users/${user.uid}/progress/${unitKey}`;
      try {
        if (existing) {
          await updateDoc(doc(db, 'users', user.uid, 'progress', unitKey), {
            visualDone: merged.visualDone,
            listeningDone: merged.listeningDone,
            readingDone: merged.readingDone,
            writingDone: merged.writingDone,
            speakingDone: merged.speakingDone,
            bestScore: merged.bestScore,
            attempts: merged.attempts,
            completed: merged.completed,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(doc(db, 'users', user.uid, 'progress', unitKey), merged);
        }
      } catch (error) {
        handleFirestoreError(
          error,
          existing ? OperationType.UPDATE : OperationType.CREATE,
          progPath
        );
      }

      const newlyCompleted = merged.completed && !existing?.completed;
      const xpGain = newlyCompleted ? 50 : 15;
      const today = todayIsoDate();
      const nextStreak =
        profile.lastActiveDate === today
          ? profile.streakDays
          : isYesterday(profile.lastActiveDate, today)
          ? profile.streakDays + 1
          : 1;
      const nextCompletedCount = Object.values({
        ...progressMap,
        [unitKey]: merged,
      }).filter((p) => p.completed).length;

      const userPath = `users/${user.uid}`;
      try {
        const nextXp = Math.min(1000000, profile.xp + xpGain);
        await updateDoc(doc(db, 'users', user.uid), {
          xp: nextXp,
          streakDays: nextStreak,
          lastActiveDate: today,
          completedCount: nextCompletedCount,
          updatedAt: serverTimestamp(),
        });
        setProgressMap((prev) => ({ ...prev, [unitKey]: merged }));
        setProfile((prev) =>
          prev
            ? {
                ...prev,
                xp: nextXp,
                streakDays: nextStreak,
                lastActiveDate: today,
                completedCount: nextCompletedCount,
              }
            : prev
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, userPath);
      }
    },
    [user, profile, progressMap]
  );

  const refreshProgress = useCallback(async () => {
    if (!user) return;
    await loadUserData(user);
  }, [user, loadUserData]);

  const isAdmin = useMemo(
    () => Boolean(user && user.email === ADMIN_EMAIL && user.emailVerified),
    [user]
  );

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      profile,
      progressMap,
      authReady,
      isAdmin,
      authError,
      clearAuthError,
      signInWithGoogle,
      signOutUser,
      updateSelectedGrade,
      saveUnitProgress,
      refreshProgress,
    }),
    [
      user,
      profile,
      progressMap,
      authReady,
      isAdmin,
      authError,
      clearAuthError,
      signInWithGoogle,
      signOutUser,
      updateSelectedGrade,
      saveUnitProgress,
      refreshProgress,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
