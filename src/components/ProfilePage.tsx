import { LogOut, ArrowRight } from 'lucide-react';
import type { GradeLevel } from '../types';
import { ALL_GRADES, getUnitsByGrade } from '../data/curriculum';
import { useAuth } from '../context/AuthContext';

interface ProfilePageProps {
  onSelectGrade: (grade: GradeLevel) => void;
  onSignedOut: () => void;
}

export function ProfilePage({ onSelectGrade, onSignedOut }: ProfilePageProps) {
  const { user, profile, progressMap, signOutUser, updateSelectedGrade, isAdmin } = useAuth();

  if (!user || !profile) {
    return null;
  }

  const handleLogout = async () => {
    await signOutUser();
    onSignedOut();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-8 border-b border-slate-200">
        <div>
          <p className="text-xs font-mono text-[#0B5D6B]">
            {isAdmin ? 'Yönetici Hesabı' : 'Öğrenci Hesabı'}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-slate-900">
            {profile.displayName}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{user.email}</p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Çıkış Yap
        </button>
      </div>

      {/* Stats row */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 bg-white border border-slate-200 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
        <div className="p-6">
          <p className="font-mono text-3xl font-bold text-slate-900 tabular-nums">
            {profile.completedCount}
          </p>
          <p className="mt-1 text-sm text-slate-600">Tamamlanan ünite</p>
        </div>
        <div className="p-6">
          <p className="font-mono text-3xl font-bold text-[#0B5D6B] tabular-nums">
            {profile.xp} XP
          </p>
          <p className="mt-1 text-sm text-slate-600">Toplam öğrenme puanı</p>
        </div>
        <div className="p-6">
          <p className="font-mono text-3xl font-bold text-slate-900 tabular-nums">
            {profile.streakDays} gün
          </p>
          <p className="mt-1 text-sm text-slate-600">Çalışma serisi</p>
        </div>
      </div>

      {/* Grade Progress Breakdown */}
      <div className="mt-10">
        <h2 className="font-display text-xl font-bold text-slate-900">
          Sınıf Bazlı İlerleme
        </h2>
        <div className="mt-4 space-y-3">
          {ALL_GRADES.map((grade) => {
            const units = getUnitsByGrade(grade);
            const done = units.filter((u) => progressMap[u.unitKey]?.completed).length;
            const pct = units.length > 0 ? Math.round((done / units.length) * 100) : 0;
            const isDefault = profile.selectedGrade === grade;
            return (
              <div
                key={grade}
                className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-900">
                      {grade}. Sınıf {isDefault ? '· Aktif' : ''}
                    </span>
                    <span className="font-mono text-xs text-slate-600 tabular-nums">
                      {done} / {units.length} tema (%{pct})
                    </span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-[#0B5D6B] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={async () => {
                    await updateSelectedGrade(grade);
                    onSelectGrade(grade);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5D6B] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Ünitelere Git
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
