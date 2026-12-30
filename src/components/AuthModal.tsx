import React, { useEffect, useState } from 'react';
import { X, GraduationCap, Users, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../types';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onboardingMode?: boolean;
  reasonText?: string;
  onSuccess?: (role: UserRole) => void;
}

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
        schoolStage: 'middle' as const,
        selectedGrade: 6 as const,
        displayName: trimmedName || undefined,
      };
      const ok = onboardingMode
        ? await completeOnboarding(payload)
        : await signInWithGoogle(payload);
      if (ok) {
        onSuccess?.(role);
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
      <div className="relative w-full max-w-md max-h-[92vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xl">
        {!onboardingMode && (
          <button
            type="button"
            onClick={() => {
              clearAuthError();
              onClose();
            }}
            aria-label="Kapat"
            className="absolute right-4 top-4 rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        )}

        <div className="mb-5">
          <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#065666]">
            <ShieldCheck className="h-4 w-4" />
            {onboardingMode ? 'Hesap Türünü Seç' : 'İzzet Hoca Üyelik'}
          </div>
          <h2 id="auth-modal-title" className="font-display text-2xl font-extrabold text-slate-900">
            {onboardingMode ? 'Nasıl devam etmek istiyorsun?' : 'Üyelik Türünü Seç'}
          </h2>
          {reasonText && !onboardingMode && (
            <p className="mt-1 text-sm text-slate-600">{reasonText}</p>
          )}
        </div>

        {/* ONLY 2 Role Choices */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          <button
            type="button"
            onClick={() => setRole('student')}
            className={`rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
              role === 'student'
                ? 'border-[#065666] bg-[#E0F2F4]/60 shadow-sm ring-2 ring-[#065666]/20'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <div
              className={`mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl ${
                role === 'student'
                  ? 'bg-[#065666] text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              <GraduationCap className="h-6 w-6" />
            </div>
            <p className="font-display text-base font-extrabold text-slate-900">
              Öğrenci Üye
            </p>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Tüm derslere, ağaçlara, oyunlara ve sınavlara doğrudan eriş.
            </p>
          </button>

          <button
            type="button"
            onClick={() => setRole('teacher')}
            className={`rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
              role === 'teacher'
                ? 'border-indigo-600 bg-indigo-50/80 shadow-sm ring-2 ring-indigo-600/20'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <div
              className={`mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl ${
                role === 'teacher'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              <Users className="h-6 w-6" />
            </div>
            <p className="font-display text-base font-extrabold text-slate-900">
              Öğretmen Üye
            </p>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Sınıf oluştur, ödev ver ve öğrencilerini panelden takip et.
            </p>
          </button>
        </div>

        {/* Optional Username */}
        <div className="mb-4">
          <label
            htmlFor="auth-display-name"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500"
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
              placeholder="Örn: Zeynep Kaya"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-9 pr-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#065666] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#065666]/20"
            />
          </div>
        </div>

        {displayedError && (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700 leading-relaxed">
            {displayedError}
          </div>
        )}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading || submitting}
          className={`flex w-full items-center justify-center gap-2.5 rounded-2xl border-b-4 px-4 py-3.5 text-sm font-extrabold text-white shadow-sm transition disabled:opacity-60 cursor-pointer ${
            isTeacherRole
              ? 'bg-indigo-600 border-indigo-800 hover:bg-indigo-700'
              : 'bg-[#065666] border-[#04414D] hover:bg-[#04414D]'
          }`}
        >
          {!onboardingMode && (
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
            ? 'Giriş yapılıyor...'
            : onboardingMode
            ? isTeacherRole
              ? 'Öğretmen Panelini Aç'
              : 'Öğrenci Olarak Başla'
            : isTeacherRole
            ? 'Google ile Öğretmen Girişi Yap'
            : 'Google ile Öğrenci Girişi Yap'}
        </button>

        <p className="mt-3 text-center text-[11px] text-slate-400">
          E-posta adresiniz herkese açık sıralamalarda paylaşılmaz.
        </p>
      </div>
    </div>
  );
};
