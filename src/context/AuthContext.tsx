import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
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
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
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
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: (options?: SignupOptions) => Promise<void>;
  signOutUser: () => Promise<void>;
  completeOnboarding: (options: SignupOptions) => Promise<void>;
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

  const isAdmin = useMemo(
    () => Boolean(user && user.emailVerified && user.email === ADMIN_EMAIL),
    [user]
  );

  const isTeacher = useMemo(
    () => Boolean(profile?.role === 'teacher' || isAdmin),
    [profile?.role, isAdmin]
  );

  const needsOnboarding = useMemo(
    () => Boolean(user && profile && !profile.role),
    [user, profile]
  );

  const syncLeaderboard = useCallback(async (uid: string, p: UserProfile) => {
    const lbRef = doc(db, 'leaderboard', uid);
    try {
      await setDoc(lbRef, {
        uid,
        displayName: (p.displayName || 'Öğrenci').slice(0, 80),
        role: p.role === 'teacher' ? 'teacher' : 'student',
        schoolStage: p.schoolStage || stageFromGrade(p.selectedGrade || 5),
        selectedGrade: p.selectedGrade || 5,
        xp: clampInt(p.xp),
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
    try {
      const enrollSnap = await getDocs(collection(db, 'users', uid, 'enrollments'));
      const tasks: Promise<unknown>[] = [];
      enrollSnap.forEach((d) => {
        const classId = d.id;
        const memberRef = doc(db, 'classes', classId, 'members', uid);
        tasks.push(
          updateDoc(memberRef, {
            displayName: (p.displayName || 'Öğrenci').slice(0, 80),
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
    return {
      uid: String(data.uid || ''),
      displayName: String(data.displayName || fallbackName).slice(0, 80),
      selectedGrade,
      xp: clampInt(data.xp),
      streakDays: clampInt(data.streakDays, 0, 3650),
      lastActiveDate: String(data.lastActiveDate || getTodayIso()),
      completedCount: clampInt(data.completedCount, 0, 500),
      role: data.role === 'teacher' || data.role === 'student' ? data.role : undefined,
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

  const ensureProfile = useCallback(
    async (firebaseUser: User) => {
      const userRef = doc(db, 'users', firebaseUser.uid);
      const pending = pendingSignupRef.current;
      try {
        const snap = await getDoc(userRef);
        const safeName = (
          firebaseUser.displayName?.trim() ||
          firebaseUser.email?.split('@')[0] ||
          'Öğrenci'
        ).slice(0, 80);

        if (!snap.exists()) {
          const initialRole: UserRole = pending?.role || 'student';
          const initialGrade: GradeLevel = pending?.selectedGrade || 5;
          const initialStage: SchoolStage = pending?.schoolStage || stageFromGrade(initialGrade);
          const today = getTodayIso();

          const createPayload: Record<string, unknown> = {
            uid: firebaseUser.uid,
            displayName: safeName,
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
          if (pending?.subjectBranch) {
            createPayload.subjectBranch = pending.subjectBranch.slice(0, 60);
          }

          await setDoc(userRef, createPayload);
          const newProfile: UserProfile = {
            uid: firebaseUser.uid,
            displayName: safeName,
            selectedGrade: initialGrade,
            role: initialRole,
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
          const loaded = mapDocToProfile(snap.data() as Record<string, unknown>, safeName);
          if (!loaded.role && pending) {
            const updatePayload: Record<string, unknown> = {
              role: pending.role,
              schoolStage: pending.schoolStage,
              selectedGrade: pending.selectedGrade,
              updatedAt: serverTimestamp(),
            };
            if (pending.subjectBranch) {
              updatePayload.subjectBranch = pending.subjectBranch.slice(0, 60);
            }
            await updateDoc(userRef, updatePayload);
            loaded.role = pending.role;
            loaded.schoolStage = pending.schoolStage;
            loaded.selectedGrade = pending.selectedGrade;
            if (pending.subjectBranch) {
              loaded.subjectBranch = pending.subjectBranch.slice(0, 60);
            }
          }
          setProfile(loaded);
          if (loaded.role) {
            await syncLeaderboard(firebaseUser.uid, loaded);
          }
        }
        pendingSignupRef.current = null;
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `users/${firebaseUser.uid}`);
      }
    },
    [syncLeaderboard]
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

  const signInWithGoogle = useCallback(async (options?: SignupOptions) => {
    setAuthError(null);
    if (options) {
      pendingSignupRef.current = options;
    }
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: unknown) {
      pendingSignupRef.current = null;
      const errObj = error as { code?: string; message?: string };
      if (errObj?.code === 'auth/popup-closed-by-user') {
        return;
      }
      setAuthError('Giriş yapılamadı. Lütfen tekrar deneyin.');
      console.error('Google sign-in error:', errObj?.code, errObj?.message);
    }
  }, []);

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

  const completeOnboarding = useCallback(
    async (options: SignupOptions) => {
      if (!user || !profile) return;
      const userRef = doc(db, 'users', user.uid);
      const payload: Record<string, unknown> = {
        role: options.role,
        schoolStage: options.schoolStage,
        selectedGrade: options.selectedGrade,
        updatedAt: serverTimestamp(),
      };
      if (options.subjectBranch) {
        payload.subjectBranch = options.subjectBranch.slice(0, 60);
      }
      try {
        await updateDoc(userRef, payload);
        const updated: UserProfile = {
          ...profile,
          role: options.role,
          schoolStage: options.schoolStage,
          selectedGrade: options.selectedGrade,
          subjectBranch: options.subjectBranch?.slice(0, 60),
        };
        setProfile(updated);
        await syncLeaderboard(user.uid, updated);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [user, profile, syncLeaderboard]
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
    authError,
    clearAuthError: () => setAuthError(null),
    signInWithGoogle,
    signOutUser,
    completeOnboarding,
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
