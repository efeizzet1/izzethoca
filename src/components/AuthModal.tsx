import React, { useEffect, useState } from 'react';
import {
  X,
  GraduationCap,
  Users,
  UserCircle2,
  ShieldCheck,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../types';

export type AuthModalMode = 'login' | 'signup';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  initialMode?: AuthModalMode;
  onboardingMode?: boolean;
  reasonText?: string;
  onSuccess?: (role: UserRole) => void;
}

const GOOGLE_ICON = (
  <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A10.98 10.98 0 0 0 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18a10.99 10.99 0 0 0 0 9.86l3.66-2.84z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A10.98 10.98 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
    />
  </svg>
);

const SIGNUP_ROLES: {
  role: UserRole;
  title: string;
  desc: string;
  icon: typeof GraduationCap;
  cardClass: string;
  iconBgClass: string;
  ctaClass: string;
}[] = [
  {
    role: 'student',
    title: 'Öğrenci Üye',
    desc: 'Tüm ders, UNIT ve sınavlara eriş.',
    icon: GraduationCap,
    cardClass:
      'border-[#065666]/30 bg-[#E0F2F4]/45 hover:border-[#065666] hover:bg-[#E0F2F4]/80',
    iconBgClass: 'bg-[#065666] text-white',
    ctaClass: 'text-[#065666]',
  },
  {
    role: 'teacher',
    title: 'Öğretmen Üye',
    desc: 'Sınıf kur, ödev ver, takip et.',
    icon: Users,
    cardClass:
      'border-indigo-200 bg-indigo-50/55 hover:border-indigo-600 hover:bg-indigo-50',
    iconBgClass: 'bg-indigo-600 text-white',
    ctaClass: 'text-indigo-700',
  },
  {
    role: 'member',
    title: 'Normal Üye',
    desc: 'Bireysel dil öğren ve pratik yap.',
    icon: UserCircle2,
    cardClass:
      'border-emerald-200 bg-emerald-50/55 hover:border-emerald-600 hover:bg-emerald-50',
    iconBgClass: 'bg-emerald-600 text-white',
    ctaClass: 'text-emerald-700',
  },
];

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  onClose,
  initialMode = 'login',
  reasonText,
  onSuccess,
}) => {
  const { profile, signInWithGoogle, authError, clearAuthError, loading } = useAuth();
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [busyRole, setBusyRole] = useState<UserRole | 'login' | null>(null);

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setBusyRole(null);
      clearAuthError();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialMode]);

  if (!open) return null;

  const isSignup = mode === 'signup';
  const isBusy = loading || busyRole !== null;

  const switchMode = (next: AuthModalMode) => {
    setMode(next);
    setBusyRole(null);
    clearAuthError();
  };

  const handleDirectGoogleSignup = async (role: UserRole) => {
    clearAuthError();
    setBusyRole(role);
    try {
      const ok = await signInWithGoogle({
        role,
        schoolStage: 'middle',
        selectedGrade: 6,
      });
      if (ok) {
        onSuccess?.(profile?.role || role);
        onClose();
      }
    } finally {
      setBusyRole(null);
    }
  };

  const handleDirectGoogleLogin = async () => {
    clearAuthError();
    setBusyRole('login');
    try {
      const ok = await signInWithGoogle();
      if (ok) {
        onSuccess?.(profile?.role || 'student');
        onClose();
      }
    } finally {
      setBusyRole(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xl">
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

        <div className="mb-4 pr-7">
          <div className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#065666]">
            <ShieldCheck className="h-4 w-4" />
            {isSignup ? 'Yeni Hesap Oluştur' : 'İzzet Hoca Giriş'}
          </div>
          <h2 id="auth-modal-title" className="font-display text-2xl font-extrabold text-slate-900">
            {isSignup ? 'Üye Ol' : 'Giriş Yap'}
          </h2>
          {reasonText && (
            <p className="mt-1 text-xs text-slate-600">{reasonText}</p>
          )}
        </div>

        {/* Mode Switcher Tabs (Giriş Yap / Üye Ol) */}
        <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => switchMode('login')}
            className={`rounded-xl py-2 text-sm font-extrabold transition cursor-pointer ${
              !isSignup
                ? 'bg-white text-[#065666] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Giriş Yap
          </button>
          <button
            type="button"
            onClick={() => switchMode('signup')}
            className={`rounded-xl py-2 text-sm font-extrabold transition cursor-pointer ${
              isSignup
                ? 'bg-white text-[#065666] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Üye Ol
          </button>
        </div>

        {authError && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700 leading-relaxed"
          >
            {authError}
          </div>
        )}

        {isSignup ? (
          <div className="space-y-3">
            <p className="text-xs text-slate-600 leading-relaxed">
              Üyelik türünü seçin ve Google hesabınızla tek tıkla hemen başlayın.
            </p>
            {SIGNUP_ROLES.map((item) => {
              const Icon = item.icon;
              const isItemBusy = busyRole === item.role;
              return (
                <button
                  key={item.role}
                  type="button"
                  disabled={isBusy}
                  onClick={() => void handleDirectGoogleSignup(item.role)}
                  className={`w-full flex items-center gap-3.5 rounded-2xl border-2 p-4 text-left transition disabled:opacity-60 cursor-pointer ${item.cardClass}`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconBgClass}`}
                  >
                    {isItemBusy ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Icon className="h-5 w-5" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-base font-extrabold text-slate-900 leading-tight">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200/90 px-2.5 py-1.5 text-[11px] font-bold shadow-xs ${item.ctaClass}`}
                  >
                    {GOOGLE_ICON}
                    <span className="hidden sm:inline">Google</span>
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Google hesabınızla hızlı ve güvenli bir şekilde giriş yapın.
            </p>
            <button
              type="button"
              onClick={() => void handleDirectGoogleLogin()}
              disabled={isBusy}
              className="flex w-full items-center justify-center gap-2.5 rounded-2xl border-2 border-slate-200 border-b-4 bg-white px-4 py-3.5 text-sm font-extrabold text-slate-800 shadow-xs transition hover:border-[#065666]/50 hover:bg-slate-50 disabled:opacity-60 cursor-pointer"
            >
              {busyRole === 'login' ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#065666]" />
              ) : (
                GOOGLE_ICON
              )}
              {busyRole === 'login' ? 'Bağlanıyor...' : 'Google ile Giriş Yap'}
            </button>
          </div>
        )}

        <p className="mt-4 text-center text-[11px] text-slate-400">
          Adınız ve kullanıcı adınız Google hesabınızdan alınır; e-posta adresiniz herkese açık listelerde gösterilmez.
        </p>
      </div>
    </div>
  );
};
