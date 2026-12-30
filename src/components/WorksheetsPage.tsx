import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  FileDown,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { collection, getDocs, limit, query } from 'firebase/firestore';
import type { GradeLevel, WorksheetItem } from '../types';
import { GRADE_META, getUnitDisplayLabel, LEVEL_GROUPS } from '../data/curriculum';
import { getWorksheetsByGrade } from '../data/worksheets';
import { downloadWorksheetPdf } from '../lib/pdfGenerator';
import { db } from '../lib/firebase';

interface WorksheetsPageProps {
  selectedGrade: GradeLevel;
  onChangeGrade: (grade: GradeLevel) => void;
}

export function WorksheetsPage({
  selectedGrade,
  onChangeGrade,
}: WorksheetsPageProps) {
  const [activeWorksheet, setActiveWorksheet] = useState<WorksheetItem | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [includeKey, setIncludeKey] = useState(true);
  const [customItems, setCustomItems] = useState<WorksheetItem[]>([]);

  // Interactive solver state
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});
  const [fillAnswers, setFillAnswers] = useState<Record<string, string>>({});
  const [matchSelections, setMatchSelections] = useState<Record<string, Record<string, string>>>({});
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
          rows.push({
            id: docSnap.id,
            grade: (d.grade || 5) as GradeLevel,
            themeNumber: Number(d.themeNumber || 1),
            themeLabel: `${getUnitDisplayLabel((Number(d.grade) >= 2 && Number(d.grade) <= 12 ? Number(d.grade) : 5) as GradeLevel, Number(d.themeNumber || 1))} (Ek Çalışma)`,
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

  const worksheets = [
    ...customItems.filter((w) => w.grade === selectedGrade),
    ...getWorksheetsByGrade(selectedGrade),
  ];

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

  if (activeWorksheet) {
    let correctCount = 0;
    activeWorksheet.questions.forEach((q, idx) => {
      const qId = q.id ?? String(idx);
      const ansStr = String(q.answer ?? '');
      if (q.type === 'mcq' && mcqAnswers[qId] === ansStr) {
        correctCount += 1;
      } else if (
        q.type === 'fill' &&
        (fillAnswers[qId] || '').trim().toLowerCase() === ansStr.toLowerCase()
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
      <div className="page-container py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveWorksheet(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Çalışma Kağıtlarına Dön
          </button>

          <button
            type="button"
            disabled={downloadingId === activeWorksheet.id}
            onClick={() => handleDownloadPdf(activeWorksheet)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            <FileDown className="w-4 h-4 text-[#0B5D6B]" />
            {downloadingId === activeWorksheet.id ? 'PDF Hazırlanıyor…' : 'PDF İndir'}
          </button>
        </div>

        <div className="mt-5 pb-6 border-b border-slate-200">
          <p className="text-xs font-mono text-[#0B5D6B]">
            {activeWorksheet.grade}. Sınıf · {activeWorksheet.themeLabel} · Üyeliksiz İnteraktif Çözüm
          </p>
          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {activeWorksheet.title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">{activeWorksheet.summary}</p>
        </div>

        {checked && (
          <div className="mt-6 rounded-xl bg-[#E8F3F5] border border-[#0B5D6B]/20 p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-display text-lg font-bold text-slate-900">
                Sonucun: {correctCount} / {totalQ} Doğru (%{pct})
              </p>
              <p className="text-sm text-slate-700 mt-0.5">
                Her sorunun altında doğru cevap ve açıklamayı inceleyebilirsin.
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
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-300 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Sıfırla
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
              (fillAnswers[qId] || '').trim().toLowerCase() === ansStr.toLowerCase();
            const isMatchOk =
              q.type === 'match' &&
              q.pairs?.every((p) => (matchSelections[qId] || {})[p.left] === p.right);
            const rowOk = isMcqOk || isFillOk || isMatchOk;

            return (
              <div
                key={qId}
                className="bg-white border border-slate-200 rounded-xl p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-sm font-semibold text-[#0B5D6B]">
                    {idx + 1}. {q.instructionTr}
                  </p>
                  {checked && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                        rowOk ? 'text-[#047857]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {rowOk ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" /> Doğru
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" /> Tekrar İncele
                        </>
                      )}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-base font-medium text-slate-900">{q.prompt}</p>

                {q.type === 'mcq' && q.options && (
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => {
                      const active = mcqAnswers[qId] === opt;
                      const isAnswer = opt === ansStr;
                      let cls =
                        'border-slate-200 bg-white text-slate-800 hover:border-[#0B5D6B]';
                      if (checked) {
                        if (isAnswer) cls = 'border-[#047857] bg-[#ECFDF5] text-[#047857]';
                        else if (active) cls = 'border-[#B91C1C] bg-[#FEF2F2] text-[#B91C1C]';
                      } else if (active) {
                        cls = 'border-[#0B5D6B] bg-[#E8F3F5] text-[#0B5D6B]';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={checked}
                          onClick={() =>
                            setMcqAnswers((prev) => ({ ...prev, [qId]: opt }))
                          }
                          className={`p-3 rounded-lg border text-left text-sm font-medium transition-colors cursor-pointer ${cls}`}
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
                    className="mt-4 w-full max-w-sm px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:border-[#0B5D6B] outline-none"
                  />
                )}

                {q.type === 'match' && q.pairs && (
                  <div className="mt-4 space-y-2.5">
                    {q.pairs.map((pair) => {
                      const currentVal = (matchSelections[qId] || {})[pair.left] || '';
                      const rightPool = [...q.pairs!].map((x) => x.right).sort();
                      return (
                        <div
                          key={pair.left}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg bg-[#F6F8F9] border border-slate-200"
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
                            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 sm:min-w-[200px]"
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
                    <span className="font-semibold text-slate-900">Cevap:</span> {ansStr}{' '}
                    — {q.explanationTr}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-end gap-3">
          {!checked ? (
            <button
              type="button"
              onClick={() => setChecked(true)}
              className="px-6 py-3 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold hover:bg-[#084954] cursor-pointer"
            >
              Kontrol Et ve Puanımı Gör
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveWorksheet(null)}
              className="px-6 py-3 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold hover:bg-[#084954] cursor-pointer"
            >
              Diğer Çalışma Kağıtlarına Dön
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="page-container py-10 sm:py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
        <div>
          <p className="text-xs font-mono text-[#047857]">
            Üyeliksiz Açık · İnteraktif Çözüm ve PDF İndirme
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900">
            {selectedGrade}. Sınıf Çalışma Kağıtları
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            Giriş yapmadan istediğin sınıfın çalışma kağıtlarını ekranda interaktif olarak çözebilir veya yazdırılabilir PDF formatında indirebilirsin.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-slate-700 bg-white border border-slate-200 rounded-lg px-4 py-2.5 cursor-pointer self-start md:self-auto">
          <input
            type="checkbox"
            checked={includeKey}
            onChange={(e) => setIncludeKey(e.target.checked)}
            className="w-4 h-4 accent-[#0B5D6B]"
          />
          <span>PDF’e cevap anahtarı ekle</span>
        </label>
      </div>

      {/* Grade Segmented Bar */}
      <div
        role="tablist"
        aria-label="Çalışma kağıdı sınıf seçimi"
        className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-2"
      >
        {LEVEL_GROUPS.map((group, groupIdx) => (
          <div key={group.id} className="flex items-center gap-1.5 shrink-0">
            {groupIdx > 0 && (
              <span className="h-5 w-px bg-slate-200 mx-1 shrink-0" aria-hidden="true" />
            )}
            <span className="text-xs font-mono text-slate-500 whitespace-nowrap shrink-0 px-1.5">
              {group.labelTr}
            </span>
            {group.grades.map((grade) => {
              const active = grade === selectedGrade;
              return (
                <button
                  key={grade}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onChangeGrade(grade)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B5D6B] text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {grade}. Sınıf
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Worksheets List */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 animate-fade-up">
        {worksheets.map((ws) => (
          <article
            key={ws.id}
            className="card-lift bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-[#0B5D6B]"
          >
            <div>
              <p className="text-xs font-mono text-slate-500 tabular-nums">
                {ws.themeLabel} · {ws.skillFocus} · {ws.estimatedMinutes} dk
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-slate-900">
                {ws.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{ws.summary}</p>
              <p className="mt-3 text-xs text-slate-500">
                {ws.questions.length} soru · Düzey: {ws.difficulty} · {ws.updatedDateLabel}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => handleOpenSolver(ws)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold hover:bg-[#084954] transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                İnteraktif Çöz
              </button>
              <button
                type="button"
                disabled={downloadingId === ws.id}
                onClick={() => handleDownloadPdf(ws)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-60"
              >
                <FileDown className="w-4 h-4 text-[#0B5D6B]" />
                {downloadingId === ws.id ? 'Hazırlanıyor…' : 'PDF İndir'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
