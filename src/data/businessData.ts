export interface DialogueLine {
  speaker: string;
  roleTr: string;
  en: string;
  tr: string;
}

export interface BusinessDialogue {
  id: string;
  title: string;
  contextTr: string;
  level: 'B1' | 'B2';
  lines: DialogueLine[];
}

export interface EmailField {
  key: string;
  labelTr: string;
  defaultValue: string;
}

export interface BusinessEmailTemplate {
  id: string;
  titleTr: string;
  situationTr: string;
  subject: string;
  fields: EmailField[];
  bodyTemplate: string;
}

export interface BusinessPhrase {
  categoryTr: string;
  en: string;
  tr: string;
  register: 'Resmi' | 'Yarı Resmi';
}

export interface BusinessQuizItem {
  q: string;
  options: string[];
  answer: number;
  explanationTr: string;
}

export const BUSINESS_DIALOGUES: BusinessDialogue[] = [
  {
    id: 'meeting',
    title: 'Project Kickoff Sync',
    contextTr: 'Yeni bir ürün lansmanı öncesinde ekip içi zaman çizelgesi toplantısı.',
    level: 'B1',
    lines: [
      { speaker: 'Selin', roleTr: 'Proje Yöneticisi', en: 'Thanks for joining promptly. Shall we start by reviewing this week’s milestones?', tr: 'Zamanında katıldığınız için teşekkürler. Bu haftanın hedeflerini gözden geçirerek başlayalım mı?' },
      { speaker: 'Mert', roleTr: 'Tasarım Lideri', en: 'Sounds good. The prototype layouts are complete and ready for feedback.', tr: 'Harika olur. Prototip tasarımları tamamlandı ve geri bildirime hazır.' },
      { speaker: 'Selin', roleTr: 'Proje Yöneticisi', en: 'Great progress. Could you share the revised files by Thursday noon?', tr: 'Çok iyi ilerleme. Güncellenmiş dosyaları perşembe öğlene kadar paylaşabilir misin?' },
      { speaker: 'Mert', roleTr: 'Tasarım Lideri', en: 'Certainly. I will upload them and send a brief summary mail right after.', tr: 'Elbette. Dosyaları yükleyip hemen ardından kısa bir özet e-posta göndereceğim.' },
    ],
  },
  {
    id: 'interview',
    title: 'Job Interview: Strengths & Goals',
    contextTr: 'Uluslararası bir ekipte uzman pozisyonu için yapılan çevrimiçi iş görüşmesi.',
    level: 'B2',
    lines: [
      { speaker: 'Interviewer', roleTr: 'İşe Alım Uzmanı', en: 'Could you tell me about a challenge you turned into a measurable success?', tr: 'Ölçülebilir bir başarıya dönüştürdüğünüz bir zorluktan bahsedebilir misiniz?' },
      { speaker: 'Candidate', roleTr: 'Aday', en: 'In my previous role, onboarding took three weeks. I streamlined our checklist and cut that down to ten days.', tr: 'Önceki rolümde işe uyum süreci üç hafta sürüyordu. Kontrol listemizi sadeleştirdim ve bunu on güne indirdim.' },
      { speaker: 'Interviewer', roleTr: 'İşe Alım Uzmanı', en: 'That is impressive. How do you prioritize tasks when deadlines overlap?', tr: 'Etkileyici. Teslim tarihleri çakıştığında görevleri nasıl önceliklendiriyorsunuz?' },
      { speaker: 'Candidate', roleTr: 'Aday', en: 'I assess business impact first, align expectations early with stakeholders, and keep progress transparent.', tr: 'Önce iş etkisini değerlendirir, paydaşlarla beklentileri erkenden netleştirir ve süreci şeffaf tutarım.' },
    ],
  },
  {
    id: 'client-call',
    title: 'Handling a Delivery Delay',
    contextTr: 'Tedarik gecikmesini müşteriye yapıcı ve profesyonel biçimde aktarma görüşmesi.',
    level: 'B2',
    lines: [
      { speaker: 'Ece', roleTr: 'Müşteri Temsilcisi', en: 'Good morning, Mr. Parker. I am calling with a proactive update regarding order 418.', tr: 'Günaydın Bay Parker. 418 numaralı sipariş hakkında önceden bilgilendirmek için arıyorum.' },
      { speaker: 'Mr. Parker', roleTr: 'Müşteri', en: 'Thank you for calling. Is everything still on track for Tuesday?', tr: 'Aradığınız için teşekkürler. Salı günü için her şey hâlâ yolunda mı?' },
      { speaker: 'Ece', roleTr: 'Müşteri Temsilcisi', en: 'Due to customs congestion, arrival has shifted by 24 hours. We have upgraded the courier at no extra cost.', tr: 'Gümrük yoğunluğu nedeniyle varış 24 saat kaydı. Ek ücret almadan kuryeyi hızlandırılmış servise yükselttik.' },
      { speaker: 'Mr. Parker', roleTr: 'Müşteri', en: 'I appreciate the transparency and the quick solution. Please email the new tracking link.', tr: 'Şeffaflığınız ve hızlı çözümünüz için teşekkür ederim. Lütfen yeni takip bağlantısını e-posta ile iletin.' },
    ],
  },
];

export const BUSINESS_EMAILS: BusinessEmailTemplate[] = [
  {
    id: 'follow-up',
    titleTr: 'Toplantı Sonrası Takip E-postası',
    situationTr: 'Alınan kararları ve sorumlulukları netleştirmek için kullanılır.',
    subject: 'Follow-up: {{topic}} — Next Steps',
    fields: [
      { key: 'recipient', labelTr: 'Alıcı Adı', defaultValue: 'Ms. Kaya' },
      { key: 'topic', labelTr: 'Konu', defaultValue: 'Q3 Launch Timeline' },
      { key: 'action', labelTr: 'Ana Eylem', defaultValue: 'share the updated budget draft' },
      { key: 'deadline', labelTr: 'Teslim Tarihi', defaultValue: 'Friday at 15:00' },
      { key: 'sender', labelTr: 'İmzanız', defaultValue: 'Deniz Arslan' },
    ],
    bodyTemplate: `Dear {{recipient}},\n\nThank you for your time during today’s meeting regarding {{topic}}. It was very helpful to align on our priorities.\n\nAs agreed, I will {{action}} by {{deadline}}. Please let me know if there are any additional details you would like included.\n\nBest regards,\n{{sender}}`,
  },
  {
    id: 'reschedule',
    titleTr: 'Toplantı Saati Değiştirme',
    situationTr: 'Çakışan bir programı kibar biçimde yeni zamana taşımak için.',
    subject: 'Request to Reschedule: {{topic}}',
    fields: [
      { key: 'recipient', labelTr: 'Alıcı Adı', defaultValue: 'Team' },
      { key: 'topic', labelTr: 'Toplantı Başlığı', defaultValue: 'Weekly Design Review' },
      { key: 'newTime', labelTr: 'Önerilen Yeni Zaman', defaultValue: 'Thursday at 10:30' },
      { key: 'sender', labelTr: 'İmzanız', defaultValue: 'Deniz Arslan' },
    ],
    bodyTemplate: `Hello {{recipient}},\n\nApologies for the short notice. Due to an unexpected schedule conflict, could we move our {{topic}} to {{newTime}}?\n\nIf that slot does not work for you, please feel free to suggest another time that suits your calendar.\n\nKind regards,\n{{sender}}`,
  },
  {
    id: 'application',
    titleTr: 'İş / Staj Başvuru Özeti',
    situationTr: 'Özgeçmiş ekinde kısa ve etkili bir ön yazı göndermek için.',
    subject: 'Application for {{role}} — {{sender}}',
    fields: [
      { key: 'recipient', labelTr: 'Alıcı / Birim', defaultValue: 'Hiring Committee' },
      { key: 'role', labelTr: 'Pozisyon', defaultValue: 'Junior Data Analyst' },
      { key: 'strength', labelTr: 'Öne Çıkan Beceri', defaultValue: 'reporting automation and clear stakeholder communication' },
      { key: 'sender', labelTr: 'Ad Soyad', defaultValue: 'Deniz Arslan' },
    ],
    bodyTemplate: `Dear {{recipient}},\n\nI am writing to express my strong interest in the {{role}} position. My background centers on {{strength}}, and I would welcome the chance to contribute to your upcoming projects.\n\nI have attached my CV for your review and would be glad to arrange an interview at your convenience.\n\nSincerely,\n{{sender}}`,
  },
];

export const BUSINESS_PHRASES: BusinessPhrase[] = [
  { categoryTr: 'Toplantı', en: 'Let’s move on to the next item on the agenda.', tr: 'Gündemdeki bir sonraki maddeye geçelim.', register: 'Resmi' },
  { categoryTr: 'Toplantı', en: 'Could we circle back to that point after the demo?', tr: 'Demodan sonra o konuya tekrar dönebilir miyiz?', register: 'Yarı Resmi' },
  { categoryTr: 'Sunum', en: 'As you can see from the chart, retention rose steadily.', tr: 'Grafikten görebileceğiniz gibi elde tutma oranı düzenli arttı.', register: 'Resmi' },
  { categoryTr: 'Sunum', en: 'To put it briefly, we saved twelve hours per week.', tr: 'Kısaca özetlemek gerekirse haftada on iki saat kazandık.', register: 'Yarı Resmi' },
  { categoryTr: 'Müzakere', en: 'We could agree to that rate provided the term is annual.', tr: 'Süre yıllık olduğu takdirde o ücreti kabul edebiliriz.', register: 'Resmi' },
  { categoryTr: 'Müzakere', en: 'Let’s find a middle ground that works for both sides.', tr: 'İki taraf için de uygun bir orta yol bulalım.', register: 'Yarı Resmi' },
  { categoryTr: 'E-posta', en: 'Please find the revised proposal attached.', tr: 'Güncellenmiş teklifi ekte bulabilirsiniz.', register: 'Resmi' },
  { categoryTr: 'E-posta', en: 'I look forward to hearing your thoughts.', tr: 'Görüşlerinizi duymayı sabırsızlıkla bekliyorum.', register: 'Resmi' },
  { categoryTr: 'Müşteri', en: 'Thank you for bringing this issue to our attention.', tr: 'Bu konuyu bize ilettiğiniz için teşekkür ederiz.', register: 'Resmi' },
  { categoryTr: 'Müşteri', en: 'We will keep you posted as soon as we confirm dispatch.', tr: 'Çıkışı onaylar onaylamaz sizi bilgilendireceğiz.', register: 'Yarı Resmi' },
];

export const BUSINESS_QUIZ: BusinessQuizItem[] = [
  {
    q: 'Bir toplantıyı nazikçe bir sonraki gündem maddesine taşımak için hangisi en uygundur?',
    options: ['Stop talking about that now.', 'Let’s move on to the next item on the agenda.', 'That topic is boring anyway.', 'Go away to next slide.'],
    answer: 1,
    explanationTr: '"Let’s move on to the next item on the agenda" profesyonel ve nötr bir geçiş ifadesidir.',
  },
  {
    q: 'E-postada "ekte gönderdim" anlamını veren en doğal ifade hangisidir?',
    options: ['I glued the file here.', 'Please find the revised file attached.', 'File is coming under my chair.', 'Look down for my paper.'],
    answer: 1,
    explanationTr: '"Please find ... attached." iş yazışmalarının standart resmi kalıbıdır.',
  },
  {
    q: 'Müzakerede şartlı kabul ("... koşuluyla") kurmak için hangi bağlaç kullanılır?',
    options: ['provided that', 'even though', 'otherwise', 'unless not'],
    answer: 0,
    explanationTr: '"provided that" (... şartıyla/olduğu takdirde) profesyonel anlaşma dilinde çok sık kullanılır.',
  },
  {
    q: 'Bir gecikmeyi müşteriye bildirirken en güven verici yaklaşım hangisidir?',
    options: ['Sorunu gizlemek ve son gün söylemek', 'Net sebep + telafi önerisi + güncel zaman vermek', 'Müşteriyi suçlamak', 'Cevap vermemek'],
    answer: 1,
    explanationTr: 'Şeffaf neden, somut çözüm ve yeni teslim zamanı paylaşmak kurumsal güveni korur.',
  },
];
