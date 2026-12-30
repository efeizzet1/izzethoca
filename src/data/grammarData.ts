export interface GrammarExample {
  en: string;
  tr: string;
  highlight?: string;
}

export interface GrammarQuestion {
  q: string;
  options: string[];
  answer: number;
  explanationTr: string;
}

export interface GrammarTopic {
  id: string;
  title: string;
  titleTr: string;
  level: 'A1–A2' | 'B1' | 'B2–C1';
  summaryTr: string;
  formula: {
    positive: string;
    negative: string;
    question: string;
  };
  signalWords: string[];
  commonMistake: {
    wrong: string;
    right: string;
    noteTr: string;
  };
  examples: GrammarExample[];
  quiz: GrammarQuestion[];
}

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'present-simple-cont',
    title: 'Present Simple vs. Continuous',
    titleTr: 'Geniş Zaman ve Şimdiki Zaman',
    level: 'A1–A2',
    summaryTr: 'Geniş zaman alışkanlıkları, genel doğruları ve sabit programları anlatır. Şimdiki zaman ise tam konuşma anında gerçekleşen veya geçici olarak süren eylemleri ifade eder.',
    formula: {
      positive: 'S + V1(-s)   |   S + am/is/are + V-ing',
      negative: 'S + do/does not + V1   |   S + am/is/are not + V-ing',
      question: 'Do/Does + S + V1?   |   Am/Is/Are + S + V-ing?',
    },
    signalWords: ['always', 'usually', 'every day', 'right now', 'at the moment', 'currently'],
    commonMistake: {
      wrong: 'She is knowing the answer right now.',
      right: 'She knows the answer right now.',
      noteTr: 'Durum fiilleri (know, like, believe, want, understand) genellikle -ing almaz.',
    },
    examples: [
      { en: 'My brother cycles to campus every weekday.', tr: 'Kardeşim hafta içi her gün kampüse bisikletle gider.' },
      { en: 'Look! The baker is taking warm loaves out of the oven.', tr: 'Bak! Fırıncı fırından sıcak somunları çıkarıyor.' },
      { en: 'I am staying with my aunt this week while our flat is painted.', tr: 'Dairemiz boyanırken bu hafta teyzemde kalıyorum.' },
    ],
    quiz: [
      {
        q: 'Listen! Someone ____ the violin in the corridor.',
        options: ['plays', 'is playing', 'played', 'play'],
        answer: 1,
        explanationTr: '"Listen!" ifadesi eylemin konuşma anında sürdüğünü gösterir; bu yüzden Present Continuous (is playing) kullanılır.',
      },
      {
        q: 'Water ____ at 100 degrees Celsius at sea level.',
        options: ['is boiling', 'boil', 'boils', 'boiled'],
        answer: 2,
        explanationTr: 'Bilimsel ve genel doğrular Geniş Zaman ile anlatılır; tekil özne için "boils" doğrudur.',
      },
      {
        q: 'At the moment, I ____ why the sensor stopped working.',
        options: ['am not understanding', 'do not understand', 'not understand', 'am understand'],
        answer: 1,
        explanationTr: '"understand" bir durum fiilidir; şimdiki zamanda bile "do not understand" olarak kullanılır.',
      },
    ],
  },
  {
    id: 'past-simple-cont',
    title: 'Past Simple vs. Past Continuous',
    titleTr: 'Geçmiş Zaman ve Süren Geçmiş Zaman',
    level: 'A1–A2',
    summaryTr: 'Geçmişte belirli bir anda başlayıp biten olaylar için Past Simple kullanılır. Başka bir olay araya girdiğinde arka planda sürmekte olan eylem Past Continuous ile verilir.',
    formula: {
      positive: 'S + V2   |   S + was/were + V-ing',
      negative: 'S + did not + V1   |   S + was/were not + V-ing',
      question: 'Did + S + V1?   |   Was/Were + S + V-ing?',
    },
    signalWords: ['yesterday', 'last month', 'ago', 'when', 'while', 'as'],
    commonMistake: {
      wrong: 'While I walked home, it started to snow.',
      right: 'While I was walking home, it started to snow.',
      noteTr: '"while / as" bağlacından sonra devam eden arka plan eylemi (was/were + V-ing) tercih edilir.',
    },
    examples: [
      { en: 'We visited the maritime museum last Friday afternoon.', tr: 'Geçen cuma öğleden sonra denizcilik müzesini gezdik.' },
      { en: 'I was sketching the harbor when a seagull stole my sandwich.', tr: 'Limanı çizerken bir martı sandviçimi kaptı.' },
      { en: 'While the guests were chatting, the chef prepared dessert.', tr: 'Misafirler sohbet ederken şef tatlıyı hazırladı.' },
    ],
    quiz: [
      {
        q: 'They ____ dinner when the power suddenly went out.',
        options: ['have', 'were having', 'are having', 'had been'],
        answer: 1,
        explanationTr: 'Elektrik kesildiğinde sürmekte olan eylem "were having" ile ifade edilir.',
      },
      {
        q: 'Did you ____ the new timetable yesterday?',
        options: ['check', 'checked', 'checking', 'checks'],
        answer: 0,
        explanationTr: 'Soru cümlesinde "Did" yardımcı fiili geldiği için ana fiil yalın (V1: check) kullanılır.',
      },
      {
        q: 'As she ____ up the hill, she spotted an old stone bridge.',
        options: ['climbs', 'climbed', 'was climbing', 'climb'],
        answer: 2,
        explanationTr: '"As" bağlacı sürmekte olan bir arka plan eylemini tanıtır: "was climbing".',
      },
    ],
  },
  {
    id: 'present-perfect',
    title: 'Present Perfect Tense',
    titleTr: 'Deneyim ve Etkisi Süren Geçmiş Zaman',
    level: 'B1',
    summaryTr: 'Geçmişte başlayıp bugüne bağlanan durumlar, zamanı belirtilmeyen yaşam deneyimleri ve sonucu şimdi hissedilen olaylar Present Perfect ile anlatılır.',
    formula: {
      positive: 'S + have/has + V3',
      negative: 'S + have/has not + V3',
      question: 'Have/Has + S + V3?',
    },
    signalWords: ['already', 'yet', 'just', 'ever', 'never', 'since', 'for', 'recently'],
    commonMistake: {
      wrong: 'I have finished that book last night.',
      right: 'I finished that book last night.',
      noteTr: '"yesterday / last night / in 2021" gibi kesin geçmiş zaman ifadeleriyle Present Perfect kullanılmaz.',
    },
    examples: [
      { en: 'Our team has already uploaded the final slides.', tr: 'Ekibimiz son slaytları şimdiden yükledi.' },
      { en: 'She has taught biology in İzmir since 2019.', tr: '2019’dan beri İzmir’de biyoloji dersi veriyor.' },
      { en: 'Have you ever tried making sourdough bread at home?', tr: 'Evde hiç ekşi mayalı ekmek yapmayı denedin mi?' },
    ],
    quiz: [
      {
        q: 'We have lived in this neighborhood ____ eight years.',
        options: ['since', 'for', 'ago', 'during'],
        answer: 1,
        explanationTr: 'Süre uzunluğu (eight years) bildirirken "for", başlangıç noktası bildirirken "since" kullanılır.',
      },
      {
        q: 'Has the courier delivered the parcel ____?',
        options: ['just', 'already', 'yet', 'ever'],
        answer: 2,
        explanationTr: 'Soru ve olumsuz cümlelerin sonunda "henüz" anlamında "yet" yer alır.',
      },
      {
        q: 'He ____ his phone, so he cannot join the call.',
        options: ['loses', 'lost since', 'has lost', 'is losing'],
        answer: 2,
        explanationTr: 'Sonucu şu anı etkilediği için (aramaya katılamıyor) "has lost" doğrudur.',
      },
    ],
  },
  {
    id: 'future-forms',
    title: 'Future Forms (will / going to)',
    titleTr: 'Gelecek Zaman Biçimleri',
    level: 'A1–A2',
    summaryTr: 'Anlık karar, söz ve tahminler için "will"; önceden planlanmış niyetler ve görünür kanıta dayalı tahminler için "be going to" kullanılır.',
    formula: {
      positive: 'S + will + V1   |   S + am/is/are going to + V1',
      negative: 'S + will not (won’t) + V1   |   S + am/is/are not going to + V1',
      question: 'Will + S + V1?   |   Am/Is/Are + S + going to + V1?',
    },
    signalWords: ['tomorrow', 'next week', 'soon', 'I think', 'probably', 'tonight'],
    commonMistake: {
      wrong: 'Look at those dark clouds! It will raining.',
      right: 'Look at those dark clouds! It is going to rain.',
      noteTr: 'Gözle görülür kanıta dayalı yakın gelecek tahmininde "be going to + V1" kullanılır.',
    },
    examples: [
      { en: 'Hold on, I will grab an extra chair for you.', tr: 'Bekle, sana fazladan bir sandalye getireyim.' },
      { en: 'We are going to repaint the science lab this holiday.', tr: 'Bu tatilde fen laboratuvarını yeniden boyayacağız.' },
      { en: 'I believe solar buses will become common in ten years.', tr: 'Güneş enerjili otobüslerin on yıl içinde yaygınlaşacağına inanıyorum.' },
    ],
    quiz: [
      {
        q: 'The phone is ringing! — Don’t worry, I ____ answer it.',
        options: ['am going to', 'will', 'answered', 'am'],
        answer: 1,
        explanationTr: 'Konuşma anında verilen spontane kararlarda "will" kullanılır.',
      },
      {
        q: 'They bought the tickets yesterday. They ____ fly to Trabzon on Friday.',
        options: ['are going to', 'will probably', 'flyed', 'have'],
        answer: 0,
        explanationTr: 'Önceden planlanmış ve hazırlığı yapılmış eylemde "are going to" uygundur.',
      },
    ],
  },
  {
    id: 'modals',
    title: 'Modal Verbs',
    titleTr: 'Kip Fiilleri (can, should, must, might)',
    level: 'B1',
    summaryTr: 'Kip fiilleri yetenek, izin, tavsiye, zorunluluk, yasak ve olasılık bildirir. Kendilerinden sonra fiil her zaman yalın (V1) gelir ve -s takısı almaz.',
    formula: {
      positive: 'S + modal (can/should/must/might) + V1',
      negative: 'S + modal + not + V1',
      question: 'Modal + S + V1?',
    },
    signalWords: ['must', 'have to', 'should', 'ought to', 'mustn’t', 'don’t have to', 'might'],
    commonMistake: {
      wrong: 'You must to wear safety goggles in the lab.',
      right: 'You must wear safety goggles in the lab.',
      noteTr: 'Modal fiillerden sonra "to" gelmez (istisna: "have to" ve "ought to").',
    },
    examples: [
      { en: 'You should back up your project files every evening.', tr: 'Proje dosyalarını her akşam yedeklemelisin.' },
      { en: 'Drivers mustn’t use handheld phones while turning.', tr: 'Sürücüler dönüş yaparken elde telefon kullanmamalıdır.' },
      { en: 'We don’t have to rush; the ferry leaves at four.', tr: 'Acele etmek zorunda değiliz; vapur dörtte kalkıyor.' },
    ],
    quiz: [
      {
        q: 'Tomorrow is Sunday, so I ____ wake up at 6 a.m.',
        options: ['mustn’t', 'don’t have to', 'shouldn’t to', 'can’t'],
        answer: 1,
        explanationTr: 'Zorunluluk olmaması (gerek yok) "don’t have to" ile; yasak ise "mustn’t" ile verilir.',
      },
      {
        q: 'The sky looks hazy; we ____ stay indoors later.',
        options: ['might', 'ought', 'have', 'did'],
        answer: 0,
        explanationTr: 'Olasılık bildiren ve ardından yalın fiil alan seçenek "might"dır.',
      },
    ],
  },
  {
    id: 'conditionals',
    title: 'Conditionals (Type 0, 1, 2, 3)',
    titleTr: 'Koşul Cümleleri',
    level: 'B2–C1',
    summaryTr: 'Type 0 genel doğruları, Type 1 gerçek gelecek olasılıklarını, Type 2 şimdiki hayali durumları, Type 3 ise geçmişteki gerçekleşmemiş pişmanlık/senaryoları ifade eder.',
    formula: {
      positive: 'T1: If + V1, will + V1   |   T2: If + V2, would + V1',
      negative: 'T3: If + had V3, would have + V3',
      question: 'What would you do if you + V2?',
    },
    signalWords: ['if', 'unless', 'as long as', 'provided that', 'otherwise'],
    commonMistake: {
      wrong: 'If I will see Deniz, I will tell him.',
      right: 'If I see Deniz, I will tell him.',
      noteTr: 'If’li yan cümlede "will" kullanılmaz; geniş zaman kullanılır.',
    },
    examples: [
      { en: 'If you heat ice above zero degrees, it melts.', tr: 'Buzu sıfır derecenin üzerine ısıtırsanız erir.' },
      { en: 'If I had more free time, I would join the pottery studio.', tr: 'Daha fazla boş vaktim olsaydı seramik atölyesine katılırdım.' },
      { en: 'If we had left ten minutes earlier, we would have caught the tram.', tr: 'On dakika erken çıksaydık tramvayı yakalardık.' },
    ],
    quiz: [
      {
        q: 'If she ____ harder last term, she would have passed easily.',
        options: ['studied', 'had studied', 'studies', 'would study'],
        answer: 1,
        explanationTr: 'Ana cümlede "would have + V3" olduğu için bu Type 3’tür; yan cümle "had studied" olur.',
      },
      {
        q: 'Unless you ____ the form today, your seat will expire.',
        options: ['submit', 'will submit', 'submitted', 'submitting'],
        answer: 0,
        explanationTr: '"Unless" = "If ... not"; Type 1 koşul cümlesinde geniş zaman (submit) kullanılır.',
      },
    ],
  },
  {
    id: 'passive-voice',
    title: 'Passive Voice',
    titleTr: 'Edilgen Çatı',
    level: 'B1',
    summaryTr: 'Eylemi kimin yaptığı değil, eylemden etkilenen nesne veya olayın kendisi önemli olduğunda edilgen çatı (be + V3) tercih edilir.',
    formula: {
      positive: 'Object + be (tense) + V3 (+ by agent)',
      negative: 'Object + be + not + V3',
      question: 'Be + Object + V3?',
    },
    signalWords: ['by', 'was built', 'is produced', 'has been completed', 'will be held'],
    commonMistake: {
      wrong: 'The ceramic vase was broke during shipping.',
      right: 'The ceramic vase was broken during shipping.',
      noteTr: 'Edilgen çatıda fiilin her zaman üçüncü hâli (V3: broken) kullanılır.',
    },
    examples: [
      { en: 'Fresh olives are harvested in late autumn every year.', tr: 'Taze zeytinler her yıl sonbahar sonunda toplanır.' },
      { en: 'The wooden pier was restored by local craftspeople.', tr: 'Ahşap iskele yerel ustalar tarafından onarıldı.' },
      { en: 'A revised schedule will be shared before Monday.', tr: 'Güncellenmiş program pazartesiden önce paylaşılacak.' },
    ],
    quiz: [
      {
        q: 'This documentary ____ in three different coastal towns.',
        options: ['filmed', 'was filmed', 'is filming', 'has film'],
        answer: 1,
        explanationTr: 'Belgesel kendi kendini çekmeyeceği için edilgen yapı "was filmed" doğrudur.',
      },
      {
        q: 'All plastic bottles should ____ in the blue bin.',
        options: ['place', 'be placed', 'placed', 'placing'],
        answer: 1,
        explanationTr: 'Modal + edilgen çatı formülü: "should + be + V3" (be placed).',
      },
    ],
  },
  {
    id: 'relative-clauses',
    title: 'Relative Clauses',
    titleTr: 'İlgi Cümlecikleri (who, which, where, whose)',
    level: 'B2–C1',
    summaryTr: 'Bir ismi tanımlamak veya hakkında ek bilgi vermek için ilgi zamirleri kullanılır: insanlar için who, nesne/hayvanlar için which, yerler için where, iyelik için whose.',
    formula: {
      positive: 'Noun + who / which / that / where / whose + clause',
      negative: 'Do not repeat the subject pronoun inside the clause',
      question: 'Is that the studio where you record?',
    },
    signalWords: ['who', 'which', 'that', 'where', 'whose', 'when'],
    commonMistake: {
      wrong: 'The engineer which designed the turbine is here.',
      right: 'The engineer who designed the turbine is here.',
      noteTr: 'İnsanlardan söz ederken "which" değil, "who" veya "that" kullanılır.',
    },
    examples: [
      { en: 'The mentor who guided our debate team won an award.', tr: 'Münazara ekibimize rehberlik eden mentor ödül kazandı.' },
      { en: 'This is the coastal town where my grandfather grew up.', tr: 'Burası dedemin büyüdüğü sahil kasabası.' },
      { en: 'I met a writer whose novels explore ancient trade routes.', tr: 'Romanları antik ticaret yollarını konu alan bir yazarla tanıştım.' },
    ],
    quiz: [
      {
        q: 'That is the café ____ we first practiced our presentation.',
        options: ['who', 'whose', 'where', 'which'],
        answer: 2,
        explanationTr: 'Bir mekânda gerçekleşen eylem anlatıldığı için "where" seçilir.',
      },
      {
        q: 'The student ____ notebook was left on the desk returned later.',
        options: ['who', 'whose', 'which', 'where'],
        answer: 1,
        explanationTr: 'İyelik ilişkisi (öğrencinin defteri) "whose" ile kurulur.',
      },
    ],
  },
  {
    id: 'comparatives-superlatives',
    title: 'Comparatives & Superlatives',
    titleTr: 'Karşılaştırma ve Üstünlük Sıfatları',
    level: 'A1–A2',
    summaryTr: 'İki varlığı kıyaslarken -er / more + than; üç ve daha fazla varlık içinde en üstünü belirtirken the + -est / the most kullanılır.',
    formula: {
      positive: 'short: -er than / the -est   |   long: more ... than / the most ...',
      negative: 'not as + adjective + as',
      question: 'Which city is closer to the coast?',
    },
    signalWords: ['than', 'the best', 'far more', 'as ... as', 'less ... than'],
    commonMistake: {
      wrong: 'This route is more shorter than the highway.',
      right: 'This route is shorter than the highway.',
      noteTr: 'Tek heceli sıfatlarda "more" ve "-er" aynı anda kullanılmaz.',
    },
    examples: [
      { en: 'Trains are often more comfortable than overnight buses.', tr: 'Trenler genellikle gece otobüslerinden daha rahattır.' },
      { en: 'Today is the sunniest afternoon we have had all spring.', tr: 'Bugün tüm baharın en güneşli öğleden sonrası.' },
      { en: 'The second draft is not as dense as the first one.', tr: 'İkinci taslak ilki kadar yoğun değil.' },
    ],
    quiz: [
      {
        q: 'Of all three proposals, the third one is ____ practical.',
        options: ['more', 'the most', 'most of', 'as'],
        answer: 1,
        explanationTr: 'Üç öneri arasında üstünlük bildirildiği için "the most practical" kullanılır.',
      },
      {
        q: 'Taking the ferry is much ____ than driving through traffic.',
        options: ['fast', 'fastest', 'faster', 'more fast'],
        answer: 2,
        explanationTr: '"than" kıyaslaması ve tek heceli sıfatla "faster" doğrudur.',
      },
    ],
  },
  {
    id: 'gerunds-infinitives',
    title: 'Gerunds & Infinitives',
    titleTr: 'İsim-Fiiller (-ing ve to + V1)',
    level: 'B2–C1',
    summaryTr: 'Bazı fiiller ve edatlar ardından V-ing (gerund) alır; bazı fiiller ise amaç veya niyet bildirerek to + V1 (infinitive) ister.',
    formula: {
      positive: 'enjoy/avoid/finish + V-ing   |   decide/hope/plan + to V1',
      negative: 'remember + V-ing (geçmiş anı)  ≠  remember + to V1 (görev)',
      question: 'Are you interested in joining?',
    },
    signalWords: ['enjoy', 'avoid', 'suggest', 'decide', 'manage', 'look forward to'],
    commonMistake: {
      wrong: 'I look forward to meet your team.',
      right: 'I look forward to meeting your team.',
      noteTr: '"look forward to" kalıbındaki "to" bir edattır; ardından mutlaka V-ing gelir.',
    },
    examples: [
      { en: 'She suggested reviewing the notes in small pairs.', tr: 'Notları küçük çiftler hâlinde gözden geçirmeyi önerdi.' },
      { en: 'We decided to launch the reading club next Tuesday.', tr: 'Okuma kulübünü önümüzdeki salı başlatmaya karar verdik.' },
      { en: 'He avoids checking emails right before bedtime.', tr: 'Uyumadan hemen önce e-posta kontrol etmekten kaçınır.' },
    ],
    quiz: [
      {
        q: 'Thank you for ____ the survey so quickly.',
        options: ['complete', 'to complete', 'completing', 'completed'],
        answer: 2,
        explanationTr: 'Edatlardan (for, in, about, without) sonra gelen fiil -ing alır: "completing".',
      },
      {
        q: 'They managed ____ the bridge before sunset.',
        options: ['cross', 'to cross', 'crossing', 'crossed'],
        answer: 1,
        explanationTr: '"manage" fiili ardından "to + V1" (to cross) yapısını ister.',
      },
    ],
  },
];
