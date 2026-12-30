import { useState } from 'react';
import { LESSONS, type Lang, type Q } from '../data/levels';
import type { AppView, GradeLevel } from '../types';

const card = 'bg-white border border-slate-200 rounded-xl p-5';
const btn = 'px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer';
const main = `${btn} bg-[#065666] text-white`;

function say(text: string, lang: Lang) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === 'de' ? 'de-DE' : 'en-GB';
  u.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

function Question({ data }: { data: Q }) {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <div className="mt-3">
      <p className="font-medium">{data.q}</p>
      <div className="flex flex-wrap gap-2 mt-2">
        {data.options.map((o, i) => (
          <button key={o} type="button" onClick={() => setPick(i)}
            className={`${btn} border ${pick !== i ? 'border-slate-200' : i === data.answer ? 'border-emerald-600 bg-emerald-50' : 'border-red-500 bg-red-50'}`}>
            {o}{pick === i ? (i === data.answer ? ' ✓' : ' ✗') : ''}
          </button>
        ))}
      </div>
    </div>
  );
}

function Course({ lang }: { lang: Lang }) {
  const [level, setLevel] = useState<string | null>(null);
  const [show, setShow] = useState(false);
  const l = LESSONS[lang].find((x) => x.level === level);
  const name = lang === 'de' ? 'Almanca' : 'İngilizce';

  if (!l) return (
    <>
      <h1 className="font-display text-3xl font-bold">{name} Kurları</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
        {LESSONS[lang].map((x) => (
          <button key={x.level} type="button" onClick={() => { setLevel(x.level); setShow(false); }} className={`${card} text-left cursor-pointer hover:border-[#065666]`}>
            <span className="block text-2xl font-bold text-[#065666]">{x.level}</span>
            <span className="text-sm text-slate-600">{x.topic}</span>
          </button>
        ))}
      </div>
    </>
  );

  return (
    <div className="space-y-4">
      <button type="button" onClick={() => setLevel(null)} className={`${btn} border border-slate-200`}>← Seviyeler</button>
      <h1 className="font-display text-2xl font-bold">{name} {l.level}: {l.topic}</h1>
      <section className={`${card} bg-amber-50`}><h2 className="font-bold">Dil bilgisi</h2><p>{l.grammar}</p></section>
      <section className={card}><h2 className="font-bold">Reading</h2><p lang={lang}>{l.reading}</p><Question data={l.readingQ} /></section>
      <section className={card}><h2 className="font-bold">Listening</h2>
        <button type="button" onClick={() => say(l.listening, lang)} className={`${main} mt-2`}>Dinle</button>
        <Question data={l.listeningQ} />
      </section>
      <section className={card}><h2 className="font-bold">Writing</h2><p>{l.writing}</p>
        <textarea aria-label="Cevabın" className="w-full mt-2 border border-slate-200 rounded-lg p-3" rows={3} />
        <button type="button" onClick={() => setShow(!show)} className={`${btn} border border-slate-200`}>Örnek cevap</button>
        {show && <p lang={lang} className="mt-2">{l.model}</p>}
      </section>
      <section className={card}><h2 className="font-bold">Speaking</h2><p>Dinle, sonra yüksek sesle tekrar et:</p><p lang={lang} className="font-medium">{l.speaking}</p>
        <button type="button" onClick={() => say(l.speaking, lang)} className={`${main} mt-2`}>Telaffuzu dinle</button>
      </section>
    </div>
  );
}

const SCHOOLS = {
  school_primary: { title: 'İlkokul', grades: [2, 3, 4] },
  school_middle: { title: 'Ortaokul', grades: [5, 6, 7, 8] },
  school_high: { title: 'Lise', grades: [9, 10, 11, 12] },
} as const;

interface Props {
  view: AppView;
  onGrade: (grade: GradeLevel) => void;
  onNavigate: (view: AppView) => void;
}

export function LanguagePage({ view, onGrade, onNavigate }: Props) {
  const school = view === 'school_primary' || view === 'school_middle' || view === 'school_high' ? SCHOOLS[view] : null;
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {school ? (
        <>
          <h1 className="font-display text-3xl font-bold">{school.title}</h1>
          <section className={`${card} mt-6`}>
            <h2 className="font-bold">İngilizce (Maarif Model Uyumlu Üniteler)</h2>
            <div className="flex flex-wrap gap-2 mt-3">
              {school.grades.map((g) => <button key={g} type="button" onClick={() => onGrade(g)} className={main}>{g}. Sınıf</button>)}
            </div>
          </section>
          <section className={`${card} mt-4`}>
            <h2 className="font-bold">Almanca</h2>
            <p className="text-sm text-slate-600">Sınıfa özel Maarif Model Almanca içeriği hazırlanıyor. Şimdilik seviye kurlarıyla çalışabilirsin.</p>
            <button type="button" onClick={() => onNavigate('german')} className={`${main} mt-3`}>Almanca kurlarına git</button>
          </section>
        </>
      ) : (
        <Course key={view} lang={view === 'german' ? 'de' : 'en'} />
      )}
    </div>
  );
}
