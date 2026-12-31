import React, { useEffect, useState } from 'react';
import {
  X,
  GraduationCap,
  Users,
  UserCircle2,
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  RefreshCw,
  User,
  Calendar,
  AtSign,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { normalizeUsername, validateUsernameFormat } from '../lib/userDisplay';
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

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  onClose,
  initialMode = 'login',
  onboardingMode = false,
  reasonText,
  onSuccess,
}) => {
  const {
    user,
    profile,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    resendVerificationEmail,
    checkEmailVerified,
    sendPasswordReset,
    completeOnboarding,
    authError,
    clearAuthError,
    loading,
  } = useAuth();

  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [role, setRole] = useState<UserRole>('student');
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [localError, setLocalError] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [verificationStep, setVerificationStep] = useState(false);
  const [checkingVerify, setCheckingVerify] = useState(false);
  const [resending, setResending] = useState(false);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setLocalError(null);
      setInfoMsg(null);
      setVerificationStep(false);
      setRole('student');
      clearAuthError();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialMode]);

  if (!open) return null;

  const isSignup = !onboardingMode && mode === 'signup';
  const isLogin = !onboardingMode && mode === 'login';
  const isStudent = role === 'student';
  const isTeacherRole = role === 'teacher';
  const isMemberRole = role === 'member';
  const needsRoleChoice = onboardingMode && !profile?.role;
  const needsUsernameChoice = isSignup || (onboardingMode && !profile?.username);

  const switchMode = (next: AuthModalMode) => {
    setMode(next);
    setLocalError(null);
    setInfoMsg(null);
    setVerificationStep(false);
    clearAuthError();
    // Login shows only Student / Teacher cards; clamp member back to student
    if (next === 'login' && role === 'member') {
      setRole('student');
    }
  };

  const validateUsernameField = (): { ok: boolean; normalized?: string } => {
    if (!needsUsernameChoice) return { ok: true };
    const check = validateUsernameFormat(username);
    if (!check.ok) {
      setLocalError(check.error || 'Lütfen geçerli bir kullanıcı adı belirleyin.');
      return { ok: false };
    }
    return { ok: true, normalized: check.normalized };
  };

  const validateStudentFields = (): { ok: boolean; cleanName?: string; cleanAge?: number } => {
    const requiringStudent = isSignup || needsRoleChoice;
    if (!isStudent || !requiringStudent) {
      return { ok: true };
    }
    const cleanName = fullName.replace(/\s+/g, ' ').trim();
    if (cleanName.length < 2) {
      setLocalError('Öğrenci üyeliği için Ad Soyad bilginizi girmeniz zorunludur.');
      return { ok: false };
    }
    const parsedAge = Number.parseInt(age.trim(), 10);
    if (!age.trim() || Number.isNaN(parsedAge) || parsedAge < 5 || parsedAge > 120) {
      setLocalError('Öğrenci üyeliği için geçerli bir yaş (5–120) girmeniz zorunludur.');
      return { ok: false };
    }
    return { ok: true, cleanName, cleanAge: parsedAge };
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setInfoMsg(null);
    clearAuthError();

    const identifier = email.trim();
    if (!identifier) {
      setLocalError(isSignup ? 'Lütfen geçerli bir e-posta adresi girin.' : 'Lütfen kullanıcı adı veya e-posta adresinizi girin.');
      return;
    }
    if (isSignup && !EMAIL_REGEX.test(identifier.toLowerCase())) {
      setLocalError('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }
    if (password.length < 8) {
      setLocalError('Şifreniz en az 8 karakterden oluşmalıdır.');
      return;
    }

    if (isSignup) {
      const usernameCheck = validateUsernameField();
      if (!usernameCheck.ok || !usernameCheck.normalized) return;

      const studentCheck = validateStudentFields();
      if (!studentCheck.ok) return;

      const cleanEmail = identifier.toLowerCase();
      setSubmitting(true);
      try {
        const res = await signUpWithEmail({
          email: cleanEmail,
          password,
          username: usernameCheck.normalized,
          role,
          schoolStage: 'middle',
          selectedGrade: 6,
          displayName: usernameCheck.normalized,
          fullName: studentCheck.cleanName,
          age: studentCheck.cleanAge,
        });
        if (res.ok) {
          setVerificationStep(true);
          setInfoMsg(
            res.verificationSent
              ? `Doğrulama bağlantısı ${cleanEmail} adresine gönderildi. Gelen kutusunda göremiyorsanız Spam / Gereksiz klasörünü kontrol edin.`
              : 'Hesabınız oluşturuldu ancak doğrulama e-postası gönderilemedi. Aşağıdan tekrar deneyebilir veya birkaç dakika sonra yeniden gönderebilirsiniz.'
          );
        }
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Login mode (accepts username OR email)
    setSubmitting(true);
    try {
      const res = await signInWithEmail({ identifier, password });
      if (res.ok) {
        if (res.unverified) {
          setVerificationStep(true);
          setInfoMsg('E-posta adresiniz henüz onaylanmamış. Lütfen gelen kutunuzdaki onay bağlantısına tıklayın.');
          return;
        }
        onSuccess?.(res.role || role);
        onClose();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSubmit = async () => {
    setLocalError(null);
    setInfoMsg(null);
    clearAuthError();

    const usernameCheck = validateUsernameField();
    if (!usernameCheck.ok) return;

    const studentCheck = validateStudentFields();
    if (!studentCheck.ok) return;

    setSubmitting(true);
    try {
      const payload = {
        role,
        schoolStage: 'middle' as const,
        selectedGrade: 6 as const,
        username: usernameCheck.normalized,
        fullName: studentCheck.cleanName,
        age: studentCheck.cleanAge,
      };
      const ok = onboardingMode
        ? await completeOnboarding(payload)
        : await signInWithGoogle(isSignup ? payload : undefined);
      if (ok) {
        onSuccess?.(profile?.role || role);
        onClose();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handlePasswordReset = async () => {
    setLocalError(null);
    setInfoMsg(null);
    clearAuthError();
    if (!email.trim()) {
      setLocalError('Şifre sıfırlamak için önce kullanıcı adınızı veya e-posta adresinizi yukarıdaki alana yazın.');
      return;
    }
    setResetting(true);
    try {
      const res = await sendPasswordReset(email);
      if (res.ok) {
        setInfoMsg(res.message);
      } else {
        setLocalError(res.message);
      }
    } finally {
      setResetting(false);
    }
  };

  const handleResendVerification = async () => {
    setLocalError(null);
    setResending(true);
    try {
      const res = await resendVerificationEmail();
      if (res.ok) {
        setInfoMsg(res.message);
      } else {
        setLocalError(res.message);
      }
    } finally {
      setResending(false);
    }
  };

  const handleCheckVerified = async () => {
    setLocalError(null);
    setCheckingVerify(true);
    try {
      const verified = await checkEmailVerified();
      if (verified) {
        onSuccess?.(role);
        onClose();
      } else {
        setLocalError(
          'E-posta adresiniz henüz onaylanmış görünmüyor. Gelen kutunuzu (ve Spam/Gereksiz klasörünü) kontrol edip bağlantıya tıkladıktan sonra tekrar deneyin.'
        );
      }
    } finally {
      setCheckingVerify(false);
    }
  };

  const displayedError = localError || authError;

  const accentBtnClass = isTeacherRole
    ? 'bg-indigo-600 border-indigo-800 hover:bg-indigo-700'
    : isMemberRole
    ? 'bg-emerald-600 border-emerald-800 hover:bg-emerald-700'
    : 'bg-[#065666] border-[#04414D] hover:bg-[#04414D]';

  const submitLabel = onboardingMode
    ? !needsRoleChoice
      ? 'Kullanıcı Adını Kaydet ve Devam Et'
      : isTeacherRole
      ? 'Öğretmen Panelini Aç'
      : isMemberRole
      ? 'Normal Üye Olarak Başla'
      : 'Öğrenci Olarak Başla'
    : isSignup
    ? isTeacherRole
      ? 'E-posta ile Öğretmen Üye Ol'
      : isMemberRole
      ? 'E-posta ile Normal Üye Ol'
      : 'E-posta ile Öğrenci Üye Ol'
    : isTeacherRole
    ? 'Öğretmen Girişi Yap'
    : 'Öğrenci Girişi Yap';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xl">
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

        {/* ================= EMAIL VERIFICATION STEP ================= */}
        {verificationStep ? (
          <div className="space-y-5 text-center py-2">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <Mail className="h-8 w-8" />
            </div>
            <div>
              <h2 id="auth-modal-title" className="font-display text-2xl font-extrabold text-slate-900">
                E-posta Onayı Bekleniyor
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                <strong className="text-slate-900">{user?.email || email}</strong> adresine bir onay bağlantısı gönderdik.
                Lütfen mail kutunuzdaki bağlantıya tıklayıp hesabınızı doğrulayın.
              </p>
            </div>

            {infoMsg && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
                {infoMsg}
              </div>
            )}
            {displayedError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                {displayedError}
              </div>
            )}

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                disabled={checkingVerify}
                onClick={handleCheckVerified}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-[#04414D] bg-[#065666] px-4 py-3 text-sm font-extrabold text-white hover:bg-[#04414D] disabled:opacity-60 cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                {checkingVerify ? 'Kontrol ediliyor...' : 'E-postamı Onayladım, Kontrol Et'}
              </button>

              <button
                type="button"
                disabled={resending}
                onClick={handleResendVerification}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-60 cursor-pointer"
              >
                <RefreshCw className={`h-4 w-4 ${resending ? 'animate-spin' : ''}`} />
                {resending ? 'Gönderiliyor...' : 'Doğrulama Mailini Tekrar Gönder'}
              </button>

              <button
                type="button"
                onClick={() => {
                  onSuccess?.(role);
                  onClose();
                }}
                className="mt-1 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Şimdilik siteye devam et
              </button>
            </div>
          </div>
        ) : (
          /* ================= LOGIN / SIGNUP / ONBOARDING FORM ================= */
          <>
            <div className="mb-4 pr-7">
              <div className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#065666]">
                <ShieldCheck className="h-4 w-4" />
                {onboardingMode
                  ? !needsRoleChoice
                    ? 'Kullanıcı Adı Belirle'
                    : 'Hesabını Tamamla'
                  : isSignup
                  ? 'Yeni Hesap Oluştur'
                  : 'İzzet Hoca Giriş'}
              </div>
              <h2 id="auth-modal-title" className="font-display text-2xl font-extrabold text-slate-900">
                {onboardingMode
                  ? !needsRoleChoice
                    ? 'Kullanıcı Adını Seç'
                    : 'Nasıl devam etmek istiyorsun?'
                  : isSignup
                  ? 'Üye Ol'
                  : 'Giriş Yap'}
              </h2>
              {onboardingMode && !profile?.username && (
                <p className="mt-1 text-xs text-slate-600">
                  Sıralamalarda ve sınıf listelerinde e-posta adresin yerine seçeceğin kullanıcı adı görünür.
                </p>
              )}
              {reasonText && !onboardingMode && (
                <p className="mt-1 text-xs text-slate-600">{reasonText}</p>
              )}
            </div>

            {/* Mode Switcher Tabs (Giriş Yap / Üye Ol) */}
            {!onboardingMode && (
              <div className="mb-4 grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className={`rounded-xl py-2 text-sm font-extrabold transition cursor-pointer ${
                    isLogin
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
            )}

            {/* Role Cards: 2 choices on Login, 3 choices on Signup / Onboarding (hidden if legacy user already has role) */}
            {(!onboardingMode || needsRoleChoice) && (
            <div
              className={`mb-4 grid gap-2.5 ${
                isLogin ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setRole('student');
                  setLocalError(null);
                }}
                className={`rounded-2xl border-2 p-3 text-left transition cursor-pointer ${
                  role === 'student'
                    ? 'border-[#065666] bg-[#E0F2F4]/60 shadow-xs ring-2 ring-[#065666]/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div
                  className={`mb-2 flex h-9 w-9 items-center justify-center rounded-xl ${
                    role === 'student'
                      ? 'bg-[#065666] text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <GraduationCap className="h-5 w-5" />
                </div>
                <p className="font-display text-sm font-extrabold text-slate-900 leading-tight">
                  {isLogin ? 'Öğrenci Girişi' : 'Öğrenci Üye'}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-600 leading-snug">
                  Tüm ders, UNIT ve sınavlara eriş.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setRole('teacher');
                  setLocalError(null);
                }}
                className={`rounded-2xl border-2 p-3 text-left transition cursor-pointer ${
                  role === 'teacher'
                    ? 'border-indigo-600 bg-indigo-50/80 shadow-xs ring-2 ring-indigo-600/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div
                  className={`mb-2 flex h-9 w-9 items-center justify-center rounded-xl ${
                    role === 'teacher'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Users className="h-5 w-5" />
                </div>
                <p className="font-display text-sm font-extrabold text-slate-900 leading-tight">
                  {isLogin ? 'Öğretmen Girişi' : 'Öğretmen Üye'}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-600 leading-snug">
                  Sınıf kur, ödev ver, takip et.
                </p>
              </button>

              {!isLogin && (
                <button
                  type="button"
                  onClick={() => {
                    setRole('member');
                    setLocalError(null);
                  }}
                  className={`rounded-2xl border-2 p-3 text-left transition cursor-pointer ${
                    role === 'member'
                      ? 'border-emerald-600 bg-emerald-50/80 shadow-xs ring-2 ring-emerald-600/20'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div
                    className={`mb-2 flex h-9 w-9 items-center justify-center rounded-xl ${
                      role === 'member'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <UserCircle2 className="h-5 w-5" />
                  </div>
                  <p className="font-display text-sm font-extrabold text-slate-900 leading-tight">
                    Normal Üye
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600 leading-snug">
                    Bireysel dil öğren ve pratik yap.
                  </p>
                </button>
              )}
            </div>
            )}

            {/* Mandatory Username Field (Signup for Email/Google OR Onboarding when missing) */}
            {needsUsernameChoice && (
              <div className="mb-4 rounded-2xl border border-[#065666]/25 bg-[#E0F2F4]/40 p-3.5">
                <label
                  htmlFor="auth-username"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-[#065666]"
                >
                  Kullanıcı Adı <span className="text-rose-500">*</span>
                  <span className="ml-1 font-normal normal-case text-slate-500">(listelerde bu ad görünür)</span>
                </label>
                <div className="relative">
                  <AtSign className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#065666]" />
                  <input
                    id="auth-username"
                    type="text"
                    maxLength={24}
                    autoComplete="username"
                    required
                    value={username}
                    onChange={(e) => {
                      setUsername(normalizeUsername(e.target.value));
                      if (localError) setLocalError(null);
                    }}
                    placeholder="orn: zeynep_6a"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:border-[#065666] focus:outline-none focus:ring-2 focus:ring-[#065666]/20"
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-slate-600">
                  3–24 karakter: küçük İngilizce harf (a–z), rakam (0–9), nokta (.) veya alt çizgi (_).
                </p>
              </div>
            )}

            {/* Required Student Info (Ad Soyad + Yaş) on Signup / Onboarding */}
            {(isSignup || needsRoleChoice) && isStudent && (
              <div className="mb-4 grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl border border-[#065666]/20 bg-[#E0F2F4]/35 p-3.5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="auth-full-name"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-[#065666]"
                  >
                    Ad Soyad <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="auth-full-name"
                      type="text"
                      maxLength={80}
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (localError) setLocalError(null);
                      }}
                      placeholder="Örn: Zeynep Kaya"
                      className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#065666] focus:outline-none focus:ring-2 focus:ring-[#065666]/20"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="auth-age"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-[#065666]"
                  >
                    Yaş <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="auth-age"
                      type="number"
                      min={5}
                      max={120}
                      required
                      value={age}
                      onChange={(e) => {
                        setAge(e.target.value);
                        if (localError) setLocalError(null);
                      }}
                      placeholder="12"
                      className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#065666] focus:outline-none focus:ring-2 focus:ring-[#065666]/20"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Email/Username & Password Form (Hidden only in onboardingMode) */}
            {!onboardingMode && (
              <form onSubmit={handleEmailSubmit} className="space-y-3 mb-4">
                <div>
                  <label
                    htmlFor="auth-email"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500"
                  >
                    {isSignup ? 'E-posta Adresi' : 'Kullanıcı Adı veya E-posta'}
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="auth-email"
                      type={isSignup ? 'email' : 'text'}
                      autoComplete={isSignup ? 'email' : 'username'}
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (localError) setLocalError(null);
                      }}
                      placeholder={isSignup ? 'ornek@mail.com' : 'kullanici_adi veya ornek@mail.com'}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-9 pr-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#065666] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#065666]/20"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <label
                      htmlFor="auth-password"
                      className="text-[11px] font-bold uppercase tracking-wide text-slate-500"
                    >
                      Şifre <span className="font-normal normal-case text-slate-400">(en az 8 karakter)</span>
                    </label>
                    {isLogin && (
                      <button
                        type="button"
                        disabled={resetting}
                        onClick={handlePasswordReset}
                        className="text-[11px] font-bold text-[#065666] hover:underline disabled:opacity-60 cursor-pointer"
                      >
                        {resetting ? 'Gönderiliyor...' : 'Şifremi Unuttum'}
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete={isSignup ? 'new-password' : 'current-password'}
                      minLength={8}
                      required
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (localError) setLocalError(null);
                      }}
                      placeholder="En az 8 karakter"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-9 pr-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#065666] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#065666]/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {infoMsg && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 leading-relaxed">
                    {infoMsg}
                  </div>
                )}

                {displayedError && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700 leading-relaxed">
                    {displayedError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || submitting}
                  className={`flex w-full items-center justify-center gap-2 rounded-2xl border-b-4 px-4 py-3 text-sm font-extrabold text-white shadow-sm transition disabled:opacity-60 cursor-pointer ${accentBtnClass}`}
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {submitting ? 'İşlem yapılıyor...' : submitLabel}
                </button>
              </form>
            )}

            {onboardingMode && displayedError && (
              <div className="mb-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700 leading-relaxed">
                {displayedError}
              </div>
            )}

            {!onboardingMode && (
              <div className="relative my-3.5 flex items-center justify-center">
                <div className="w-full border-t border-slate-200" />
                <span className="bg-white px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0">
                  veya
                </span>
                <div className="w-full border-t border-slate-200" />
              </div>
            )}

            <button
              type="button"
              onClick={handleGoogleSubmit}
              disabled={loading || submitting}
              className={`flex w-full items-center justify-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-extrabold transition disabled:opacity-60 cursor-pointer ${
                onboardingMode
                  ? `border-b-4 text-white shadow-sm ${accentBtnClass}`
                  : 'border-2 border-slate-200 border-b-4 bg-white text-slate-800 hover:bg-slate-50 hover:border-slate-300'
              }`}
            >
              {!onboardingMode && (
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
              )}
              {onboardingMode
                ? submitLabel
                : isSignup
                ? 'Google ile Üye Ol'
                : 'Google ile Giriş Yap'}
            </button>

            <p className="mt-3 text-center text-[11px] text-slate-400">
              Sıralamalarda ve sınıf listelerinde yalnızca seçtiğiniz kullanıcı adı görünür; e-posta adresiniz herkese açık listelerde gizli tutulur.
            </p>
          </>
        )}
      </div>
    </div>
  );
};
