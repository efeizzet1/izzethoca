import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  FileText,
  HelpCircle,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';

export type AboutSection = 'about' | 'contact' | 'faq' | 'privacy' | 'terms';

interface AboutPageProps {
  section?: AboutSection;
}

const PORTRAIT_SRC = '/src/assets/images/izzet_hoca_portrait_1798717966129.jpg';
const CONTACT_EMAIL = 'izzettinefe7@gmail.com';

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
  const [showContactForm, setShowContactForm] = useState(section === 'contact');
  const [fullName, setFullName] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedMailto, setSubmittedMailto] = useState<{
    url: string;
    fullName: string;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (section === 'contact') {
      setShowContactForm(true);
    }
    if (section && section !== 'about') {
      const el = document.getElementById(`about-${section}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [section]);

  const handleOpenContactForm = () => {
    setShowContactForm(true);
    setSubmittedMailto(null);
    setFormError(null);
    setCopied(false);
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setFormError('Lütfen adınızı ve soyadınızı girin.');
      return;
    }
    if (cleanMessage.length < 5) {
      setFormError('Lütfen en az 5 karakterden oluşan bir mesaj yazın.');
      return;
    }

    setFormError(null);
    const subject = `İzzet Hoca İletişim - ${cleanName}`;
    const body = `Ad Soyad: ${cleanName}\n\nMesaj:\n${cleanMessage}`;
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSubmittedMailto({
      url: mailtoUrl,
      fullName: cleanName,
      message: cleanMessage,
    });
    setCopied(false);

    const anchor = document.createElement('a');
    anchor.href = mailtoUrl;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopyMessage = async () => {
    if (!submittedMailto) return;
    const text = `Alıcı: ${CONTACT_EMAIL}\nAd Soyad: ${submittedMailto.fullName}\n\nMesaj:\n${submittedMailto.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleResetContactForm = () => {
    setSubmittedMailto(null);
    setFullName('');
    setMessage('');
    setFormError(null);
    setCopied(false);
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);
  };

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
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-[#2E5D68]">
              <Mail className="w-5 h-5" />
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1C3B42]">
                İletişim
              </h2>
            </div>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl leading-relaxed">
              Görüş, öneri, içerik talebi veya sorularınız için aşağıdaki butona
              tıklayarak bize doğrudan mesaj gönderebilirsiniz.
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenContactForm}
            className="self-start sm:self-auto shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#2E5D68] px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#234952] transition-colors cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            Bizimle İletişime Geç
          </button>
        </div>

        {showContactForm && (
          <div className="mt-6 pt-6 border-t border-slate-200/80">
            {submittedMailto ? (
              <div className="rounded-xl bg-[#F3F7F8] border border-[#B8D2D7] p-5 sm:p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2E5D68] text-white">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#1C3B42]">
                      Mesajınız gönderime hazırlandı
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      Mesajınız <span className="font-semibold text-[#1C3B42]">{CONTACT_EMAIL}</span>{' '}
                      adresine yönlendirilmek üzere e-posta uygulamanızda açıldı.
                      Uygulama otomatik açılmadıysa aşağıdaki bağlantıyı kullanabilir veya
                      mesajı kopyalayabilirsiniz.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={submittedMailto.url}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2E5D68] px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#234952] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    E-posta Uygulamasında Aç
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-300 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" />
                        Kopyalandı
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Mesajı Kopyala
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetContactForm}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold text-[#2E5D68] hover:bg-[#E5EEF1] transition-colors cursor-pointer"
                  >
                    Yeni Mesaj Yaz
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleContactSubmit}
                className="max-w-2xl rounded-xl bg-[#F3F7F8] border border-slate-200/80 p-5 sm:p-6 space-y-4"
                noValidate
              >
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-sm font-semibold text-[#1C3B42] mb-1.5"
                  >
                    Ad Soyad
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-full-name"
                    type="text"
                    required
                    maxLength={80}
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Örn: Ahmet Yılmaz"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2E5D68] focus:outline-none focus:ring-2 focus:ring-[#2E5D68]/20"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#1C3B42]"
                    >
                      Mesajınız
                    </label>
                    <span className="text-xs text-slate-400">
                      {message.length}/2000
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Mesajınızı buraya yazın..."
                    className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2E5D68] focus:outline-none focus:ring-2 focus:ring-[#2E5D68]/20"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-semibold text-rose-600" role="alert">
                    {formError}
                  </p>
                )}

                <div className="flex items-center justify-end pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2E5D68] px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#234952] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Mesaj Gönder
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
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
