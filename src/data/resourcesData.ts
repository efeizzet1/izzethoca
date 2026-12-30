export interface DeckSlide {
  heading: string;
  keyPoints: string[];
  exampleEn: string;
  teacherNoteTr: string;
}

export interface SmartboardDeck {
  id: string;
  title: string;
  subtitleTr: string;
  level: string;
  slides: DeckSlide[];
}

export interface StudyCheatSheet {
  id: string;
  titleTr: string;
  categoryTr: string;
  rows: { colA: string; colB: string; colC: string }[];
  headers: [string, string, string];
}

export interface ClassroomActivityCard {
  id: string;
  titleTr: string;
  duration: string;
  groupSize: string;
  level: string;
  goalTr: string;
  stepsTr: string[];
}

export interface PracticeExamQuestion {
  q: string;
  options: string[];
  answer: number;
  explanationTr: string;
}

export interface ExamPrepPack {
  id: string;
  examCode: 'LGS' | 'YDT' | 'YDS';
  titleTr: string;
  durationMin: number;
  summaryTr: string;
  questions: PracticeExamQuestion[];
}

export const SMARTBOARD_DECKS: SmartboardDeck[] = [
  {
    id: 'deck-connectors',
    title: 'Linking Words Workshop',
    subtitleTr: 'Zıtlık, neden-sonuç ve ekleme bağlaçları (Akıllı Tahta Sunumu)',
    level: 'B1–B2',
    slides: [
      {
        heading: '1. Showing Contrast (Zıtlık)',
        keyPoints: ['although / even though + tam cümle', 'despite / in spite of + isim / V-ing', 'however, / nevertheless, (yeni cümle başı)'],
        exampleEn: 'Although the trail was steep, the hikers reached the ridge before noon.',
        teacherNoteTr: 'Tahtada aynı cümleyi "Despite the steep trail..." şeklinde öğrencilere dönüştürtün.',
      },
      {
        heading: '2. Cause & Effect (Neden–Sonuç)',
        keyPoints: ['because / since / as + cümle', 'due to / owing to + isim öbeği', 'therefore / consequently (sonuç)'],
        exampleEn: 'Due to heavy fog, all morning ferries were delayed by forty minutes.',
        teacherNoteTr: '"because" ile "because of" arasındaki yapı farkını iki sütunda vurgulayın.',
      },
      {
        heading: '3. Adding Ideas (Ek Bilgi)',
        keyPoints: ['in addition / furthermore / moreover', 'besides + isim / V-ing', 'not only ... but also ...'],
        exampleEn: 'The library offers quiet desks; moreover, it lends audio recorders for free.',
        teacherNoteTr: 'Öğrencilerden okul veya şehirleriyle ilgili iki olumlu özelliği bağlaçla birleştirmelerini isteyin.',
      },
    ],
  },
  {
    id: 'deck-tenses',
    title: 'English Time Map',
    subtitleTr: 'Görsel zaman çizelgesiyle temel zamanların karşılaştırılması',
    level: 'A2–B1',
    slides: [
      {
        heading: '1. Present Habits vs. Right Now',
        keyPoints: ['Present Simple → rutin, genel gerçek', 'Present Continuous → şu an, geçici dönem', 'Durum fiilleri genellikle -ing almaz'],
        exampleEn: 'I usually walk to class, but today I am taking the tram.',
        teacherNoteTr: 'Sınıfa "Bugün rutininden farklı ne yaptın?" sorusunu yöneltin.',
      },
      {
        heading: '2. Completed Past vs. Bridge to Now',
        keyPoints: ['Past Simple → kesin geçmiş zaman (yesterday, in 2020)', 'Present Perfect → süre / deneyim / bugüne etki', '"since" başlangıç, "for" toplam süre bildirir'],
        exampleEn: 'She moved to Bursa in 2022, and she has lived there for four years.',
        teacherNoteTr: 'İki zamanı tek bir zaman çizgisi üzerinde oklarla eşleştirin.',
      },
      {
        heading: '3. Future Choices',
        keyPoints: ['will → anlık karar, söz, kişisel tahmin', 'be going to → önceden planlanmış niyet, kanıtlı tahmin', 'Present Continuous → kesinleşmiş randevu'],
        exampleEn: 'We are meeting the coach at 16:00, and I will bring the notebooks.',
        teacherNoteTr: 'Çiftler hâlinde hafta sonu planlarını konuşma etkinliği yaptırın.',
      },
    ],
  },
  {
    id: 'deck-writing',
    title: 'Paragraph Architecture',
    subtitleTr: 'Etkili bir İngilizce paragraf kurma rehberi',
    level: 'B1–C1',
    slides: [
      {
        heading: '1. Topic Sentence (Ana Fikir)',
        keyPoints: ['Paragrafın tek bir odak noktasını belirler', 'Ne çok dar ne de çok genel olmalıdır', 'Okuyucuya yön duygusu verir'],
        exampleEn: 'Community gardens offer meaningful social benefits alongside fresh produce.',
        teacherNoteTr: 'Tahtaya iki zayıf bir güçlü konu cümlesi yazıp öğrencilere oylatın.',
      },
      {
        heading: '2. Supporting Details & Examples',
        keyPoints: ['En az iki somut neden veya örnek verin', '"for instance / specifically / in fact" ile bağlayın', 'Her cümle ana fikre hizmet etmelidir'],
        exampleEn: 'For instance, weekly planting sessions help neighbors of different ages collaborate.',
        teacherNoteTr: 'Bir paragraftaki alakasız (irrelevant) cümleyi bulma yarışması yapın.',
      },
      {
        heading: '3. Concluding Sentence (Kapanış)',
        keyPoints: ['Ana fikri farklı kelimelerle özetler', 'Yeni ve büyük bir iddia açmaz', 'Okuyucuda tamamlanmışlık hissi bırakır'],
        exampleEn: 'Overall, shared green spaces strengthen both health and neighborhood trust.',
        teacherNoteTr: 'Öğrencilerden aynı konu cümlesine iki farklı kapanış yazmalarını isteyin.',
      },
    ],
  },
];

export const STUDY_CHEAT_SHEETS: StudyCheatSheet[] = [
  {
    id: 'cs-prep',
    titleTr: 'Zaman Edatları: in / on / at',
    categoryTr: 'Dil Bilgisi',
    headers: ['Edat', 'Kullanım Alanı', 'Özgün Örnek'],
    rows: [
      { colA: 'AT', colB: 'Saatler ve kesin anlar', colC: 'at 08:30, at noon, at midnight' },
      { colA: 'ON', colB: 'Günler ve belirli tarihler', colC: 'on Tuesday, on 19 May, on my birthday' },
      { colA: 'IN', colB: 'Aylar, mevsimler, yıllar, yüzyıllar', colC: 'in April, in autumn, in 2028' },
      { colA: 'DİKKAT', colB: 'next / last / every / this varsa edat yok', colC: 'next Monday (on next değil)' },
    ],
  },
  {
    id: 'cs-irregular',
    titleTr: 'Sık Karıştırılan Düzensiz Fiiller',
    categoryTr: 'Kelime & Fiil',
    headers: ['V1 (Yalın)', 'V2 (Geçmiş)', 'V3 (Ortaç)'],
    rows: [
      { colA: 'begin', colB: 'began', colC: 'begun' },
      { colA: 'choose', colB: 'chose', colC: 'chosen' },
      { colA: 'forgive', colB: 'forgave', colC: 'forgiven' },
      { colA: 'freeze', colB: 'froze', colC: 'frozen' },
      { colA: 'rise', colB: 'rose', colC: 'risen' },
      { colA: 'teach', colB: 'taught', colC: 'taught' },
      { colA: 'wear', colB: 'wore', colC: 'worn' },
      { colA: 'write', colB: 'wrote', colC: 'written' },
    ],
  },
  {
    id: 'cs-make-do',
    titleTr: 'MAKE ve DO Ayrımı',
    categoryTr: 'Kalıp İfadeler',
    headers: ['Fiil', 'Mantığı', 'Yaygın Eşdizimler'],
    rows: [
      { colA: 'MAKE', colB: 'Üretmek, oluşturmak, sonuç doğurmak', colC: 'make a decision, make a mistake, make progress, make coffee' },
      { colA: 'DO', colB: 'Görev, iş, eylem gerçekleştirmek', colC: 'do homework, do research, do a favor, do the dishes' },
    ],
  },
];

export const CLASSROOM_ACTIVITIES: ClassroomActivityCard[] = [
  {
    id: 'act-chain',
    titleTr: 'Sözcük Zinciri Yarışı',
    duration: '10 dk',
    groupSize: 'Tüm Sınıf',
    level: 'A2–B2',
    goalTr: 'Hızlı kelime çağrışımı ve doğru telaffuz pratiği.',
    stepsTr: [
      'Tahtaya üniteyle ilgili bir başlangıç kelimesi yazın.',
      'Bir sonraki öğrenci son harfle başlayan anlamlı bir İngilizce kelime söyler ve örnek cümle kurar.',
      'Aynı kelime tekrar edilemez; 10 saniye içinde yanıtlayan ekip 1 puan kazanır.',
    ],
  },
  {
    id: 'act-truth',
    titleTr: 'İki Doğru Bir Kurgu',
    duration: '12 dk',
    groupSize: '4’lü Gruplar',
    level: 'A2–B1',
    goalTr: 'Geniş/geçmiş zaman cümle kurma ve soru sorma becerisi.',
    stepsTr: [
      'Her öğrenci kendisiyle ilgili 2 gerçek, 1 kurgu İngilizce cümle yazar.',
      'Grup arkadaşları en fazla 3 takip sorusu sorarak kurgu cümleyi bulmaya çalışır.',
      'Doğru tahminden sonra öğrenciler cümlenin doğrusunu paylaşır.',
    ],
  },
  {
    id: 'act-hotseat',
    titleTr: 'Sıcak Sandalye (Tabu Tarzı)',
    duration: '15 dk',
    groupSize: '2 Takım',
    level: 'B1–C1',
    goalTr: 'Eş anlamlı sözcüklerle tanımlama ve dinleme hızı.',
    stepsTr: [
      'Her takımdan bir öğrenci sırtı tahtaya dönük oturur.',
      'Öğretmen tahtaya bir hedef kelime yazar; takım arkadaşları kelimeyi söylemeden İngilizce tanımlar.',
      '45 saniyede en çok kelime bulan takım turu kazanır.',
    ],
  },
  {
    id: 'act-news',
    titleTr: '60 Saniyelik Haber Bülteni',
    duration: '15 dk',
    groupSize: 'Çiftler',
    level: 'B1–C1',
    goalTr: 'Bağlaç kullanımı ve akıcı sunum becerisi.',
    stepsTr: [
      'Çiftlere 3 anahtar kelime verilir (ör. glider, rescue, coastal).',
      'İkili, 5 dakikada bu üç kelimeyi içeren kısa bir haber metni hazırlar.',
      'Her çift sınıfa 60 saniyelik haber bülteni sunar; sınıf en yaratıcı başlığı seçer.',
    ],
  },
];

export const EXAM_PREP_PACKS: ExamPrepPack[] = [
  {
    id: 'prep-lgs',
    examCode: 'LGS',
    titleTr: 'LGS Özgün Mini Deneme (8. Sınıf)',
    durationMin: 10,
    summaryTr: 'Diyalog, davet kabul/reddi, internet ve yemek tarifi kazanımlarından özgün 6 soru.',
    questions: [
      {
        q: 'Defne: We are organizing a cycling tour on Sunday morning. Would you like to join us?\nKerem: ____. My bike tire is flat and I need to visit my grandparents.',
        options: ['Sure, I will be there early', 'I’d love to, but I can’t make it', 'That sounds awesome, count me in', 'Of course, let’s meet at eight'],
        answer: 1,
        explanationTr: 'Kerem hem lastiğin patlak olduğunu hem de dedesini ziyaret edeceğini belirttiği için nazik bir ret ("I’d love to, but I can’t make it") gerekir.',
      },
      {
        q: 'Which kitchen verb means "to cook food in very hot water"?',
        options: ['slice', 'boil', 'peel', 'mash'],
        answer: 1,
        explanationTr: '"boil" sıcak suda haşlamak/kaynatmak anlamına gelir.',
      },
      {
        q: 'Arda always keeps his promises and tells the truth. He is a very ____ friend.',
        options: ['reliable', 'stubborn', 'jealous', 'careless'],
        answer: 0,
        explanationTr: 'Sözünü tutan ve doğru söyleyen kişi "reliable" (güvenilir) olarak tanımlanır.',
      },
      {
        q: 'Customer Service: Hello, this is Horizon Support. How may I help you?\nCaller: Hi, my parcel hasn’t arrived yet. Could you ____ me through to shipping?',
        options: ['put', 'hold', 'hang', 'dial'],
        answer: 0,
        explanationTr: '"put someone through" telefonda birini ilgili birime bağlamak anlamındadır.',
      },
      {
        q: 'Before sending a project file by email, don’t forget to add the PDF as an ____.',
        options: ['attachment', 'account', 'engine', 'screen'],
        answer: 0,
        explanationTr: 'E-postaya eklenen dosya "attachment" olarak adlandırılır.',
      },
      {
        q: 'Which sentence expresses a safety rule for an earthquake?',
        options: ['Use the elevator immediately.', 'Drop, cover, and hold on under a sturdy desk.', 'Stand right next to tall glass windows.', 'Turn on the stove to check the gas.'],
        answer: 1,
        explanationTr: 'Deprem anında en doğru hareket "Çök, kapan, tutun" (Drop, cover, and hold on) ifadesidir.',
      },
    ],
  },
  {
    id: 'prep-ydt',
    examCode: 'YDT',
    titleTr: 'YDT / YKS-Dil Özgün Mini Deneme',
    durationMin: 12,
    summaryTr: 'Akademik kelime, bağlaç, tense ve koşul yapıları içeren özgün 6 soru.',
    questions: [
      {
        q: '____ renewable capacity expanded rapidly over the past decade, some regions still depend heavily on coal during winter peaks.',
        options: ['Because', 'Although', 'Unless', 'Therefore'],
        answer: 1,
        explanationTr: 'İlk kısım olumlu (kapasite arttı), ikinci kısım zıt bir gerçek (hâlâ kömüre bağımlı). Zıtlık bağlacı "Although" doğrudur.',
      },
      {
        q: 'Had the engineers detected the pressure drop earlier, they ____ the entire valve assembly.',
        options: ['would save', 'will have saved', 'would have saved', 'saved'],
        answer: 2,
        explanationTr: 'Devrik Type 3 koşul yapısı ("Had + S + V3") ana cümlede "would have + V3" ister.',
      },
      {
        q: 'Urban planners are planting thousands of shade trees to ____ the effects of extreme summer heat.',
        options: ['mitigate', 'trigger', 'deteriorate', 'imitate'],
        answer: 0,
        explanationTr: '"mitigate" olumsuz bir etkiyi hafifletmek/azaltmak anlamına gelir.',
      },
      {
        q: 'The new coastal survey is far more ____ than last year’s brief report, covering twelve separate ecosystems.',
        options: ['fragile', 'comprehensive', 'reluctant', 'scarce'],
        answer: 1,
        explanationTr: '12 ayrı ekosistemi kapsadığı için rapor "comprehensive" (kapsamlı) olarak nitelenir.',
      },
      {
        q: 'By the time the rescue boat arrived at dusk, the hikers ____ their signal flare twice.',
        options: ['already fire', 'have already fired', 'had already fired', 'are firing'],
        answer: 2,
        explanationTr: 'Geçmişteki bir olaydan (arrived) daha önce tamamlanmış eylem Past Perfect ("had already fired") ile anlatılır.',
      },
      {
        q: 'Local artisans refuse to ____ traditional wool dyeing methods with synthetic alternatives.',
        options: ['substitute', 'attribute', 'interpret', 'fluctuate'],
        answer: 0,
        explanationTr: '"substitute A with B" A’nın yerine B’yi koymak anlamında kullanılır.',
      },
    ],
  },
  {
    id: 'prep-yds',
    examCode: 'YDS',
    titleTr: 'YDS / YÖKDİL Özgün Mini Deneme',
    durationMin: 12,
    summaryTr: 'İleri düzey akademik sözcük, edat, phrasal verb ve cümle tamamlama soruları.',
    questions: [
      {
        q: 'Recent climate records indicate that sea-surface temperatures continue to ____ far beyond historical norms.',
        options: ['fluctuate', 'concede', 'postpone', 'rehearse'],
        answer: 0,
        explanationTr: 'Tarihsel normların ötesinde "dalgalanmak" anlamı için "fluctuate" en uygun fiildir.',
      },
      {
        q: 'The committee attributed the drop in library attendance ____ the renovation of the main reading wing.',
        options: ['for', 'to', 'with', 'upon'],
        answer: 1,
        explanationTr: '"attribute A to B" (A’yı B’ye bağlamak/atfetmek) sabit edat kalıbıdır.',
      },
      {
        q: '____ the sharp rise in shipping expenses, the cooperative kept retail prices stable for local families.',
        options: ['In spite of', 'In order that', 'As soon as', 'So that'],
        answer: 0,
        explanationTr: 'İsim öbeği ("the sharp rise") önünde zıtlık bildiren "In spite of" doğru seçenektir.',
      },
      {
        q: 'Researchers must ____ a series of blind trials before publishing any clinical recommendation.',
        options: ['carry out', 'turn down', 'put off', 'look up'],
        answer: 0,
        explanationTr: '"carry out" bir araştırma veya deneyi yürütmek/gerçekleştirmek demektir.',
      },
      {
        q: 'The archival manuscripts remain remarkably intact, ____ they were stored in humid cellars for decades.',
        options: ['provided that', 'even though', 'as a result', 'due to'],
        answer: 1,
        explanationTr: 'Tam cümle alan zıtlık bağlacı "even though" iki karşıt bilgiyi bağlar.',
      },
      {
        q: 'Access to clean groundwater is ____ for maintaining agricultural stability in arid plateaus.',
        options: ['indispensable', 'arbitrary', 'redundant', 'casual'],
        answer: 0,
        explanationTr: '"indispensable" vazgeçilmez/hayati önemde anlamına gelir.',
      },
    ],
  },
];
