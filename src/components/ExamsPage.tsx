import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  FileDown,
  Play,
  Plus,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import type { ExamScenario, GradeLevel } from '../types';
import { GRADE_META, LEVEL_GROUPS } from '../data/curriculum';
import { getExamsByGrade } from '../data/exams';
import { EXAM_PREP_PACKS } from '../data/resourcesData';
import { downloadExamPdf } from '../lib/pdfGenerator';
import { speakEnglish } from '../lib/audio';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';

interface ExamsPageProps {
  selectedGrade: GradeLevel;
  onChangeGrade: (grade: GradeLevel) => void;
}

export function ExamsPage({ selectedGrade, onChangeGrade }: ExamsPageProps) {
  const { user, isAdmin } = useAuth();
  const [scenarioFilter, setScenarioFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [activeExam, setActiveExam] = useState<ExamScenario | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [includeKey, setIncludeKey] = useState(true);
  const [customExams, setCustomExams] = useState<ExamScenario[]>([]);
  const [examMode, setExamMode] = useState<'school' | 'central'>('school');
  const [activePackId, setActivePackId] = useState<string>(EXAM_PREP_PACKS[0]?.id ?? '');
  const [centralAnswers, setCentralAnswers] = useState<Record<number, number>>({});
  const [centralChecked, setCentralChecked] = useState(false);

  // Admin add form
  const [showAddForm, setShowAddForm] = useState(false);
  const [newScenario, setNewScenario] = useState<1 | 2 | 3>(1);
  const [newTerm, setNewTerm] = useState<ExamScenario['term']>('1. Dönem 1. Yazılı');
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newOutcomes, setNewOutcomes] = useState('');
  const [newQuestion, setNewQuestion] = useState('');
  const [newSampleAnswer, setNewSampleAnswer] = useState('');
  const [savingExam, setSavingExam] = useState(false);
  const [adminMsg, setAdminMsg] = useState<string | null>(null);

  // Interactive exam runner state
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});
  const [textAnswers, setTextAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const loadCustomExams = async () => {
    try {
      const q = query(collection(db, 'customExams'), limit(30));
      const snap = await getDocs(q);
      const rows: ExamScenario[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        rows.push({
          id: docSnap.id,
          grade: (d.grade || 5) as GradeLevel,
          term: (d.term || '1. Dönem 1. Yazılı') as ExamScenario['term'],
          scenario: ([1, 2, 3].includes(Number(d.scenario)) ? Number(d.scenario) : 1) as 1 | 2 | 3,
          title: String(d.title || 'Yeni Nesil Yazılı'),
          subtitle: String(d.subtitle || ''),
          durationMinutes: Number(d.durationMinutes || 40),
          totalPoints: 100,
          outcomes: String(d.outcomes || '')
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          updatedDateLabel: String(d.updatedDateLabel || 'Güncel'),
          isCustom: true,
          questions: [
            {
              id: `${docSnap.id}_q1`,
              sectionTitle: 'Açık Uçlu Yazılı Görevi',
              points: 100,
              type: 'open',
              outcomeCode: `${GRADE_META[(Number(d.grade) >= 2 && Number(d.grade) <= 12 ? Number(d.grade) : 5) as GradeLevel].programType === 'TYMM' ? 'ENG' : 'E'}.${Number(d.grade) >= 2 && Number(d.grade) <= 12 ? Number(d.grade) : 5}.CUSTOM`,
              prompt: String(d.questionPrompt || ''),
              correctAnswer: String(d.sampleAnswer || ''),
              rubricHintTr: 'Öğretmenin eklediği güncel senaryo sorusu. Örnek yanıtla karşılaştırınız.',
            },
          ],
        });
      });
      setCustomExams(rows);
    } catch {
      // Built-in scenarios remain available
    }
  };

  useEffect(() => {
    loadCustomExams();
  }, []);

  const exams = [
    ...customExams.filter((e) => e.grade === selectedGrade),
    ...getExamsByGrade(selectedGrade),
  ].filter((e) => scenarioFilter === 'all' || e.scenario === scenarioFilter);

  const handleOpenExam = (exam: ExamScenario) => {
    setActiveExam(exam);
    setMcqAnswers({});
    setTextAnswers({});
    setChecked(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadPdf = async (exam: ExamScenario) => {
    setDownloadingId(exam.id);
    try {
      await downloadExamPdf(exam, includeKey);
    } finally {
      setDownloadingId(null);
    }
  };

  const handleCreateCustomExam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;
    if (!newTitle.trim() || !newQuestion.trim()) {
      setAdminMsg('Başlık ve soru metni zorunludur.');
      return;
    }
    setSavingExam(true);
    setAdminMsg(null);
    const id = `custom_g${selectedGrade}_s${newScenario}_${Date.now()}`;
    const docPath = `customExams/${id}`;
    try {
      await setDoc(doc(db, 'customExams', id), {
        id,
        grade: selectedGrade,
        term: newTerm,
        scenario: newScenario,
        title: newTitle.trim().slice(0, 140),
        subtitle: (newSubtitle.trim() || `${selectedGrade}. Sınıf yeni nesil yazılı senaryosu.`).slice(0, 240),
        durationMinutes: 40,
        outcomes: (newOutcomes.trim() || 'Güncel müfredat bütüncül dil becerileri kazanımı.').slice(0, 500),
        questionPrompt: newQuestion.trim().slice(0, 1000),
        sampleAnswer: (newSampleAnswer.trim() || 'Örnek yanıt öğretmen tarafından değerlendirilir.').slice(0, 1000),
        updatedDateLabel: 'Güncel',
        authorUid: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setNewTitle('');
      setNewSubtitle('');
      setNewOutcomes('');
      setNewQuestion('');
      setNewSampleAnswer('');
      setShowAddForm(false);
      setAdminMsg('Yeni yazılı senaryosu başarıyla yayınlandı.');
      await loadCustomExams();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, docPath);
    } finally {
      setSavingExam(false);
    }
  };

  if (activeExam) {
    let earnedAuto = 0;
    let totalAuto = 0;
    activeExam.questions.forEach((q, idx) => {
      const qId = q.id ?? String(idx);
      const correctStr = String(q.correctAnswer ?? '');
      if (q.type === 'mcq' || q.type === 'listening_mcq') {
        totalAuto += q.points;
        if (mcqAnswers[qId] === correctStr) earnedAuto += q.points;
      } else if (q.type === 'fill') {
        totalAuto += q.points;
        if ((textAnswers[qId] || '').trim().toLowerCase() === correctStr.toLowerCase()) {
          earnedAuto += q.points;
        }
      }
    });

    return (
      <div className="page-container py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveExam(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Yazılı Senaryolarına Dön
          </button>

          <button
            type="button"
            disabled={downloadingId === activeExam.id}
            onClick={() => handleDownloadPdf(activeExam)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            <FileDown className="w-4 h-4 text-[#065666]" />
            {downloadingId === activeExam.id ? 'PDF Hazırlanıyor…' : 'Yazılı PDF İndir'}
          </button>
        </div>

        <div className="mt-5 pb-6 border-b border-slate-200">
          <p className="text-xs font-mono text-[#065666]">
            {activeExam.term} · Senaryo {activeExam.scenario} · {activeExam.durationMinutes} dk · {activeExam.totalPoints} Puan
          </p>
          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {activeExam.title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">{activeExam.subtitle}</p>
        </div>

        <div className="mt-5 bg-[#F6F8F9] border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-semibold text-slate-900">Ölçülen Kazanımlar:</p>
          <ul className="mt-1.5 space-y-1 text-xs text-slate-600">
            {(activeExam.outcomes ?? []).map((o, i) => (
              <li key={i}>• {o}</li>
            ))}
          </ul>
        </div>

        {checked && (
          <div className="mt-6 rounded-xl bg-[#E8F3F5] border border-[#065666]/20 p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-display text-lg font-bold text-slate-900">
                Otomatik Değerlendirme: {earnedAuto} / {totalAuto} Puan
              </p>
              <p className="text-sm text-slate-700 mt-0.5">
                Açık uçlu yazma sorularını aşağıdaki örnek yanıt ve puan baremiyle karşılaştır.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMcqAnswers({});
                setTextAnswers({});
                setChecked(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-300 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Sınavı Sıfırla
            </button>
          </div>
        )}

        <div className="mt-6 space-y-5">
          {activeExam.questions.map((q, idx) => {
            const qId = q.id ?? String(idx);
            const correctStr = String(q.correctAnswer ?? '');
            const isAutoOk =
              ((q.type === 'mcq' || q.type === 'listening_mcq') &&
                mcqAnswers[qId] === correctStr) ||
              (q.type === 'fill' &&
                (textAnswers[qId] || '').trim().toLowerCase() ===
                  correctStr.toLowerCase());

            return (
              <div
                key={qId}
                className="bg-white border border-slate-200 rounded-xl p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold text-slate-900">
                    Soru {idx + 1} · {q.sectionTitle}
                  </p>
                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="text-slate-500">{q.outcomeCode}</span>
                    <span className="font-semibold text-[#065666] tabular-nums">
                      {q.points} Puan
                    </span>
                    {checked && q.type !== 'open' && (
                      <span
                        className={`inline-flex items-center gap-1 font-sans font-semibold ${
                          isAutoOk ? 'text-[#047857]' : 'text-[#B91C1C]'
                        }`}
                      >
                        {isAutoOk ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" /> Tam Puan
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" /> Yanlış
                          </>
                        )}
                      </span>
                    )}
                  </div>
                </div>

                {q.readingPassage && (
                  <div className="mt-4 p-4 rounded-lg bg-[#F6F8F9] border border-slate-200 text-sm text-slate-800 leading-relaxed">
                    {q.readingPassage}
                  </div>
                )}

                {q.listeningScript && (
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => speakEnglish(q.listeningScript!, 0.88)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E8F3F5] text-[#065666] text-sm font-semibold hover:bg-[#d7eaee] cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      Dinleme Kaydını Oynat
                    </button>
                    <button
                      type="button"
                      onClick={() => speakEnglish(q.listeningScript!, 0.65)}
                      className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Yavaş Oynat
                    </button>
                  </div>
                )}

                <p className="mt-3 text-base font-medium text-slate-900 whitespace-pre-line">
                  {q.prompt}
                </p>

                {(q.type === 'mcq' || q.type === 'listening_mcq') && q.options && (
                  <div className="mt-4 space-y-2">
                    {q.options.map((opt) => {
                      const active = mcqAnswers[qId] === opt;
                      const isAnswer = opt === correctStr;
                      let cls =
                        'border-slate-200 bg-white text-slate-800 hover:border-[#065666]';
                      if (checked) {
                        if (isAnswer) cls = 'border-[#047857] bg-[#ECFDF5] text-[#047857]';
                        else if (active) cls = 'border-[#B91C1C] bg-[#FEF2F2] text-[#B91C1C]';
                      } else if (active) {
                        cls = 'border-[#065666] bg-[#E8F3F5] text-[#065666]';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={checked}
                          onClick={() =>
                            setMcqAnswers((prev) => ({ ...prev, [qId]: opt }))
                          }
                          className={`w-full text-left p-3.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${cls}`}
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
                    value={textAnswers[qId] || ''}
                    onChange={(e) =>
                      setTextAnswers((prev) => ({ ...prev, [qId]: e.target.value }))
                    }
                    placeholder="Cevabınızı yazın..."
                    className="mt-4 w-full max-w-sm px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:border-[#065666] outline-none"
                  />
                )}

                {q.type === 'open' && (
                  <textarea
                    rows={4}
                    disabled={checked}
                    value={textAnswers[qId] || ''}
                    onChange={(e) =>
                      setTextAnswers((prev) => ({ ...prev, [qId]: e.target.value }))
                    }
                    placeholder="İngilizce cümlelerinizi buraya yazın..."
                    className="mt-4 w-full px-4 py-3 rounded-lg border border-slate-300 text-sm focus:border-[#065666] outline-none"
                  />
                )}

                {checked && (
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 leading-relaxed space-y-1">
                    <p>
                      <span className="font-semibold text-slate-900">
                        Örnek / Doğru Cevap:
                      </span>{' '}
                      {q.correctAnswer}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">Puan Baremi:</span>{' '}
                      {q.rubricHintTr}
                    </p>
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
              className="px-6 py-3 rounded-lg bg-[#065666] text-white text-sm font-semibold hover:bg-[#04414D] cursor-pointer"
            >
              Sınavı Bitir ve Cevap Anahtarını Göster
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveExam(null)}
              className="px-6 py-3 rounded-lg bg-[#065666] text-white text-sm font-semibold hover:bg-[#04414D] cursor-pointer"
            >
              Tüm Senaryolara Dön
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
            Üyeliksiz Açık · Güncel Yazılı Senaryoları
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900">
            {selectedGrade}. Sınıf Yeni Nesil Yazılılar
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            Senaryo 1, Senaryo 2 ve Senaryo 3 olarak ayrılmış dinleme, okuma ve açık uçlu yazılı örneklerini interaktif çöz veya PDF olarak indir.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
          <label className="inline-flex items-center gap-2 text-sm text-slate-700 bg-white border border-slate-200 rounded-lg px-4 py-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={includeKey}
              onChange={(e) => setIncludeKey(e.target.checked)}
              className="w-4 h-4 accent-[#065666]"
            />
            <span>PDF’e puan baremi ekle</span>
          </label>

          {isAdmin && (
            <button
              type="button"
              onClick={() => setShowAddForm((v) => !v)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#065666] text-white text-sm font-semibold hover:bg-[#04414D] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Senaryo Ekle
            </button>
          )}
        </div>
      </div>

      {/* Mode Switcher: Okul Yazılıları / Merkezi Sınav Denemeleri */}
      <div className="mt-6 flex flex-wrap items-center gap-2 rounded-2xl bg-[#F1F6F8] p-1.5 w-fit border border-slate-200">
        <button
          type="button"
          onClick={() => setExamMode('school')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            examMode === 'school'
              ? 'bg-[#065666] text-white shadow-sm'
              : 'text-slate-700 hover:bg-white'
          }`}
        >
          Sınıf Yazılı Senaryoları (1–3)
        </button>
        <button
          type="button"
          onClick={() => setExamMode('central')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            examMode === 'central'
              ? 'bg-[#065666] text-white shadow-sm'
              : 'text-slate-700 hover:bg-white'
          }`}
        >
          Merkezi Sınav Mini Denemeleri (LGS · YDT · YDS)
        </button>
      </div>

      {examMode === 'central' && (() => {
        const activePack =
          EXAM_PREP_PACKS.find((p) => p.id === activePackId) ?? EXAM_PREP_PACKS[0];
        if (!activePack) return null;
        const correctCount = activePack.questions.reduce(
          (acc, q, idx) => acc + (centralAnswers[idx] === q.answer ? 1 : 0),
          0
        );
        const answeredCount = Object.keys(centralAnswers).length;
        return (
          <section className="mt-8 space-y-6">
            <div className="flex flex-wrap gap-2">
              {EXAM_PREP_PACKS.map((pack) => {
                const isActive = pack.id === activePack.id;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => {
                      setActivePackId(pack.id);
                      setCentralAnswers({});
                      setCentralChecked(false);
                    }}
                    className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all text-left ${
                      isActive
                        ? 'bg-[#065666] border-[#065666] text-white shadow-sm'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-[#065666]/40 hover:bg-[#F1F6F8]'
                    }`}
                  >
                    <span className="font-mono text-xs mr-2 opacity-80">{pack.examCode}</span>
                    {pack.titleTr}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-800 text-xs font-bold font-mono">
                      {activePack.examCode}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      Önerilen Süre: {activePack.durationMin} dk · {activePack.questions.length} Soru
                    </span>
                  </div>
                  <h2 className="mt-2 text-2xl font-bold text-[#062B33]">{activePack.titleTr}</h2>
                  <p className="mt-1 text-sm text-slate-600">{activePack.summaryTr}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCentralChecked(true)}
                    className="px-4 py-2 rounded-xl bg-[#065666] hover:bg-[#04414D] text-white text-sm font-semibold transition-colors"
                  >
                    Cevapları Kontrol Et
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCentralAnswers({});
                      setCentralChecked(false);
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors"
                  >
                    Sıfırla
                  </button>
                </div>
              </div>

              {centralChecked && (
                <div className="mt-5 rounded-xl bg-[#E8F3F5] border border-[#065666]/20 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#062B33]">
                    Sonuç: {correctCount} / {activePack.questions.length} doğru
                    {answeredCount < activePack.questions.length && (
                      <span className="ml-2 text-slate-600 font-normal">
                        ({activePack.questions.length - answeredCount} boş)
                      </span>
                    )}
                  </p>
                  <p className="text-sm font-bold text-[#065666]">
                    Başarı: %{Math.round((correctCount / activePack.questions.length) * 100)}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-4">
              {activePack.questions.map((q, qIdx) => {
                const selected = centralAnswers[qIdx];
                const isCorrect = selected === q.answer;
                return (
                  <article
                    key={qIdx}
                    className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm"
                  >
                    <p className="text-xs font-mono font-bold text-[#065666] mb-1">
                      SORU {qIdx + 1}
                    </p>
                    <p className="text-base font-medium text-[#062B33] leading-relaxed">{q.q}</p>
                    <div className="mt-4 grid sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, optIdx) => {
                        const letter = String.fromCharCode(65 + optIdx);
                        const chosen = selected === optIdx;
                        const rightOption = optIdx === q.answer;
                        let style =
                          'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#065666]/50 hover:bg-[#F1F6F8]';
                        if (centralChecked) {
                          if (rightOption) {
                            style = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                          } else if (chosen && !rightOption) {
                            style = 'border-rose-500 bg-rose-50 text-rose-900';
                          } else {
                            style = 'border-slate-200 bg-white text-slate-400';
                          }
                        } else if (chosen) {
                          style = 'border-[#065666] bg-[#E8F3F5] text-[#062B33] font-semibold';
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => {
                              if (centralChecked) return;
                              setCentralAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
                            }}
                            className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all ${style}`}
                          >
                            <span className="font-mono font-bold shrink-0">{letter})</span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {centralChecked && (
                      <div
                        className={`mt-4 rounded-xl px-4 py-3 text-sm ${
                          isCorrect
                            ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                            : 'bg-amber-50 text-amber-900 border border-amber-200'
                        }`}
                      >
                        <span className="font-bold mr-1">
                          {isCorrect ? 'Doğru!' : `Doğru cevap: ${String.fromCharCode(65 + q.answer)}.`}
                        </span>
                        {q.explanationTr}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        );
      })()}

      {examMode === 'school' && (
        <>
      {adminMsg && (
        <p className="mt-4 text-sm font-medium text-[#065666] bg-[#E8F3F5] px-4 py-2.5 rounded-lg">
          {adminMsg}
        </p>
      )}

      {/* Admin-only scenario publisher */}
      {isAdmin && showAddForm && (
        <form
          onSubmit={handleCreateCustomExam}
          className="mt-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-slate-900">
            {selectedGrade}. Sınıf İçin Güncel Yazılı Senaryosu Yayınla
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select
              value={newTerm}
              onChange={(e) => setNewTerm(e.target.value as ExamScenario['term'])}
              className="px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white"
            >
              <option value="1. Dönem 1. Yazılı">1. Dönem 1. Yazılı</option>
              <option value="1. Dönem 2. Yazılı">1. Dönem 2. Yazılı</option>
              <option value="2. Dönem 1. Yazılı">2. Dönem 1. Yazılı</option>
              <option value="2. Dönem 2. Yazılı">2. Dönem 2. Yazılı</option>
            </select>
            <select
              value={newScenario}
              onChange={(e) => setNewScenario(Number(e.target.value) as 1 | 2 | 3)}
              className="px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white"
            >
              <option value={1}>Senaryo 1</option>
              <option value={2}>Senaryo 2</option>
              <option value={3}>Senaryo 3</option>
            </select>
          </div>
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Yazılı başlığı (örn. 5. Sınıf 2. Yazılı — Güncel Senaryo 1)"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
            required
          />
          <input
            type="text"
            value={newSubtitle}
            onChange={(e) => setNewSubtitle(e.target.value)}
            placeholder="Kısa açıklama"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
          />
          <textarea
            rows={2}
            value={newOutcomes}
            onChange={(e) => setNewOutcomes(e.target.value)}
            placeholder="Ölçülen kazanımlar (her satıra bir kazanım)"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
          />
          <textarea
            rows={3}
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="Açık uçlu soru metni"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
            required
          />
          <textarea
            rows={2}
            value={newSampleAnswer}
            onChange={(e) => setNewSampleAnswer(e.target.value)}
            placeholder="Örnek cevap ve değerlendirme ölçütü"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 cursor-pointer"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              disabled={savingExam}
              className="px-5 py-2 rounded-lg bg-[#065666] text-white text-sm font-semibold hover:bg-[#04414D] disabled:opacity-60 cursor-pointer"
            >
              {savingExam ? 'Yayınlanıyor…' : 'Yayınla'}
            </button>
          </div>
        </form>
      )}

      {/* Grade Tabs + Scenario Filter */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Yazılı sınıf seçimi"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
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
                        ? 'bg-[#065666] text-white'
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

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto">
          {(['all', 1, 2, 3] as const).map((sc) => (
            <button
              key={sc}
              type="button"
              onClick={() => setScenarioFilter(sc)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scenarioFilter === sc
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {sc === 'all' ? 'Tümü' : `Senaryo ${sc}`}
            </button>
          ))}
        </div>
      </div>

      {/* Exam Scenario Cards */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 animate-fade-up">
        {exams.map((exam) => (
          <article
            key={exam.id}
            className="card-lift bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-[#065666]"
          >
            <div>
              <p className="text-xs font-mono text-[#065666] tabular-nums">
                {exam.term} · Senaryo {exam.scenario}
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-slate-900">
                {exam.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {exam.subtitle}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                <p>
                  {exam.questions.length} soru · {exam.totalPoints} puan ·{' '}
                  {exam.durationMinutes} dk
                </p>
                <p>Son güncelleme: {exam.updatedDateLabel}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleOpenExam(exam)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#065666] text-white text-sm font-semibold hover:bg-[#04414D] transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                İnteraktif Çöz
              </button>
              <button
                type="button"
                disabled={downloadingId === exam.id}
                onClick={() => handleDownloadPdf(exam)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-60"
              >
                <FileDown className="w-4 h-4 text-[#065666]" />
                {downloadingId === exam.id ? 'Hazırlanıyor…' : 'PDF Olarak İndir'}
              </button>
            </div>
          </article>
        ))}
      </div>
        </>
      )}
    </div>
  );
}
