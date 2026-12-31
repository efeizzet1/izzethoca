import React, { useEffect, useState } from 'react';
import { Award, ChevronRight, Flame, Trophy } from 'lucide-react';
import { fetchLeaderboard, type LeaderboardSortField } from '../lib/classroomApi';
import { useAuth } from '../context/AuthContext';
import { safePublicLabel } from '../lib/userDisplay';
import type { GradeLevel, LeaderboardEntry, SchoolStage } from '../types';

interface LeaderboardWidgetProps {
  variant?: 'hero' | 'inline';
  orderByField?: LeaderboardSortField;
  grade?: GradeLevel;
  schoolStage?: SchoolStage;
  title?: string;
  subtitle?: string;
  theme?: 'default' | 'primary';
  maxResults?: number;
  onViewAll?: () => void;
}

const RANK_STYLES = [
  'bg-amber-400 text-amber-950',
  'bg-slate-200 text-slate-800',
  'bg-orange-200 text-orange-900',
];

function getEntryXp(entry: LeaderboardEntry, field: LeaderboardSortField): number {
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

export const LeaderboardWidget: React.FC<LeaderboardWidgetProps> = ({
  variant = 'inline',
  orderByField = 'xp',
  grade,
  schoolStage,
  title = 'XP Sıralaması',
  subtitle,
  theme = 'default',
  maxResults = 5,
  onViewAll,
}) => {
  const { user } = useAuth();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isPrimary = theme === 'primary';
  const isHero = variant === 'hero';

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetchLeaderboard({ orderByField, grade, schoolStage, maxResults })
      .then((data) => {
        if (!active) return;
        setEntries(data.filter((entry) => entry.xp > 0 && getEntryXp(entry, orderByField) > 0));
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError('Sıralama şu an yüklenemedi.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [orderByField, grade, schoolStage, maxResults]);

  return (
    <div
      className={
        isHero
          ? 'w-full rounded-2xl border border-[#E2E8F0] bg-white/95 p-4 shadow-lg backdrop-blur-md'
          : isPrimary
          ? 'w-full rounded-3xl border-2 border-amber-200 bg-white p-5 shadow-sm'
          : 'w-full rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm'
      }
    >
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center ${
              isPrimary
                ? 'rounded-2xl bg-amber-100 text-amber-600'
                : 'rounded-xl bg-[#E0F2F4] text-[#065666]'
            }`}
          >
            <Trophy className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h3 className={`truncate text-sm font-extrabold ${isPrimary ? 'text-amber-950' : 'text-[#0F172A]'}`}>
              {title}
            </h3>
            {subtitle && (
              <p className="truncate text-[11px] font-medium text-[#64748B]">{subtitle}</p>
            )}
          </div>
        </div>
        {onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className={`inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap text-xs font-bold transition ${
              isPrimary ? 'text-amber-700 hover:text-amber-900' : 'text-[#065666] hover:text-[#04414D]'
            }`}
          >
            Tümü <ChevronRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="mt-3 space-y-2">
        {loading && (
          <div className="space-y-2 py-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-10 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl bg-slate-50 px-3 py-4 text-center text-xs text-slate-500">
            {error}
          </div>
        )}

        {!loading && !error && entries.length === 0 && (
          <div className="rounded-xl bg-slate-50 px-3 py-5 text-center space-y-1.5">
            <Award className="mx-auto h-6 w-6 text-slate-400" />
            <p className="text-xs font-bold text-slate-700">Henüz XP kazanan kimse yok</p>
            <p className="text-[11px] text-slate-500">Sıralamada görünmek için ilk XP&apos;ni kazan!</p>
          </div>
        )}

        {!loading &&
          !error &&
          entries.map((entry, idx) => {
            const isMe = user?.uid === entry.uid;
            const rankClass = RANK_STYLES[idx] ?? 'bg-slate-100 text-slate-600';
            const score = getEntryXp(entry, orderByField);
            return (
              <div
                key={entry.uid}
                className={`flex items-center justify-between gap-2.5 px-3 py-2 transition ${
                  isPrimary ? 'rounded-2xl' : 'rounded-xl'
                } ${
                  isMe
                    ? isPrimary
                      ? 'bg-amber-50 border border-amber-200'
                      : 'bg-[#E0F2F4]/70 border border-[#0D9488]/30'
                    : 'bg-slate-50/70 hover:bg-slate-100/70'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold tabular-nums ${rankClass}`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-[#0F172A]">
                      {safePublicLabel(
                        entry.displayName,
                        entry.role === 'teacher'
                          ? 'Öğretmen'
                          : entry.role === 'member'
                          ? 'Üye'
                          : 'Öğrenci'
                      )}{' '}
                      {isMe ? '(Sen)' : ''}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-medium text-[#64748B]">
                      <span>
                        {entry.role === 'teacher'
                          ? 'Öğretmen'
                          : entry.role === 'member'
                          ? 'Normal Üye'
                          : `${entry.selectedGrade}. Sınıf`}
                      </span>
                      {(entry.streakDays ?? 0) > 0 && (
                        <span className="inline-flex items-center gap-0.5 text-amber-600 tabular-nums">
                          <Flame className="h-3 w-3" /> {entry.streakDays}g
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <span
                  className={`shrink-0 text-xs font-extrabold tabular-nums ${
                    isPrimary ? 'text-amber-700' : 'text-[#065666]'
                  }`}
                >
                  {score.toLocaleString('tr-TR')} XP
                </span>
              </div>
            );
          })}
      </div>
    </div>
  );
};
