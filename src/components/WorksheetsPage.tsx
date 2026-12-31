import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  FileDown,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { collection, getDocs, limit, query } from 'firebase/firestore';
import type { GradeLevel, SchoolStage, TrackLang, WorksheetItem } from '../types';
import type { CefrLevelId } from '../data/cefrCourses';
import { getUnitDisplayLabel, LEVEL_GROUPS } from '../data/curriculum';
import { CEFR_LEVELS, getFilteredWorksheets } from '../data/worksheetsExtended';
import { downloadWorksheetPdf } from '../lib/pdfGenerator';
import { db } from '../lib/firebase';
import { LanguageFlag } from './LanguageFlag';

interface WorksheetsPageProps {
  selectedGrade: GradeLevel;
  onChangeGrade: (grade: GradeLevel) => void;
}

const GROUP_TABS: {
  id: SchoolStage;
  label: string;
  rangeLabel: string;
  idleCls: string;
  activeCls: string;
}[] = [
  {
    id: 'primary',
    label: 'İlkokul',
    rangeLabel: '2–4. Sınıf',
    idleCls:
      'bg-[#F7EFE0] text-[#6E4E1B] border-[#E0CEAC] border-b-[#C8AF82] hover:bg-[#F1E5CE]',
    activeCls: 'bg-[#B88C4A] text-white border-[#9B7338] border-b-[#7F5C29] shadow-xs',
  },
  {
    id: 'middle',
    label: 'Ortaokul',
    rangeLabel: '5–8. Sınıf',
    idleCls:
      'bg-[#E9F0F7] text-[#284866] border-[#C2D4E6] border-b-[#9CB7D2] hover:bg-[#DCE7F2]',
    activeCls: 'bg-[#4E769C] text-white border-[#3D6080] border-b-[#2F4B66] shadow-xs',
  },
  {
    id: 'high',
    label: 'Lise',
    rangeLabel: '9–12. Sınıf',
    idleCls:
      'bg-[#E3EFF1] text-[#1E464F] border-[#B8D2D7] border-b-[#92B5BC] hover:bg-[#D6E6EA]',
    activeCls: 'bg-[#3A6C77] text-white border-[#2E5760] border-b-[#24454D] shadow-xs',
  },
  {
    id: 'cefr',
    label: 'Kurlar',
    rangeLabel: 'A1–C2',
    idleCls:
      'bg-[#EAF2EE] text-[#284E43] border-[#BDD3C8] border-b-[#9AB8AA] hover:bg-[#DCEAE3]',
    activeCls: 'bg-[#417263] text-white border-[#335C50] border-b-[#28493F] shadow-xs',
  },
];

function gradeToGroup(grade: GradeLevel): SchoolStage {
  if (grade <= 4) return 'primary';
  if (grade <= 8) return 'middle';
  return 'high';
}

export function WorksheetsPage({
  selectedGrade,
  onChangeGrade,
}: WorksheetsPageProps) {
  const [selectedLang, setSelectedLang] = useState<TrackLang>('en');
  const [selectedGroup, setSelectedGroup] = useState<SchoolStage>(() =>
    gradeToGroup(selectedGrade)
  );
  const [gradeFilter, setGradeFilter] = useState<GradeLevel | 'all'>('all');
  const [cefrFilter, setCefrFilter] = useState<CefrLevelId | 'all'>('A1');
  const [activeWorksheet, setActiveWorksheet] = useState<WorksheetItem | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [includeKey, setIncludeKey] = useState(true);
  const [customItems, setCustomItems] = useState<WorksheetItem[]>([]);

  // Interactive solver state
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});
  const [fillAnswers, setFillAnswers] = useState<Record<string, string>>({});
  const [matchSelections, setMatchSelections] = useState<
    Record<string, Record<string, string>>
  >({});
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let mounted = true;
    const loadCustom = async () => {
      try {
        const q = query(collection(db, 'customWorksheets'), limit(30));
        const snap = await getDocs(q);
        if (!mounted) return;
        const rows: WorksheetItem[] = [];
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          const parsedGrade = (
            Number(d.grade) >= 2 && Number(d.grade) <= 12 ? Number(d.grade) : 5
          ) as GradeLevel;
          const wsLang: TrackLang = d.lang === 'de' ? 'de' : 'en';
          rows.push({
            id: docSnap.id,
            grade: parsedGrade,
            lang: wsLang,
            group: gradeToGroup(parsedGrade),
            themeNumber: Number(d.themeNumber || 1),
            themeLabel: `${getUnitDisplayLabel(parsedGrade, Number(d.themeNumber || 1))} (Ek Çalışma)`,
            title: String(d.title || 'Çalışma Kağıdı'),
            summary: String(d.summary || ''),
            skillFocus: String(d.skillFocus || 'Genel Tekrar'),
            difficulty: 'Orta',
            estimatedMinutes: 15,
            updatedDateLabel: String(d.updatedDateLabel || 'Güncel'),
            isCustom: true,
            questions: [
              {
                id: `${docSnap.id}_q1`,
                type: 'fill',
                instructionTr: 'Aşağıdaki çalışma yönergesini tamamlayınız.',
                prompt: String(d.summary || ''),
                answer: 'Örnek yanıt',
                explanationTr: 'Bu ek çalışma kağıdı İzzet Hoca tarafından güncellenmiştir.',
              },
            ],
          });
        });
        setCustomItems(rows);
      } catch {
        // Silently rely on built-in worksheets if custom collection is empty or unavailable
      }
    };
    loadCustom();
    return () => {
      mounted = false;
    };
  }, []);

  const currentLevelGroup = useMemo(
    () => LEVEL_GROUPS.find((g) => g.id === selectedGroup),
    [selectedGroup]
  );

  const worksheets = useMemo(() => {
    const builtIn = getFilteredWorksheets({
      lang: selectedLang,
      group: selectedGroup,
      grade: selectedGroup === 'cefr' ? 'all' : gradeFilter,
      cefrLevel: selectedGroup === 'cefr' ? cefrFilter : 'all',
    });

    const matchingCustom = customItems.filter((w) => {
      if ((w.lang ?? 'en') !== selectedLang) return false;
      if (w.group !== selectedGroup) return false;
      if (selectedGroup !== 'cefr' && gradeFilter !== 'all' && w.grade !== gradeFilter) {
        return false;
      }
      return true;
    });

    return [...matchingCustom, ...builtIn];
  }, [customItems, selectedLang, selectedGroup, gradeFilter, cefrFilter]);

  const handleSelectGroup = (groupId: SchoolStage) => {
    setSelectedGroup(groupId);
    setGradeFilter('all');
    if (groupId !== 'cefr') {
      const grp = LEVEL_GROUPS.find((g) => g.id === groupId);
      if (grp && !grp.grades.includes(selectedGrade)) {
        onChangeGrade(grp.grades[0]);
      }
    }
  };

  const handleSelectGrade = (grade: GradeLevel | 'all') => {
    setGradeFilter(grade);
    if (grade !== 'all') {
      onChangeGrade(grade);
    }
  };

  const handleOpenSolver = (ws: WorksheetItem) => {
    setActiveWorksheet(ws);
    setMcqAnswers({});
    setFillAnswers({});
    setMatchSelections({});
    setChecked(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadPdf = async (ws: WorksheetItem) => {
    setDownloadingId(ws.id);
    try {
      await downloadWorksheetPdf(ws, includeKey);
    } finally {
      setDownloadingId(null);
    }
  };

  const activeGroupMeta = GROUP_TABS.find((t) => t.id === selectedGroup);

  if (activeWorksheet) {
    const isGerman = activeWorksheet.lang === 'de';
    const wsLevelBadge = activeWorksheet.cefrLevel
      ? `${activeWorksheet.cefrLevel} Kuru`
      : `${activeWorksheet.grade ?? 5}. Sınıf`;

    let correctCount = 0;
    activeWorksheet.questions.forEach((q, idx) => {
      const qId = q.id ?? String(idx);
      const ansStr = String(q.answer ?? '');
      if (q.type === 'mcq' && mcqAnswers[qId] === ansStr) {
        correctCount += 1;
      } else if (
        q.type === 'fill' &&
        (fillAnswers[qId] || '').trim().toLowerCase() === ansStr.trim().toLowerCase()
      ) {
        correctCount += 1;
      } else if (q.type === 'match' && q.pairs) {
        const picked = matchSelections[qId] || {};
        const allOk = q.pairs.every((p) => picked[p.left] === p.right);
        if (allOk) correctCount += 1;
      }
    });

    const totalQ = activeWorksheet.questions.length;
    const pct = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;

    return (
      <div className="page-container py-8 sm:py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveWorksheet(null)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200/90 text-sm font-semibold text-slate-700 hover:bg-[#E9F1F3] hover:text-[#1E464F] cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Worksheets Listesine Dön
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-700 bg-white border border-slate-200/90 rounded-xl px-3.5 py-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includeKey}
                onChange={(e) => setIncludeKey(e.target.checked)}
                className="w-3.5 h-3.5 accent-[#3A6C77]"
              />
              <span>Cevap anahtarı</span>
            </label>
            <button
              type="button"
              disabled={downloadingId === activeWorksheet.id}
              onClick={() => handleDownloadPdf(activeWorksheet)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#B8D2D7] border-b-[3px] border-b-[#92B5BC] bg-[#E3EFF1] text-sm font-bold text-[#1E464F] hover:bg-[#D6E6EA] cursor-pointer disabled:opacity-60 transition-colors"
            >
              <FileDown className="w-4 h-4" />
              {downloadingId === activeWorksheet.id ? 'PDF Hazırlanıyor…' : 'PDF İndir'}
            </button>
          </div>
        </div>

        <div className="mt-5 pb-6 border-b border-slate-300/60">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E464F] bg-white border border-slate-200/90 rounded-lg px-2.5 py-1">
            <LanguageFlag lang={isGerman ? 'de' : 'en'} size="xs" />
            <span>
              {isGerman ? 'Almanca' : 'İngilizce'} · {wsLevelBadge} ·{' '}
              {activeWorksheet.themeLabel}
            </span>
          </div>
          <h1 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {activeWorksheet.title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">{activeWorksheet.summary}</p>
        </div>

        {checked && (
          <div className="mt-6 rounded-2xl bg-[#E3EFF1] border border-[#B8D2D7] p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-display text-lg font-bold text-[#1C3B42]">
                Sonucun: {correctCount} / {totalQ} Doğru (%{pct})
              </p>
              <p className="text-sm text-[#355A63] mt-0.5">
                Her sorunun altında doğru cevabı ve açıklamayı inceleyebilirsin.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMcqAnswers({});
                setFillAnswers({});
                setMatchSelections({});
                setChecked(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#B8D2D7] text-sm font-semibold text-[#1E464F] hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Tekrar Çöz
            </button>
          </div>
        )}

        <div className="mt-6 space-y-5">
          {activeWorksheet.questions.map((q, idx) => {
            const qId = q.id ?? String(idx);
            const ansStr = String(q.answer ?? '');
            const isMcqOk = q.type === 'mcq' && mcqAnswers[qId] === ansStr;
            const isFillOk =
              q.type === 'fill' &&
              (fillAnswers[qId] || '').trim().toLowerCase() === ansStr.trim().toLowerCase();
            const isMatchOk =
              q.type === 'match' &&
              Boolean(q.pairs?.every((p) => (matchSelections[qId] || {})[p.left] === p.right));
            const rowOk = isMcqOk || isFillOk || isMatchOk;

            const isUnanswered =
              (q.type === 'mcq' && !mcqAnswers[qId]) ||
              (q.type === 'fill' && !(fillAnswers[qId] || '').trim()) ||
              (q.type === 'match' &&
                Boolean(q.pairs?.some((p) => !(matchSelections[qId] || {})[p.left])));

            const rightPool = q.pairs
              ? [...q.pairs]
                  .map((x) => x.right)
                  .sort((a, b) => a.localeCompare(b))
              : [];

            return (
              <div
                key={qId}
                className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-sm font-semibold text-[#2E5D68]">
                    {idx + 1}. {q.instructionTr}
                  </p>
                  {checked && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 px-2.5 py-1 rounded-lg ${
                        rowOk
                          ? 'bg-[#E6F4EE] text-[#1D5E46]'
                          : 'bg-[#FBECEC] text-[#8F2D2D]'
                      }`}
                    >
                      {rowOk ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" /> Doğru
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" />{' '}
                          {isUnanswered ? 'Boş Bırakıldı' : 'Tekrar İncele'}
                        </>
                      )}
                    </span>
                  )}
                </div>
                <p className="mt-2.5 text-base font-medium text-slate-900">{q.prompt}</p>

                {q.type === 'mcq' && q.options && (
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => {
                      const active = mcqAnswers[qId] === opt;
                      const isAnswer = opt === ansStr;
                      let cls =
                        'border-slate-200 bg-[#FAFDFE] text-slate-800 hover:border-[#7CA5AE] hover:bg-[#EFF6F7]';
                      if (checked) {
                        if (isAnswer) {
                          cls = 'border-[#64A88E] bg-[#ECF7F2] text-[#1B5841] font-semibold';
                        } else if (active) {
                          cls = 'border-[#D18B8B] bg-[#FDF1F1] text-[#8F2D2D]';
                        } else {
                          cls = 'border-slate-200/80 bg-white text-slate-500';
                        }
                      } else if (active) {
                        cls =
                          'border-[#3A6C77] bg-[#E3EFF1] text-[#1A434D] font-semibold';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={checked}
                          onClick={() =>
                            setMcqAnswers((prev) => ({ ...prev, [qId]: opt }))
                          }
                          className={`p-3.5 rounded-xl border text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

                {q.type === 'fill' && (
                  <input
                    type="text"
                    disabled={checked}
                    value={fillAnswers[qId] || ''}
                    onChange={(e) =>
                      setFillAnswers((prev) => ({ ...prev, [qId]: e.target.value }))
                    }
                    placeholder="Cevabınızı buraya yazın..."
                    className="mt-4 w-full max-w-md px-4 py-2.5 rounded-xl border border-slate-300 bg-[#FAFDFE] text-sm text-slate-900 focus:border-[#3A6C77] focus:bg-white outline-none disabled:bg-slate-50"
                  />
                )}

                {q.type === 'match' && q.pairs && (
                  <div className="mt-4 space-y-2.5">
                    {q.pairs.map((pair) => {
                      const currentVal = (matchSelections[qId] || {})[pair.left] || '';
                      const pairCorrect = checked && currentVal === pair.right;
                      const pairWrong = checked && currentVal !== pair.right;
                      return (
                        <div
                          key={pair.left}
                          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl border ${
                            pairCorrect
                              ? 'bg-[#ECF7F2] border-[#8EC2AD]'
                              : pairWrong
                                ? 'bg-[#FDF1F1] border-[#DDA8A8]'
                                : 'bg-[#F3F7F8] border-slate-200/90'
                          }`}
                        >
                          <span className="text-sm font-semibold text-slate-900">
                            {pair.left}
                          </span>
                          <select
                            disabled={checked}
                            value={currentVal}
                            onChange={(e) =>
                              setMatchSelections((prev) => ({
                                ...prev,
                                [qId]: {
                                  ...(prev[qId] || {}),
                                  [pair.left]: e.target.value,
                                },
                              }))
                            }
                            aria-label={`${pair.left} anlamı`}
                            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 sm:min-w-[220px] outline-none focus:border-[#3A6C77]"
                          >
                            <option value="">Anlamını seç...</option>
                            {rightPool.map((r) => (
                              <option key={r} value={r}>
                                {r}
                              </option>
                            ))}
                          </select>
                        </div>
                      );
                    })}
                  </div>
                )}

                {checked && (
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                    <span className="font-semibold text-slate-900">Doğru Cevap:</span>{' '}
                    {ansStr}
                    {q.explanationTr ? ` — ${q.explanationTr}` : ''}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap justify-end gap-3">
          {!checked ? (
            <button
              type="button"
              onClick={() => setChecked(true)}
              className="px-6 py-3 rounded-xl bg-[#3A6C77] border border-[#2E5760] border-b-[3px] border-b-[#24454D] text-white text-sm font-bold hover:bg-[#315D67] cursor-pointer transition-colors"
            >
              Kontrol Et ve Puanımı Gör
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveWorksheet(null)}
              className="px-6 py-3 rounded-xl bg-[#3A6C77] border border-[#2E5760] border-b-[3px] border-b-[#24454D] text-white text-sm font-bold hover:bg-[#315D67] cursor-pointer transition-colors"
            >
              Diğer Çalışma Kağıtlarına Dön
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="page-container py-8 sm:py-10">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-slate-300/60">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C3B42]">
            Worksheets
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-2xl">
            İngilizce ve Almanca çalışma kağıtlarını ekranda interaktif olarak çöz veya cevap anahtarlı PDF olarak indir.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-slate-700 bg-white border border-slate-200/90 rounded-xl px-4 py-2.5 cursor-pointer self-start md:self-auto shadow-xs">
          <input
            type="checkbox"
            checked={includeKey}
            onChange={(e) => setIncludeKey(e.target.checked)}
            className="w-4 h-4 accent-[#3A6C77]"
          />
          <span>PDF’e cevap anahtarı ekle</span>
        </label>
      </div>

      {/* Language + Group Controls */}
      <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Language Toggle */}
        <div
          role="tablist"
          aria-label="Dil seçimi"
          className="inline-flex items-center gap-2 self-start"
        >
          <button
            role="tab"
            aria-selected={selectedLang === 'en'}
            type="button"
            onClick={() => setSelectedLang('en')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border border-b-[3px] transition-all cursor-pointer ${
              selectedLang === 'en'
                ? 'bg-[#E3EFF1] text-[#1E464F] border-[#A7C4C9] border-b-[#83A7AE] shadow-xs'
                : 'bg-white text-slate-600 border-slate-200 border-b-slate-300 hover:bg-slate-50'
            }`}
          >
            <LanguageFlag lang="en" size="sm" />
            İngilizce
          </button>
          <button
            role="tab"
            aria-selected={selectedLang === 'de'}
            type="button"
            onClick={() => setSelectedLang('de')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border border-b-[3px] transition-all cursor-pointer ${
              selectedLang === 'de'
                ? 'bg-[#F7EFE0] text-[#6E4E1B] border-[#DFC9A4] border-b-[#C4A877] shadow-xs'
                : 'bg-white text-slate-600 border-slate-200 border-b-slate-300 hover:bg-slate-50'
            }`}
          >
            <LanguageFlag lang="de" size="sm" />
            Almanca
          </button>
        </div>

        {/* School Group Tabs */}
        <div
          role="tablist"
          aria-label="Okul grubu seçimi"
          className="flex flex-wrap items-center gap-2"
        >
          {GROUP_TABS.map((tab) => {
            const active = selectedGroup === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => handleSelectGroup(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold border border-b-[3px] transition-all cursor-pointer whitespace-nowrap ${
                  active ? tab.activeCls : tab.idleCls
                }`}
              >
                {tab.label}
                <span
                  className={`ml-1.5 text-xs font-medium ${
                    active ? 'text-white/85' : 'opacity-70'
                  }`}
                >
                  {tab.rangeLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-filter Chips (Grades or CEFR Levels) */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {selectedGroup !== 'cefr' && currentLevelGroup ? (
            <>
              <button
                type="button"
                onClick={() => handleSelectGrade('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  gradeFilter === 'all'
                    ? 'bg-[#3A6C77] text-white border-[#3A6C77]'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-[#EDF3F5]'
                }`}
              >
                Tümü ({currentLevelGroup.rangeLabel})
              </button>
              {currentLevelGroup.grades.map((grade) => (
                <button
                  key={grade}
                  type="button"
                  onClick={() => handleSelectGrade(grade)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    gradeFilter === grade
                      ? 'bg-[#3A6C77] text-white border-[#3A6C77]'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-[#EDF3F5]'
                  }`}
                >
                  {grade}. Sınıf
                </button>
              ))}
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setCefrFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  cefrFilter === 'all'
                    ? 'bg-[#417263] text-white border-[#417263]'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-[#EAF2EE]'
                }`}
              >
                Tümü (A1–C2)
              </button>
              {CEFR_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setCefrFilter(lvl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    cefrFilter === lvl
                      ? 'bg-[#417263] text-white border-[#417263]'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-[#EAF2EE]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </>
          )}
        </div>

        <span className="text-xs font-semibold text-slate-500">
          {selectedLang === 'en' ? 'İngilizce' : 'Almanca'} · {activeGroupMeta?.label} ·{' '}
          {worksheets.length} çalışma kağıdı
        </span>
      </div>

      {/* Worksheets Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {worksheets.map((ws) => {
          const isDe = ws.lang === 'de';
          const badgeText = ws.cefrLevel
            ? ws.cefrLevel
            : `${ws.grade ?? ''}. Sınıf`;
          return (
            <article
              key={ws.id}
              className="bg-white border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-xs hover:border-[#92B5BC] transition-colors"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                      isDe
                        ? 'bg-[#F7EFE0] text-[#6E4E1B] border-[#E0CEAC]'
                        : 'bg-[#E3EFF1] text-[#1E464F] border-[#B8D2D7]'
                    }`}
                  >
                    <LanguageFlag lang={isDe ? 'de' : 'en'} size="xs" />
                    {badgeText}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {ws.themeLabel}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-lg sm:text-xl font-bold text-slate-900">
                  {ws.title}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {ws.summary}
                </p>
                <p className="mt-3 text-xs text-slate-500">
                  {ws.questions.length} soru · {ws.skillFocus} · {ws.difficulty} ·{' '}
                  {ws.estimatedMinutes} dk
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => handleOpenSolver(ws)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3A6C77] border border-[#2E5760] border-b-[3px] border-b-[#24454D] text-white text-sm font-bold hover:bg-[#315D67] transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  İnteraktif Çöz
                </button>
                <button
                  type="button"
                  disabled={downloadingId === ws.id}
                  onClick={() => handleDownloadPdf(ws)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 border-b-[3px] border-b-slate-300/90 bg-white text-slate-700 text-sm font-semibold hover:bg-[#EDF3F5] hover:border-[#92B5BC] hover:text-[#1E464F] transition-colors cursor-pointer disabled:opacity-60"
                >
                  <FileDown className="w-4 h-4 text-[#3A6C77]" />
                  {downloadingId === ws.id ? 'Hazırlanıyor…' : 'PDF İndir'}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {worksheets.length === 0 && (
        <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-10 text-center">
          <p className="text-sm text-slate-600">
            Bu filtre için henüz çalışma kağıdı bulunamadı.
          </p>
        </div>
      )}
    </div>
  );
}
