import React, { useEffect, useState } from 'react';
import { Award, Flame, Globe, GraduationCap, School, Trophy } from 'lucide-react';
import { fetchLeaderboard, type LeaderboardSortField } from '../lib/classroomApi';
import { useAuth } from '../context/AuthContext';
import { safePublicLabel } from '../lib/userDisplay';
import { LanguageFlag } from './LanguageFlag';
import type { GradeLevel, LeaderboardEntry, SchoolStage } from '../types';

type BoardTab = 'general' | 'stages' | 'languages' | 'grades';

const ALL_GRADES: GradeLevel[] = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const STAGE_OPTIONS: { id: SchoolStage; field: LeaderboardSortField; label: string; desc: string }[] = [
  { id: 'primary', field: 'primaryXp', label: 'İlkokul (2–4)', desc: 'İlkokul tema ve kelime XP liderleri' },
  { id: 'middle', field: 'middleXp', label: 'Ortaokul (5–8)', desc: 'Ortaokul ünite ve sınav XP liderleri' },
  { id: 'high', field: 'highXp', label: 'Lise (9–12)', desc: 'Lise ileri seviye XP liderleri' },
  { id: 'cefr', field: 'cefrXp', label: 'Dil Kurları (A1–C2)', desc: 'Genel İngilizce ve Almanca kur XP liderleri' },
];

function getScore(entry: LeaderboardEntry, field: LeaderboardSortField): number {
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

export const LeaderboardPage: React.FC = () => {
  const { user, profile } = useAuth();
  const [tab, setTab] = useState<BoardTab>('general');
  const [stageField, setStageField] = useState<LeaderboardSortField>('primaryXp');
  const [langField, setLangField] = useState<LeaderboardSortField>('englishXp');
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(
    (profile?.selectedGrade as GradeLevel) || 5
  );

  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const activeField: LeaderboardSortField =
    tab === 'general' ? 'xp' : tab === 'stages' ? stageField : tab === 'languages' ? langField : 'xp';

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetchLeaderboard({
      orderByField: activeField,
      grade: tab === 'grades' ? selectedGrade : undefined,
      maxResults: 50,
    })
      .then((list) => {
        if (!active) return;
        setEntries(list.filter((entry) => entry.xp > 0 && getScore(entry, activeField) > 0));
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError('Liderlik tablosu yüklenirken bir hata oluştu.');
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [tab, activeField, selectedGrade]);

  const topThree = entries.slice(0, 3);

  return (
    <div className="page-container py-8 space-y-6 animate-fade-up">
      {/* Header */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E0F2F4] text-[#065666]">
              <Trophy className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">XP Sıralamaları</h1>
              <p className="text-sm text-[#475569]">
                Genel, okul kademesi, dil bazlı ve sınıf sınıf canlı başarı tablosu.
              </p>
            </div>
          </div>
          {profile && (
            <div className="rounded-xl bg-[#ECFDF5] px-4 py-2 text-sm font-extrabold text-[#047857] tabular-nums">
              Toplam XP: {(profile.xp ?? 0).toLocaleString('tr-TR')}
            </div>
          )}
        </div>

        {/* Category tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {(
            [
              { id: 'general', label: 'Genel Sıralama', icon: Trophy },
              { id: 'stages', label: 'Okul Kademeleri', icon: School },
              { id: 'languages', label: 'İngilizce / Almanca', icon: Globe },
              { id: 'grades', label: 'Sınıf Sınıf (2–12)', icon: GraduationCap },
            ] as { id: BoardTab; label: string; icon: React.FC<{ className?: string }> }[]
          ).map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-bold transition ${
                  active
                    ? 'bg-[#065666] text-white shadow-sm'
                    : 'bg-[#F1F6F8] text-[#475569] hover:bg-[#E0F2F4] hover:text-[#065666]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Sub-filters */}
        {tab === 'stages' && (
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {STAGE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStageField(opt.field)}
                className={`rounded-xl border p-3 text-left transition ${
                  stageField === opt.field
                    ? 'border-[#065666] bg-[#E0F2F4]/70 text-[#065666]'
                    : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50'
                }`}
              >
                <div className="text-sm font-extrabold">{opt.label}</div>
                <div className="mt-0.5 text-[11px] opacity-80">{opt.desc}</div>
              </button>
            ))}
          </div>
        )}

        {tab === 'languages' && (
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setLangField('englishXp')}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-bold transition cursor-pointer ${
                langField === 'englishXp'
                  ? 'border-[#065666] bg-[#E0F2F4] text-[#065666]'
                  : 'border-[#E2E8F0] bg-white text-[#475569]'
              }`}
            >
              <LanguageFlag lang="en" size="sm" />
              İngilizce XP
            </button>
            <button
              type="button"
              onClick={() => setLangField('germanXp')}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-bold transition cursor-pointer ${
                langField === 'germanXp'
                  ? 'border-[#065666] bg-[#E0F2F4] text-[#065666]'
                  : 'border-[#E2E8F0] bg-white text-[#475569]'
              }`}
            >
              <LanguageFlag lang="de" size="sm" />
              Almanca XP
            </button>
          </div>
        )}

        {tab === 'grades' && (
          <div className="mt-4 flex flex-wrap gap-2">
            {ALL_GRADES.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setSelectedGrade(g)}
                className={`rounded-xl px-3.5 py-2 text-xs font-extrabold tabular-nums transition ${
                  selectedGrade === g
                    ? g <= 4
                      ? 'bg-amber-500 text-white'
                      : 'bg-[#065666] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {g}. Sınıf
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Podium top 3 */}
      {!loading && !error && topThree.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-3">
          {topThree.map((entry, idx) => {
            const colors = [
              'border-amber-300 bg-gradient-to-b from-amber-50 to-white',
              'border-slate-300 bg-gradient-to-b from-slate-50 to-white',
              'border-orange-200 bg-gradient-to-b from-orange-50 to-white',
            ];
            return (
              <div
                key={entry.uid}
                className={`rounded-2xl border-2 p-5 text-center shadow-sm ${colors[idx]}`}
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm text-base font-extrabold text-[#0F172A] tabular-nums">
                  #{idx + 1}
                </div>
                <h3 className="mt-3 truncate text-base font-extrabold text-[#0F172A]">
                  {safePublicLabel(
                    entry.displayName,
                    entry.role === 'teacher'
                      ? 'Öğretmen'
                      : entry.role === 'member'
                      ? 'Üye'
                      : 'Öğrenci'
                  )}
                </h3>
                <p className="text-xs font-medium text-[#64748B]">
                  {entry.role === 'teacher'
                    ? 'Öğretmen'
                    : entry.role === 'member'
                    ? 'Normal Üye'
                    : `${entry.selectedGrade}. Sınıf`}
                </p>
                <div className="mt-3 text-2xl font-extrabold text-[#065666] tabular-nums">
                  {getScore(entry, activeField).toLocaleString('tr-TR')} XP
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Full table */}
      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
        {loading ? (
          <div className="space-y-3 p-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-12 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : error ? (
          <div className="p-10 text-center text-sm text-rose-600">{error}</div>
        ) : entries.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <Award className="mx-auto h-10 w-10 text-slate-300" />
            <h3 className="text-base font-extrabold text-slate-700">Bu kategoride henüz kayıt yok</h3>
            <p className="text-sm text-slate-500">
              Ünite tamamlayarak, 100+ kelimelik setleri çalışarak veya oyun oynayarak sıralamada yerini al.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-extrabold uppercase tracking-wider text-[#64748B]">
                <tr>
                  <th className="px-5 py-3.5 w-16">Sıra</th>
                  <th className="px-5 py-3.5">Kullanıcı</th>
                  <th className="px-5 py-3.5">Sınıf / Rol</th>
                  <th className="px-5 py-3.5">Adım</th>
                  <th className="px-5 py-3.5">Kelime</th>
                  <th className="px-5 py-3.5">Seri</th>
                  <th className="px-5 py-3.5 text-right">XP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {entries.map((entry, idx) => {
                  const isMe = user?.uid === entry.uid;
                  return (
                    <tr
                      key={entry.uid}
                      className={isMe ? 'bg-[#E0F2F4]/50' : 'hover:bg-slate-50/70'}
                    >
                      <td className="px-5 py-3.5 font-extrabold text-[#0F172A] tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="px-5 py-3.5 font-bold text-[#0F172A]">
                        {safePublicLabel(
                          entry.displayName,
                          entry.role === 'teacher'
                            ? 'Öğretmen'
                            : entry.role === 'member'
                            ? 'Üye'
                            : 'Öğrenci'
                        )}{' '}
                        {isMe && (
                          <span className="ml-1.5 rounded-md bg-[#065666] px-1.5 py-0.5 text-[10px] font-bold text-white">
                            Sen
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-[#475569]">
                        {entry.role === 'teacher'
                          ? 'Öğretmen'
                          : entry.role === 'member'
                          ? 'Normal Üye'
                          : `${entry.selectedGrade}. Sınıf`}
                      </td>
                      <td className="px-5 py-3.5 text-[#475569] tabular-nums">
                        {entry.completedNodesCount ?? 0}
                      </td>
                      <td className="px-5 py-3.5 text-[#475569] tabular-nums">
                        {entry.vocabMasteredCount ?? 0}
                      </td>
                      <td className="px-5 py-3.5 text-amber-600 font-bold tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Flame className="h-3.5 w-3.5" /> {entry.streakDays ?? 0}g
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right font-extrabold text-[#065666] tabular-nums">
                        {getScore(entry, activeField).toLocaleString('tr-TR')} XP
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
