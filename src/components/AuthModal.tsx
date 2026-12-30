import React, { useEffect, useState } from 'react';
import { X, GraduationCap, Users, CheckCircle2, BookOpen, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { GradeLevel, SchoolStage, UserRole } from '../types';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onboardingMode?: boolean;
  reasonText?: string;
  onSuccess?: () => void;
}

const STAGE_OPTIONS: { id: SchoolStage; label: string; desc: string; defaultGrade: GradeLevel }[] = [
  { id: 'primary', label: 'İlkokul (2–4. Sınıf)', desc: 'Renkli, oyunlaştırılmış tema', defaultGrade: 4 },
  { id: 'middle', label: 'Ortaokul (5–8. Sınıf)', desc: 'Maarif Model & LGS hazırlık', defaultGrade: 6 },
  { id: 'high', label: 'Lise (9–12. Sınıf)', desc: 'Akademik gelişim & sınavlar', defaultGrade: 9 },
  { id: 'cefr', label: 'Genel Dil Kurları', desc: 'A1–C2 İngilizce & Almanca', defaultGrade: 9 },
];

const BRANCH_OPTIONS = [
  'İngilizce Öğretmeni',
  'Almanca Öğretmeni',
  'Yabancı Dil Koordinatörü',
  'Sınıf Öğretmeni',
];

const GRADE_OPTIONS_BY_STAGE: Record<SchoolStage, GradeLevel[]> = {
  primary: [2, 3, 4],
  middle: [5, 6, 7, 8],
  high: [9, 10, 11, 12],
  cefr: [9, 10, 11, 12],
};

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  onClose,
  onboardingMode = false,
  reasonText,
  onSuccess,
}) => {
  const { signInWithGoogle, completeOnboarding, authError, clearAuthError, loading, profile } = useAuth();
  const [role, setRole] = useState<UserRole>('student');
  const [displayName, setDisplayName] = useState<string>(profile?.displayName || '');
  const [localError, setLocalError] = useState<string | null>(null);
  const [schoolStage, setSchoolStage] = useState<SchoolStage>(profile?.schoolStage || 'middle');
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(profile?.selectedGrade || 6);
  const [subjectBranch, setSubjectBranch] = useState<string>(BRANCH_OPTIONS[0]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setLocalError(null);
      if (profile?.displayName) {
        setDisplayName(profile.displayName);
      }
    }
  }, [open, profile?.displayName]);

  if (!open) return null;

  const handleStageSelect = (stage: SchoolStage) => {
    setSchoolStage(stage);
    const grades = GRADE_OPTIONS_BY_STAGE[stage];
    if (!grades.includes(selectedGrade)) {
      setSelectedGrade(grades[0]);
    }
  };

  const handleSubmit = async () => {
    setLocalError(null);
    clearAuthError();
    const trimmedName = displayName.replace(/\s+/g, ' ').trim();
    if (trimmedName.length > 0 && trimmedName.length < 2) {
      setLocalError('Kullanıcı adı en az 2 karakter olmalıdır.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        role,
        schoolStage,
        selectedGrade,
        subjectBranch: role === 'teacher' ? subjectBranch : undefined,
        displayName: trimmedName || undefined,
      };
      const ok = onboardingMode
        ? await completeOnboarding(payload)
        : await signInWithGoogle(payload);
      if (ok) {
        onSuccess?.();
        onClose();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const isTeacherRole = role === 'teacher';
  const displayedError = localError || authError;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        {!onboardingMode && (
          <button
            type="button"
            onClick={() => {
              clearAuthError();
              onClose();
            }}
            aria-label="Kapat"
            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        )}

        <div className="mb-5">
          <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-teal-700">
            <ShieldCheck className="h-4 w-4" />
            {onboardingMode ? 'Profilini Tamamla' : 'İzzet Hoca Hesabı'}
          </div>
          <h2 id="auth-modal-title" className="font-display text-2xl font-bold text-slate-900">
            {onboardingMode ? 'Rolünü Seç ve Başla' : 'Öğrenci veya Öğretmen Girişi'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {onboardingMode
              ? 'Sınıfını veya öğretmen panelini açmak için hesap türünü belirle.'
              : reasonText || 'İlerlemeni, ağaç düğümlerini, 100+ kelimelik setlerini ve sınıf ödevlerini bulutta sakla.'}
          </p>
        </div>

        {/* Role tabs */}
        <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setRole('student')}
            className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
              role === 'student'
                ? 'bg-white text-teal-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            Öğrenci
          </button>
          <button
            type="button"
            onClick={() => setRole('teacher')}
            className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
              role === 'teacher'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="h-4 w-4" />
            Öğretmen
          </button>
        </div>

        {/* Custom Username / Display Name */}
        <div className="mb-4">
          <label
            htmlFor="auth-display-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
          >
            Kullanıcı Adı <span className="font-normal normal-case text-slate-400">(isteğe bağlı)</span>
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="auth-display-name"
              type="text"
              maxLength={80}
              value={displayName}
              onChange={(e) => {
                setDisplayName(e.target.value);
                if (localError) setLocalError(null);
              }}
              placeholder="Örn: Zeynep Kaya veya Deniz24"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-9 pr-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            Liderlik tablosunda ve sınıflarda bu ad görünür. Boş bırakırsan Google adın kullanılır.
          </p>
        </div>

        {!isTeacherRole ? (
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Kademe Seçimi
              </label>
              <div className="grid grid-cols-2 gap-2">
                {STAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleStageSelect(opt.id)}
                    className={`rounded-xl border p-3 text-left transition ${
                      schoolStage === opt.id
                        ? opt.id === 'primary'
                          ? 'border-amber-400 bg-amber-50 text-amber-900'
                          : 'border-teal-600 bg-teal-50 text-teal-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-sm font-bold">{opt.label}</div>
                    <div className="mt-0.5 text-xs text-slate-500">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {schoolStage !== 'cefr' && (
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Sınıfını Seç
                </label>
                <div className="flex flex-wrap gap-2">
                  {GRADE_OPTIONS_BY_STAGE[schoolStage].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setSelectedGrade(g)}
                      className={`rounded-lg border px-3.5 py-2 text-sm font-bold transition tabular-nums ${
                        selectedGrade === g
                          ? schoolStage === 'primary'
                            ? 'border-amber-500 bg-amber-500 text-white'
                            : 'border-teal-700 bg-teal-700 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {g}. Sınıf
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-xl border border-teal-100 bg-teal-50/70 p-3 text-xs text-teal-900">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                <span>
                  Beceri ağaçlarında ilerle, her ünitenin 100+ kelimelik çalışma setiyle XP topla, sınıf kodunla öğretmeninin ödevlerini takip et.
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Branşınız
              </label>
              <div className="grid grid-cols-2 gap-2">
                {BRANCH_OPTIONS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setSubjectBranch(b)}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                      subjectBranch === b
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Ağırlıklı Çalışma Kademesi
              </label>
              <div className="grid grid-cols-2 gap-2">
                {STAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleStageSelect(opt.id)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                      schoolStage === opt.id
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-3 text-xs text-indigo-950">
              <div className="flex items-start gap-2">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700" />
                <span>
                  Birden fazla sınıf oluşturun, öğrencilerinizi davet koduyla ekleyin, materyal ve ödev gönderip kimin tamamladığını anlık grafiklerle izleyin.
                </span>
              </div>
            </div>
          </div>
        )}

        {displayedError && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-medium text-rose-700">
            {displayedError}
          </div>
        )}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading || submitting}
          className={`mt-5 flex w-full items-center justify-center gap-2.5 rounded-xl px-4 py-3 text-sm font-bold text-white shadow-sm transition disabled:opacity-60 ${
            isTeacherRole
              ? 'bg-indigo-700 hover:bg-indigo-800'
              : schoolStage === 'primary'
              ? 'bg-amber-500 hover:bg-amber-600'
              : 'bg-teal-700 hover:bg-teal-800'
          }`}
        >
          {!onboardingMode && (
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A10.98 10.98 0 0 0 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18a10.99 10.99 0 0 0 0 9.86l3.66-2.84z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A10.98 10.98 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
              />
            </svg>
          )}
          {submitting
            ? 'Kaydediliyor...'
            : onboardingMode
            ? isTeacherRole
              ? 'Öğretmen Olarak Devam Et'
              : 'Öğrenci Olarak Devam Et'
            : isTeacherRole
            ? 'Google ile Öğretmen Girişi Yap'
            : 'Google ile Öğrenci Girişi Yap'}
        </button>

        <p className="mt-3 text-center text-[11px] text-slate-400">
          E-posta adresiniz herkese açık sıralamalarda asla paylaşılmaz.
        </p>
      </div>
    </div>
  );
};
