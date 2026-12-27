import type { CurriculumUnit } from '../types';
import { buildUnit } from './unitHelper';

export const G10_UNITS: CurriculumUnit[] = [
  buildUnit({
    g: 10,
    n: 1,
    en: 'SCHOOL LIFE & EDUCATION',
    cefr: 'B1',
    prog: 'TYMM',
    pre: 'Theme',
    min: 22,
    sum: 'Farklı okul türleri, okul olanakları, ders dışı etkinlikler, sınav stresi ve mantıksal çıkarımlar.',
    out: [
      'ENG.10.1.V1: Eğitim sistemi ve okul türleriyle ilgili sözcükleri doğru bağlamda kullanır.',
      'ENG.10.1.G1: Present Simple/Progressive, question tags ve must/can’t çıkarım yapılarını kullanır.',
      'ENG.10.1.S4: Okul etkinlikleri ve stres yönetimi hakkında akıcı şekilde konuşur.'
    ],
    gt: 'Present Tenses, Question Tags & Deduction',
    gf: 'She can’t be in the courtyard, can she? / It must be in her locker.',
    gn: 'Güçlü çıkarımlarda "must / can’t", bilgi doğrulamada "question tags", belgisiz zamirlerde "nothing/something/anything" kullanılır.',
    v: [
      ['secondary school', '/ˈsekəndri skuːl/', 'ortaokul / lise', 'Students move from primary to secondary school after Grade 4.', 'Öğrenciler 4. sınıftan sonra ilkokuldan ortaöğretime geçer.', 'noun'],
      ['boarding school', '/ˈbɔːdɪŋ skuːl/', 'yatılı okul', 'At a boarding school, students stay in dormitories during the week.', 'Yatılı okulda öğrenciler hafta içi yurtlarda kalır.', 'noun'],
      ['courtyard', '/ˈkɔːtjɑːd/', 'avlu', 'Everyone gathers in the courtyard before the Monday ceremony.', 'Herkes pazartesi töreninden önce avluda toplanır.', 'noun'],
      ['locker', '/ˈlɒkə/', 'dolap', 'Leave your heavy books inside your locker during lunch break.', 'Öğle arasında ağır kitaplarını dolabına bırak.', 'noun'],
      ['diploma', '/dɪˈpləʊmə/', 'diploma', 'Every student earns a diploma after completing secondary education.', 'Her öğrenci ortaöğretimi bitirdiğinde bir diploma alır.', 'noun'],
      ['anxiety', '/æŋˈzaɪəti/', 'kaygı / stres', 'Good planning helps students manage exam anxiety.', 'İyi planlama öğrencilerin sınav kaygısını yönetmesine yardımcı olur.', 'noun']
    ],
    d: [
      ['A', 'Selma', 'You are looking for your physics folder in the locker room, aren’t you?', 'Dolap odasında fizik dosyanı arıyorsun, değil mi?'],
      ['B', 'Kerem', 'Yes, I can’t find anything! It must be in the courtyard or the seminar room.', 'Evet, hiçbir şey bulamıyorum! Avluda ya da seminer odasında olmalı.'],
      ['A', 'Selma', 'Don’t worry; there is something on the teacher’s desk. Let us check.', 'Merak etme; öğretmen masasında bir şey var. Kontrol edelim.'],
      ['B', 'Kerem', 'Thanks! Time management really lowers exam anxiety before quizzes.', 'Teşekkürler! Zaman yönetimi sınavlardan önce kaygıyı gerçekten azaltıyor.']
    ],
    w: [
      'Mantıksal çıkarım (olmalı) anlamını veren yardımcı fiili yaz.',
      'Her bag is still in the classroom; she must be in the library.',
      'Her bag is still in the classroom; she ___ be in the library.',
      'must',
      'Güçlü olumlu çıkarım bildiren modal.'
    ],
    s: [
      'Cümle sonu doğrulama sorusunu (question tag) doğru şekilde seç.',
      'Choose the correct question tag and deduction.',
      [
        ['The canteen isn’t serving lunch now, is it? It must be closed.', true, 'Olumsuz cümlenin question tag’i olumlu, çıkarım "must" ile doğrudur.'],
        ['The canteen isn’t serving lunch now, isn’t it?', false, 'Olumsuz cümleye olumsuz soru eki getirilmez.'],
        ['She can’t to be in the courtyard.', false, '"can’t" sonrasında "to" kullanılmaz.']
      ],
      'Our secondary school has a spacious courtyard, and students manage anxiety through clubs.',
      'Okulumuzun geniş bir avlusu var ve öğrenciler kulüpler sayesinde sınav kaygısını yönetiyor.'
    ]
  }),
  buildUnit({
    g: 10,
    n: 2,
    en: 'CLASSROOM LIFE & LEARNING',
    cefr: 'B1',
    prog: 'TYMM',
    pre: 'Theme',
    min: 22,
    sum: 'Öğrenme stilleri, zihin haritalama, sınıf teknolojileri, yapay zekâ ve yükümlülük/gelecek yapıları.',
    out: [
      'ENG.10.2.V1: Aktif öğrenme teknikleri ve dijital eğitim sözcüklerini bağlamda kullanır.',
      'ENG.10.2.G1: "will / be going to", "should/ought to", "must/have to" ve dönüşlü zamirleri uygular.',
      'ENG.10.2.W4: Kişisel öğrenme stilini ve sınıf içi teknoloji kullanımını anlatır.'
    ],
    gt: 'Future Plans, Modals & Reflexive Pronouns',
    gf: 'We are going to do a debate. / You ought to upload it by 5 p.m. / They taught themselves AI.',
    gn: 'Önceden planlı işlerde "be going to", anlık kararlarda "will"; tavsiyede "should/ought to", zorunlulukta "must/have to" kullanılır.',
    v: [
      ['role-play', '/ˈrəʊl pleɪ/', 'rol yapma', 'Our class enjoys a creative role-play to practise speaking.', 'Sınıfımız konuşma pratiği için yaratıcı rol yapma etkinliğini sever.', 'noun'],
      ['debate', '/dɪˈbeɪt/', 'münazara', 'We are going to hold a debate about AI in classrooms.', 'Sınıflarda yapay zekâ üzerine bir münazara düzenleyeceğiz.', 'noun'],
      ['mind mapping', '/maɪnd ˈmæpɪŋ/', 'zihin haritalama', 'Mind mapping helps visual learners remember key ideas quickly.', 'Zihin haritalama görsel öğrencilerin ana fikirleri hızlı hatırlamasına yardım eder.', 'noun'],
      ['self-assessment', '/ˌself əˈsesmənt/', 'öz değerlendirme', 'Self-assessment lets students track their own strengths.', 'Öz değerlendirme öğrencilerin kendi güçlü yönlerini görmesini sağlar.', 'noun'],
      ['upload', '/ˌʌpˈləʊd/', 'yüklemek', 'Please remember to upload your slides before the deadline.', 'Lütfen slaytlarını son tarihten önce yüklemeyi unutma.', 'verb'],
      ['log in', '/lɒɡ ɪn/', 'giriş yapmak', 'Log in to the portal and join your group project.', 'Portala giriş yap ve grup projene katıl.', 'verb']
    ],
    d: [
      ['A', 'İpek', 'Are you going to join the debate on AI tools tomorrow?', 'Yarın yapay zekâ araçları münazarasına katılacak mısın?'],
      ['B', 'Barış', 'Yes! We taught ourselves how to organise ideas using mind mapping.', 'Evet! Zihin haritalama ile fikir düzenlemeyi kendi kendimize öğrendik.'],
      ['A', 'İpek', 'We should always collaborate, shouldn’t we?', 'Her zaman iş birliği yapmalıyız, değil mi?'],
      ['B', 'Barış', 'Definitely! Let me log in and upload our shared notes right now.', 'Kesinlikle! Hemen giriş yapıp ortak notlarımızı yükleyeyim.']
    ],
    w: [
      '"Kendi kendilerine" anlamını veren dönüşlü zamiri yaz.',
      'The students taught themselves how to use the mind mapping tool.',
      'The students taught ___ how to use the mind mapping tool.',
      'themselves',
      '"They / The students" öznesinin dönüşlü zamiri.'
    ],
    s: [
      'Planlanmış bir sınıf etkinliğini anlatan en doğru cümleyi seç.',
      'Which sentence uses a modal of obligation or advice accurately?',
      [
        ['You must upload the assignment by 5 p.m. and you ought to check self-assessment.', true, '"must" zorunluluğu, "ought to" tavsiyeyi doğru ifade eder.'],
        ['You must to upload the assignment by 5 p.m.', false, '"must" sonrasında "to" gelmez.'],
        ['She taught himself to log out carefully.', false, '"She" öznesi ile "herself" kullanılmalıdır.']
      ],
      'I am going to use mind mapping for our debate and upload the final summary tonight.',
      'Münazaramız için zihin haritalama kullanacağım ve son özeti bu akşam yükleyeceğim.'
    ]
  }),
  buildUnit({
    g: 10,
    n: 3,
    en: 'PERSONAL LIFE AND WELL-BEING',
    cefr: 'B1',
    prog: 'TYMM',
    pre: 'Theme',
    min: 22,
    sum: 'Sağlık sorunları, dijital detoks, empati, sürdürülebilirlik ve giyim tarzı/desenleriyle kişisel iyi oluş.',
    out: [
      'ENG.10.3.V1: Sağlık, iyi oluş ve moda/giyim materyalleri sözcüklerini bağlamda kullanır.',
      'ENG.10.3.G1: "-ing/-ed" sıfatları, "as...as" karşılaştırması ve tavsiye/yetenek kiplerini uygular.',
      'ENG.10.3.S3: Sağlıklı yaşam ve dijital detoks alışkanlıklarını önerilerle anlatır.'
    ],
    gt: '-ing / -ed Adjectives, as...as & Should/Could',
    gf: 'I felt exhausted after the flu. / Her style is as classic as mine. / You should try a digital detox.',
    gn: '"-ed" sıfatları hissedilen duyguyu, "-ing" sıfatları sebep olan özelliği belirtir; eşit karşılaştırmada "as + adj + as" kullanılır.',
    v: [
      ['forehead', '/ˈfɔːhed/', 'alın', 'His forehead felt warm because he had a mild fever.', 'Hafif ateşi olduğu için alnı sıcak hissediliyordu.', 'noun'],
      ['migraine', '/ˈmiːɡreɪn/', 'migren', 'Too much screen time often triggers a painful migraine.', 'Çok fazla ekran süresi genellikle ağrılı migreni tetikler.', 'noun'],
      ['digital detox', '/ˈdɪdʒɪtəl ˈdiːtɒks/', 'dijital detoks', 'A weekend digital detox improves focus and sleep quality.', 'Hafta sonu dijital detoksu odaklanmayı ve uyku kalitesini artırır.', 'noun'],
      ['empathy', '/ˈempəθi/', 'empati', 'Empathy and social connection strengthen personal well-being.', 'Empati ve sosyal bağ kişisel iyi oluşu güçlendirir.', 'noun'],
      ['sustainability', '/səˌsteɪnəˈbɪləti/', 'sürdürülebilirlik', 'Young designers care about sustainability and natural fabrics.', 'Genç tasarımcılar sürdürülebilirlik ve doğal kumaşlara önem verir.', 'noun'],
      ['striped', '/straɪpt/', 'çizgili', 'She wore a stylish striped shirt over denim trousers.', 'Kot pantolonun üzerine şık çizgili bir gömlek giydi.', 'adjective']
    ],
    d: [
      ['A', 'Derya', 'You look exhausted today. Are you coming down with the flu?', 'Bugün bitkin görünüyorsun. Grip mi oluyorsun?'],
      ['B', 'Alp', 'I had a migraine last night, probably from looking at screens too long.', 'Dün gece migrenim tuttu, muhtemelen ekrana fazla bakmaktan.'],
      ['A', 'Derya', 'You should try a digital detox this weekend and rest well.', 'Bu hafta sonu dijital detoks denemeli ve iyi dinlenmelisin.'],
      ['B', 'Alp', 'Good idea! Reading outdoors is just as relaxing as yoga for me.', 'İyi fikir! Dışarıda kitap okumak benim için yoga kadar rahatlatıcı.']
    ],
    w: [
      'Duygu bildiren "-ed" ekli sıfatla cümleyi tamamla.',
      'After a long fever, she felt exhausted and needed rest.',
      'After a long fever, she felt ___ and needed rest.',
      'exhausted',
      'İnsanın hissettiği yorgunluğu anlatmak için "-ed" kullanılır.'
    ],
    s: [
      'Eşitlik karşılaştırması ve iyi oluş tavsiyesi içeren doğru seçeneği bul.',
      'Which option uses "-ing/-ed" adjectives and "as...as" accurately?',
      [
        ['Her style is as stylish as yours, and her energy is inspiring.', true, 'Eşit karşılaştırma ve "-ing" etken sıfatı doğru kullanılmıştır.'],
        ['Her style is as more stylish as yours.', false, '"as...as" arasına karşılaştırma eki (more/-er) girmez.'],
        ['She felt very exhausting after sleeping.', false, 'Kişinin duygusu için "exhausted" kullanılmalıdır.']
      ],
      'I should do a digital detox once a week because my well-being is as important as my grades.',
      'Haftada bir dijital detoks yapmalıyım çünkü iyi oluşum notlarım kadar önemlidir.'
    ]
  }),
  buildUnit({
    g: 10,
    n: 4,
    en: 'FAMILY LIFE & HOME',
    cefr: 'B1',
    prog: 'TYMM',
    pre: 'Theme',
    min: 22,
    sum: 'Aile yapıları, dünyadan farklı konut tipleri, geçmiş alışkanlıklar (used to) ve film/spor ilgileri.',
    out: [
      'ENG.10.4.V1: Farklı aile ve ev türleri ile günlük ev işlerini doğru bağlamda kullanır.',
      'ENG.10.4.G1: Past Simple, "could" geçmiş yetenek ve "used to" geçmiş alışkanlık yapılarını kullanır.',
      'ENG.10.4.S5: Ailesinin geçmişteki ve günümüzdeki yaşam tarzını kıyaslar.'
    ],
    gt: 'Past Simple, Could & Used to',
    gf: 'We used to live in a cottage. / My grandfather could ride a horse when he was young.',
    gn: 'Geçmişte olup artık devam etmeyen alışkanlıklar için "used to + V1", geçmiş yetenek için "could + V1" kullanılır.',
    v: [
      ['nuclear family', '/ˈnjuːkliə ˈfæməli/', 'çekirdek aile', 'A nuclear family usually includes parents and their children.', 'Çekirdek aile genellikle anne, baba ve çocuklardan oluşur.', 'noun'],
      ['houseboat', '/ˈhaʊsbəʊt/', 'yüzen ev', 'Some families in Amsterdam live comfortably on a houseboat.', 'Amsterdam’daki bazı aileler yüzen evde rahatça yaşar.', 'noun'],
      ['igloo', '/ˈɪɡluː/', 'iglo (buz ev)', 'An igloo protects people from freezing Arctic winds.', 'Bir iglo insanları dondurucu Arktik rüzgârlarından korur.', 'noun'],
      ['commute', '/kəˈmjuːt/', 'işe/okula gidip gelmek', 'My parents commute by train every weekday morning.', 'Annem ve babam hafta içi her sabah trenle işe gider.', 'verb'],
      ['run errands', '/rʌn ˈerəndz/', 'günlük işleri halletmek', 'On Saturdays we run errands before watching a sitcom.', 'Cumartesileri komedi dizisi izlemeden önce günlük işlerimizi hallederiz.', 'verb'],
      ['sitcom', '/ˈsɪtkɒm/', 'durum komedisi', 'Our whole family laughs together while watching a classic sitcom.', 'Tüm aile klasik bir komedi dizisi izlerken birlikte güler.', 'noun']
    ],
    d: [
      ['A', 'Eren', 'Did your grandparents use to live in a city flat?', 'Büyükannen ve büyükbaban eskiden şehirde bir dairede mi yaşardı?'],
      ['B', 'Nisa', 'No, they used to live in a small cottage and commute to the nearest town.', 'Hayır, küçük bir kır evinde yaşayıp en yakın kasabaya giderlerdi.'],
      ['A', 'Eren', 'Your brother loves watching sci-fi films, doesn’t he?', 'Kardeşin bilim kurgu filmlerini izlemeyi seviyor, değil mi?'],
      ['B', 'Nisa', 'Yes! And when he was younger, he could spend hours drawing treehouses.', 'Evet! Küçükken saatlerce ağaç ev çizebilirdi.']
    ],
    w: [
      'Geçmişteki alışkanlık kalıbını tamamla.',
      'When I was a child, we used to live in a small village house.',
      'When I was a child, we ___ to live in a small village house.',
      'used',
      'Olumlu geçmiş alışkanlık cümlesinde "used to" kullanılır.'
    ],
    s: [
      'Aile geçmişinden bahsederken "used to" yapısını doğru kullanan seçeneği seç.',
      'Which sentence expresses a past habit correctly?',
      [
        ['We used to spend every summer in a wooden farmhouse.', true, 'Artık devam etmeyen geçmiş alışkanlık "used to + V1" ile doğrudur.'],
        ['We used to living in a wooden farmhouse.', false, '"used to" yapısından sonra yalın fiil gelir.'],
        ['We use to spent every summer there.', false, 'Geçmiş zaman eki "used" ve yalın fiil "spend" olmalıdır.']
      ],
      'My grandparents used to live in a cottage, and my grandfather could play the violin well.',
      'Büyükannem ve büyükbabam bir kır evinde yaşardı ve dedem çok iyi keman çalabilirdi.'
    ]
  }),
  buildUnit({
    g: 10,
    n: 5,
    en: 'LIFE IN THE NEIGHBOURHOOD, CITY & SOCIAL LIFE',
    cefr: 'B1',
    prog: 'TYMM',
    pre: 'Theme',
    min: 22,
    sum: 'Şehir hizmetleri (eczane, sağlık), toplu ulaşım türlerinin artı/eksileri ve Past Progressive vs Past Simple.',
    out: [
      'ENG.10.5.V1: Şehir içi ulaşım araçları ve hizmet mekânlarıyla ilgili sıfatları doğru kullanır.',
      'ENG.10.5.G1: Past Progressive ile kesintiye uğrayan eylemlerde Past Simple yapısını bağlar.',
      'ENG.10.5.S4: Çevre dostu ulaşım seçeneklerinin avantaj ve dezavantajlarını karşılaştırır.'
    ],
    gt: 'Past Progressive vs Past Simple',
    gf: 'I was riding the tram when it started to rain. / You took the ferry yesterday, didn’t you?',
    gn: 'Geçmişte devam eden eylem (Past Progressive) ile onu bölen kısa eylem (Past Simple) "when / while" ile birleştirilir.',
    v: [
      ['first-aid kit', '/ˌfɜːst ˈeɪd kɪt/', 'ilk yardım çantası', 'Every neighbourhood pharmacy sells a complete first-aid kit.', 'Her mahalle eczanesi eksiksiz bir ilk yardım çantası satar.', 'noun'],
      ['ferry', '/ˈferi/', 'vapur / feribot', 'Taking the ferry across the Bosphorus is scenic and time-saving.', 'Boğaz’da vapura binmek manzaralı ve zaman kazandırıcıdır.', 'noun'],
      ['tram', '/træm/', 'tramvay', 'The historic tram travels along the crowded shopping street.', 'Tarihi tramvay kalabalık alışveriş caddesi boyunca ilerler.', 'noun'],
      ['e-scooter', '/ˈiː skuːtə/', 'elektrikli skuter', 'An e-scooter is convenient for short trips in the neighbourhood.', 'Elektrikli skuter mahalle içi kısa yolculuklar için kullanışlıdır.', 'noun'],
      ['eco-friendly', '/ˌiːkəʊ ˈfrendli/', 'çevre dostu', 'The underground and electric trams are eco-friendly choices.', 'Metro ve elektrikli tramvaylar çevre dostu seçimlerdir.', 'adjective'],
      ['affordable', '/əˈfɔːdəbəl/', 'uygun fiyatlı', 'Public transport is much more affordable than driving alone.', 'Toplu taşıma tek başına araba kullanmaktan çok daha ekonomiktir.', 'adjective']
    ],
    d: [
      ['A', 'Cem', 'You came to school by underground today, didn’t you?', 'Bugün okula metroyla geldin, değil mi?'],
      ['B', 'Melis', 'Yes! I was walking to the bus stop when a huge traffic jam started.', 'Evet! Otobüs durağına yürürken büyük bir trafik sıkışıklığı başladı.'],
      ['A', 'Cem', 'Public trams and ferries are eco-friendly and affordable.', 'Tramvaylar ve vapurlar çevre dostu ve uygun fiyatlı.'],
      ['B', 'Melis', 'True, and the doctor was checking my blood pressure while we waited at the clinic.', 'Doğru, klinikte beklerken doktor tansiyonumu ölçüyordu.']
    ],
    w: [
      'Geçmişte devam eden eylemde doğru yardımcı fiili yaz.',
      'The pharmacist was preparing a bandage when I entered.',
      'The pharmacist ___ preparing a bandage when I entered.',
      'was',
      'Tekil özne ve Past Progressive.'
    ],
    s: [
      'Devam eden bir geçmiş eylemi başka bir eylem böldüğünde hangi cümle doğrudur?',
      'Choose the accurately combined past sentence.',
      [
        ['While I was riding the tram, my friend called me.', true, '"while" + Past Progressive ve Past Simple doğru kombinasyondur.'],
        ['While I rode the tram, my friend was calling yesterday all.', false, 'Zaman ilişkisi ve kelime sırası hatalıdır.'],
        ['I was take the ferry when it rains.', false, 'Yardımcı fiil ve zaman uyumu yanlıştır.']
      ],
      'I prefer the ferry because it is eco-friendly, affordable, and much faster than traffic.',
      'Vapuru tercih ediyorum çünkü çevre dostu, uygun fiyatlı ve trafikten çok daha hızlı.'
    ]
  }),
  buildUnit({
    g: 10,
    n: 6,
    en: 'LIFE IN THE WORLD & CULTURE',
    cefr: 'B1',
    prog: 'TYMM',
    pre: 'Theme',
    min: 22,
    sum: 'Kıtalar, okyanuslar, dünya mutfağı, alışveriş diyalogları ve Present Perfect Tense.',
    out: [
      'ENG.10.6.V1: Alışveriş, beslenme tercihleri ve dünya yemeklerine ait kelimeleri kullanır.',
      'ENG.10.6.G1: Present Perfect (since/for/already/just), miktar belirleyiciler ve need/needn’t yapısını kullanır.',
      'ENG.10.6.S4: Kültürel yemek deneyimleri ve alışveriş durumlarında akıcı iletişim kurar.'
    ],
    gt: 'Present Perfect, Quantifiers & Need/Needn’t',
    gf: 'Have you ever tasted sushi? / We needn’t buy much salt; we have already bought some.',
    gn: 'Etkisi süren veya yakın geçmiş deneyimler için "have/has + V3 (already/just/since/for)" kullanılır. Gereksiz işlerde "needn’t" kullanılır.',
    v: [
      ['trolley', '/ˈtrɒli/', 'alışveriş arabası', 'Put the gluten-free pasta and vegetables into the trolley.', 'Glütensiz makarna ve sebzeleri alışveriş arabasına koy.', 'noun'],
      ['receipt', '/rɪˈsiːt/', 'fiş / makbuz', 'Always ask the cashier for a receipt after paying.', 'Ödeme yaptıktan sonra kasiyerden her zaman fiş isteyin.', 'noun'],
      ['discount', '/ˈdɪskaʊnt/', 'indirim', 'The market offers a twenty percent discount on organic fruit.', 'Market organik meyvelerde yüzde yirmi indirim sunuyor.', 'noun'],
      ['gluten-free', '/ˈɡluːtən friː/', 'glütensiz', 'This bakery now prepares fresh gluten-free bread every morning.', 'Bu fırın artık her sabah taze glütensiz ekmek hazırlıyor.', 'adjective'],
      ['baklava', '/ˈbɑːkləvɑː/', 'baklava', 'Turkish baklava is famous around the world for its crispy layers.', 'Türk baklavası çıtır katlarıyla dünya çapında ünlüdür.', 'noun'],
      ['croissant', '/ˈkrwæsɒ̃/', 'kruvasan', 'A warm croissant is a classic breakfast item in France.', 'Sıcak bir kruvasan Fransa’da klasik bir kahvaltılıktır.', 'noun']
    ],
    d: [
      ['A', 'Sude', 'Do you want to grab a bite? Have you ever tried vegan sushi?', 'Bir şeyler atıştırmak ister misin? Hiç vegan suşi denedin mi?'],
      ['B', 'Onur', 'Not yet, but I have already eaten baklava and French croissants.', 'Henüz değil ama baklava ve Fransız kruvasanı yedim bile.'],
      ['A', 'Sude', 'Let us check the discount aisle with our trolley first.', 'Önce alışveriş arabamızla indirim reyonuna bakalım.'],
      ['B', 'Onur', 'Great! We needn’t buy much sugar since we still have plenty at home.', 'Harika! Evde bolca olduğu için çok şeker almamıza gerek yok.']
    ],
    w: [
      'Present Perfect cümlesini "henüz / az önce" anlamına gelen zarfla tamamla.',
      'We have just paid the cashier and got our receipt.',
      'We have ___ paid the cashier and got our receipt.',
      'just',
      'Çok yakın geçmişi belirten Present Perfect zarfı.'
    ],
    s: [
      'Deneyim ve zorunluluk bildirmeyen doğru cümleyi seç.',
      'Choose the grammatically accurate sentence.',
      [
        ['You needn’t worry about dessert; I have already made baklava.', true, '"needn’t + V1" ve Present Perfect "have already + V3" doğrudur.'],
        ['You needn’t to worry about dessert.', false, '"needn’t" sonrasında "to" kullanılmaz.'],
        ['She have already eat sushi yesterday.', false, '"She has" gerekir ve Present Perfect ile "yesterday" kullanılmaz.']
      ],
      'I have visited two continents and tried traditional dishes like baklava and croissant.',
      'İki kıta gezdim ve baklava ile kruvasan gibi geleneksel yemekleri denedim.'
    ]
  }),
  buildUnit({
    g: 10,
    n: 7,
    en: 'LIFE IN NATURE & GLOBAL PROBLEMS',
    cefr: 'B1',
    prog: 'TYMM',
    pre: 'Theme',
    min: 22,
    sum: 'Yenilenebilir enerji kaynakları, küresel çevre sorunları ve Defining Relative Clauses (that/which/who).',
    out: [
      'ENG.10.7.V1: Doğal kaynaklar, iklim değişikliği ve koruma fiillerini doğru bağlamda kullanır.',
      'ENG.10.7.G1: Defining Relative Clauses (that/which/who) ve sonuç bağlacı "so" ile cümle kurar.',
      'ENG.10.7.W4: Bir çevre sorununu neden-sonuç ilişkisiyle çözümleyip öneriler yazar.'
    ],
    gt: 'Defining Relative Clauses & "so"',
    gf: 'Solar energy, which is renewable, lowers greenhouse gases. / We reuse bags so we reduce waste.',
    gn: 'Nesneleri "which/that", insanları "who/that" ile tanımlarız; sonuç bildirirken "so" bağlacını kullanırız.',
    v: [
      ['renewable', '/rɪˈnjuːəbəl/', 'yenilenebilir', 'Solar and wind are renewable energy resources.', 'Güneş ve rüzgâr yenilenebilir enerji kaynaklarıdır.', 'adjective'],
      ['geothermal', '/ˌdʒiːəʊˈθɜːməl/', 'jeotermal', 'Türkiye has rich geothermal energy potential in the west.', 'Türkiye batıda zengin jeotermal enerji potansiyeline sahiptir.', 'adjective'],
      ['deforestation', '/diːˌfɒrɪˈsteɪʃən/', 'ormansızlaşma', 'Deforestation damages biodiversity and increases soil pollution.', 'Ormansızlaşma biyoçeşitliliğe zarar verir ve toprak kirliliğini artırır.', 'noun'],
      ['biodiversity', '/ˌbaɪəʊdaɪˈvɜːsəti/', 'biyoçeşitlilik', 'Protecting wetlands helps preserve local biodiversity.', 'Sulak alanları korumak yerel biyoçeşitliliği muhafaza etmeye yarar.', 'noun'],
      ['carbon footprint', '/ˈkɑːbən ˈfʊtprɪnt/', 'karbon ayak izi', 'Cycling to school helps shrink your carbon footprint.', 'Okula bisikletle gitmek karbon ayak izini küçültmeye yardım eder.', 'noun'],
      ['greenhouse gases', '/ˈɡriːnhaʊs ˈɡæsɪz/', 'sera gazları', 'Renewable power cuts down harmful greenhouse gases.', 'Yenilenebilir enerji zararlı sera gazlarını azaltır.', 'noun']
    ],
    d: [
      ['A', 'Ekin', 'Why is deforestation such a serious global problem?', 'Ormansızlaşma neden bu kadar ciddi bir küresel sorun?'],
      ['B', 'Tarik', 'Because forests absorb carbon dioxide, so losing them harms biodiversity.', 'Çünkü ormanlar karbondioksiti emer, bu yüzden onları kaybetmek biyoçeşitliliğe zarar verir.'],
      ['A', 'Ekin', 'People who care about nature should choose renewable sources.', 'Doğaya önem veren insanlar yenilenebilir kaynakları seçmeli.'],
      ['B', 'Tarik', 'Yes! Solar, wind and geothermal power protect the planet that we share.', 'Evet! Güneş, rüzgâr ve jeotermal enerji paylaştığımız gezegeni korur.']
    ],
    w: [
      'Cansız varlığı tanımlayan ilgi zamirini (relative pronoun) yaz.',
      'Renewable resources which include solar and wind power help our planet.',
      'Renewable resources ___ include solar and wind power help our planet.',
      'which',
      'İnsan dışındaki kavramlar için "which" veya "that" kullanılır.'
    ],
    s: [
      'Doğru ilgi zamirini (who / which / that) kullanan çevre cümlesini seç.',
      'Which sentence uses a defining relative clause accurately?',
      [
        ['Students who reduce consumption help lower our carbon footprint.', true, 'İnsan özneyi tanımlarken "who" doğru kullanılmıştır.'],
        ['Solar panels who save energy are affordable.', false, 'Cansız nesnelerde "who" yerine "which/that" gelir.'],
        ['We reuse bottles who helps nature.', false, 'Nesne tanımında "who" kullanılmaz.']
      ],
      'Solar energy is a renewable resource which reduces greenhouse gases, so we should support it.',
      'Güneş enerjisi sera gazlarını azaltan yenilenebilir bir kaynaktır, bu yüzden onu desteklemeliyiz.'
    ]
  }),
  buildUnit({
    g: 10,
    n: 8,
    en: 'LIFE IN THE UNIVERSE & FUTURE',
    cefr: 'B1',
    prog: 'TYMM',
    pre: 'Theme',
    min: 22,
    sum: 'Samanyolu, gök cisimleri, uzay keşfi görevleri ve Zero / First Conditional koşul cümleleri.',
    out: [
      'ENG.10.8.V1: Astronomi, uzay araçları ve görev fiillerini doğru bağlamda kullanır.',
      'ENG.10.8.G1: Bilimsel gerçeklerde Zero Conditional, olası geleceklerde First Conditional kurar.',
      'ENG.10.8.S3: Gelecekteki uzay kolonileri ve araştırmaları hakkında bilimsel tahminler paylaşır.'
    ],
    gt: 'Zero & First Conditional',
    gf: 'Zero: If a planet orbits a star, it travels in a path. / First: If you train hard, you will become an astronaut.',
    gn: 'Genel bilimsel gerçeklerde her iki taraf Present Simple (Zero); olası gelecek durumlarında "If + Present, will + V1" (First) kullanılır.',
    v: [
      ['Milky Way', '/ˌmɪlki ˈweɪ/', 'Samanyolu', 'Our solar system belongs to the Milky Way galaxy.', 'Güneş sistemimiz Samanyolu galaksisine aittir.', 'noun'],
      ['satellite', '/ˈsætəlaɪt/', 'uydu', 'A weather satellite orbits Earth to collect climate data.', 'Bir hava durumu uydusu iklim verisi toplamak için Dünya yörüngesinde döner.', 'noun'],
      ['asteroid', '/ˈæstərɔɪd/', 'asteroit / göktaşı', 'Telescopes monitor every distant asteroid moving past Mars.', 'Teleskoplar Mars’ın yanından geçen her uzak asteroiti izler.', 'noun'],
      ['comet', '/ˈkɒmɪt/', 'kuyruklu yıldız', 'The bright comet left a glowing tail across the night sky.', 'Parlak kuyruklu yıldız gece gökyüzünde ışıldayan bir iz bıraktı.', 'noun'],
      ['spacewalk', '/ˈspeɪswɔːk/', 'uzay yürüyüşü', 'The astronaut went on a six-hour spacewalk to repair a panel.', 'Astronot bir paneli tamir etmek için altı saatlik uzay yürüyüşüne çıktı.', 'noun'],
      ['launch', '/lɔːntʃ/', 'fırlatmak', 'Engineers will launch the new space shuttle next month.', 'Mühendisler yeni uzay mekiğini gelecek ay fırlatacak.', 'verb']
    ],
    d: [
      ['A', 'Mina', 'What happens if an object enters Earth’s orbit?', 'Bir cisim Dünya’nın yörüngesine girerse ne olur?'],
      ['B', 'Yusuf', 'It revolves around the planet. That is a scientific fact!', 'Gezegenin etrafında döner. Bu bilimsel bir gerçek!'],
      ['A', 'Mina', 'And if they launch the shuttle tomorrow, will the crew do a spacewalk?', 'Peki yarın mekiği fırlatırlarsa ekip uzay yürüyüşü yapacak mı?'],
      ['B', 'Yusuf', 'Yes, they will collect data and monitor a nearby comet with the telescope.', 'Evet, veri toplayacak ve teleskopla yakındaki bir kuyruklu yıldızı izleyecekler.']
    ],
    w: [
      'First Conditional cümlesindeki eksik yardımcı fiili tamamla.',
      'If scientists build a space colony, astronauts will live on Mars.',
      'If scientists build a space colony, astronauts ___ live on Mars.',
      'will',
      'Olası gelecek sonuç kısmında "will" kullanılır.'
    ],
    s: [
      'Zero ve First Conditional arasındaki farkı doğru yansıtan cümleyi bul.',
      'Which sentence is a correct First Conditional prediction?',
      [
        ['If you study astronomy, you will understand how satellites work.', true, '"If + Present Simple, will + V1" yapısı doğru kurulmuştur.'],
        ['If you will study astronomy, you understand satellites.', false, 'If yan cümlesinde "will" kullanılmaz.'],
        ['If astronauts launch tomorrow, they landed safely.', false, 'Zaman uyumu gelecek koşul için hatalıdır.']
      ],
      'If we launch better telescopes, we will discover more comets in the Milky Way.',
      'Daha iyi teleskoplar fırlatırsak Samanyolu’nda daha fazla kuyruklu yıldız keşfedeceğiz.'
    ]
  })
];
