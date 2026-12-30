export type CefrLevelId = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type CourseLanguage = 'en' | 'de';

export interface CourseQuizItem {
  q: string;
  options: string[];
  answer: number;
  explanationTr: string;
}

export interface CourseVocabItem {
  word: string;
  tr: string;
  example: string;
}

export interface CourseGrammarSection {
  titleTr: string;
  formula: string;
  explanationTr: string;
  examples: { target: string; tr: string }[];
  quiz: CourseQuizItem[];
}

export interface CourseReadingSection {
  title: string;
  passage: string;
  trSummary: string;
  questions: CourseQuizItem[];
}

export interface CourseListeningSection {
  title: string;
  script: string;
  questions: CourseQuizItem[];
}

export interface CourseSpeakingSection {
  contextTr: string;
  promptTarget: string;
  sampleReply: string;
  tipsTr: string;
  quiz: CourseQuizItem[];
}

export interface CourseWritingSection {
  promptTr: string;
  modelText: string;
  fillBlank: {
    sentence: string;
    answer: string;
    hintTr: string;
  };
  scrambleSentence: string;
}

export interface CefrCourseLevel {
  id: CefrLevelId;
  bandLabelTr: string;
  titleTarget: string;
  titleTr: string;
  goalTr: string;
  estimatedMinutes: number;
  vocab: CourseVocabItem[];
  grammar: CourseGrammarSection;
  reading: CourseReadingSection;
  listening: CourseListeningSection;
  speaking: CourseSpeakingSection;
  writing: CourseWritingSection;
}

export const CEFR_LEVELS: CefrLevelId[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const ENGLISH_COURSES: CefrCourseLevel[] = [
  {
    id: 'A1',
    bandLabelTr: 'Başlangıç',
    titleTarget: 'Everyday Foundations',
    titleTr: 'Günlük İletişim Temelleri',
    goalTr: 'Kendini tanıtma, saatler, günlük rutinler ve temel cümle kurma becerisi kazandırır.',
    estimatedMinutes: 35,
    vocab: [
      { word: 'morning', tr: 'sabah', example: 'I drink warm tea every morning.' },
      { word: 'neighbour', tr: 'komşu', example: 'Our new neighbour is very polite.' },
      { word: 'bakery', tr: 'fırın', example: 'The bakery opens at seven o’clock.' },
      { word: 'borrow', tr: 'ödünç almak', example: 'Can I borrow your notebook today?' },
      { word: 'quiet', tr: 'sessiz', example: 'The reading room is calm and quiet.' },
      { word: 'station', tr: 'istasyon / durak', example: 'The bus station is near the park.' },
      { word: 'weekend', tr: 'hafta sonu', example: 'We visit our grandparents every weekend.' },
      { word: 'weather', tr: 'hava durumu', example: 'The weather feels cool this afternoon.' },
    ],
    grammar: {
      titleTr: 'Present Simple (Geniş Zaman) ve "to be"',
      formula: 'I/You/We/They + V1  |  He/She/It + V1-s  |  am / is / are',
      explanationTr:
        'Alışkanlıkları, düzenli yapılan işleri ve genel doğruları anlatırken Present Simple kullanılır. Özne he, she veya it olduğunda olumlu cümlede fiil sonuna -s/-es eki alır. Soru ve olumsuz cümlelerde do / does yardımcı fiili devreye girer.',
      examples: [
        { target: 'She walks to the library every Tuesday.', tr: 'Her salı kütüphaneye yürür.' },
        { target: 'Do you take sugar in your coffee?', tr: 'Kahvene şeker alır mısın?' },
        { target: 'They are ready for the morning class.', tr: 'Sabah dersi için hazırlar.' },
      ],
      quiz: [
        {
          q: 'My brother ___ football after school every Friday.',
          options: ['play', 'plays', 'playing', 'played'],
          answer: 1,
          explanationTr: '"My brother" tekil üçüncü şahıs (he) olduğu için geniş zamanda fiile -s eki gelir: plays.',
        },
        {
          q: '___ your parents live near the coast?',
          options: ['Is', 'Does', 'Do', 'Are'],
          answer: 2,
          explanationTr: '"Your parents" çoğul (they) özne ve esas fiil "live" olduğu için soru "Do" ile kurulur.',
        },
        {
          q: 'I ___ a student, and my sister ___ an architect.',
          options: ['am / is', 'is / are', 'are / am', 'am / are'],
          answer: 0,
          explanationTr: '"I" öznesi ile "am", tekil "my sister" öznesi ile "is" kullanılır.',
        },
      ],
    },
    reading: {
      title: 'Saturday at the Harbour Market',
      passage:
        'Every Saturday morning, Deniz and his sister Ela walk to the small harbour market. It opens at eight o’clock and closes at one. Deniz usually buys fresh oranges, cheese, and wholegrain bread from the corner stall. Ela prefers looking at handmade ceramic cups and wooden spoons. After shopping, they sit under a blue awning near the water and share a warm sesame ring with mint tea. They love this calm routine because they spend time together away from screens.',
      trSummary:
        'Deniz ve kız kardeşi Ela her cumartesi sabahı liman pazarına yürür; meyve, peynir ve ekmek alıp deniz kenarında çay içerler.',
      questions: [
        {
          q: 'What time does the harbour market close?',
          options: ['At eight o’clock', 'At ten o’clock', 'At one o’clock', 'At five o’clock'],
          answer: 2,
          explanationTr: 'Metinde "It opens at eight o’clock and closes at one." ifadesi yer alır.',
        },
        {
          q: 'What does Ela enjoy looking at?',
          options: ['Fresh oranges', 'Ceramic cups and wooden spoons', 'Wholegrain bread', 'Boats in the harbour'],
          answer: 1,
          explanationTr: 'Ela’nın el yapımı seramik fincanlara ve tahta kaşıklara bakmayı tercih ettiği belirtilir.',
        },
      ],
    },
    listening: {
      title: 'First Day at the Language Club',
      script:
        'Hello, welcome to our Saturday club. My name is Kerem, and I live ten minutes from here. Our classes start at half past nine and finish at eleven. First, we practise short dialogues, then we play a word game together. Please bring a blue pen and a small notebook next week.',
      questions: [
        {
          q: 'When do the club classes start?',
          options: ['At 09:00', 'At 09:30', 'At 10:30', 'At 11:00'],
          answer: 1,
          explanationTr: 'Konuşmada "Our classes start at half past nine" (09:30) deniyor.',
        },
        {
          q: 'What should members bring next week?',
          options: ['A dictionary and laptop', 'A blue pen and a small notebook', 'A map and scissors', 'Only a pencil'],
          answer: 1,
          explanationTr: '"Please bring a blue pen and a small notebook next week." cümlesinden doğrudan çıkar.',
        },
      ],
    },
    speaking: {
      contextTr: 'Yeni tanıştığın bir arkadaşınla kendini ve günlük düzenini paylaşıyorsun.',
      promptTarget: 'Hi! I am Emre. I usually wake up at seven. What about you?',
      sampleReply: 'Nice to meet you, Emre! I wake up at half past seven and ride my bike to school.',
      tipsTr: 'Cümlelerini kısa ve net tut; "usually", "every morning" gibi sıklık zarflarını kullan.',
      quiz: [
        {
          q: 'Biri "Where are you from?" dediğinde en doğal yanıt hangisidir?',
          options: ['I am twelve years old.', 'I am from Izmir.', 'I like music.', 'It is Monday.'],
          answer: 1,
          explanationTr: 'Köken/şehir sorusuna "I am from ..." kalıbıyla yanıt verilir.',
        },
        {
          q: 'Bir arkadaşını nazikçe selamlayıp halini sormak için hangisi uygundur?',
          options: ['Close the window.', 'Good morning! How are you today?', 'Where is the bakery?', 'I have two books.'],
          answer: 1,
          explanationTr: 'Nazik başlangıç ifadesi "Good morning! How are you today?" olur.',
        },
      ],
    },
    writing: {
      promptTr: 'Kendini, yaşadığın şehri ve hafta sonu rutininle ilgili 3–4 kısa cümle yaz.',
      modelText:
        'My name is Selin and I live in Bursa. On weekdays, I go to school by bus and study in the afternoon. At weekends, I read adventure books and walk in the park with my family.',
      fillBlank: {
        sentence: 'My father ___ (work) in a small hospital downtown.',
        answer: 'works',
        hintTr: 'Üçüncü tekil şahıs (he) için geniş zamanda fiile -s eklenir.',
      },
      scrambleSentence: 'I drink warm tea every morning',
    },
  },
  {
    id: 'A2',
    bandLabelTr: 'Temel',
    titleTarget: 'Daily Stories & Plans',
    titleTr: 'Geçmiş Anılar ve Gelecek Planları',
    goalTr: 'Geçmiş deneyimleri anlatma, alışveriş/seyahat diyalogları ve karşılaştırmalar yapabilme.',
    estimatedMinutes: 40,
    vocab: [
      { word: 'suitcase', tr: 'bavul', example: 'Please pack your suitcase tonight.' },
      { word: 'affordable', tr: 'uygun fiyatlı', example: 'This guesthouse is clean and affordable.' },
      { word: 'luggage', tr: 'bagaj', example: 'Keep your luggage next to your seat.' },
      { word: 'schedule', tr: 'program / tarife', example: 'Let me check the train schedule online.' },
      { word: 'recommend', tr: 'tavsiye etmek', example: 'Can you recommend a quiet cafe here?' },
      { word: 'comfortable', tr: 'rahat', example: 'These walking shoes feel very comfortable.' },
      { word: 'journey', tr: 'yolculuk', example: 'The coastal journey took nearly three hours.' },
      { word: 'platform', tr: 'peron', example: 'Our train leaves from platform four.' },
    ],
    grammar: {
      titleTr: 'Past Simple (Geçmiş Zaman) ve Comparatives',
      formula: 'S + V2 (didn’t + V1)  |  short adj + -er than  /  more + long adj + than',
      explanationTr:
        'Belirli bir geçmiş zamanda tamamlanmış olaylar için Past Simple (yesterday, last week, ago) kullanılır. İki şeyi karşılaştırırken kısa sıfatlara -er, uzun sıfatların başına ise more getirilir.',
      examples: [
        { target: 'We visited an ancient castle last autumn.', tr: 'Geçen sonbaharda antik bir kaleyi ziyaret ettik.' },
        { target: 'The ferry is slower than the train, yet more relaxing.', tr: 'Vapur trenden yavaştır ama daha dinlendiricidir.' },
      ],
      quiz: [
        {
          q: 'Yesterday evening, we ___ a documentary about birds.',
          options: ['watch', 'watched', 'watches', 'watching'],
          answer: 1,
          explanationTr: '"Yesterday evening" geçmiş zaman belirttiği için düzenli fiil -ed alır: watched.',
        },
        {
          q: 'This backpack is ___ than the leather one.',
          options: ['light', 'more light', 'lighter', 'lightest'],
          answer: 2,
          explanationTr: 'Tek heceli sıfat "light" karşılaştırmada "lighter" biçimini alır.',
        },
        {
          q: 'Did you ___ the tickets before Friday?',
          options: ['booked', 'booking', 'book', 'books'],
          answer: 2,
          explanationTr: 'Soru cümlesinde "Did" kullanıldığında esas fiil yalın (V1) kalır: book.',
        },
      ],
    },
    reading: {
      title: 'A Rainy Trip to Eskişehir',
      passage:
        'Last October, my cousin and I took the morning train to Eskişehir. When we arrived, light rain was falling over the riverbanks. We bought umbrellas from a corner shop and visited the wax museum first. Later, we tried traditional lentil soup at a family restaurant that was warmer and cheaper than the cafés near the square. Before catching the evening train back home, we walked across the wooden bridges and took dozens of photographs under the yellow streetlamps.',
      trSummary:
        'İki kuzen Ekim ayında yağmurlu bir günde Eskişehir’e gider, müze gezer, uygun fiyatlı bir lokantada çorba içer ve akşam treniyle döner.',
      questions: [
        {
          q: 'How did the narrator travel to Eskişehir?',
          options: ['By coach', 'By train', 'By plane', 'By bicycle'],
          answer: 1,
          explanationTr: '"took the morning train" ifadesi ulaşım aracının tren olduğunu gösterir.',
        },
        {
          q: 'Why did they choose the family restaurant?',
          options: ['It was open at midnight', 'It had live music', 'It was warmer and cheaper', 'It was inside the museum'],
          answer: 2,
          explanationTr: 'Metinde "warmer and cheaper than the cafés near the square" denmektedir.',
        },
      ],
    },
    listening: {
      title: 'At the Train Ticket Desk',
      script:
        'Excuse me, what time is the next express train to Konya? There is one at quarter past two from platform six. A return ticket costs less than two single tickets. Would you like a window seat? Yes, please, and could I pay by card?',
      questions: [
        {
          q: 'Which platform does the express train leave from?',
          options: ['Platform two', 'Platform four', 'Platform six', 'Platform nine'],
          answer: 2,
          explanationTr: 'Diyalogda "from platform six" bilgisi veriliyor.',
        },
        {
          q: 'What kind of seat does the passenger request?',
          options: ['An aisle seat', 'A window seat', 'A front seat', 'No preference'],
          answer: 1,
          explanationTr: 'Yolcu "Yes, please" diyerek cam kenarı (window seat) istediğini onaylıyor.',
        },
      ],
    },
    speaking: {
      contextTr: 'Bir seyahat gişesinde bilet saati ve koltuk seçimi hakkında konuşuyorsun.',
      promptTarget: 'Could you tell me when the next ferry departs?',
      sampleReply: 'Sure! It leaves in twenty minutes from gate B. Would you like a single or return ticket?',
      tipsTr: '"Could you ...?" ve "Would you like ...?" ifadeleri talepleri nazikleştirir.',
      quiz: [
        {
          q: 'Geçmişteki bir tatilin nasıl geçtiğini sormak için hangisi doğrudur?',
          options: ['How was your trip?', 'How is your trip tomorrow?', 'Where do you go yesterday?', 'Did you went happy?'],
          answer: 0,
          explanationTr: 'Geçmiş zaman durum sorusunda "How was ...?" kullanılır.',
        },
      ],
    },
    writing: {
      promptTr: 'Geçen hafta sonu yaptığın bir aktiviteyi ve neden keyifli olduğunu 4 cümleyle yaz.',
      modelText:
        'Last Sunday, I met two friends near the botanical garden. We rented bicycles and rode around the lake for an hour. After that, we bought cold lemonade and watched the sunset. It was much calmer than staying indoors all day.',
      fillBlank: {
        sentence: 'They ___ (not / go) to the cinema because it started to snow.',
        answer: "didn't go",
        hintTr: 'Past Simple olumsuz form: didn’t + yalın fiil.',
      },
      scrambleSentence: 'We visited an ancient castle last autumn',
    },
  },
  {
    id: 'B1',
    bandLabelTr: 'Orta',
    titleTarget: 'Experiences & Opinions',
    titleTr: 'Deneyimler, Fikirler ve Koşul Cümleleri',
    goalTr: 'Yaşam deneyimlerini Present Perfect ile ifade etme, gerekçe sunma ve çözüm önerme.',
    estimatedMinutes: 45,
    vocab: [
      { word: 'reliable', tr: 'güvenilir', example: 'He is the most reliable teammate in our club.' },
      { word: 'habit', tr: 'alışkanlık', example: 'Reading for twenty minutes daily is a great habit.' },
      { word: 'volunteer', tr: 'gönüllü olmak', example: 'Many students volunteer at the animal shelter.' },
      { word: 'delay', tr: 'gecikme / ertelemek', example: 'Heavy fog caused a thirty-minute delay.' },
      { word: 'challenge', tr: 'zorluk / meydan okuma', example: 'Learning a third language is an exciting challenge.' },
      { word: 'reduce', tr: 'azaltmak', example: 'Turning off idle lights helps reduce energy waste.' },
      { word: 'curious', tr: 'meraklı', example: 'Young learners are naturally curious about nature.' },
      { word: 'achieve', tr: 'başarmak', example: 'With steady effort, you can achieve fluency.' },
    ],
    grammar: {
      titleTr: 'Present Perfect vs Past Simple & First Conditional',
      formula: 'have/has + V3 (ever, never, already, yet, since, for)  |  If + Present, will + V1',
      explanationTr:
        'Geçmişte zamanı belirtilmeyen veya etkisi şu ana uzanan deneyimler için Present Perfect; belirli bir geçmiş tarih varsa Past Simple kullanılır. Gerçekleşmesi muhtemel koşul-sonuç cümlelerinde ise First Conditional (If + Present Simple, will + V1) tercih edilir.',
      examples: [
        { target: 'I have lived in this town since 2021.', tr: '2021’den beri bu kasabada yaşıyorum.' },
        { target: 'If we leave early, we will avoid the heavy traffic.', tr: 'Erken çıkarsak yoğun trafikten kurtuluruz.' },
      ],
      quiz: [
        {
          q: 'Have you ___ tried baking sourdough bread at home?',
          options: ['ago', 'ever', 'yesterday', 'last'],
          answer: 1,
          explanationTr: 'Hayat boyu deneyimi sorarken Present Perfect içinde "ever" kullanılır.',
        },
        {
          q: 'If she ___ the instructions carefully, she will finish on time.',
          options: ['follows', 'followed', 'will follow', 'following'],
          answer: 0,
          explanationTr: 'First Conditional if-cümleciğinde "will" değil Present Simple (follows) kullanılır.',
        },
        {
          q: 'They have worked on this garden project ___ six months.',
          options: ['since', 'during', 'for', 'at'],
          answer: 2,
          explanationTr: 'Süre uzunluğu (six months) bildirirken "for", başlangıç noktası bildirirken "since" kullanılır.',
        },
      ],
    },
    reading: {
      title: 'Urban Libraries as Community Hubs',
      passage:
        'Modern neighbourhood libraries no longer serve only as quiet rooms for borrowing novels. Over the past decade, many towns have redesigned them as bright community spaces where residents attend language exchanges, repair workshops, and coding clubs. When local families share tools and ideas under one roof, people feel more connected to their district. Even during busy exam weeks, students prefer studying there because they can focus better than they do at home with frequent distractions.',
      trSummary:
        'Mahalle kütüphaneleri artık yalnızca kitap ödünç alınan sessiz alanlar değil; dil sohbeti, onarım atölyesi ve çalışma kulüplerinin buluşma noktalarıdır.',
      questions: [
        {
          q: 'What new role do modern libraries play according to the text?',
          options: ['Ticket offices', 'Community spaces for workshops and clubs', 'Shopping centres', 'Sports stadiums'],
          answer: 1,
          explanationTr: 'Parçanın ikinci cümlesinde dil değişimleri, onarım ve kodlama atölyeleri düzenlenen topluluk alanları olduğu belirtiliyor.',
        },
        {
          q: 'Why do students choose libraries during exam weeks?',
          options: ['Free lunch is served', 'They can focus better with fewer distractions', 'Lessons are cancelled', 'Books are sold cheaply'],
          answer: 1,
          explanationTr: 'Son cümlede evdeki dikkat dağıtıcılardan uzakta daha iyi odaklanabildikleri söyleniyor.',
        },
      ],
    },
    listening: {
      title: 'Planning a Beach Clean-Up',
      script:
        'Thanks for joining our planning call. If the weather stays dry on Saturday, we will meet near the north pier at nine. We have already ordered gloves and reusable sacks for forty volunteers. Remember to bring a hat and plenty of water. If it rains heavily, we will move the event to Sunday morning instead.',
      questions: [
        {
          q: 'What happens if it rains heavily on Saturday?',
          options: ['The event is cancelled forever', 'It moves to Sunday morning', 'Volunteers meet indoors', 'It starts at noon'],
          answer: 1,
          explanationTr: 'Konuşmada "If it rains heavily, we will move the event to Sunday morning instead." deniyor.',
        },
      ],
    },
    speaking: {
      contextTr: 'Bir topluluk projesine katılmaya ikna etmeye çalışıyorsun.',
      promptTarget: 'Why should we organise a book-swap day at school?',
      sampleReply: 'In my view, it encourages reading and saves money. If every student brings two books, everyone will discover something new.',
      tipsTr: '"In my view", "What if we..." ve "As a result" ifadeleri B1 düzeyinde akıcılık katar.',
      quiz: [
        {
          q: 'Fikrini gerekçelendirirken hangisi en uygun bağlaçtır?',
          options: ['because', 'unless', 'while', 'before'],
          answer: 0,
          explanationTr: 'Sebep/gerekçe bildirmek için "because" kullanılır.',
        },
      ],
    },
    writing: {
      promptTr: 'Şehrinde öğrencilerin faydalanabileceği bir proje öner ve 4–5 cümleyle faydalarını açıkla.',
      modelText:
        'I believe our district should open a free bicycle repair corner near the main park. Many teenagers already ride to school, so a simple workshop would help them keep their bikes safe. If older volunteers teach basic maintenance, younger students will learn practical skills and save money.',
      fillBlank: {
        sentence: 'If you study consistently, you ___ (notice) clear progress within a month.',
        answer: 'will notice',
        hintTr: 'First Conditional ana cümle yapısı: will + V1.',
      },
      scrambleSentence: 'We have lived here for five years',
    },
  },
  {
    id: 'B2',
    bandLabelTr: 'Üst Orta',
    titleTarget: 'Critical Thinking & Media',
    titleTr: 'Edilgen Yapılar, Aktarım ve Eleştirel Düşünme',
    goalTr: 'Soyut konuları tartışma, neden-sonuç analizi yapma ve metinlerde tutarlı argüman üretme.',
    estimatedMinutes: 50,
    vocab: [
      { word: 'sustainable', tr: 'sürdürülebilir', example: 'Cities need sustainable transport policies.' },
      { word: 'evidence', tr: 'kanıt', example: 'Strong arguments rely on verifiable evidence.' },
      { word: 'perspective', tr: 'bakış açısı', example: 'Travelling widens your perspective on culture.' },
      { word: 'inevitable', tr: 'kaçınılmaz', example: 'Minor setbacks are inevitable in any ambitious project.' },
      { word: 'evaluate', tr: 'değerlendirmek', example: 'Always evaluate news sources before sharing.' },
      { word: 'significant', tr: 'önemli / belirgin', example: 'The new timetable made a significant difference.' },
      { word: 'compromise', tr: 'uzlaşmak', example: 'Both teams reached a fair compromise.' },
      { word: 'misleading', tr: 'yanıltıcı', example: 'Sensational headlines can be deeply misleading.' },
    ],
    grammar: {
      titleTr: 'Passive Voice & Second Conditional',
      formula: 'be + V3 (by ...)  |  If + Past Simple, would + V1',
      explanationTr:
        'Eylemi yapanın değil, yapılan işin önemli olduğu akademik veya resmi anlatımlarda Passive Voice kullanılır. Hayali veya şu anki gerçekliğe zıt varsayımları anlatırken ise Second Conditional (If + V2, would + V1) kurulur.',
      examples: [
        { target: 'Millions of digital articles are published every single day.', tr: 'Her gün milyonlarca dijital makale yayımlanır.' },
        { target: 'If commuters had safer bike lanes, more people would leave their cars at home.', tr: 'Sürücülerin daha güvenli bisiklet yolları olsaydı, daha fazla insan arabalarını evde bırakırdı.' },
      ],
      quiz: [
        {
          q: 'The bridge ___ by local engineers in 1998.',
          options: ['built', 'was built', 'has built', 'is building'],
          answer: 1,
          explanationTr: 'Geçmişte gerçekleşen edilgen bir eylem olduğu için "was built" kullanılır.',
        },
        {
          q: 'If I ___ more spare time, I would learn to play the cello.',
          options: ['have', 'had', 'will have', 'would have'],
          answer: 1,
          explanationTr: 'Second Conditional if-cümleciğinde Past Simple (had) kullanılır.',
        },
      ],
    },
    reading: {
      title: 'Why Slow Reading Still Matters',
      passage:
        'In an era shaped by rapid scrolling, readers frequently skim headlines without absorbing complex reasoning. Cognitive researchers argue that reading longer print passages activates deeper memory pathways than glancing at fragmented posts. When information is rushed through in seconds, subtle arguments are easily overlooked and misleading claims gain unnecessary traction. Setting aside just half an hour of uninterrupted reading each evening can restore concentration and sharpen critical judgement.',
      trSummary:
        'Hızlı kaydırma çağında başlıkları yüzeysel geçmek yerine uzun metinleri bölünmeden okumak, odaklanmayı ve eleştirel değerlendirme gücünü güçlendirir.',
      questions: [
        {
          q: 'What risk does rapid skimming create according to the passage?',
          options: ['Books become too expensive', 'Subtle arguments are missed and misleading claims spread', 'Readers sleep longer', 'Libraries close early'],
          answer: 1,
          explanationTr: 'Üçüncü cümlede ince argümanların gözden kaçtığı ve yanıltıcı iddiaların yayıldığı vurgulanır.',
        },
      ],
    },
    listening: {
      title: 'Panel Note on Remote Collaboration',
      script:
        'While remote teamwork offers flexibility, it should be managed with clear communication norms. If meetings are scheduled without agendas, valuable hours are wasted. However, when teams pair written summaries with short check-ins, productivity actually rises.',
      questions: [
        {
          q: 'What makes remote teamwork more productive?',
          options: ['Longer unscheduled calls', 'Written summaries paired with short check-ins', 'Working without deadlines', 'Avoiding written messages'],
          answer: 1,
          explanationTr: 'Kayıtta "written summaries with short check-ins" çözüm olarak sunulur.',
        },
      ],
    },
    speaking: {
      contextTr: 'Bir münazarada dijital medya okuryazarlığının önemini savunuyorsun.',
      promptTarget: 'How can students distinguish reliable reporting from biased content?',
      sampleReply: 'A practical starting point is cross-checking claims across independent outlets. On the other hand, relying on a single headline often leads to incomplete conclusions.',
      tipsTr: '"While", "On the other hand" ve "It is worth noting that" ile dengeli görüş bildir.',
      quiz: [
        {
          q: 'İki zıt fikri dengeli biçimde karşılaştırmak için en uygun ifade hangisidir?',
          options: ['For instance', 'On the other hand', 'First of all', 'In addition'],
          answer: 1,
          explanationTr: '"On the other hand" karşıt bakış açısını sunmak için kullanılır.',
        },
      ],
    },
    writing: {
      promptTr: 'Teknolojinin çalışma alışkanlıkları üzerindeki bir olumlu, bir olumsuz etkisini 4–5 cümleyle değerlendir.',
      modelText:
        'Digital tools have transformed how students research and collaborate. On the positive side, reliable archives can be accessed instantaneously from anywhere. Nevertheless, constant notifications frequently fragment attention during demanding tasks. If clear offline boundaries were respected, learners would benefit far more from technology.',
      fillBlank: {
        sentence: 'All submitted essays ___ (review) carefully before Friday afternoon.',
        answer: 'will be reviewed',
        hintTr: 'Gelecek zaman edilgen çatı: will be + V3.',
      },
      scrambleSentence: 'Reliable arguments rely on clear evidence',
    },
  },
  {
    id: 'C1',
    bandLabelTr: 'İleri',
    titleTarget: 'Academic Precision & Nuance',
    titleTr: 'İleri Akademik Anlatım ve Vurgu Yapıları',
    goalTr: 'İleri bağlaçlar, devrik yapılar (inversion) ve akademik üslupla karmaşık düşünceleri akıcı ifade etme.',
    estimatedMinutes: 55,
    vocab: [
      { word: 'coherent', tr: 'tutarlı / bütünlüklü', example: 'She delivered a remarkably coherent presentation.' },
      { word: 'mitigate', tr: 'hafifletmek / azaltmak', example: 'Green roofs help mitigate urban heat waves.' },
      { word: 'nuance', tr: 'ince ayrım / nüans', example: 'Translators must preserve every cultural nuance.' },
      { word: 'ambiguity', tr: 'belirsizlik', example: 'Clear contracts leave little room for ambiguity.' },
      { word: 'pragmatic', tr: 'uygulamacı / gerçekçi', example: 'The committee adopted a pragmatic timeline.' },
      { word: 'substantial', tr: 'kayda değer', example: 'There has been a substantial rise in readership.' },
      { word: 'underpin', tr: 'temelini oluşturmak', example: 'Empirical studies underpin this policy proposal.' },
      { word: 'scrutinise', tr: 'titizlikle incelemek', example: 'Editors scrutinise every claim prior to publication.' },
    ],
    grammar: {
      titleTr: 'Negative Inversion & Cleft Sentences',
      formula: 'Not only + aux + S + V, but ...  |  What + clause + is/was ...',
      explanationTr:
        'Akademik ve etkili konuşmalarda vurguyu güçlendirmek için olumsuz zarflarla cümle başında devrik yapı (Not only did we..., Rarely does...) kullanılır. Cleft cümleleri (What matters most is...) ise dinleyicinin dikkatini belirli bir öğeye odaklar.',
      examples: [
        { target: 'Not only did the policy lower emissions, but it also lowered commuting costs.', tr: 'Politika yalnızca emisyonları düşürmekle kalmadı, ulaşım maliyetlerini de azalttı.' },
        { target: 'What distinguishes an expert is the ability to simplify complex ideas.', tr: 'Bir uzmanı ayırt eden şey karmaşık fikirleri sadeleştirme becerisidir.' },
      ],
      quiz: [
        {
          q: 'Rarely ___ such a balanced analysis of regional climate trends.',
          options: ['we encounter', 'do we encounter', 'we encountered', 'encountering'],
          answer: 1,
          explanationTr: 'Cümle "Rarely" ile başladığında yardımcı fiil özneden önce gelir: do we encounter.',
        },
        {
          q: '___ I appreciated most about the seminar was the open question session.',
          options: ['Which', 'What', 'That', 'Where'],
          answer: 1,
          explanationTr: 'Vurgu (what-cleft) cümlesi "What + clause + was ..." yapısıyla kurulur.',
        },
      ],
    },
    reading: {
      title: 'Designing Cities for Quietness',
      passage:
        'Acoustic comfort is seldom prioritised in urban masterplans, yet chronic noise exerts a measurable toll on public health. Rather than treating quietness as a luxury reserved for gated suburbs, forward-thinking planners have begun weaving sound-absorbing facades, tree corridors, and car-free plazas into dense districts. Not only do these measures mitigate stress, but they also encourage pedestrians to linger in shared civic spaces—an outcome that strengthens local economies over time.',
      trSummary:
        'Gürültü kirliliği kent sağlığını doğrudan etkiler; ses emici cepheler ve yeşil koridorlar hem stresi azaltır hem de yerel ekonomiyi canlandırır.',
      questions: [
        {
          q: 'What double benefit do sound-conscious urban designs offer?',
          options: ['Faster highways and cheaper parking', 'Lower stress and livelier shared spaces boosting local economies', 'Taller towers and fewer parks', 'Higher taxes and quieter airports'],
          answer: 1,
          explanationTr: 'Son cümlede stresin azalması ve paylaşılan alanlarda insanların daha fazla vakit geçirerek yerel ekonomiyi güçlendirmesi vurgulanır.',
        },
      ],
    },
    listening: {
      title: 'Academic Brief on Multilingual Memory',
      script:
        'What intrigues linguists is not merely how bilingual speakers store vocabulary, but how rapidly they shift mental frames. Evidence suggests that toggling between languages sharpens executive control, particularly during tasks requiring sustained attention amidst distractions.',
      questions: [
        {
          q: 'Which cognitive ability benefits from switching between languages?',
          options: ['Short-term guessing', 'Executive control under distractions', 'Handwriting speed', 'Rote memorisation only'],
          answer: 1,
          explanationTr: 'Metinde "sharpens executive control, particularly during tasks requiring sustained attention" deniyor.',
        },
      ],
    },
    speaking: {
      contextTr: 'Bir konferans panelinde yapıcı bir karşı görüş bildiriyorsun.',
      promptTarget: 'Do you think standard metrics fully capture educational quality?',
      sampleReply: 'While numerical scores offer a useful benchmark, they rarely capture creativity or collaborative resilience. What matters equally is whether learners feel confident tackling unfamiliar problems.',
      tipsTr: 'Kategorik "Yes/No" yerine "While..., ..." ve "What matters equally is..." gibi nüanslı yapılar kullan.',
      quiz: [
        {
          q: 'Hangi ifade bir argümanı incelikli şekilde yumuşatarak karşıt görüşe geçer?',
          options: ['That is completely false.', 'While that point holds merit, ...', 'Never mind.', 'Whatever you say.'],
          answer: 1,
          explanationTr: '"While that point holds merit, ..." akademik düzeyde nazik ve güçlü bir geçiş sunar.',
        },
      ],
    },
    writing: {
      promptTr: 'Şehir yaşamında yeşil alanların rolünü devrik yapı içeren 3–4 akademik cümleyle değerlendir.',
      modelText:
        'Urban parks represent far more than ornamental greenery. Not only do shaded walkways cool densely built streets, but they also foster spontaneous interaction among diverse age groups. What planners must therefore ensure is equitable access across every neighbourhood.',
      fillBlank: {
        sentence: 'Seldom ___ (have) a community project achieved such widespread participation.',
        answer: 'has',
        hintTr: 'Olumsuz zarf başta olduğunda Present Perfect yardımcı fiili "has" özne önüne geçer.',
      },
      scrambleSentence: 'What matters most is consistent effort',
    },
  },
  {
    id: 'C2',
    bandLabelTr: 'Ustalık',
    titleTarget: 'Rhetoric, Idiom & Mastery',
    titleTr: 'Retorik, Deyimsel İncelik ve Anadil Akıcılığı',
    goalTr: 'Edebi/diplomatik metinleri derinlikli çözümleme, ton ayarlaması ve keskin ifade hakimiyeti.',
    estimatedMinutes: 60,
    vocab: [
      { word: 'ubiquitous', tr: 'her yerde bulunan', example: 'Contactless payments have become ubiquitous.' },
      { word: 'ephemeral', tr: 'kısa ömürlü / gelip geçici', example: 'Online trends are often remarkably ephemeral.' },
      { word: 'eloquent', tr: 'belagatli / etkileyici konuşan', example: 'The keynote speaker delivered an eloquent tribute.' },
      { word: 'candid', tr: 'açık sözlü / samimi', example: 'We need a candid appraisal of the risks involved.' },
      { word: 'paradox', tr: 'çelişki / paradoks', example: 'Choice overload creates a frustrating modern paradox.' },
      { word: 'resilient', tr: 'dirençli / toparlanma gücü yüksek', example: 'Resilient ecosystems adapt to sudden climate shifts.' },
      { word: 'discerning', tr: 'seçici / ayırt edici', example: 'Discerning readers value depth over sensationalism.' },
      { word: 'unequivocal', tr: 'kesin / tartışmaya yer bırakmayan', example: 'The committee issued an unequivocal endorsement.' },
    ],
    grammar: {
      titleTr: 'Subjunctive Mood & Mixed Conditionals',
      formula: 'demand/vital that + S + V1  |  If + had V3, S + would + V1 (now)',
      explanationTr:
        'Resmi öneri, zorunluluk veya diplomatik üslupta Subjunctive (It is imperative that he remain...) kullanılır. Geçmişteki bir kararın bugünkü sonucunu ifade etmek içinse Mixed Conditional (If we had invested earlier, we would be safer now) kurulur.',
      examples: [
        { target: 'It is imperative that every delegate be informed prior to the vote.', tr: 'Her delegenin oylamadan önce bilgilendirilmesi şarttır.' },
        { target: 'Had the team acted promptly, the bottleneck would not exist today.', tr: 'Ekip zamanında hareket etmiş olsaydı, darboğaz bugün var olmazdı.' },
      ],
      quiz: [
        {
          q: 'The board insisted that the final report ___ submitted before noon.',
          options: ['is', 'was', 'be', 'being'],
          answer: 2,
          explanationTr: '"insist that" yapısında Subjunctive kullanılır; fiil çekimsiz "be" olur.',
        },
        {
          q: 'Had they consulted local historians, the restoration ___ more authentic today.',
          options: ['will be', 'would be', 'had been', 'is'],
          answer: 1,
          explanationTr: 'Geçmiş koşulun bugünkü sonucunu anlatan Mixed Conditional: would be.',
        },
      ],
    },
    reading: {
      title: 'The Paradox of Effortless Convenience',
      passage:
        'Friction is commonly dismissed as an obstacle to efficiency, yet a discerning observer notices that eliminating every trace of effort often erodes satisfaction. When mastery is reduced to a single tap, achievements feel oddly ephemeral. Craftspeople, musicians, and seasoned linguists alike know that deliberate resistance—searching for the exact phrase, tuning an instrument, revising a draft—is precisely what renders the eventual outcome resonant and enduring.',
      trSummary:
        'Her türlü zahmeti ortadan kaldırmak verimli görünse de kalıcı tatmin ve ustalık tam da bilinçli çaba ve sabır sayesinde ortaya çıkar.',
      questions: [
        {
          q: 'According to the author, why does effortless convenience feel hollow?',
          options: ['It raises subscription fees', 'Removing deliberate effort weakens lasting satisfaction', 'It prevents travel', 'Musicians dislike technology'],
          answer: 1,
          explanationTr: 'Yazar her şeyi tek dokunuşa indirgemenin başarıları geçici (ephemeral) ve tatminsiz kıldığını savunuyor.',
        },
      ],
    },
    listening: {
      title: 'Editorial Commentary on Archival Stewardship',
      script:
        'Preserving heritage in a digital age demands more than indiscriminate storage. Without thoughtful curation and unequivocal metadata standards, vast repositories risk becoming indecipherable noise for future scholars.',
      questions: [
        {
          q: 'What is required alongside digital storage to protect archives?',
          options: ['Faster printers', 'Thoughtful curation and clear metadata standards', 'Deleting old files', 'Hiding public access'],
          answer: 1,
          explanationTr: '"thoughtful curation and unequivocal metadata standards" doğrudan vurgulanmaktadır.',
        },
      ],
    },
    speaking: {
      contextTr: 'Bir sempozyum kapanışında soyut bir soruya derinlikli ve özlü cevap veriyorsun.',
      promptTarget: 'In what sense can silence be more persuasive than volume?',
      sampleReply: 'A well-timed pause signals composure and invites the listener to reflect. Conversely, relentless emphasis tends to dilute the very nuance it attempts to convey.',
      tipsTr: 'C2 düzeyinde kelime ekonomisi esastır: güçlü bir sıfat veya zarf, üç sıradan kelimenin yerini tutar.',
      quiz: [
        {
          q: '"Her türlü belirsizlikten uzak, kesin onay" anlamına gelen kelime hangisidir?',
          options: ['ephemeral', 'unequivocal', 'ambiguous', 'casual'],
          answer: 1,
          explanationTr: '"unequivocal" kesin, tartışmaya açık olmayan anlamına gelir.',
        },
      ],
    },
    writing: {
      promptTr: 'Eğitimde sabır ve derinleşmenin önemini anlatan, Subjunctive veya devrik Conditional içeren 3 cümle yaz.',
      modelText:
        'It is vital that educational institutions safeguard time for unhurried inquiry. Had modern curricula prized depth over sheer coverage, learners would retain far richer conceptual frameworks. Only through patient revision does raw information crystallise into genuine judgement.',
      fillBlank: {
        sentence: 'It is essential that every researcher ___ (verify) primary sources independently.',
        answer: 'verify',
        hintTr: 'Subjunctive kipinde 3. tekil şahısta dahi fiil yalın kalır (-s almaz).',
      },
      scrambleSentence: 'Patience turns raw information into judgement',
    },
  },
];

export const GERMAN_COURSES: CefrCourseLevel[] = [
  {
    id: 'A1',
    bandLabelTr: 'Başlangıç',
    titleTarget: 'Hallo & Alltag',
    titleTr: 'Selamlaşma ve Günlük Yaşam',
    goalTr: 'Kendini tanıtma, sayılar, artikel mantığı (der/die/das) ve şimdiki zaman (Präsens) temeli.',
    estimatedMinutes: 35,
    vocab: [
      { word: 'der Morgen', tr: 'sabah', example: 'Guten Morgen! Wie geht es dir?' },
      { word: 'die Schule', tr: 'okul', example: 'Die Schule beginnt um acht Uhr.' },
      { word: 'das Buch', tr: 'kitap', example: 'Das Buch liegt auf dem Tisch.' },
      { word: 'der Freund', tr: 'arkadaş', example: 'Mein Freund wohnt in Berlin.' },
      { word: 'das Wasser', tr: 'su', example: 'Ich trinke gern kaltes Wasser.' },
      { word: 'die Stadt', tr: 'şehir', example: 'Die Stadt ist groß und freundlich.' },
      { word: 'heute', tr: 'bugün', example: 'Heute lernen wir neue Wörter.' },
      { word: 'danke', tr: 'teşekkürler', example: 'Danke für deine schnelle Hilfe!' },
    ],
    grammar: {
      titleTr: 'Artikeller (der / die / das) ve Präsens Fiil Çekimi',
      formula: 'ich -e | du -st | er/sie/es -t | wir -en | ihr -t | sie/Sie -en',
      explanationTr:
        'Almancada her ismin bir artikeli vardır: eril (der), dişil (die), nötr (das). Düzenli fiiller şimdiki zamanda (Präsens) köke kişi ekleri getirilerek çekimlenir ve düz cümlede fiil her zaman 2. sırada yer alır.',
      examples: [
        { target: 'Ich lerne jeden Tag Deutsch.', tr: 'Her gün Almanca öğreniyorum.' },
        { target: 'Wo wohnst du?', tr: 'Nerede oturuyorsun?' },
        { target: 'Wir kommen aus der Türkei.', tr: 'Türkiye’den geliyoruz.' },
      ],
      quiz: [
        {
          q: 'Mein Bruder ___ in Ankara.',
          options: ['wohne', 'wohnst', 'wohnt', 'wohnen'],
          answer: 2,
          explanationTr: '"Mein Bruder" (er) öznesinde düzenli fiil -t eki alır: wohnt.',
        },
        {
          q: '"Kitap" kelimesinin doğru artikeli hangisidir?',
          options: ['der Buch', 'die Buch', 'das Buch', 'den Buch'],
          answer: 2,
          explanationTr: 'Buch nötr bir isimdir ve artikeli "das" olur: das Buch.',
        },
        {
          q: 'Wie ___ du?',
          options: ['heiße', 'heißt', 'heißen', 'heiß'],
          answer: 1,
          explanationTr: '"du" öznesinde fiil kökü s/ß ile bittiği için -t alır: heißt.',
        },
      ],
    },
    reading: {
      title: 'Mein Samstag in München',
      passage:
        'Hallo! Ich heiße Lukas und komme aus München. Am Samstag schlafe ich bis neun Uhr. Danach frühstücke ich mit meiner Familie. Es gibt Brot, Käse, Tee und Obst. Um elf Uhr gehe ich in den Park und spiele mit meinen Freunden Fußball. Am Nachmittag lese ich ein Buch oder höre Musik.',
      trSummary:
        'Münihli Lukas cumartesi günleri dokuza kadar uyur, ailesiyle kahvaltı yapar, parkta arkadaşlarıyla futbol oynar ve öğleden sonra kitap okur.',
      questions: [
        {
          q: 'Was macht Lukas um elf Uhr?',
          options: ['Er schläft noch.', 'Er geht in den Park und spielt Fußball.', 'Er fährt nach Berlin.', 'Er kocht Suppe.'],
          answer: 1,
          explanationTr: 'Metinde "Um elf Uhr gehe ich in den Park und spiele mit meinen Freunden Fußball." yazıyor.',
        },
      ],
    },
    listening: {
      title: 'Begrüßung im Kurs',
      script:
        'Guten Tag! Ich bin Frau Kaya. Willkommen im Deutschkurs. Unser Kurs beginnt um zehn Uhr und dauert neunzig Minuten. Bitte öffnen Sie das Heft auf Seite fünf. Wie heißt du? Ich heiße Emre und lerne seit zwei Wochen Deutsch.',
      questions: [
        {
          q: 'Wann beginnt der Deutschkurs?',
          options: ['Um acht Uhr', 'Um neun Uhr', 'Um zehn Uhr', 'Um zwölf Uhr'],
          answer: 2,
          explanationTr: 'Dinleme metninde "Unser Kurs beginnt um zehn Uhr" denmektedir.',
        },
      ],
    },
    speaking: {
      contextTr: 'Almanca kursunda kendini yeni bir arkadaşına tanıtıyorsun.',
      promptTarget: 'Hallo! Ich heiße Deniz. Und wie heißt du?',
      sampleReply: 'Hallo Deniz! Ich bin Lara. Ich komme aus Izmir und wohne hier.',
      tipsTr: 'Almancada fiilin düz cümlede mutlaka 2. konumda olmasına dikkat et.',
      quiz: [
        {
          q: 'Birinin yaşını sormak için hangi soru doğrudur?',
          options: ['Wie alt bist du?', 'Wo wohnst du?', 'Was ist das?', 'Wann kommst du?'],
          answer: 0,
          explanationTr: 'Yaş sormak için "Wie alt bist du?" kalıbı kullanılır.',
        },
      ],
    },
    writing: {
      promptTr: 'Adını, şehrini ve sevdiğin bir aktiviteyi 3 kısa Almanca cümleyle yaz.',
      modelText: 'Ich heiße Mert. Ich wohne in Antalya. Am Wochenende schwimme ich gern und lerne Deutsch.',
      fillBlank: {
        sentence: 'Wir ___ (lernen) zusammen in der Bibliothek.',
        answer: 'lernen',
        hintTr: '"wir" öznesinde fiil -en eki alır.',
      },
      scrambleSentence: 'Ich lerne heute sehr gern Deutsch',
    },
  },
  {
    id: 'A2',
    bandLabelTr: 'Temel',
    titleTarget: 'Unterwegs & Geschichten',
    titleTr: 'Yolculuk, Alışveriş ve Geçmiş Zaman (Perfekt)',
    goalTr: 'Geçmiş olayları Perfekt ile anlatma, ayrılabilen fiiller ve yön/ulaşım ifadeleri.',
    estimatedMinutes: 40,
    vocab: [
      { word: 'der Bahnhof', tr: 'tren garı', example: 'Der Bahnhof liegt direkt im Zentrum.' },
      { word: 'die Fahrkarte', tr: 'bilet', example: 'Ich kaufe die Fahrkarte am Schalter.' },
      { word: 'einkaufen', tr: 'alışveriş yapmak', example: 'Wir kaufen heute Abend zusammen ein.' },
      { word: 'der Termin', tr: 'randevu', example: 'Ich habe morgen einen Termin beim Arzt.' },
      { word: 'aufstehen', tr: 'ayağa kalkmak / uyanmak', example: 'Er steht immer um sieben Uhr auf.' },
      { word: 'gemütlich', tr: 'rahat / sıcak', example: 'Das kleine Café ist sehr gemütlich.' },
      { word: 'gestern', tr: 'dün', example: 'Gestern habe ich meine Tante besucht.' },
      { word: 'der Weg', tr: 'yol', example: 'Können Sie mir den Weg zeigen?' },
    ],
    grammar: {
      titleTr: 'Perfekt (Konuşulan Geçmiş Zaman) & Ayrılabilen Fiiller',
      formula: 'haben / sein (2. sıra) + ... + Partizip II (sonda)',
      explanationTr:
        'Günlük konuşmada geçmiş zaman çoğunlukla Perfekt ile kurulur: hareket/durum değişimi fiillerinde (gehen, fahren, fliegen) "sein", diğer çoğu fiilde "haben" yardımcı fiili kullanılır. Partizip II cümlenin en sonuna gider.',
      examples: [
        { target: 'Ich habe gestern einen Brief geschrieben.', tr: 'Dün bir mektup yazdım.' },
        { target: 'Sie ist mit dem Zug nach Hamburg gefahren.', tr: 'Trenle Hamburg’a gitti.' },
      ],
      quiz: [
        {
          q: 'Wir ___ am Sonntag ans Meer gefahren.',
          options: ['haben', 'sind', 'seid', 'hast'],
          answer: 1,
          explanationTr: '"fahren" hareket bildirdiği için Perfekt yardımcı fiili "sein" (sind) olur.',
        },
        {
          q: 'Gestern ___ ich den ganzen Tag Musik gehört.',
          options: ['bin', 'bist', 'habe', 'hat'],
          answer: 2,
          explanationTr: '"hören" fiili "haben" ile çekimlenir: ich habe ... gehört.',
        },
      ],
    },
    reading: {
      title: 'Ein Ausflug nach Salzburg',
      passage:
        'Am letzten Wochenende sind wir früh aufgestanden und mit dem Bus nach Salzburg gefahren. Das Wetter war kühl, aber sonnig. Zuerst haben wir die Altstadt besichtigt und viele Fotos gemacht. Danach haben wir in einem ruhigen Café warme Schokolade getrunken. Um achtzehn Uhr sind wir müde, aber sehr glücklich zurückgefahren.',
      trSummary:
        'Geçen hafta sonu erken kalkıp otobüsle Salzburg’a gitmişler; eski şehri gezip sıcak çikolata içmiş ve akşam mutlu bir şekilde dönmüşler.',
      questions: [
        {
          q: 'Wie sind sie nach Salzburg gefahren?',
          options: ['Mit dem Flugzeug', 'Mit dem Bus', 'Mit dem Fahrrad', 'Zu Fuß'],
          answer: 1,
          explanationTr: '"mit dem Bus nach Salzburg gefahren" ifadesinden otobüs olduğu anlaşılır.',
        },
      ],
    },
    listening: {
      title: 'Am Fahrkartenschalter',
      script:
        'Guten Tag, ich möchte eine Fahrkarte nach Köln. Einfach oder hin und zurück? Hin und zurück, bitte. Der nächste Zug fährt um vierzehn Uhr zwanzig von Gleis vier. Vielen Dank für die Information!',
      questions: [
        {
          q: 'Von welchem Gleis fährt der Zug?',
          options: ['Gleis zwei', 'Gleis vier', 'Gleis sechs', 'Gleis acht'],
          answer: 1,
          explanationTr: 'Diyalogda "von Gleis vier" (4. peron) denmektedir.',
        },
      ],
    },
    speaking: {
      contextTr: 'Bir tren istasyonunda bilet alıyor ve kalkış saatini soruyorsun.',
      promptTarget: 'Entschuldigung, wann fährt der nächste Zug nach Wien?',
      sampleReply: 'Der Zug fährt um halb drei von Gleis fünf. Möchten Sie eine Rückfahrkarte?',
      tipsTr: 'Resmi hitapta "Sie" ve "Entschuldigung" kullanmayı unutma.',
      quiz: [
        {
          q: 'Ayrılabilen fiil "aufstehen" için doğru şimdiki zaman cümlesi hangisidir?',
          options: ['Ich aufstehe früh.', 'Ich stehe früh auf.', 'Ich stehen auf früh.', 'Auf ich stehe früh.'],
          answer: 1,
          explanationTr: 'Ön ek (auf) cümlenin en sonuna gider: Ich stehe früh auf.',
        },
      ],
    },
    writing: {
      promptTr: 'Dün yaptığın iki etkinliği Perfekt (haben/sein + Partizip II) ile yaz.',
      modelText: 'Gestern bin ich in den Park gegangen. Dort habe ich mit meinem Bruder Tischtennis gespielt. Am Abend habe ich ein gutes Buch gelesen.',
      fillBlank: {
        sentence: 'Er hat gestern lange ___ (arbeiten).',
        answer: 'gearbeitet',
        hintTr: 'Düzenli fiil kökü "t" ile bittiğinde Partizip II: gearbeitet.',
      },
      scrambleSentence: 'Gestern habe ich ein Buch gelesen',
    },
  },
  {
    id: 'B1',
    bandLabelTr: 'Orta',
    titleTarget: 'Meinung & Zukunft',
    titleTr: 'Görüş Bildirme, Bağlaçlar ve Nebensatz',
    goalTr: 'weil, dass, wenn yan cümlelerini doğru fiil sırasıyla kurabilme ve plan/tavsiye sunabilme.',
    estimatedMinutes: 45,
    vocab: [
      { word: 'die Erfahrung', tr: 'deneyim', example: 'Diese Reise war eine wertvolle Erfahrung.' },
      { word: 'vorschlagen', tr: 'önermek', example: 'Ich schlage vor, dass wir früher starten.' },
      { word: 'zuverlässig', tr: 'güvenilir', example: 'Sie ist eine sehr zuverlässige Kollegin.' },
      { word: 'die Umwelt', tr: 'çevre', example: 'Wir müssen unsere Umwelt gemeinsam schützen.' },
      { word: 'der Erfolg', tr: 'başarı', example: 'Regelmäßiges Üben bringt großen Erfolg.' },
      { word: 'entscheiden', tr: 'karar vermek', example: 'Wir haben uns für den Kurs entschieden.' },
      { word: 'obwohl', tr: '-e rağmen', example: 'Obwohl es regnete, gingen wir spazieren.' },
      { word: 'verbessern', tr: 'geliştirmek', example: 'Ich möchte meine Aussprache verbessern.' },
    ],
    grammar: {
      titleTr: 'Nebensatz: weil, dass, wenn (Fiil Sonda Kuralı)',
      formula: 'Hauptsatz, weil/dass/wenn + Subjekt + ... + Verb (en sonda)',
      explanationTr:
        'Almancada weil (çünkü), dass (-dığını), wenn (eğer/-dığında) gibi yan cümle bağlaçları kullanıldığında çekimli fiil mutlaka yan cümlenin en sonuna gider.',
      examples: [
        { target: 'Ich lerne Deutsch, weil ich in Berlin studieren möchte.', tr: 'Almanca öğreniyorum çünkü Berlin’de okumak istiyorum.' },
        { target: 'Er glaubt, dass das Projekt sehr nützlich ist.', tr: 'Projenin çok faydalı olduğuna inanıyor.' },
      ],
      quiz: [
        {
          q: 'Ich bleibe heute zu Hause, weil ich müde ___.',
          options: ['bin', 'bist', 'ist', 'sein'],
          answer: 0,
          explanationTr: '"weil" yan cümlesinde çekimli fiil (bin) en sona gelir.',
        },
        {
          q: 'Wenn das Wetter gut ist, ___ wir ans Meer.',
          options: ['wir fahren', 'fahren wir', 'gefahren wir', 'wir fährt'],
          answer: 1,
          explanationTr: 'Yan cümle başta olduğunda ana cümle doğrudan fiil ile başlar (inversion): fahren wir.',
        },
      ],
    },
    reading: {
      title: 'Nachhaltiger Alltag im Viertel',
      passage:
        'Immer mehr Menschen achten darauf, wie sie ihren Alltag umweltfreundlicher gestalten können. Weil kurze Strecken im Stadtverkehr viel Zeit kosten, fahren viele Berufstätige lieber mit dem Fahrrad. Gleichzeitig entstehen in zahlreichen Stadtteilen offene Repair-Cafés, in denen Nachbarn gemeinsam Geräte reparieren, statt sie wegzuwerfen. Dadurch sparen alle Geld und lernen einander besser kennen.',
      trSummary:
        'Giderek daha fazla kişi kısa mesafelerde bisiklet kullanarak ve mahalle onarım kafelerine katılarak sürdürülebilir bir yaşam benimsiyor.',
      questions: [
        {
          q: 'Warum fahren viele Menschen mit dem Fahrrad?',
          options: ['Weil es im Winter schneit', 'Weil kurze Autofahrten viel Zeit kosten', 'Weil Fahrräder verboten sind', 'Weil es keine Straßen gibt'],
          answer: 1,
          explanationTr: 'Metinde "Weil kurze Strecken im Stadtverkehr viel Zeit kosten" denmektedir.',
        },
      ],
    },
    listening: {
      title: 'Projektplanung im Team',
      script:
        'Ich schlage vor, dass wir die Präsentation in drei kurze Teile gliedern. Wenn jeder zwei Minuten spricht, bleibt danach genug Zeit für Fragen. Obwohl die Vorbereitung etwas Mühe kostet, wird das Ergebnis sicher überzeugend sein.',
      questions: [
        {
          q: 'Wie viele Teile soll die Präsentation haben?',
          options: ['Zwei', 'Drei', 'Vier', 'Fünf'],
          answer: 1,
          explanationTr: '"in drei kurze Teile gliedern" ifadesi üç bölümden oluşacağını gösterir.',
        },
      ],
    },
    speaking: {
      contextTr: 'Bir arkadaşınla çevre dostu ulaşım hakkında fikir alışverişi yapıyorsun.',
      promptTarget: 'Meinst du, dass öffentliche Verkehrsmittel besser als das Auto sind?',
      sampleReply: 'Ja, meiner Meinung nach sind Bus und Bahn praktischer, weil man keinen Parkplatz suchen muss.',
      tipsTr: '"meiner Meinung nach" ve "weil ..." bağlacı ile gerekçeli cevap ver.',
      quiz: [
        {
          q: 'Fikir belirtmek için hangi kalıp en doğaldır?',
          options: ['Meiner Meinung nach ...', 'Ich bin Tisch.', 'Wo ist Bahnhof?', 'Guten Appetit.'],
          answer: 0,
          explanationTr: '"Meiner Meinung nach" (bence / kanaatimce) görüş belirtmek için idealdir.',
        },
      ],
    },
    writing: {
      promptTr: 'Yabancı dil öğrenmenin neden önemli olduğunu "weil" ve "dass" kullanarak 3–4 cümleyle yaz.',
      modelText: 'Ich glaube, dass Fremdsprachen viele Türen öffnen. Ich übe täglich Deutsch, weil ich neue Kulturen verstehen möchte. Wenn man geduldig bleibt, sieht man schnell Fortschritte.',
      fillBlank: {
        sentence: 'Ich freue mich, ___ du morgen mitkommst.',
        answer: 'dass',
        hintTr: 'Türkçedeki "-diğine" anlamında yan cümle bağlacı.',
      },
      scrambleSentence: 'Ich übe weil ich fließend sprechen möchte',
    },
  },
  {
    id: 'B2',
    bandLabelTr: 'Üst Orta',
    titleTarget: 'Argumente & Passiv',
    titleTr: 'Edilgen Çatı, Konjunktiv II ve İkna Edici Anlatım',
    goalTr: 'Akademik/mesleki metinlerde argüman geliştirme, nazik öneri ve hipotetik durumları kurabilme.',
    estimatedMinutes: 50,
    vocab: [
      { word: 'nachhaltig', tr: 'sürdürülebilir', example: 'Wir brauchen nachhaltige Lösungen.' },
      { word: 'die Voraussetzung', tr: 'ön koşul', example: 'Vertrauen ist eine wichtige Voraussetzung.' },
      { word: 'berücksichtigen', tr: 'dikkate almak', example: 'Man muss alle Perspektiven berücksichtigen.' },
      { word: 'der Wandel', tr: 'dönüşüm / değişim', example: 'Der digitale Wandel prägt den Arbeitsmarkt.' },
      { word: 'zweifellos', tr: 'şüphesiz', example: 'Das ist zweifellos ein großer Fortschritt.' },
      { word: 'die Ursache', tr: 'neden / sebep', example: 'Die Forscher untersuchen die genaue Ursache.' },
      { word: 'bewerten', tr: 'değerlendirmek', example: 'Bitte bewerten Sie den Vorschlag sachlich.' },
      { word: 'vermeiden', tr: 'kaçınmak / önlemek', example: 'Missverständnisse lassen sich leicht vermeiden.' },
    ],
    grammar: {
      titleTr: 'Passiv (werden + Partizip II) & Konjunktiv II',
      formula: 'Präsens Passiv: wird/werden + Partizip II  |  würde + Infinitiv (wäre / hätte)',
      explanationTr:
        'Eylemden etkilenen nesneyi öne çıkarmak için "werden + Partizip II" edilgen yapısı kullanılır. Varsayım, dilek veya çok nazik ricada bulunurken Konjunktiv II (würde, könnte, wäre, hätte) tercih edilir.',
      examples: [
        { target: 'Das Gebäude wird jedes Jahr sorgfältig restauriert.', tr: 'Bina her yıl özenle restore edilir.' },
        { target: 'Wenn ich mehr Zeit hätte, würde ich ein zweites Instrument lernen.', tr: 'Daha fazla vaktim olsaydı ikinci bir enstrüman öğrenirdim.' },
      ],
      quiz: [
        {
          q: 'Die Daten ___ vor der Sitzung noch einmal überprüft.',
          options: ['werden', 'haben', 'sind', 'wird'],
          answer: 0,
          explanationTr: 'Çoğul "Die Daten" öznesinde Präsens Passiv: werden ... überprüft.',
        },
        {
          q: 'Wenn es nicht so spät wäre, ___ wir noch ein Stück weitergehen.',
          options: ['können', 'könnten', 'konnten', 'wollen'],
          answer: 1,
          explanationTr: 'Varsayımsal durumda Konjunktiv II kullanılır: könnten.',
        },
      ],
    },
    reading: {
      title: 'Medienkompetenz in der digitalen Zeit',
      passage:
        'Täglich werden unzählige Nachrichten über soziale Plattformen geteilt. Zwar erleichtert dieser schnelle Austausch den Zugang zu Wissen, doch nicht jede Quelle wird sorgfältig geprüft. Wer Behauptungen kritisch hinterfragt und mehrere Berichte miteinander vergleicht, schützt sich wirksam vor einseitigen Darstellungen.',
      trSummary:
        'Sosyal medyada bilgi paylaşımı hızlıdır; ancak güvenilirlik için farklı kaynakları karşılaştırmak ve iddiaları eleştirel süzgeçten geçirmek gerekir.',
      questions: [
        {
          q: 'Was schützt vor einseitigen Darstellungen?',
          options: ['Alles sofort teilen', 'Quellen vergleichen und kritisch hinterfragen', 'Gar keine Nachrichten lesen', 'Nur Überschriften prüfen'],
          answer: 1,
          explanationTr: 'Son cümlede iddiaları eleştirel sorgulama ve birden çok haberi karşılaştırma önerilir.',
        },
      ],
    },
    listening: {
      title: 'Kurzvortrag über Teamarbeit',
      script:
        'In modernen Büros wird zunehmend flexibel gearbeitet. Entscheidend ist dabei jedoch, dass Absprachen klar dokumentiert werden. Sonst entstehen unnötige Verzögerungen, die leicht vermieden werden könnten.',
      questions: [
        {
          q: 'Was ist bei flexibler Teamarbeit entscheidend?',
          options: ['Keine Termine', 'Klare Dokumentation von Absprachen', 'Nur mündliche Nachrichten', 'Lange Pausen'],
          answer: 1,
          explanationTr: '"dass Absprachen klar dokumentiert werden" ifadesi ana koşulu verir.',
        },
      ],
    },
    speaking: {
      contextTr: 'Bir sunumda farklı görüşleri dengeli şekilde özetliyorsun.',
      promptTarget: 'Welche Vorteile und Nachteile bringt Homeoffice mit sich?',
      sampleReply: 'Einerseits spart man wertvolle Pendelzeit. Andererseits fehlt gelegentlich der spontane Austausch mit dem Team.',
      tipsTr: '"Einerseits ... andererseits ..." B2 seviyesinde güçlü bir yapı taşır.',
      quiz: [
        {
          q: '"Bir yandan ... diğer yandan ..." anlamındaki ikili bağlaç hangisidir?',
          options: ['Sowohl ... als auch', 'Einerseits ... andererseits', 'Entweder ... oder', 'Weder ... noch'],
          answer: 1,
          explanationTr: '"Einerseits ... andererseits" zıt yönleri karşılaştırır.',
        },
      ],
    },
    writing: {
      promptTr: 'Esnek çalışma veya çevrimiçi eğitimin bir avantajını ve bir dezavantajını 3–4 cümleyle değerlendir.',
      modelText: 'Online-Lernen bietet einerseits große zeitliche Flexibilität. Andererseits müssen Lernende hohe Selbstdisziplin aufbringen. Wenn klare Wochenziele gesetzt werden, steigt der Lernerfolg deutlich.',
      fillBlank: {
        sentence: 'Der Bericht ___ (werden) morgen früh veröffentlicht.',
        answer: 'wird',
        hintTr: 'Tekil özne "Der Bericht" ile Passiv: wird ... veröffentlicht.',
      },
      scrambleSentence: 'Man muss alle Perspektiven sorgfältig berücksichtigen',
    },
  },
  {
    id: 'C1',
    bandLabelTr: 'İleri',
    titleTarget: 'Präzision & Stil',
    titleTr: 'İleri Akademik Üslup ve Nomen-Verb Bağlantıları',
    goalTr: 'Nominalstil, Konjunktiv I (dolaylı anlatım) ve karmaşık argüman mimarisi.',
    estimatedMinutes: 55,
    vocab: [
      { word: 'maßgeblich', tr: 'belirleyici / önemli ölçüde', example: 'Diese Entdeckung hat die Forschung maßgeblich geprägt.' },
      { word: 'die Tragweite', tr: 'kapsam / etki derinliği', example: 'Die Tragweite der Entscheidung wurde unterschätzt.' },
      { word: 'differenziert', tr: 'incelikli / ayrıştırılmış', example: 'Das Thema verlangt eine differenzierte Betrachtung.' },
      { word: 'gewährleisten', tr: 'güvence altına almak', example: 'Klare Regeln gewährleisten Fairness.' },
      { word: 'erheblich', tr: 'kayda değer / ciddi', example: 'Es gab eine erhebliche Verbesserung.' },
      { word: 'nahelegen', tr: 'işaret etmek / düşündürmek', example: 'Die Daten legen einen positiven Trend nahe.' },
      { word: 'unabdingbar', tr: 'vazgeçilmez', example: 'Ehrliches Feedback ist unabdingbar.' },
      { word: 'veranschaulichen', tr: 'somutlaştırmak / örneklemek', example: 'Die Grafik veranschaulicht den Verlauf.' },
    ],
    grammar: {
      titleTr: 'Konjunktiv I (Dolaylı Anlatım) & Nomen-Verb-Verbindungen',
      formula: 'Er betonte, das Konzept sei tragfähig. | eine Entscheidung treffen / Kritik üben',
      explanationTr:
        'Haber ve akademik raporlarda başkasının sözünü mesafeli ve tarafsız aktarmak için Konjunktiv I (sei, habe, könne) kullanılır. İleri düzey Almancada tek fiil yerine Nomen-Verb kalıpları (in Frage stellen, zur Verfügung stehen) anlatımı güçlendirir.',
      examples: [
        { target: 'Die Leiterin erklärte, der Entwurf sei noch nicht abgeschlossen.', tr: 'Müdire, taslağın henüz tamamlanmadığını açıkladı.' },
        { target: 'Wir stellen diese Annahme keineswegs in Frage.', tr: 'Bu varsayımı hiçbir şekilde sorgulamıyoruz.' },
      ],
      quiz: [
        {
          q: 'Der Sprecher betonte, die Lösung ___ langfristig stabil.',
          options: ['ist', 'sei', 'war', 'wird'],
          answer: 1,
          explanationTr: 'Tarafsız dolaylı anlatımda (Konjunktiv I) "sein" fiili 3. tekil şahısta "sei" olur.',
        },
        {
          q: '"Karar almak" anlamına gelen Nomen-Verb bağlantısı hangisidir?',
          options: ['eine Entscheidung treffen', 'eine Entscheidung gehen', 'eine Entscheidung schlafen', 'eine Entscheidung lesen'],
          answer: 0,
          explanationTr: 'Doğru kalıp: eine Entscheidung treffen.',
        },
      ],
    },
    reading: {
      title: 'Stadtplanung für Lebensqualität',
      passage:
        'Städte stehen heute vor der Aufgabe, Verdichtung und Lebensqualität miteinander in Einklang zu bringen. Während hohe Bauvolumen Wohnraum schaffen, betont eine wachsende Zahl von Architekten, dass schattige Plätze und leise Innenhöfe für die soziale Gesundheit unabdingbar seien. Nur eine differenzierte Planung vermag beiden Ansprüchen gerecht zu werden.',
      trSummary:
        'Modern kentler yoğunlaşma ile yaşam kalitesini dengelemek zorundadır; yeşil meydanlar ve sessiz avlular sosyal sağlık için vazgeçilmezdir.',
      questions: [
        {
          q: 'Was ist laut dem Text für die soziale Gesundheit unabdingbar?',
          options: ['Breitere Autobahnen', 'Schattige Plätze und leise Innenhöfe', 'Höhere Mauern', 'Weniger Grünflächen'],
          answer: 1,
          explanationTr: 'İkinci cümlede gölgeli meydanlar ve sessiz iç avluların vazgeçilmez olduğu vurgulanır.',
        },
      ],
    },
    listening: {
      title: 'Kommentar zur Sprachpflege',
      script:
        'Die Expertin hob hervor, Sprache sei kein starres Denkmal, sondern ein lebendiges Werkzeug. Gerade deshalb bedürfe guter Stil sowohl der Offenheit für Neues als auch der Sorgfalt im Ausdruck.',
      questions: [
        {
          q: 'Wie beschreibt die Expertin die Sprache?',
          options: ['Als starres Denkmal', 'Als lebendiges Werkzeug', 'Als reines Zahlensystem', 'Als veraltete Regel'],
          answer: 1,
          explanationTr: 'Metinde "kein starres Denkmal, sondern ein lebendiges Werkzeug" deniyor.',
        },
      ],
    },
    speaking: {
      contextTr: 'Akademik bir oturumda bir önerinin artılarını özenli bir dille değerlendiriyorsun.',
      promptTarget: 'Wie beurteilen Sie die Tragweite dieser Reform?',
      sampleReply: 'Die Reform weist zweifellos erhebliches Potenzial auf; gleichwohl bleibt abzuwarten, wie konsequent sie in der Praxis umgesetzt wird.',
      tipsTr: '"gleichwohl", "zweifellos" ve "es bleibt abzuwarten" üst düzey akıcılık kazandırır.',
      quiz: [
        {
          q: '"Her şeye rağmen / bununla birlikte" anlamındaki ileri bağlaç hangisidir?',
          options: ['gleichwohl', 'deshalb', 'sondern', 'oder'],
          answer: 0,
          explanationTr: '"gleichwohl" akademik metinlerde "bununla birlikte" anlamı taşır.',
        },
      ],
    },
    writing: {
      promptTr: 'Eğitimde geri bildirimin rolünü Konjunktiv I veya bir Nomen-Verb bağlantısı ile 3 cümlede yaz.',
      modelText: 'Studien legen nahe, dass konstruktives Feedback eine maßgebliche Rolle spiele. Es steht außer Frage, dass Lernende dadurch präzisere Entscheidungen treffen können. Eine ausgewogene Rückmeldung fördert sowohl Motivation als auch Eigenverantwortung.',
      fillBlank: {
        sentence: 'Der Artikel stellt diese Theorie kritisch in ___ .',
        answer: 'Frage',
        hintTr: 'Kalıp: etwas in Frage stellen (bir şeyi sorgulamak).',
      },
      scrambleSentence: 'Klare Regeln gewährleisten im Team Fairness',
    },
  },
  {
    id: 'C2',
    bandLabelTr: 'Ustalık',
    titleTarget: 'Nuance & Eloquenz',
    titleTr: 'Üst Düzey Üslup, Retorik ve Edebi Yetkinlik',
    goalTr: 'İnce anlam katmanlarını kavrama, esnek sözdizimi ve doğal atasözü/deyim hakimiyeti.',
    estimatedMinutes: 60,
    vocab: [
      { word: 'unverkennbar', tr: 'inkâr edilemez / açıkça belli', example: 'Sein Stil trägt eine unverkennbare Handschrift.' },
      { word: 'die Weitsicht', tr: 'ileri görüşlülük', example: 'Solche Projekte erfordern große Weitsicht.' },
      { word: 'ambivalent', tr: 'ikircikli / karmaşık duygulu', example: 'Die Reaktion fiel überraschend ambivalent aus.' },
      { word: 'tiefgreifend', tr: 'köklü / derinlemesine', example: 'Die Methode brachte einen tiefgreifenden Wandel.' },
      { word: 'bestechend', tr: 'çarpıcı / büyüleyici', example: 'Das Argument war von bestechender Klarheit.' },
      { word: 'überzeugend', tr: 'ikna edici', example: 'Ihre Analyse wirkte durchweg überzeugend.' },
      { word: 'verknüpfen', tr: 'bağlantılandırmak', example: 'Er versteht es, Theorie und Praxis zu verknüpfen.' },
      { word: 'ausgeglichen', tr: 'dengeli', example: 'Ein ausgeglichenes Urteil erfordert Geduld.' },
    ],
    grammar: {
      titleTr: 'Partizipialattribute & Feinste Modalpartikeln',
      formula: 'die seit Jahren diskutierte Frage  |  doch, ja, wohl, halt, eben',
      explanationTr:
        'C2 düzeyinde ilgi cümleleri sıkıştırılmış sıfat öbeklerine (Partizipialattribute) dönüştürülerek yoğun ve zarif bir anlatım sağlanır. Modalpartikeln (doch, ja, wohl) ise konuşmaya ince duygu ve ton nüansı katar.',
      examples: [
        { target: 'Die gestern verabschiedete Richtlinie tritt sofort in Kraft.', tr: 'Dün kabul edilen yönerge derhal yürürlüğe girer.' },
        { target: 'Das dürfte wohl niemand bestreiten.', tr: 'Buna herhalde kimse itiraz etmez.' },
      ],
      quiz: [
        {
          q: 'Die von allen Seiten ___ Studie erschien am Montag.',
          options: ['erwartete', 'erwartend', 'erwarten', 'erwartet'],
          answer: 0,
          explanationTr: 'Edilgen geçmiş zaman sıfat öbeği çekimli halde "erwartete" olur.',
        },
        {
          q: 'Olasılık ve zarif tahmin bildiren modal partikel hangisidir?',
          options: ['wohl', 'und', 'weil', 'seit'],
          answer: 0,
          explanationTr: '"wohl" Almancada nazik tahmin ve olasılık tonu verir.',
        },
      ],
    },
    reading: {
      title: 'Vom Wert der Gelassenheit',
      passage:
        'In einer auf Unmittelbarkeit getrimmten Wissensgesellschaft erscheint Gelassenheit bisweilen als Rückzug. Bei genauerem Hinsehen jedoch erweist sie sich als produktive Disziplin: Erst im Abstand vom Augenblick reift ein ausgeglichenes Urteil, das sich nicht von flüchtigen Eindrücken leiten lässt.',
      trSummary:
        'Anlık tepki odaklı bir dünyada sakinlik ve mesafe, yüzeysel izlenimlerden arınmış dengeli yargıların olgunlaşmasını sağlar.',
      questions: [
        {
          q: 'Was ermöglicht erst der Abstand vom Augenblick?',
          options: ['Schnelleres Vergessen', 'Ein ausgeglichenes Urteil', 'Höhere Hektik', 'Flüchtige Eindrücke'],
          answer: 1,
          explanationTr: 'Son cümlede dengeli bir yargının (ein ausgeglichenes Urteil) olgunlaştığı belirtiliyor.',
        },
      ],
    },
    listening: {
      title: 'Essayistische Notiz',
      script:
        'Wer eine Sprache meisterhaft beherrscht, glänzt nicht durch komplizierte Schachtelsätze, sondern durch die Treffsicherheit des einfachen Wortes im richtigen Moment.',
      questions: [
        {
          q: 'Woran erkennt man sprachliche Meisterschaft laut dem Text?',
          options: ['An möglichst langen Sätzen', 'An der Treffsicherheit des einfachen Wortes', 'An vielen Fremdwörtern', 'An lautem Sprechen'],
          answer: 1,
          explanationTr: 'Metin, doğru anda seçilen sade kelimenin isabetini vurgulamaktadır.',
        },
      ],
    },
    speaking: {
      contextTr: 'Bir edebiyat söyleşisinde ince bir üslupla görüş paylaşıyorsun.',
      promptTarget: 'Wie gelingt ein Argument, das sowohl klug als auch zugänglich bleibt?',
      sampleReply: 'Indem man komplexe Gedanken nicht hinter Fachjargon verbirgt, sondern sie durch präzise Bilder und klare Übergänge erfahrbar macht.',
      tipsTr: 'Deyimsel isabet ve ritimli cümle uzunluğu C2 anlatımının imzasıdır.',
      quiz: [
        {
          q: '"Sözün tam yerinde ve isabetli olması" hangi kavramla ifade edilir?',
          options: ['die Treffsicherheit', 'die Eile', 'der Lärm', 'die Schwäche'],
          answer: 0,
          explanationTr: '"die Treffsicherheit" tam isabet / yerindelik demektir.',
        },
      ],
    },
    writing: {
      promptTr: 'Dil ustalığının sade ve isabetli ifade ile bağını Partizipialattribut kullanarak 2–3 cümleyle yaz.',
      modelText: 'Die sorgfältig gewählte Formulierung besitzt eine unverkennbare Kraft. Sie vermag selbst tiefgreifende Zusammenhänge ohne unnötige Schwere zu vermitteln. Gerade darin liegt die eigentliche Eleganz des Schreibens.',
      fillBlank: {
        sentence: 'Der gestern ___ (vorstellen) Entwurf überzeugte das Publikum.',
        answer: 'vorgestellte',
        hintTr: 'Edilgen sıfat öbeği çekimli hali: vorgestellte.',
      },
      scrambleSentence: 'Präzise Wörter verleihen jedem Gedanken Klarheit',
    },
  },
];
