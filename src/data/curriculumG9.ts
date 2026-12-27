import type { CurriculumUnit } from '../types';
import { buildUnit } from './unitHelper';

export const G9_UNITS: CurriculumUnit[] = [
  buildUnit({
    g: 9,
    n: 1,
    en: 'SCHOOL LIFE',
    cefr: 'A2+',
    prog: 'TYMM',
    pre: 'Theme',
    min: 20,
    sum: 'Ülkeler, milletler, diller, başkentler, turistik yerler ve ulusal kutlamalar üzerine tanıtım ve bilgi paylaşımı.',
    out: [
      'ENG.9.1.L2: Ülke, millet, dil ve başkent bilgilerini içeren dinleme metinlerindeki temel ayrıntıları yakalar.',
      'ENG.9.1.G1: Present Simple "to be" ve "can" yapılarını bağlama uygun şekilde kullanır.',
      'ENG.9.1.S3: Kendi ülkesi ve başkentindeki turistik yerleri ve yapılabilecek etkinlikleri tanıtır.'
    ],
    gt: 'To Be (Present) & Modal Can',
    gf: 'Where are you from? I am from Türkiye. / What can tourists visit? They can visit Sultanahmet Square.',
    gn: '"To be" (am/is/are) ülke, millet ve başkentleri tanıtırken; "can" olasılık, imkân ve dil yeteneğini ifade eder.',
    v: [
      ['sightseeing', '/ˈsaɪtˌsiːɪŋ/', 'turistik gezi', 'Tourists love sightseeing along the Bosphorus.', 'Turistler Boğaz boyunca turistik gezi yapmayı sever.', 'noun'],
      ['tourist attraction', '/ˈtʊərɪst əˈtrækʃən/', 'turistik yer', 'Dolmabahçe Palace is a famous tourist attraction.', 'Dolmabahçe Sarayı ünlü bir turistik yerdir.', 'noun'],
      ['ancient ruin', '/ˈeɪnʃənt ˈruːɪn/', 'antik kalıntı', 'We explored an ancient ruin near the Aegean coast.', 'Ege kıyısına yakın bir antik kalıntıyı gezdik.', 'noun'],
      ['palace', '/ˈpælɪs/', 'saray', 'The palace attracts thousands of visitors every week.', 'Saray her hafta binlerce ziyaretçi çeker.', 'noun'],
      ['World Heritage Site', '/wɜːld ˈherɪtɪdʒ saɪt/', 'Dünya Mirası Alanı', 'Ephesus is a UNESCO World Heritage Site in Türkiye.', 'Efes, Türkiye’de bir UNESCO Dünya Mirası Alanıdır.', 'noun'],
      ['fjord', '/fjɔːd/', 'fiyort', 'Norway is famous for its breathtaking fjords.', 'Norveç nefes kesici fiyortlarıyla ünlüdür.', 'noun']
    ],
    d: [
      ['A', 'Yasemin', 'Hi! Let me introduce myself. I am Yasemin from Türkiye. Where are you from?', 'Merhaba! Kendimi tanıtayım. Ben Türkiye’den Yasemin. Sen nerelisin?'],
      ['B', 'Kenji', 'Nice to meet you, Yasemin! I am from Japan, so I can speak Japanese and English.', 'Tanıştığımıza memnun oldum Yasemin! Japonya’danım, Japonca ve İngilizce konuşabiliyorum.'],
      ['A', 'Yasemin', 'Awesome! What is the capital of Japan and what can visitors do there?', 'Harika! Japonya’nın başkenti neresi ve ziyaretçiler orada neler yapabilir?'],
      ['B', 'Kenji', 'The capital is Tokyo. Visitors can see ancient temples, museums and modern towers.', 'Başkent Tokyo. Ziyaretçiler antik tapınakları, müzeleri ve modern kuleleri görebilir.']
    ],
    w: [
      'Örnekteki cümleyi "can" kullanarak tamamla.',
      'Tourists can visit Galata Tower and take a boat trip on the Bosphorus.',
      'Tourists ___ visit Galata Tower and take a boat trip on the Bosphorus.',
      'can',
      'İmkân ve fırsat bildiren yardımcı fiil.'
    ],
    s: [
      'Bir değişim öğrencisi İstanbul’da neler yapabileceğini soruyor.',
      'Which response gives an appropriate suggestion using "can"?',
      [
        ['You can visit Sultanahmet Square and take a Bosphorus boat trip.', true, 'İmkân ve turistik etkinlik önerisi "can" ile doğru kurulmuştur.'],
        ['You are visit Sultanahmet Square yesterday.', false, '"are" fiilinden sonra yalın fiil ve geçmiş zaman zarfı hatalıdır.'],
        ['You can to visiting a palace.', false, '"can" sonrasında "to" ve "-ing" kullanılmaz.']
      ],
      'I am from Türkiye. Tourists can visit ancient ruins and palaces in my country.',
      'Ben Türkiye’denim. Turistler ülkemde antik kalıntıları ve sarayları ziyaret edebilir.'
    ]
  }),
  buildUnit({
    g: 9,
    n: 2,
    en: 'CLASSROOM LIFE',
    cefr: 'A2+',
    prog: 'TYMM',
    pre: 'Theme',
    min: 20,
    sum: 'Sınıf içi arkadaşlıklar, günlük ve ders çalışma rutinleri, alışkanlıklar ve zaman yönetimi ifadeleri.',
    out: [
      'ENG.9.2.V1: Çalışma alışkanlıkları ve günlük rutinlerle ilgili hedef fiil ve deyimleri bağlamda kullanır.',
      'ENG.9.2.G1: Simple Present Tense ile özne-yüklem uyumunu doğru şekilde kurar.',
      'ENG.9.2.W3: Kendi haftalık çalışma rutinini anlatan kısa bir paragraf yazar.'
    ],
    gt: 'Simple Present Tense',
    gf: 'I always take notes in class. / She walks to school and highlights key terms.',
    gn: 'Alışkanlıklar ve düzenli çalışma rutinleri için Geniş Zaman kullanılır. He/she/it öznelerinde fiile -s/-es eklenir.',
    v: [
      ['take notes', '/teɪk nəʊts/', 'not tutmak', 'I take notes carefully during every English lesson.', 'Her İngilizce dersinde dikkatlice not tutarım.', 'verb'],
      ['highlight', '/ˈhaɪlaɪt/', 'vurgulamak / işaretlemek', 'Please highlight the new expressions in your notebook.', 'Lütfen defterindeki yeni ifadeleri işaretle.', 'verb'],
      ['keep up with', '/kiːp ʌp wɪð/', 'ayak uydurmak', 'She reads daily to keep up with the class.', 'Sınıfa ayak uydurmak için her gün okur.', 'verb'],
      ['hit the books', '/hɪt ðə bʊks/', 'sıkı ders çalışmak', 'Exams start next week, so I must hit the books.', 'Sınavlar haftaya başlıyor, bu yüzden sıkı çalışmalıyım.', 'expression'],
      ['learn by heart', '/lɜːn baɪ hɑːt/', 'ezberlemek', 'Actors often learn by heart their long dialogues.', 'Oyuncular uzun diyaloglarını genellikle ezberler.', 'expression'],
      ['call it a day', '/kɔːl ɪt ə deɪ/', 'bugünlük bitirmek', 'We finished three chapters; let us call it a day.', 'Üç bölümü bitirdik; bugünlük bu kadar yeter.', 'expression']
    ],
    d: [
      ['A', 'Emre', 'Do you study every evening after school, Defne?', 'Okuldan sonra her akşam ders çalışır mısın Defne?'],
      ['B', 'Defne', 'Yes, bright and early in the morning too. I take notes and highlight key points.', 'Evet, sabah erkenden de çalışırım. Not tutarım ve önemli noktaları işaretlerim.'],
      ['A', 'Emre', 'How do you keep up with all the new vocabulary?', 'Tüm yeni kelimelere nasıl ayak uyduruyorsun?'],
      ['B', 'Defne', 'I revise them in sentences instead of trying to learn by heart blindly.', 'Onları körü körüne ezberlemek yerine cümle içinde tekrar ediyorum.']
    ],
    w: [
      'Cümleyi "sınıfa ayak uydurmak" anlamındaki fiille tamamla.',
      'Good study habits help you keep up with your lessons easily.',
      'Good study habits help you ___ up with your lessons easily.',
      'keep',
      'İngilizcede "keep up with" kalıbı kullanılır.'
    ],
    s: [
      'Arkadaşına düzenli ders çalışmak için nasıl bir tavsiye verirsin?',
      'Choose the best expression for starting to study hard.',
      [
        ['Exams are coming soon; it is time to hit the books!', true, '"Hit the books" sıkı ders çalışmaya başlamak anlamına gelir.'],
        ['Let us call it a day before we open the notebook.', false, '"Call it a day" çalışmayı sonlandırmak demektir.'],
        ['I forget to take notes every single day.', false, 'Olumlu bir çalışma tavsiyesi değildir.']
      ],
      'I always take notes and highlight key words to keep up with my classes.',
      'Derslerime ayak uydurmak için her zaman not tutar ve anahtar kelimeleri işaretlerim.'
    ]
  }),
  buildUnit({
    g: 9,
    n: 3,
    en: 'PERSONAL LIFE: PHYSICAL APPEARANCE AND PERSONALITY',
    cefr: 'A2+',
    prog: 'TYMM',
    pre: 'Theme',
    min: 20,
    sum: 'Dış görünüş özellikleri, kişilik sıfatları ve "too / enough" derecelendirme yapılarıyla kişi betimleme.',
    out: [
      'ENG.9.3.R3: Dış görünüş ve karakter özelliklerini anlatan metinlerde karşılaştırma ve çıkarım yapar.',
      'ENG.9.3.G1: "too" ve "enough" yapılarını sıfatlarla birlikte doğru konumda kullanır.',
      'ENG.9.3.S4: Bir arkadaşını hem fiziksel hem kişilik özellikleri bakımından akıcı şekilde betimler.'
    ],
    gt: 'Describing People, Too & Enough',
    gf: 'too + adjective (He is too shy.) / adjective + enough (She is brave enough.)',
    gn: '"Too" gereğinden fazla anlamına gelir ve sıfattan önce gelir; "enough" yeterli anlamında sıfattan sonra kullanılır.',
    v: [
      ['well-built', '/ˌwelˈbɪlt/', 'yapılı / atletik', 'My older brother is tall and well-built because he swims.', 'Ağabeyim yüzdüğü için uzun boylu ve yapılıdır.', 'adjective'],
      ['medium-height', '/ˈmiːdiəm haɪt/', 'orta boylu', 'Our new classmate is medium-height with wavy dark hair.', 'Yeni sınıf arkadaşımız dalgalı koyu saçlı ve orta boylu.', 'adjective'],
      ['wavy', '/ˈweɪvi/', 'dalgalı', 'She has long wavy hair and cheerful brown eyes.', 'Uzun dalgalı saçları ve neşeli kahverengi gözleri var.', 'adjective'],
      ['outgoing', '/ˌaʊtˈɡəʊɪŋ/', 'dışa dönük / sosyal', 'Berk is outgoing and makes new friends effortlessly.', 'Berk dışa dönüktür ve kolayca yeni arkadaşlar edinir.', 'adjective'],
      ['generous', '/ˈdʒenərəs/', 'cömert', 'A generous person likes sharing time and ideas with others.', 'Cömert bir insan zamanını ve fikirlerini başkalarıyla paylaşmayı sever.', 'adjective'],
      ['moody', '/ˈmuːdi/', 'değişken ruh halli', 'He gets moody when he skips breakfast before school.', 'Okuldan önce kahvaltıyı atladığında huysuzlaşır.', 'adjective']
    ],
    d: [
      ['A', 'Seda', 'What does your cousin look like?', 'Kuzenin dış görünüş olarak nasıl biri?'],
      ['B', 'Mert', 'He is medium-height and well-built with curly hair and fair skin.', 'Orta boylu, yapılı, kıvırcık saçlı ve açık tenli.'],
      ['A', 'Seda', 'What kind of a person is he?', 'Nasıl bir kişiliğe sahip?'],
      ['B', 'Mert', 'He is brave, cheerful and generous enough to help everyone.', 'Cesur, neşeli ve herkese yardım edecek kadar cömerttir.']
    ],
    w: [
      'Sıfattan sonra gelen ve "yeterince" anlamı veren kelimeyi yaz.',
      'Selin is confident enough to give a presentation in English.',
      'Selin is confident ___ to give a presentation in English.',
      'enough',
      '"confident" sıfatından sonra kullanılır.'
    ],
    s: [
      'Birinin hem kişiliğini sormak hem de olumlu bir yanıt vermek istiyorsun.',
      'Which question asks about someone’s personality?',
      [
        ['What is she like? — She is generous and outgoing.', true, '"What is s/he like?" kişilik özelliklerini sorar.'],
        ['What does she look like? — She is generous.', false, '"What does she look like?" dış görünüşü sorar.'],
        ['What is she liking? — She is tall.', false, 'Dil bilgisi açısından yanlış sorudur.']
      ],
      'My best friend is medium-height with wavy hair, and she is kind and outgoing.',
      'En iyi arkadaşım dalgalı saçlı ve orta boyludur; ayrıca nazik ve dışa dönüktür.'
    ]
  }),
  buildUnit({
    g: 9,
    n: 4,
    en: 'FAMILY LIFE',
    cefr: 'A2+',
    prog: 'TYMM',
    pre: 'Theme',
    min: 20,
    sum: 'Aile bireylerinin meslekleri, çalışma alanları, iş rutinleri ve yer edatları (at / in / on).',
    out: [
      'ENG.9.4.V1: Güncel meslekleri ve iş yerlerini bağlam içinde doğru biçimde ayırt eder.',
      'ENG.9.4.G1: Meslek ve çalışma yerlerini anlatırken "at / in / on" edatlarını doğru kullanır.',
      'ENG.9.4.W4: Aile üyelerinin iş rutinlerini tanıtan açıklayıcı bir metin oluşturur.'
    ],
    gt: 'Jobs, Workplaces & Prepositions (at/in/on)',
    gf: 'What does she do? She is a pharmacist. / She works at a pharmacy / in an IT company.',
    gn: 'İş yerini belirtirken "in a lab / company / studio" ve "at a pharmacy / hospital" kalıpları, genel platformlarda "on" kullanılır.',
    v: [
      ['pharmacist', '/ˈfɑːməsɪst/', 'eczacı', 'My aunt is a pharmacist and works at a busy pharmacy.', 'Teyzem eczacıdır ve yoğun bir eczanede çalışır.', 'noun'],
      ['architect', '/ˈɑːkɪtekt/', 'mimar', 'An architect designs safe and sustainable buildings.', 'Mimar güvenli ve sürdürülebilir binalar tasarlar.', 'noun'],
      ['accountant', '/əˈkaʊntənt/', 'muhasebeci', 'Our neighbour works as an accountant in an accounting firm.', 'Komşumuz bir muhasebe şirketinde muhasebeci olarak çalışır.', 'noun'],
      ['digital marketer', '/ˈdɪdʒɪtəl ˈmɑːkɪtə/', 'dijital pazarlamacı', 'A digital marketer creates campaigns for online brands.', 'Dijital pazarlamacı çevrimiçi markalar için kampanyalar oluşturur.', 'noun'],
      ['content creator', '/ˈkɒntent kriˈeɪtə/', 'içerik üreticisi', 'Her brother is a content creator on a social media platform.', 'Kardeşi bir sosyal medya platformunda içerik üreticisidir.', 'noun'],
      ['counsellor', '/ˈkaʊnsələ/', 'rehber öğretmen / danışman', 'The school counsellor supports students during exam week.', 'Okul danışmanı sınav haftasında öğrencilere destek olur.', 'noun']
    ],
    d: [
      ['A', 'Ozan', 'What are your parents’ jobs, Zeynep?', 'Ailenin meslekleri nedir Zeynep?'],
      ['B', 'Zeynep', 'My mum is an architect at a design firm, and my dad is a pharmacist.', 'Annem bir tasarım firmasında mimar, babam ise eczacı.'],
      ['A', 'Ozan', 'What does your older sister do?', 'Ablan ne iş yapıyor?'],
      ['B', 'Zeynep', 'She is a digital marketer. She sometimes works remotely on a global team.', 'O bir dijital pazarlamacı. Bazen küresel bir ekipte uzaktan çalışıyor.']
    ],
    w: [
      'Cümleyi "eczacı" anlamına gelen meslek adıyla tamamla.',
      'The pharmacist prepares medicine carefully at the pharmacy.',
      'The ___ prepares medicine carefully at the pharmacy.',
      'pharmacist',
      'İlaç hazırlayan ve eczanede çalışan meslek.'
    ],
    s: [
      'Birisinin mesleğini ve çalıştığı yeri sormak için doğru ifade çiftini seç.',
      'Which option correctly describes a workplace with prepositions?',
      [
        ['He works as a scientist in a science lab.', true, 'Laboratuvar gibi kapalı çalışma alanlarında "in" kullanılır.'],
        ['He works as a scientist on a science lab.', false, '"lab" ile "on" edatı kullanılmaz.'],
        ['He do a scientist at pharmacy.', false, 'Fiil ve edat kullanımı hatalıdır.']
      ],
      'My uncle is an architect and he is responsible for designing eco-friendly buildings.',
      'Amcam bir mimardır ve çevre dostu binalar tasarlamaktan sorumludur.'
    ]
  }),
  buildUnit({
    g: 9,
    n: 5,
    en: 'LIFE IN THE HOUSE AND NEIGHBOURHOOD',
    cefr: 'A2+',
    prog: 'TYMM',
    pre: 'Theme',
    min: 20,
    sum: 'Ev türleri, odalar, ev işleri ve Simple Present ile Present Progressive zaman karşılaştırması.',
    out: [
      'ENG.9.5.V1: Konut türleri ve ev içi etkinliklerle ilgili sözcükleri doğru bağlamda kullanır.',
      'ENG.9.5.G1: Sürekli rutinler (Simple Present) ile şu an yapılan işleri (Present Progressive) ayırt eder.',
      'ENG.9.5.S5: Yaşadığı evi ve aile bireylerinin evdeki görevlerini karşılaştırmalı anlatır.'
    ],
    gt: 'Simple Present vs Present Progressive',
    gf: 'We live in a terraced house. / Right now, my brother is tidying up the living room.',
    gn: 'Genel durum ve alışkanlıklarda Geniş Zaman; "now, at the moment" ile anlık eylemlerde Şimdiki Zaman kullanılır.',
    v: [
      ['detached house', '/dɪˈtætʃt haʊs/', 'müstakil ev', 'They moved to a detached house with a sunny garden.', 'Güneşli bahçesi olan müstakil bir eve taşındılar.', 'noun'],
      ['semi-detached', '/ˌsemi dɪˈtætʃt/', 'ikiz ev', 'A semi-detached house shares one wall with its neighbour.', 'İkiz ev komşusuyla tek bir duvarı paylaşır.', 'adjective'],
      ['terraced house', '/ˈterəst haʊs/', 'bitişik nizam ev', 'Many families in London live in a terraced house.', 'Londra’da birçok aile bitişik nizam evde yaşar.', 'noun'],
      ['block of flats', '/blɒk əv flæts/', 'apartman', 'We live on the fourth floor of a modern block of flats.', 'Modern bir apartmanın dördüncü katında yaşıyoruz.', 'noun'],
      ['bungalow', '/ˈbʌŋɡələʊ/', 'tek katlı ev', 'My grandparents prefer a bungalow with no stairs.', 'Büyükannem ve büyükbabam merdivensiz tek katlı bir evi tercih eder.', 'noun'],
      ['spacious', '/ˈspeɪʃəs/', 'geniş / ferah', 'Our new kitchen is bright, stylish and very spacious.', 'Yeni mutfağımız aydınlık, şık ve çok ferah.', 'adjective']
    ],
    d: [
      ['A', 'Lara', 'Make yourself at home! What kind of house do you live in?', 'Kendini evinde hisset! Nasıl bir evde yaşıyorsun?'],
      ['B', 'Tuna', 'We live in a block of flats, but my aunt owns a spacious bungalow.', 'Apartmanda yaşıyoruz ama teyzemin geniş tek katlı bir evi var.'],
      ['A', 'Lara', 'What are you doing at home right now?', 'Şu anda evde ne yapıyorsun?'],
      ['B', 'Tuna', 'I am doing the laundry and setting the table for dinner.', 'Çamaşırları yıkıyorum ve akşam yemeği için masayı kuruyorum.']
    ],
    w: [
      'Şimdiki zamanda "tidy up" fiilini tamamla.',
      'My sister is tidying up her bedroom at the moment.',
      'My sister is ___ up her bedroom at the moment.',
      'tidying',
      '"at the moment" ifadesi -ing takısı gerektirir.'
    ],
    s: [
      'Bir arkadaşın evin tipini ve şu an evde ne yapıldığını soruyor.',
      'Which sentence contrasts routine and present action accurately?',
      [
        ['We usually eat in the kitchen, but we are eating on the terrace now.', true, 'Rutin için Simple Present, anlık eylem için Present Progressive kullanılmıştır.'],
        ['We are usually eat in the kitchen, and we eat on the terrace now.', false, 'Zaman zarfları ve fiil biçimleri uyumsuzdur.'],
        ['We live on a block of flats and clean now.', false, '"in" edatı ve "-ing" biçimi eksiktir.']
      ],
      'I live in a spacious block of flats. Right now, I am helping my family tidy up.',
      'Ferah bir apartmanda yaşıyorum. Şu anda aileme evi toplamakta yardım ediyorum.'
    ]
  }),
  buildUnit({
    g: 9,
    n: 6,
    en: 'LIFE IN THE CITY & COUNTRY',
    cefr: 'A2+',
    prog: 'TYMM',
    pre: 'Theme',
    min: 20,
    sum: 'Yerel ve uluslararası yemek kültürü, yemek festivalleri, tat sıfatları ve Wh- soruları.',
    out: [
      'ENG.9.6.L3: Yemek festivallerini ve tariflerini anlatan konuşmalardan özel bilgileri çıkarır.',
      'ENG.9.6.G1: Wh- sorularını ve "or" seçeneğini şimdiki ve geniş zamanda doğru kullanır.',
      'ENG.9.6.S4: Yerel veya dünya mutfağından bir yemeği içeriğiyle tanıtır.'
    ],
    gt: 'Wh-Questions & Choosing with "or"',
    gf: 'Where is the food festival? / What are they cooking now? / Would you like spicy or savoury food?',
    gn: 'Bilgi almak için Wh- soru kelimeleri (What, Where, How) ve iki seçenek sunmak için "or" bağlacı kullanılır.',
    v: [
      ['lahmacun', '/ˌlɑːmɑːˈdʒuːn/', 'lahmacun', 'Fresh lahmacun with lemon and parsley tastes amazing.', 'Limon ve maydanozlu taze lahmacun harika tadıyor.', 'noun'],
      ['couscous', '/ˈkʊskʊs/', 'kuskus', 'The chef is serving warm couscous with grilled vegetables.', 'Şef ızgara sebzelerle sıcak kuskus servis ediyor.', 'noun'],
      ['shish kebab', '/ʃɪʃ kəˈbæb/', 'şiş kebap', 'Shish kebab is popular at summer street food festivals.', 'Şiş kebap yaz sokak yemeği festivallerinde popülerdir.', 'noun'],
      ['falafel', '/fəˈlɑːfəl/', 'falafel', 'Falafel is a crispy vegetarian dish from the Middle East.', 'Falafel Orta Doğu’ya özgü çıtır bir vejetaryen yemektir.', 'noun'],
      ['savoury', '/ˈseɪvəri/', 'tuzlu / lezzetli', 'Do you prefer sweet desserts or savoury street snacks?', 'Tatlıları mı yoksa tuzlu sokak atıştırmalıklarını mı tercih edersin?', 'adjective'],
      ['vendor', '/ˈvendə/', 'satıcı', 'The vendor at the corner stall makes fresh lemonade.', 'Köşe tezgâhtaki satıcı taze limonata yapıyor.', 'noun']
    ],
    d: [
      ['A', 'Ece', 'What festival is this? Everything smells delicious!', 'Bu hangi festival? Her şey çok lezzetli kokuyor!'],
      ['B', 'Arda', 'It is the International Food Fair. Vendors are cooking dishes from ten countries.', 'Uluslararası Yemek Fuarı. Satıcılar on ülkeden yemekler pişiriyor.'],
      ['A', 'Ece', 'Should we try spicy falafel or savoury shish kebab first?', 'Önce baharatlı falafel mi yoksa tuzlu şiş kebap mı deneyelim?'],
      ['B', 'Arda', 'Let us share both, and then grab a fresh lahmacun from that stall!', 'İkisini de paylaşalım, sonra şu tezgâhtan taze bir lahmacun alalım!']
    ],
    w: [
      'İki yiyecek seçeneğini bağlamak için uygun bağlacı yaz.',
      'Do you want a sweet dessert or a savoury dish?',
      'Do you want a sweet dessert ___ a savoury dish?',
      'or',
      'Seçenek sunarken kullanılan bağlaç.'
    ],
    s: [
      'Yemek festivalindeki bir arkadaşından yemeğin nerede ve nasıl yapıldığını sormak istiyorsun.',
      'Choose the most natural Wh- question about a food stall.',
      [
        ['What ingredients do they use and how do they cook it?', true, 'İçerik ve pişirme yöntemini doğru Wh- sorusuyla sorar.'],
        ['What they using and how cook?', false, 'Yardımcı fiil ve özne eksiktir.'],
        ['Where spicy or sweet food?', false, 'Kurallı bir İngilizce soru değildir.']
      ],
      'I prefer savoury traditional dishes like lahmacun and shish kebab at street fairs.',
      'Sokak fuarlarında lahmacun ve şiş kebap gibi lezzetli geleneksel yemekleri tercih ederim.'
    ]
  }),
  buildUnit({
    g: 9,
    n: 7,
    en: 'LIFE IN THE WORLD & NATURE',
    cefr: 'A2+',
    prog: 'TYMM',
    pre: 'Theme',
    min: 20,
    sum: 'Nesli tükenmekte olan hayvanlar, doğal yaşam alanları, çevre tehditleri ve koruma önerileri.',
    out: [
      'ENG.9.7.V1: Yaban hayatı, habitatlar ve tehditlerle ilgili anahtar kelimeleri bağlamda kullanır.',
      'ENG.9.7.G1: Geçmiş durumlar için "was/were" ve öneri için "should" yapısını etkin kullanır.',
      'ENG.9.7.W6: Nesli tehlikedeki bir türü korumak için somut öneriler sunar.'
    ],
    gt: 'Past "was/were" & Modal "should"',
    gf: 'There were many habitats in the past. / We should stop overhunting and protect rainforests.',
    gn: 'Geçmişteki nüfus ve durumları kıyaslamak için "was/were (there was/were)", koruma tavsiyeleri için "should" kullanılır.',
    v: [
      ['polar bear', '/ˈpəʊlə beə/', 'kutup ayısı', 'The polar bear depends on sea ice to survive.', 'Kutup ayısı hayatta kalmak için deniz buzuna bağımlıdır.', 'noun'],
      ['sea turtle', '/siː ˈtɜːtəl/', 'deniz kaplumbağası', 'Volunteers protect sea turtle nests on southern beaches.', 'Gönüllüler güney plajlarındaki deniz kaplumbağası yuvalarını korur.', 'noun'],
      ['rainforest', '/ˈreɪnfɒrɪst/', 'yağmur ormanı', 'Tropical rainforests are home to chimpanzees and birds.', 'Tropikal yağmur ormanları şempanzelere ve kuşlara ev sahipliği yapar.', 'noun'],
      ['grassland', '/ˈɡrɑːslænd/', 'çayır / otlak', 'Cheetahs run across wide grasslands in Africa.', 'Çitalar Afrika’daki geniş otlaklarda koşar.', 'noun'],
      ['overhunting', '/ˌəʊvəˈhʌntɪŋ/', 'aşırı avlanma', 'Overhunting and overfishing threaten marine and land wildlife.', 'Aşırı avlanma ve aşırı balıkçılık deniz ve kara yaşamını tehdit eder.', 'noun'],
      ['habitat loss', '/ˈhæbɪtæt lɒs/', 'yaşam alanı kaybı', 'Habitat loss puts Asian elephants and whales at serious risk.', 'Yaşam alanı kaybı Asya fillerini ve balinaları ciddi riske atar.', 'noun']
    ],
    d: [
      ['A', 'Deniz', 'How were the habitats of endangered animals fifty years ago?', 'Elli yıl önce nesli tehlikedeki hayvanların yaşam alanları nasıldı?'],
      ['B', 'Kaan', 'They were much cleaner and safer than they are today.', 'Bugün olduklarından çok daha temiz ve güvenliydiler.'],
      ['A', 'Deniz', 'What should we do to prevent habitat loss and overfishing?', 'Yaşam alanı kaybını ve aşırı avlanmayı önlemek için ne yapmalıyız?'],
      ['B', 'Kaan', 'We should reduce pollution and create protected areas. Every little bit helps!', 'Kirliliği azaltmalı ve koruma alanları oluşturmalıyız. Her küçük katkı işe yarar!']
    ],
    w: [
      'Öneri bildiren yardımcı fiille çevre cümlesini tamamla.',
      'We should protect endangered sea turtles and their beaches.',
      'We ___ protect endangered sea turtles and their beaches.',
      'should',
      'Tavsiye ve gereklilik bildiren modal.'
    ],
    s: [
      'Bir doğa koruma kampanyasında hangi cümle "should" ile en etkili öneriyi verir?',
      'Select the best conservation advice.',
      [
        ['We should stop overhunting and keep rainforests safe.', true, 'Yaban hayatını korumaya yönelik net ve doğru bir öneridir.'],
        ['We should cutting down all grasslands.', false, '"should" sonrasında yalın fiil gelir ve anlam olumsuz/yanlıştır.'],
        ['There were polar bears should tomorrow.', false, 'Dil bilgisi açısından hatalıdır.']
      ],
      'In the past there were more rainforests, so we should protect wildlife right now.',
      'Geçmişte daha fazla yağmur ormanı vardı, bu yüzden yaban hayatını hemen şimdi korumalıyız.'
    ]
  }),
  buildUnit({
    g: 9,
    n: 8,
    en: 'LIFE IN THE UNIVERSE AND FUTURE',
    cefr: 'A2+',
    prog: 'TYMM',
    pre: 'Theme',
    min: 20,
    sum: 'Film türleri, bilim kurgu temaları, sanal gerçeklik, uzay maceraları ve Simple Future (will) tahminleri.',
    out: [
      'ENG.9.8.V1: Film türleri ve fütüristik bilim kurgu kavramlarını doğru bağlamda kullanır.',
      'ENG.9.8.G1: Geleceğe dair tahmin ve beklentileri Simple Future (will) ile ifade eder.',
      'ENG.9.8.S4: İzlediği veya hayal ettiği bir bilim kurgu filmini gelecek tahminleriyle yorumlar.'
    ],
    gt: 'Simple Future Tense (will)',
    gf: 'I think robots will help people in the future. / Will humans live on other planets?',
    gn: 'Gelecek hakkındaki tahmin, görüş ve beklentilerde "will / won’t + fiil(yalın)" yapısı kullanılır.',
    v: [
      ['sci-fi', '/ˈsaɪ faɪ/', 'bilim kurgu', 'This sci-fi film explores time travel and distant galaxies.', 'Bu bilim kurgu filmi zaman yolculuğunu ve uzak galaksileri işler.', 'noun'],
      ['documentary', '/ˌdɒkjəˈmentəri/', 'belgesel', 'We watched a fascinating documentary about space exploration.', 'Uzay keşfi hakkında büyüleyici bir belgesel izledik.', 'noun'],
      ['thriller', '/ˈθrɪlə/', 'gerilim filmi', 'The new thriller kept the entire audience guessing until the end.', 'Yeni gerilim filmi tüm seyirciyi sonuna kadar merakta bıraktı.', 'noun'],
      ['virtual reality', '/ˈvɜːtʃuəl riˈæləti/', 'sanal gerçeklik', 'In the future, people will study inside virtual reality worlds.', 'Gelecekte insanlar sanal gerçeklik dünyalarında ders çalışacak.', 'noun'],
      ['space adventure', '/speɪs ədˈventʃə/', 'uzay macerası', 'The director’s latest movie is a thrilling space adventure.', 'Yönetmenin son filmi heyecan verici bir uzay macerasıdır.', 'noun'],
      ['director', '/daɪˈrektə/', 'yönetmen', 'The director used realistic effects for the alien invasion scene.', 'Yönetmen uzaylı istilası sahnesi için gerçekçi efektler kullandı.', 'noun']
    ],
    d: [
      ['A', 'Ege', 'Which film genre is your favourite: thriller or documentary?', 'Hangi film türü favorin: gerilim mi belgesel mi?'],
      ['B', 'Aslı', 'Actually, I am keen on sci-fi. That new space adventure is a breath of fresh air!', 'Aslında bilim kurguya bayılırım. Şu yeni uzay macerası çok ferahlatıcı bir iş!'],
      ['A', 'Ege', 'Do you think people will travel to other planets in the future?', 'Sence insanlar gelecekte başka gezegenlere seyahat edecek mi?'],
      ['B', 'Aslı', 'Yes, scientists will invent faster spacecraft and virtual reality tools.', 'Evet, bilim insanları daha hızlı uzay araçları ve sanal gerçeklik araçları icat edecek.']
    ],
    w: [
      'Gelecek zaman tahmini için eksik yardımcı fiili yaz.',
      'I believe robots will help astronauts during space adventures.',
      'I believe robots ___ help astronauts during space adventures.',
      'will',
      'Tahmin bildiren gelecek zaman eki.'
    ],
    s: [
      'Arkadaşına gelecekte sinema ve teknolojinin nasıl değişeceğini tahmin ederek söyle.',
      'Choose the best future prediction using "will".',
      [
        ['People will experience films inside virtual reality worlds.', true, '"will + yalın fiil" ile doğru bir gelecek tahmini yapılmıştır.'],
        ['People will experiencing films inside virtual reality.', false, '"will" sonrasında "-ing" gelmez.'],
        ['Directors will to invent space cameras.', false, '"will" sonrasında "to" kullanılmaz.']
      ],
      'I love sci-fi films and I think virtual reality will transform how we watch movies.',
      'Bilim kurgu filmlerini severim ve sanal gerçekliğin film izleme şeklimizi değiştireceğini düşünüyorum.'
    ]
  })
];
