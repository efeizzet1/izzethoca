import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Flame,
  GraduationCap,
  LogOut,
  Mail,
  Pencil,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  X,
  Zap,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { normalizeUsername, safePublicLabel } from '../lib/userDisplay';
import { ALL_GRADES, GRADE_META, getUnitsByGrade } from '../data/curriculum';
import type { AppView, GradeLevel } from '../types';

interface ProfilePageProps {
  onSelectGrade: (grade: GradeLevel) => void;
  onSignedOut: () => void;
  onNavigate: (view: AppView) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  onSelectGrade,
  onSignedOut,
  onNavigate,
}) => {
  const {
    user,
    profile,
    progressMap,
    nodeProgressMap,
    isAdmin,
    isTeacher,
    needsEmailVerification,
    resendVerificationEmail,
    checkEmailVerified,
    signOutUser,
    updateDisplayName,
  } = useAuth();
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [savingName, setSavingName] = useState(false);
  const [nameMsg, setNameMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [verifyMsg, setVerifyMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [verifyBusy, setVerifyBusy] = useState(false);

  const totalUnitsCompleted = useMemo(
    () => Object.values(progressMap).filter((p) => p.completed).length,
    [progressMap]
  );

  const completedNodesTotal = useMemo(() => {
    const fromMap = Object.values(nodeProgressMap).filter((n) => n.completed).length;
    return Math.max(fromMap, profile?.completedNodesCount ?? 0);
  }, [nodeProgressMap, profile?.completedNodesCount]);

  const gradeStats = useMemo(
    () =>
      ALL_GRADES.map((g) => {
        const units = getUnitsByGrade(g);
        const done = units.filter((u) => progressMap[u.unitKey]?.completed).length;
        const pct = units.length > 0 ? Math.round((done / units.length) * 100) : 0;
        return {
          grade: g,
          label: GRADE_META[g].label,
          cefr: GRADE_META[g].cefr,
          done,
          total: units.length,
          pct,
        };
      }),
    [progressMap]
  );

  if (!user || !profile) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
          <GraduationCap className="mx-auto h-12 w-12 text-indigo-600" />
          <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
            Profilini Görüntülemek İçin Giriş Yap
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            XP puanların, tamamladığın beceri ağacı adımları, kelime ustalığın ve sınıf görevlerin hesabında saklanır.
          </p>
        </div>
      </div>
    );
  }

  const isMember = profile.role === 'member';

  const roleLabel = isAdmin
    ? 'Yönetici Hesabı'
    : isTeacher
      ? 'Öğretmen Hesabı'
      : isMember
        ? 'Normal Üye'
        : 'Öğrenci Hesabı';

  const roleBadgeClass = isAdmin
    ? 'bg-amber-50 text-amber-800 border-amber-200'
    : isTeacher
      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
      : isMember
        ? 'bg-teal-50 text-teal-800 border-teal-200'
        : 'bg-indigo-50 text-indigo-800 border-indigo-200';

  const stageBreakdown = [
    { label: 'İlkokul (2–4. Sınıf)', value: profile.primaryXp ?? 0, bar: 'bg-amber-500' },
    { label: 'Ortaokul (5–8. Sınıf)', value: profile.middleXp ?? 0, bar: 'bg-sky-500' },
    { label: 'Lise (9–12. Sınıf)', value: profile.highXp ?? 0, bar: 'bg-indigo-600' },
    { label: 'CEFR Kurları (A1–C2)', value: profile.cefrXp ?? 0, bar: 'bg-emerald-600' },
  ];

  const langBreakdown = [
    { label: 'İngilizce XP', value: profile.englishXp ?? 0, bar: 'bg-blue-600' },
    { label: 'Almanca XP', value: profile.germanXp ?? 0, bar: 'bg-rose-500' },
  ];

  const maxStageXp = Math.max(100, ...stageBreakdown.map((s) => s.value));
  const maxLangXp = Math.max(100, ...langBreakdown.map((l) => l.value));

  const handleSignOut = async () => {
    await signOutUser();
    onSignedOut();
  };

  return (
    <div className="page-container py-8 space-y-6">
      {needsEmailVerification && (
        <div className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <p className="text-sm font-extrabold text-amber-900">
                E-posta adresiniz henüz onaylanmamış
              </p>
              <p className="text-xs text-amber-800">
                {user.email} adresine gönderdiğimiz doğrulama bağlantısına tıklayın.
              </p>
              {verifyMsg && (
                <p className={`mt-1 text-xs font-semibold ${verifyMsg.type === 'ok' ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {verifyMsg.text}
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              disabled={verifyBusy}
              onClick={async () => {
                setVerifyBusy(true);
                setVerifyMsg(null);
                const res = await resendVerificationEmail();
                setVerifyBusy(false);
                setVerifyMsg({ type: res.ok ? 'ok' : 'err', text: res.message });
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100 disabled:opacity-60 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${verifyBusy ? 'animate-spin' : ''}`} />
              Tekrar Gönder
            </button>
            <button
              type="button"
              disabled={verifyBusy}
              onClick={async () => {
                setVerifyBusy(true);
                setVerifyMsg(null);
                const verified = await checkEmailVerified();
                setVerifyBusy(false);
                setVerifyMsg(
                  verified
                    ? { type: 'ok', text: 'E-posta adresiniz başarıyla onaylandı!' }
                    : { type: 'err', text: 'Henüz onaylanmamış görünüyor. Mail kutunuzu kontrol edin.' }
                );
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3 py-2 text-xs font-bold text-white hover:bg-amber-700 disabled:opacity-60 cursor-pointer"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Onayladım
            </button>
          </div>
        </div>
      )}
      {/* Header Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-slate-900 font-display text-2xl font-bold text-white shadow-sm">
              {(profile.username || safePublicLabel(profile.displayName, 'K'))
                .charAt(0)
                .toUpperCase()}
            </div>
            <div>
              {editingName ? (
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    maxLength={24}
                    value={nameInput}
                    onChange={(e) => setNameInput(normalizeUsername(e.target.value))}
                    placeholder="yeni_kullanici_adi"
                    aria-label="Kullanıcı Adı"
                    autoFocus
                    onKeyDown={async (e) => {
                      if (e.key === 'Enter') {
                        setSavingName(true);
                        setNameMsg(null);
                        const res = await updateDisplayName(nameInput);
                        setSavingName(false);
                        if (res.ok) {
                          setEditingName(false);
                          setNameMsg({ type: 'ok', text: 'Kullanıcı adın güncellendi.' });
                        } else {
                          setNameMsg({ type: 'err', text: res.error || 'Kaydedilemedi.' });
                        }
                      } else if (e.key === 'Escape') {
                        setEditingName(false);
                        setNameMsg(null);
                      }
                    }}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-base font-bold text-slate-900 focus:border-[#065666] focus:outline-none focus:ring-2 focus:ring-[#065666]/20"
                  />
                  <button
                    type="button"
                    disabled={savingName}
                    onClick={async () => {
                      setSavingName(true);
                      setNameMsg(null);
                      const res = await updateDisplayName(nameInput);
                      setSavingName(false);
                      if (res.ok) {
                        setEditingName(false);
                        setNameMsg({ type: 'ok', text: 'Kullanıcı adın güncellendi.' });
                      } else {
                        setNameMsg({ type: 'err', text: res.error || 'Kaydedilemedi.' });
                      }
                    }}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#065666] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#04414D] disabled:opacity-60 cursor-pointer"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Kaydet
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingName(false);
                      setNameMsg(null);
                    }}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
                    aria-label="İptal"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                    @{profile.username || safePublicLabel(profile.displayName, 'kullanici')}
                  </h1>
                  <button
                    type="button"
                    onClick={() => {
                      setNameInput(
                        profile.username ||
                          normalizeUsername(safePublicLabel(profile.displayName, ''))
                      );
                      setNameMsg(null);
                      setEditingName(true);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:border-[#065666] hover:text-[#065666] cursor-pointer"
                  >
                    <Pencil className="h-3 w-3" />
                    Kullanıcı Adını Değiştir
                  </button>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-semibold ${roleBadgeClass}`}
                  >
                    {isAdmin ? (
                      <ShieldCheck className="h-3.5 w-3.5" />
                    ) : isTeacher ? (
                      <GraduationCap className="h-3.5 w-3.5" />
                    ) : (
                      <Award className="h-3.5 w-3.5" />
                    )}
                    {roleLabel}
                  </span>
                </div>
              )}
              {nameMsg && (
                <p
                  className={`mt-1 text-xs font-semibold ${
                    nameMsg.type === 'ok' ? 'text-emerald-700' : 'text-rose-600'
                  }`}
                >
                  {nameMsg.text}
                </p>
              )}
              <p className="mt-1 text-sm text-slate-500">
                {profile.fullName ? `${profile.fullName} · ` : ''}
                {typeof profile.age === 'number' ? `${profile.age} yaş · ` : ''}
                <span>Giriş e-postası (gizli): {user.email}</span>
                {profile.subjectBranch ? ` · Branş: ${profile.subjectBranch}` : ''}
                {!isTeacher && !isMember ? ` · Aktif Sınıf: ${GRADE_META[profile.selectedGrade]?.label || `${profile.selectedGrade}. Sınıf`}` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onNavigate('leaderboard')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
            >
              <Trophy className="h-4 w-4 text-amber-500" />
              Sıralamalar
            </button>
            <button
              onClick={() => onNavigate('classes')}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              <Users className="h-4 w-4" />
              {isTeacher ? 'Sınıflarım' : 'Ödevlerim'}
            </button>
            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
            >
              <LogOut className="h-4 w-4" />
              Çıkış Yap
            </button>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <Zap className="h-4 w-4 text-amber-500" />
              Toplam XP
            </div>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900">
              {profile.xp ?? 0}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <Flame className="h-4 w-4 text-orange-500" />
              Günlük Seri
            </div>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900">
              {profile.streakDays ?? 1} gün
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <Layers className="h-4 w-4 text-indigo-600" />
              Tamamlanan Adım
            </div>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900">
              {completedNodesTotal}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <BookOpen className="h-4 w-4 text-emerald-600" />
              Ustalaşılan Kelime
            </div>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900">
              {profile.vocabMasteredCount ?? 0}
            </p>
          </div>
        </div>
      </div>

      {/* XP Breakdown & Language Split */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Kademe Bazlı XP Dağılımı
            </h2>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {totalUnitsCompleted} ünite bitti
            </span>
          </div>
          <div className="mt-5 space-y-4">
            {stageBreakdown.map((item) => {
              const widthPct = Math.min(100, Math.round((item.value / maxStageXp) * 100));
              return (
                <div key={item.label}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{item.label}</span>
                    <span className="font-semibold tabular-nums text-slate-900">{item.value} XP</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${item.bar}`}
                      style={{ width: `${Math.max(item.value > 0 ? 6 : 0, widthPct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Dil Bazlı XP & Hızlı Erişim
            </h2>
            <Sparkles className="h-4 w-4 text-indigo-500" />
          </div>

          <div className="mt-5 space-y-4">
            {langBreakdown.map((item) => {
              const widthPct = Math.min(100, Math.round((item.value / maxLangXp) * 100));
              return (
                <div key={item.label}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{item.label}</span>
                    <span className="font-semibold tabular-nums text-slate-900">{item.value} XP</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${item.bar}`}
                      style={{ width: `${Math.max(item.value > 0 ? 6 : 0, widthPct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
            <button
              onClick={() => onNavigate('english')}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-semibold text-slate-800 transition hover:border-indigo-300 hover:bg-indigo-50"
            >
              <span>İngilizce Kurlar</span>
              <ArrowRight className="h-4 w-4 text-indigo-600" />
            </button>
            <button
              onClick={() => onNavigate('german')}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-semibold text-slate-800 transition hover:border-rose-300 hover:bg-rose-50"
            >
              <span>Almanca Kurlar</span>
              <ArrowRight className="h-4 w-4 text-rose-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Grade Progress Grid */}
      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Sınıf Bazlı Ünite İlerlemesi
            </h2>
            <p className="text-sm text-slate-500">
              İstediğin sınıfı seçerek Maarif Model Uyumlu beceri ağacına devam edebilirsin.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            Bulut senkronizasyonu aktif
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {gradeStats.map((g) => (
            <button
              key={g.grade}
              onClick={() => onSelectGrade(g.grade)}
              className={`group rounded-2xl border p-4 text-left transition ${
                profile.selectedGrade === g.grade
                  ? 'border-indigo-500 bg-indigo-50/60 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-base font-bold text-slate-900">
                  {g.label}
                </span>
                <span className="text-xs font-semibold text-slate-500">{g.cefr}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-600">
                <span className="tabular-nums">
                  {g.done} / {g.total} ünite
                </span>
                <span className="font-semibold tabular-nums text-indigo-700">%{g.pct}</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${g.pct}%` }}
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
