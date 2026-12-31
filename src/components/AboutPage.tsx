import { useEffect, useState } from 'react';
import {
  ChevronDown,
  FileText,
  HelpCircle,
  Mail,
  MessageSquare,
  ShieldCheck,
  Users,
} from 'lucide-react';

export type AboutSection = 'about' | 'contact' | 'faq' | 'privacy' | 'terms';

interface AboutPageProps {
  section?: AboutSection;
}

const PORTRAIT_SRC = '/src/assets/images/izzet_hoca_portrait_1798717966129.jpg';

const FAQ_ITEMS = [
  {
    q: 'Çalışma kağıtlarını ve yazılıları kullanmak için üye olmam gerekir mi?',
    a: 'Hayır. Tüm okul kademeleri ve kurlar için İngilizce ve Almanca çalışma kağıtlarını (Worksheets) ve yazılı senaryolarını üye olmadan interaktif çözebilir veya PDF olarak indirebilirsin.',
  },
  {
    q: 'Hangi sınıf düzeyleri ve diller destekleniyor?',
    a: 'İlkokul (2–4. sınıf), Ortaokul (5–8. sınıf) ve Lise (9–12. sınıf) düzeylerinin yanı sıra A1’den C2’ye kadar hem İngilizce hem Almanca kur programları sunulmaktadır.',
  },
  {
    q: 'Ünite ilerlememi ve oyun puanlarımı nasıl kaydedebilirim?',
    a: 'Ücretsiz üye olarak ünite ilerlemeni, XP puanlarını ve sıralama dereceni her cihazdan takip edebilirsin.',
  },
  {
    q: 'Öğretmenler sınıf oluşturup ödev verebilir mi?',
    a: 'Evet. Öğretmen hesapları "Diğer > Sınıflarım" bölümünden sınıf oluşturabilir, katılım kodu paylaşabilir ve öğrencilerine ödev ile materyal atayabilir.',
  },
];

export function AboutPage({ section = 'about' }: AboutPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (section && section !== 'about') {
      const el = document.getElementById(`about-${section}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [section]);

  return (
    <div className="page-container py-8 sm:py-12 space-y-10">
      {/* Bio + Faded Portrait Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-[#DCE8EA] border border-[#BDCFD3]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Biography */}
          <div className="relative z-10 lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            <span className="inline-block self-start text-xs font-bold uppercase tracking-wider text-[#2E5D68] bg-white/75 border border-[#B8D2D7] rounded-lg px-3 py-1">
              Hakkımızda
            </span>
            <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-[#1C3B42]">
              İzzet Hoca kimdir?
            </h1>

            <div className="mt-5 space-y-4 text-sm sm:text-[15.5px] text-[#284952] leading-relaxed">
              <p>
                İzzet Efe, 1990 yılında Giresun’da dünyaya geldi. İlk ve ortaöğrenimini
                Kocaeli’de tamamladıktan sonra Sakarya Üniversitesi’nde önce İngilizce
                Mütercim ve Tercümanlık, ardından Alman Dili ve Edebiyatı bölümlerinden
                mezun oldu. Akademik yolculuğunu aynı üniversitede Alman Dili ve Edebiyatı
                alanında yüksek lisansını tamamlayarak sürdüren Efe, hâlen aynı bölümde
                doktora çalışmalarına devam etmektedir.
              </p>
              <p>
                2016 yılından bu yana ilkokuldan yetişkin gruplarına kadar geniş bir
                yelpazede İngilizce ve Almanca dersleri veren İzzet Efe, yenilikçi eğitim
                yaklaşımlarını yakından takip etmektedir. Alanındaki güncel araştırmaları
                her gün sürdürmenin yanı sıra yabancı dil öğretiminde hem kuramsal
                çalışmalar hem de sahadaki uygulamalarla aktif olarak üretmeye devam
                etmektedir.
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-[#BDD0D4] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-[#315861]">
              <div>
                <span className="font-bold text-[#1C3B42]">Eğitim:</span> Sakarya
                Üniversitesi — İng. Mütercim Tercümanlık &amp; Alman Dili ve Edebiyatı
              </div>
              <div>
                <span className="font-bold text-[#1C3B42]">Deneyim:</span> 2016’dan beri
                İngilizce &amp; Almanca Öğretimi
              </div>
              <div>
                <span className="font-bold text-[#1C3B42]">Akademik:</span> Yüksek Lisans
                &amp; Doktora (devam ediyor)
              </div>
              <div>
                <span className="font-bold text-[#1C3B42]">Odak:</span> Yenilikçi Dil
                Öğretimi &amp; Akademik Araştırma
              </div>
            </div>
          </div>

          {/* Right: Soft Faded Portrait */}
          <div className="relative lg:col-span-5 min-h-[340px] sm:min-h-[420px] lg:min-h-full overflow-hidden">
            {!imgError ? (
              <>
                <img
                  src={PORTRAIT_SRC}
                  alt="İzzet Hoca"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="absolute inset-0 w-full h-full object-cover object-top opacity-85"
                />
                {/* Soft fades seamlessly blending into the card surface */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#DCE8EA] via-[#DCE8EA]/65 to-transparent pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="lg:hidden absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#DCE8EA] via-[#DCE8EA]/60 to-transparent pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#DCE8EA]/80 to-transparent pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#DCE8EA]/45 to-transparent pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#DCE8EA]/12 pointer-events-none"
                />
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#CFE0E3] text-[#1C3B42] font-display text-4xl font-bold">
                İH
              </div>
            )}
          </div>
        </div>
      </section>

      {/* İletişim */}
      <section
        id="about-contact"
        className="scroll-mt-24 bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-xs"
      >
        <div className="flex items-center gap-2.5 text-[#2E5D68]">
          <Mail className="w-5 h-5" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1C3B42]">
            İletişim
          </h2>
        </div>
        <p className="mt-2 text-sm text-slate-600 max-w-2xl leading-relaxed">
          Görüş, öneri, içerik talebi veya teknik destek için aşağıdaki iletişim
          kanallarımızdan bize ulaşabilirsiniz.
        </p>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#F3F7F8] border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#2E5D68]">
              <Mail className="w-4 h-4" />
              E-posta
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              iletisim@izzethoca.com
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Genel sorular ve iş birlikleri için.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F3F7F8] border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#2E5D68]">
              <MessageSquare className="w-4 h-4" />
              İçerik Önerileri
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              Worksheets &amp; Ünite Talebi
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Sınıf veya kur düzeyine göre yeni çalışma kağıdı önerebilirsiniz.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F3F7F8] border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#2E5D68]">
              <Users className="w-4 h-4" />
              Öğretmen Desteği
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              Sınıf ve Ödev Kullanımı
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Sınıf kodu ve ödev takibi için &quot;Diğer &gt; Sınıflarım&quot; bölümünü
              kullanın.
            </p>
          </div>
        </div>
      </section>

      {/* Sıkça Sorulan Sorular */}
      <section
        id="about-faq"
        className="scroll-mt-24 bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-xs"
      >
        <div className="flex items-center gap-2.5 text-[#2E5D68]">
          <HelpCircle className="w-5 h-5" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1C3B42]">
            Sıkça Sorulan Sorular
          </h2>
        </div>

        <div className="mt-5 space-y-2.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-slate-200/90 overflow-hidden bg-[#FAFDFE]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 hover:bg-[#EFF5F7] transition-colors cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Gizlilik & Kullanım Koşulları */}
      <section
        id="about-privacy"
        className="scroll-mt-24 grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs">
          <div className="flex items-center gap-2 text-[#2E5D68]">
            <ShieldCheck className="w-5 h-5" />
            <h2 className="font-display text-lg font-bold text-[#1C3B42]">
              Gizlilik Politikası
            </h2>
          </div>
          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
            Üyelik oluşturan kullanıcıların hesap bilgileri yalnızca ders ilerlemesini,
            puanlarını ve sınıf/ödev kayıtlarını saklamak amacıyla kullanılır. Kişisel
            veriler üçüncü taraflarla reklam amacıyla paylaşılmaz.
          </p>
        </div>

        <div
          id="about-terms"
          className="scroll-mt-24 bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs"
        >
          <div className="flex items-center gap-2 text-[#2E5D68]">
            <FileText className="w-5 h-5" />
            <h2 className="font-display text-lg font-bold text-[#1C3B42]">
              Kullanım Koşulları
            </h2>
          </div>
          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
            Platformdaki tüm ders içerikleri, oyunlar, çalışma kağıtları ve PDF çıktıları
            bireysel eğitim ve sınıf içi kullanım için hazırlanmıştır; ticari amaçla
            izinsiz çoğaltılamaz veya satılamaz.
          </p>
        </div>
      </section>
    </div>
  );
}
