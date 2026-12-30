import React from 'react';
import {
  BookOpen,
  Check,
  FileText,
  Headphones,
  Layers,
  Lock,
  Mic,
  PenTool,
  Play,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import type { NodeKind, NodeProgress, SkillNode } from '../types';

interface ProgressionTreeProps {
  nodes: SkillNode[];
  progressMap: Record<string, NodeProgress>;
  onSelectNode: (node: SkillNode) => void;
  title?: string;
  subtitle?: string;
  theme?: 'default' | 'primary';
  compact?: boolean;
}

const KIND_META: Record<
  NodeKind,
  {
    label: string;
    icon: React.FC<{ className?: string }>;
    defaultColor: string;
    primaryColor: string;
  }
> = {
  vocab: {
    label: 'Kelime (100+)',
    icon: Layers,
    defaultColor: 'bg-teal-600 text-white border-teal-700',
    primaryColor: 'bg-emerald-500 text-white border-emerald-600',
  },
  grammar: {
    label: 'Dil Bilgisi',
    icon: FileText,
    defaultColor: 'bg-sky-600 text-white border-sky-700',
    primaryColor: 'bg-sky-500 text-white border-sky-600',
  },
  reading: {
    label: 'Reading',
    icon: BookOpen,
    defaultColor: 'bg-indigo-600 text-white border-indigo-700',
    primaryColor: 'bg-amber-500 text-white border-amber-600',
  },
  listening: {
    label: 'Listening',
    icon: Headphones,
    defaultColor: 'bg-cyan-700 text-white border-cyan-800',
    primaryColor: 'bg-cyan-500 text-white border-cyan-600',
  },
  speaking: {
    label: 'Speaking',
    icon: Mic,
    defaultColor: 'bg-amber-600 text-white border-amber-700',
    primaryColor: 'bg-rose-500 text-white border-rose-600',
  },
  writing: {
    label: 'Writing',
    icon: PenTool,
    defaultColor: 'bg-emerald-700 text-white border-emerald-800',
    primaryColor: 'bg-orange-500 text-white border-orange-600',
  },
  checkpoint: {
    label: 'Ünite Sınavı',
    icon: Trophy,
    defaultColor: 'bg-[#065666] text-white border-[#04414D]',
    primaryColor: 'bg-amber-600 text-white border-amber-700',
  },
};

export const ProgressionTree: React.FC<ProgressionTreeProps> = ({
  nodes,
  progressMap,
  onSelectNode,
  title = 'İlerleme Ağacı',
  subtitle = 'Her bölümü tamamlayarak bir sonraki durağı aç ve XP kazan.',
  theme = 'default',
  compact = false,
}) => {
  const isPrimary = theme === 'primary';
  const sortedNodes = [...nodes].sort((a, b) => a.order - b.order);

  // Group sequentially by unitNumber while preserving overall order
  const sections: { unitNumber: number; unitTitle: string; items: { node: SkillNode; globalIndex: number }[] }[] = [];
  sortedNodes.forEach((node, idx) => {
    const last = sections[sections.length - 1];
    if (!last || last.unitNumber !== node.unitNumber || last.unitTitle !== node.unitTitle) {
      sections.push({
        unitNumber: node.unitNumber,
        unitTitle: node.unitTitle,
        items: [{ node, globalIndex: idx }],
      });
    } else {
      last.items.push({ node, globalIndex: idx });
    }
  });

  const completedCount = sortedNodes.filter((n) => progressMap[n.id]?.completed).length;
  const totalCount = sortedNodes.length;
  const totalPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const totalEarnedXp = sortedNodes.reduce((sum, n) => sum + (progressMap[n.id]?.xpEarned ?? 0), 0);

  const getNodeState = (node: SkillNode, globalIndex: number): 'locked' | 'available' | 'completed' | 'mastered' => {
    const prog = progressMap[node.id];
    if (prog?.completed) {
      return (prog.stars ?? 0) >= 3 || (prog.score ?? 0) >= 90 ? 'mastered' : 'completed';
    }
    if (globalIndex === 0) return 'available';
    const prevNode = sortedNodes[globalIndex - 1];
    if (progressMap[prevNode.id]?.completed) return 'available';
    return 'locked';
  };

  // Horizontal winding offsets for Duolingo/Babbel style path
  const offsets = [0, 44, 68, 44, 0, -44, -68, -44];

  return (
    <div className="space-y-6">
      {/* Overall progress header */}
      <div
        className={
          isPrimary
            ? 'rounded-3xl border-2 border-amber-200 bg-white p-5 shadow-sm'
            : 'rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm'
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className={`text-lg font-extrabold tracking-tight ${isPrimary ? 'text-amber-950' : 'text-[#0F172A]'}`}>
              {title}
            </h3>
            <p className={`mt-0.5 text-sm ${isPrimary ? 'text-amber-900/70' : 'text-[#475569]'}`}>{subtitle}</p>
          </div>
          <div className="flex items-center gap-4 text-sm font-bold tabular-nums">
            <div
              className={
                isPrimary
                  ? 'rounded-2xl bg-amber-100 px-3.5 py-2 text-amber-800'
                  : 'rounded-xl bg-[#E0F2F4] px-3 py-1.5 text-[#065666]'
              }
            >
              {completedCount} / {totalCount} Tamamlandı
            </div>
            <div
              className={
                isPrimary
                  ? 'rounded-2xl bg-emerald-100 px-3.5 py-2 text-emerald-800'
                  : 'rounded-xl bg-[#ECFDF5] px-3 py-1.5 text-[#047857]'
              }
            >
              +{totalEarnedXp} XP
            </div>
          </div>
        </div>
        <div
          className={`mt-4 h-3 w-full overflow-hidden ${isPrimary ? 'rounded-full bg-amber-100' : 'rounded-full bg-[#E6F0F4]'}`}
        >
          <div
            className={`h-full transition-all duration-500 ${
              isPrimary
                ? 'rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-sky-400'
                : 'rounded-full bg-[#065666]'
            }`}
            style={{ width: `${totalPct}%` }}
          />
        </div>
      </div>

      {/* Sections & winding skill nodes */}
      <div className="space-y-8">
        {sections.map((section) => {
          const secDone = section.items.filter((i) => progressMap[i.node.id]?.completed).length;
          const secTotal = section.items.length;
          const secComplete = secDone === secTotal && secTotal > 0;

          return (
            <section
              key={`${section.unitNumber}-${section.unitTitle}`}
              className={
                isPrimary
                  ? 'overflow-hidden rounded-3xl border-2 border-amber-200/90 bg-gradient-to-b from-amber-50/70 to-white shadow-sm'
                  : 'overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm'
              }
            >
              {/* Unit header banner */}
              <div
                className={
                  isPrimary
                    ? `flex flex-wrap items-center justify-between gap-3 px-6 py-4 ${
                        secComplete ? 'bg-emerald-500 text-white' : 'bg-gradient-to-r from-amber-400 to-orange-400 text-white'
                      }`
                    : `flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#E2E8F0] ${
                        secComplete ? 'bg-[#ECFDF5]' : 'bg-[#F8FAFC]'
                      }`
                }
              >
                <div className="min-w-0">
                  <div
                    className={`text-xs font-extrabold uppercase tracking-wider ${
                      isPrimary ? 'text-white/90' : secComplete ? 'text-[#047857]' : 'text-[#065666]'
                    }`}
                  >
                    Unit {section.unitNumber}
                  </div>
                  <h4
                    className={`truncate text-lg font-extrabold ${
                      isPrimary ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {section.unitTitle}
                  </h4>
                </div>
                <div
                  className={`flex items-center gap-2 text-xs font-bold tabular-nums ${
                    isPrimary
                      ? 'rounded-2xl bg-white/25 px-3 py-1.5 text-white'
                      : secComplete
                      ? 'rounded-lg bg-[#D1FAE5] px-3 py-1.5 text-[#047857]'
                      : 'rounded-lg bg-[#E0F2F4] px-3 py-1.5 text-[#065666]'
                  }`}
                >
                  {secComplete ? <Check className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
                  {secDone}/{secTotal}
                </div>
              </div>

              {/* Tree path */}
              <div className={`relative flex flex-col items-center ${compact ? 'py-6 gap-4' : 'py-8 gap-6'}`}>
                {section.items.map(({ node, globalIndex }, localIdx) => {
                  const state = getNodeState(node, globalIndex);
                  const prog = progressMap[node.id];
                  const kindMeta = KIND_META[node.kind] || KIND_META.reading;
                  const Icon = kindMeta.icon;
                  const offsetX = compact ? 0 : offsets[localIdx % offsets.length];
                  const isLocked = state === 'locked';
                  const isAvailable = state === 'available';
                  const isCompleted = state === 'completed' || state === 'mastered';
                  const isMastered = state === 'mastered';

                  return (
                    <div
                      key={node.id}
                      className="relative flex w-full max-w-md flex-col items-center"
                    >
                      {/* Connector line above node */}
                      {localIdx > 0 && (
                        <div
                          aria-hidden="true"
                          className={`-mt-6 mb-2 h-6 w-1 rounded-full ${
                            isCompleted || isAvailable
                              ? isPrimary
                                ? 'bg-amber-400'
                                : 'bg-[#0D9488]'
                              : 'bg-slate-200'
                          }`}
                        />
                      )}

                      <div
                        className="flex flex-col items-center transition-transform duration-300"
                        style={offsetX ? { transform: `translateX(${offsetX}px)` } : undefined}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (!isLocked) onSelectNode(node);
                          }}
                          disabled={isLocked}
                          aria-label={`${node.title} - ${isLocked ? 'Kilitli' : isCompleted ? 'Tamamlandı' : 'Başla'}`}
                          className={`group relative flex items-center justify-center border-b-4 transition-all duration-200 ${
                            isPrimary ? 'h-20 w-20 rounded-3xl' : 'h-[72px] w-[72px] rounded-2xl'
                          } ${
                            isLocked
                              ? 'cursor-not-allowed border-slate-300 bg-slate-100 text-slate-400'
                              : isMastered
                              ? isPrimary
                                ? 'border-amber-600 bg-amber-400 text-amber-950 shadow-md hover:-translate-y-0.5 active:translate-y-0.5'
                                : 'border-[#92400E] bg-[#FEF3C7] text-[#B45309] shadow-md hover:-translate-y-0.5 active:translate-y-0.5'
                              : isCompleted
                              ? isPrimary
                                ? 'border-emerald-600 bg-emerald-500 text-white shadow-md hover:-translate-y-0.5 active:translate-y-0.5'
                                : 'border-[#047857] bg-[#047857] text-white shadow-md hover:-translate-y-0.5 active:translate-y-0.5'
                              : `${isPrimary ? kindMeta.primaryColor : kindMeta.defaultColor} shadow-lg ring-4 ${
                                  isPrimary ? 'ring-amber-200/80' : 'ring-[#0D9488]/20'
                                } hover:-translate-y-1 active:translate-y-0.5`
                          }`}
                        >
                          {isLocked ? (
                            <Lock className="h-6 w-6" />
                          ) : isMastered ? (
                            <Trophy className="h-7 w-7" />
                          ) : isCompleted ? (
                            <Check className="h-8 w-8 stroke-[2.75]" />
                          ) : (
                            <Icon className="h-7 w-7" />
                          )}

                          {/* XP badge on available node */}
                          {isAvailable && (
                            <span
                              className={`absolute -right-2 -top-2 flex items-center gap-0.5 rounded-lg px-2 py-0.5 text-[11px] font-extrabold shadow-sm tabular-nums ${
                                isPrimary
                                  ? 'bg-rose-500 text-white'
                                  : 'bg-[#0F172A] text-white'
                              }`}
                            >
                              <Play className="h-2.5 w-2.5 fill-current" />+{node.xpReward}
                            </span>
                          )}
                        </button>

                        {/* Stars for completed nodes */}
                        {isCompleted && (
                          <div className="mt-1.5 flex items-center gap-0.5" aria-label={`${prog?.stars ?? 2} yıldız`}>
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                className={`h-3.5 w-3.5 ${
                                  s <= (prog?.stars ?? (isMastered ? 3 : 2))
                                    ? 'fill-amber-400 text-amber-500'
                                    : 'fill-slate-200 text-slate-300'
                                }`}
                              />
                            ))}
                          </div>
                        )}

                        {/* Node label */}
                        <div className="mt-1.5 text-center">
                          <div
                            className={`text-sm font-extrabold leading-tight ${
                              isLocked
                                ? 'text-slate-400'
                                : isPrimary
                                ? 'text-amber-950'
                                : 'text-[#0F172A]'
                            }`}
                          >
                            {node.title}
                          </div>
                          <div className="mt-0.5 text-xs font-medium text-[#64748B]">
                            {isLocked ? 'Önceki adımı tamamla' : `${kindMeta.label} • +${node.xpReward} XP`}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
