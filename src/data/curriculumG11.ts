import type { CurriculumUnit } from '../types';
import { buildUnit } from './unitHelper';

export const G11_UNITS: CurriculumUnit[] = [
  buildUnit({
    g: 11,
    n: 1,
    en: 'FUTURE JOBS',
    cefr: 'B1+',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Geleceğin meslekleri, kariyer planları, randevu alma, öz geçmiş ve niyet mektubu yazımı.',
    out: [
      'E11.1.S1: Gelecek planları ve tahminlerini "will / be going to" ayrımıyla ifade eder.',
      'E11.1.S2: Telefon konuşmasında iş veya toplantı randevusu ayarlar.',
      'E11.1.W1: İş başvurusu için CV ve niyet mektubu (letter of intent) yazar.'
    ],
    gt: 'Will vs Be Going To & Appointments',
    gf: 'I am going to study mechatronics engineering. / I guess I will apply for that job.',
    gn: 'Kesinleşmiş planlarda "be going to", tahminde ve anlık kararda "will" kullanılır. Randevuda "Is five o’clock a good time?" kalıbı kullanılır.',
    v: [
      ['bio-genetic engineering', '/ˌbaɪəʊ dʒəˈnetɪk/', 'biyogenetik mühendisliği', 'She is going to study bio-genetic engineering next autumn.', 'Gelecek sonbahar biyogenetik mühendisliği okuyacak.', 'noun'],
      ['mechatronics', '/ˌmekəˈtrɒnɪks/', 'mekatronik', 'Mechatronics combines mechanics, electronics, and smart software.', 'Mekatronik mekanik, elektronik ve akıllı yazılımı birleştirir.', 'noun'],
      ['entrepreneur', '/ˌɒntrəprəˈnɜː/', 'girişimci', 'Young entrepreneurs build startups that solve everyday problems.', 'Genç girişimciler günlük sorunları çözen girişimler kurar.', 'noun'],
      ['appointment', '/əˈpɔɪntmənt/', 'randevu', 'I am afraid I am busy; let us make an appointment for Tuesday.', 'Korkarım meşgulüm; salı günü için bir randevu ayarlayalım.', 'noun'],
      ['letter of intent', '/ˈletər əv ɪnˈtent/', 'niyet mektubu', 'Attach your CV and a concise letter of intent to the email.', 'E-postaya CV’ni ve özlü bir niyet mektubunu ekle.', 'noun'],
      ['interview', '/ˈɪntəvjuː/', 'mülakat / iş görüşmesi', 'Preparing strong examples helps you succeed in a job interview.', 'Güçlü örnekler hazırlamak iş görüşmesinde başarı sağlar.', 'noun']
    ],
    d: [
      ['A', 'Kadir', 'What are you going to do in your future career?', 'Gelecekteki kariyerinde ne yapacaksın?'],
      ['B', 'Selin', 'I am going to study bio-genetic engineering. I guess it will grow rapidly.', 'Biyogenetik mühendisliği okuyacağım. Hızla büyüyeceğini tahmin ediyorum.'],
      ['A', 'Kadir', 'Is it possible for you to meet me next week about the startup?', 'Girişim hakkında haftaya benimle görüşmen mümkün mü?'],
      ['B', 'Selin', 'I’m afraid I’ll be in a meeting at three, but I am free after nine a.m.', 'Korkarım üçte toplantıda olacağım ama sabah dokuzdan sonra uygunum.']
    ],
    w: [
      'İş başvurusu belgesini tamamla.',
      'Please send your CV and a clear letter of intent before Friday.',
      'Please send your CV and a clear letter of ___ before Friday.',
      'intent',
      'İngilizcede niyet mektubu "letter of intent"tir.'
    ],
    s: [
      'Telefonda randevu saati önermek için en uygun cümleyi seç.',
      'Which phrase politely arranges a meeting time?',
      [
        ['Is five o’clock tomorrow a good time for you?', true, 'Profesyonel ve kibar bir randevu teklifidir.'],
        ['You must meeting me at five.', false, 'Kaba ve dil bilgisi açısından hatalıdır.'],
        ['I going to busy yesterday.', false, 'Zaman ve yapı hatalıdır.']
      ],
      'No wind favours the ship that has no destined port, so I am planning my future career carefully.',
      'Hedefi olmayan gemiye hiçbir rüzgâr yardım etmez, bu yüzden kariyerimi dikkatle planlıyorum.'
    ]
  }),
  buildUnit({
    g: 11,
    n: 2,
    en: 'HOBBIES AND SKILLS',
    cefr: 'B1+',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Hobiler, şimdiki ve geçmiş yetenekler, "good at / keen on", tercih bildirme ve hat sanatı.',
    out: [
      'E11.2.S2: Şimdiki ve geçmiş yetenekler üzerine soru sorup yanıtlar.',
      'E11.2.R1: Metinde yetenek ve ilgi alanlarını ifade eden sözcük gruplarını tespit eder.',
      'E11.2.W1: Kendi ilgi alanlarını ve tercihlerini (would rather) paragraf halinde yazar.'
    ],
    gt: 'Can/Could, Good at / Keen on & Would Rather',
    gf: 'I am keen on Turkish Calligraphy. / I’d rather drive a sports car than a sedan.',
    gn: '"good at / keen on" kalıplarından sonra isim veya V-ing gelir; tercih belirtirken "would rather + V1 + than + V1" kullanılır.',
    v: [
      ['calligraphy', '/kəˈlɪɡrəfi/', 'hat sanatı / kaligrafi', 'She wants to specialise in traditional Turkish calligraphy.', 'Geleneksel Türk hat sanatında uzmanlaşmak istiyor.', 'noun'],
      ['keen on', '/kiːn ɒn/', 'meraklı / hevesli', 'I am keen on helping neighbours and volunteering locally.', 'Komşulara yardım etmeye ve yerel gönüllülüğe çok meraklıyım.', 'adjective'],
      ['gifted', '/ˈɡɪftɪd/', 'yetenekli', 'He is gifted in designing creative mechanical gadgets.', 'Yaratıcı mekanik aletler tasarlamada yeteneklidir.', 'adjective'],
      ['gadget', '/ˈɡædʒɪt/', 'küçük alet / cihaz', 'My cousin is good at fixing broken toys and gadgets.', 'Kuzenim bozuk oyuncak ve cihazları tamir etmekte iyidir.', 'noun'],
      ['specialise', '/ˈspeʃəlaɪz/', 'uzmanlaşmak', 'Artists often practise daily to specialise in a fine art.', 'Sanatçılar güzel bir sanatta uzmanlaşmak için her gün pratik yapar.', 'verb'],
      ['would rather', '/wʊd ˈrɑːðə/', 'tercih etmek', 'I would rather learn chess than watch television all night.', 'Bütün gece televizyon izlemektense satranç öğrenmeyi tercih ederim.', 'expression']
    ],
    d: [
      ['A', 'Halil', 'What skills are you especially good at?', 'Özellikle hangi becerilerde iyisin?'],
      ['B', 'Elif', 'I am good at computer skills and keen on Turkish calligraphy.', 'Bilgisayar becerilerinde iyiyim ve Türk hat sanatına meraklıyım.'],
      ['A', 'Halil', 'Could you write calligraphy when you were in middle school?', 'Ortaokuldayken hat yazısı yazabiliyor muydun?'],
      ['B', 'Elif', 'No, I couldn’t then, but now I’d rather practise art than play games.', 'Hayır, o zaman yapamıyordum ama şimdi oyun oynamaktansa sanat çalışmayı tercih ederim.']
    ],
    w: [
      '"İstekli / meraklı" anlamındaki edatlı kalıbı tamamla.',
      'I am keen on learning traditional calligraphy and chess.',
      'I am keen ___ learning traditional calligraphy and chess.',
      'on',
      'İngilizcede "keen on" edatı kullanılır.'
    ],
    s: [
      '"would rather" ile doğru tercih cümlesini seç.',
      'Choose the accurately formed preference sentence.',
      [
        ['I’d rather spend time with my friends than stay indoors.', true, '"would rather + V1 + than + V1" kuralına uygundur.'],
        ['I’d rather spending time than to stay indoors.', false, '"would rather" sonrasında yalın fiil gelir.'],
        ['I am good in fixing gadgets.', false, 'Doğru edat "good at"tır.']
      ],
      'I am keen on Turkish calligraphy and I’d rather create art than scroll on my phone.',
      'Türk hat sanatına meraklıyım ve telefonda vakit geçirmektense sanat üretmeyi tercih ederim.'
    ]
  }),
  buildUnit({
    g: 11,
    n: 3,
    en: 'HARD TIMES',
    cefr: 'B1+',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Geçmişte yaşanan zor zamanlar, "used to" alışkanlıkları ve Past Simple vs Past Continuous anlatımı.',
    out: [
      'E11.3.L2: Kayıtlı bir anlatıda geçmişte eş zamanlı gerçekleşen olayları ayırt eder.',
      'E11.3.S1: Geçmiş alışkanlıkları ve kişisel bir zorluğu kronolojik olarak anlatır.',
      'E11.3.W1: Eksik bırakılmış kısa bir öyküyü kendi cümleleriyle tamamlar.'
    ],
    gt: 'Used to & Past Simple vs Past Continuous',
    gf: 'People used to use candles. / As I was riding my bike, I saw an old friend.',
    gn: 'Geçmişte sürekli olan alışkanlıklarda "used to", devam eden geçmiş eylemleri anlatırken "as/while + Past Continuous" kullanılır.',
    v: [
      ['candle', '/ˈkændəl/', 'mum', 'Before electricity arrived, families used to light candles.', 'Elektrik gelmeden önce aileler mum yakardı.', 'noun'],
      ['decade', '/ˈdekeɪd/', 'on yıl', 'A couple of decades ago, mobile phones were very rare.', 'Birkaç on yıl önce cep telefonları çok nadirdi.', 'noun'],
      ['challenge', '/ˈtʃælɪndʒ/', 'zorluk / meydan okuma', 'Overcoming a hard challenge teaches patience and resilience.', 'Zor bir engeli aşmak sabır ve dayanıklılık öğretir.', 'noun'],
      ['electricity', '/ɪˌlekˈtrɪsəti/', 'elektrik', 'The village lived without steady electricity during harsh winters.', 'Köy sert kışlarda düzenli elektrik olmadan yaşadı.', 'noun'],
      ['climax', '/ˈklaɪmæks/', 'doruk noktası', 'The story’s climax occurred during the midnight storm.', 'Hikâyenin doruk noktası gece yarısı fırtınasında yaşandı.', 'noun'],
      ['plot', '/plɒt/', 'olay örgüsü', 'The plot kept students interested from start to finish.', 'Olay örgüsü öğrencilerin ilgisini baştan sona canlı tuttu.', 'noun']
    ],
    d: [
      ['A', 'Dede', 'A couple of decades ago, we used to wash clothes by the river.', 'Birkaç on yıl önce kıyafetleri nehir kenarında yıkardık.'],
      ['B', 'Torun', 'Really? Was life harder without electricity?', 'Gerçekten mi? Elektrik olmadan hayat daha mı zordu?'],
      ['A', 'Dede', 'Yes, we used to use candles at night. One day, while I was walking home, a storm began.', 'Evet, geceleri mum kullanırdık. Bir gün eve yürürken fırtına başladı.'],
      ['B', 'Torun', 'That sounds like a tough challenge, Grandpa!', 'Kulağa zorlu bir mücadele gibi geliyor dede!']
    ],
    w: [
      'Aynı anda devam eden eylemi bağlayan bağlacı yaz.',
      'While my brother was riding his bike, he broke his leg.',
      '___ my brother was riding his bike, he broke his leg.',
      'While',
      'Past Continuous öncesinde "While / As" kullanılır.'
    ],
    s: [
      'Zaman bağlacı kullanımında hangi cümle doğrudur?',
      'Choose the correct narrative sentence.',
      [
        ['As I was driving through the mountains, snow started to fall.', true, '"As/While + was/were + V-ing" ile kesen kısa eylem doğrudur.'],
        ['People used to using candles every night.', false, '"used to" sonrasında yalın fiil gelir.'],
        ['When my grandparents are young, there were no phones.', false, 'Geçmiş anlatıda "were" gereklidir.']
      ],
      'When there was no electricity, people used to read by candlelight every evening.',
      'Elektrik yokken insanlar her akşam mum ışığında kitap okurdu.'
    ]
  }),
  buildUnit({
    g: 11,
    n: 4,
    en: 'WHAT A LIFE',
    cefr: 'B1+',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Tarihe yön veren kişilerin biyografileri, Mimar Sinan ve Past Perfect Tense ile olay sıralama.',
    out: [
      'E11.4.L2: Kayıtlı bir biyografideki geçmiş olayları kronolojik sıraya dizer.',
      'E11.4.R1: Ünlü bir bilim insanı veya sanatçının hayat hikâyesindeki sırayı belirler.',
      'E11.4.W1: Türk tarihinden tanınmış bir isim hakkında açıklayıcı biyografi yazar.'
    ],
    gt: 'Past Perfect Tense (before / after / when)',
    gf: 'Before he gained fame, Mimar Sinan had built many masterpieces. / After I had graduated, I moved abroad.',
    gn: 'Geçmişteki iki olaydan daha önce gerçekleşeni "had + V3" (Past Perfect), sonrakini Past Simple ile anlatırız.',
    v: [
      ['masterpiece', '/ˈmɑːstəpiːs/', 'başyapıt', 'Mimar Sinan designed many architectural masterpieces across the empire.', 'Mimar Sinan imparatorluk genelinde birçok mimari başyapıt tasarladı.', 'noun'],
      ['biography', '/baɪˈɒɡrəfi/', 'biyografi / yaşam öyküsü', 'We read a biography of a famous inventor in class.', 'Derste ünlü bir mucidin biyografisini okuduk.', 'noun'],
      ['gain fame', '/ɡeɪn feɪm/', 'ün kazanmak', 'Before she gained fame, she had studied diligently for years.', 'Ün kazanmadan önce yıllarca özenle çalışmıştı.', 'verb'],
      ['timeline', '/ˈtaɪmlaɪn/', 'zaman çizelgesi', 'Draw a clear timeline to order the historic events.', 'Tarihsel olayları sıralamak için net bir zaman çizelgesi çiz.', 'noun'],
      ['experience', '/ɪkˈspɪəriəns/', 'deneyim', 'Travelling abroad gave him valuable life experience.', 'Yurt dışına seyahat etmek ona değerli bir yaşam deneyimi kazandırdı.', 'noun'],
      ['empire', '/ˈempaɪə/', 'imparatorluk', 'He built bridges, libraries, and mosques all around the empire.', 'İmparatorluğun dört bir yanında köprüler, kütüphaneler ve camiler inşa etti.', 'noun']
    ],
    d: [
      ['A', 'Murat', 'Did you finish the biography project on Mimar Sinan?', 'Mimar Sinan biyografi projesini bitirdin mi?'],
      ['B', 'Ayşe', 'Yes! Before he gained fame, he had already designed remarkable bridges.', 'Evet! Ün kazanmadan önce zaten dikkat çekici köprüler tasarlamıştı.'],
      ['A', 'Murat', 'How did you order all the dates so clearly?', 'Tüm tarihleri nasıl bu kadar net sıraladın?'],
      ['B', 'Ayşe', 'I created a timeline using "before", "after", and Past Perfect verbs.', '"before", "after" ve Past Perfect fiilleriyle bir zaman çizelgesi oluşturdum.']
    ],
    w: [
      'Daha önce tamamlanan geçmiş eylemi (had + V3) tamamla.',
      'After I had graduated from high school, I entered university.',
      'After I ___ graduated from high school, I entered university.',
      'had',
      'Past Perfect yardımcı fiili "had"dir.'
    ],
    s: [
      'İki geçmiş olayın sırasını doğru gösteren seçeneği bul.',
      'Which sentence orders two past events properly?',
      [
        ['When I arrived home, she had already cooked dinner.', true, 'Daha önce biten yemek pişirme eylemi Past Perfect ile doğrudur.'],
        ['Before he had gained fame, he built mosques tomorrow.', false, 'Zaman sırası ve zarf hatalıdır.'],
        ['After I graduate, I had entered university last year.', false, 'İki eylem de geçmiş zamanda uyumlu olmalıdır.']
      ],
      'Before Mimar Sinan became world-famous, he had already created astonishing masterpieces.',
      'Mimar Sinan dünyaca ünlü olmadan önce şaşırtıcı başyapıtlar yaratmıştı.'
    ]
  }),
  buildUnit({
    g: 11,
    n: 5,
    en: 'BACK TO THE PAST',
    cefr: 'B1+',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Geçmişe dönük pişmanlıklar, gerçekleşmemiş olasılıklar, Third Conditional ve "I wish / If only".',
    out: [
      'E11.5.L1: Kayıtlı metinlerde geçmişe dair gerçek dışı varsayım ve pişmanlıkları tanır.',
      'E11.5.S1: Geçmiş kararları üzerine pişmanlıklarını "I wish / If only" ile ifade eder.',
      'E11.5.W1: Geçmiş olaylar üzerine kendi düşüncelerini ve keşke’lerini yazar.'
    ],
    gt: 'Third Conditional & I wish / If only (Past)',
    gf: 'If I had studied harder, I would have passed. / I wish I hadn’t missed the bus.',
    gn: 'Geçmişte gerçekleşmemiş varsayımlarda "If + had V3, would have + V3", pişmanlıkta "I wish / If only + had V3" kullanılır.',
    v: [
      ['regret', '/rɪˈɡret/', 'pişmanlık', 'He expressed deep regret for missing his friend’s graduation.', 'Arkadaşının mezuniyetini kaçırdığı için derin pişmanlık duydu.', 'noun'],
      ['unreal', '/ʌnˈrɪəl/', 'gerçek dışı', 'Third conditional sentences describe unreal past situations.', 'Üçüncü tip koşul cümleleri gerçek dışı geçmiş durumları anlatır.', 'adjective'],
      ['if only', '/ɪf ˈəʊnli/', 'keşke', 'If only we had checked the weather before hiking!', 'Keşke yürüyüşe çıkmadan önce hava durumuna baksaydık!', 'expression'],
      ['mistake', '/mɪˈsteɪk/', 'hata', 'Every mistake teaches us a lesson for future choices.', 'Her hata bize gelecekteki seçimler için bir ders öğretir.', 'noun'],
      ['decision', '/dɪˈsɪʒən/', 'karar', 'I wish I had made a calmer decision yesterday.', 'Keşke dün daha sakin bir karar verseydim.', 'noun'],
      ['outcome', '/ˈaʊtkʌm/', 'sonuç', 'If she had left earlier, the outcome would have been better.', 'Daha erken çıksaydı sonuç daha iyi olurdu.', 'noun']
    ],
    d: [
      ['A', 'Cemre', 'You look upset. Did something happen at the exam?', 'Üzgün görünüyorsun. Sınavda bir şey mi oldu?'],
      ['B', 'Eren', 'I wish I had studied harder during the semester!', 'Keşke dönem boyunca daha sıkı çalışsaydım!'],
      ['A', 'Cemre', 'If you had reviewed your notes daily, you would have felt calmer.', 'Notlarını her gün tekrar etseydin daha sakin hissederdin.'],
      ['B', 'Eren', 'You are right. If only I hadn’t left everything until the last night!', 'Haklısın. Keşke her şeyi son geceye bırakmasaydım!']
    ],
    w: [
      'Geçmiş pişmanlık cümlesindeki yardımcı fiili tamamla.',
      'I wish I hadn’t forgotten to call my friend yesterday.',
      'I wish I ___ forgotten to call my friend yesterday.',
      "hadn't",
      'Olumsuz geçmiş pişmanlık için "hadn’t + V3" kullanılır.'
    ],
    s: [
      'Third Conditional yapısını doğru uygulayan seçeneği bul.',
      'Which sentence correctly talks about an unreal past event?',
      [
        ['If I had worked harder, I would have passed easily.', true, '"If + had V3, would have + V3" kuralına tam uygundur.'],
        ['If I worked harder, I would have passed yesterday.', false, 'Third Conditional için ilk kısımda "had worked" gerekir.'],
        ['I wish I didn’t forget my passport last week.', false, 'Geçmiş pişmanlıkta "hadn’t forgotten" kullanılır.']
      ],
      'If only I had listened to the advice, everything would have turned out differently.',
      'Keşke o tavsiyeyi dinleseydim, her şey çok farklı sonuçlanırdı.'
    ]
  }),
  buildUnit({
    g: 11,
    n: 6,
    en: 'OPEN YOUR HEART',
    cefr: 'B1+',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Geçmişe yönelik eleştiri, çıkarım ve tavsiye belirten past modals (should/could/must/might have).',
    out: [
      'E11.6.L1: Konuşmacıların ruh halini ve amacını (eleştiri / çıkarım) bağlamdan çıkarır.',
      'E11.6.S1: Geçmişteki bir davranışı "should have / shouldn’t have" ile yapıcı şekilde eleştirir.',
      'E11.6.W1: Bir olay veya organizasyonu değerlendiren eleştiri mektubu yazar.'
    ],
    gt: 'Past Modals (should/could/must/might have)',
    gf: 'You should have been more patient. / She must have sent it to the wrong address.',
    gn: 'Geçmiş eleştiride "should have + V3", güçlü çıkarımda "must have + V3", olasılıkta "might/could have + V3" kullanılır.',
    v: [
      ['criticism', '/ˈkrɪtɪsɪzəm/', 'eleştiri', 'Constructive criticism helps teams improve future events.', 'Yapıcı eleştiri ekiplerin gelecekteki etkinlikleri geliştirmesine yarar.', 'noun'],
      ['certainty', '/ˈsɜːtənti/', 'kesinlik', 'Past modals express different degrees of certainty about events.', 'Geçmiş modallar olaylara dair farklı kesinlik derecelerini belirtir.', 'noun'],
      ['deduction', '/dɪˈdʌkʃən/', 'çıkarım', 'She must have left early—that is a logical deduction.', 'Erken çıkmış olmalı; bu mantıklı bir çıkarım.', 'noun'],
      ['patient', '/ˈpeɪʃənt/', 'sabırlı', 'You should have been more patient in the heavy traffic.', 'Yoğun trafikte daha sabırlı olmalıydın.', 'adjective'],
      ['inference', '/ˈɪnfərəns/', 'sonuç çıkarma', 'We can make a clear inference from the final clues.', 'Son ipuçlarından net bir çıkarım yapabiliriz.', 'noun'],
      ['reflective', '/rɪˈflektɪv/', 'düşündürücü / içebakışsal', 'Writing a reflective diary clarifies your feelings.', 'Düşündürücü bir günlük yazmak duygularını netleştirir.', 'adjective']
    ],
    d: [
      ['A', 'Nil', 'The letter never arrived at the office.', 'Mektup ofise hiç ulaşmadı.'],
      ['B', 'Ege', 'She must have sent it to the wrong address by mistake.', 'Yanlışlıkla yanlış adrese göndermiş olmalı.'],
      ['A', 'Nil', 'I could have checked the postal code before mailing it.', 'Postalamadan önce posta kodunu kontrol edebilirdim.'],
      ['B', 'Ege', 'Next time we should double-check, and we could have been more patient too.', 'Bir dahaki sefere iki kez kontrol etmeliyiz, ayrıca daha sabırlı da olabilirdik.']
    ],
    w: [
      'Geçmişe yönelik güçlü çıkarım (yapmış olmalı) modülünü tamamla.',
      'He must have forgotten his umbrella because the floor is dry.',
      'He ___ have forgotten his umbrella because the floor is dry.',
      'must',
      'Güçlü geçmiş çıkarımında "must have + V3" kullanılır.'
    ],
    s: [
      'Birine geçmişte daha dikkatli olması gerektiğini kibar bir eleştiriyle söyle.',
      'Which sentence expresses polite past criticism?',
      [
        ['You should have read the instructions more carefully.', true, '"should have + V3" geçmişe dönük yapıcı eleştiridir.'],
        ['You must read yesterday instructions.', false, 'Geçmiş anlam ve zaman biçimi hatalıdır.'],
        ['She might has gone downtown.', false, 'Modal sonrası her zaman "have" (yalın) kullanılır.']
      ],
      'She might have got stuck in traffic, so we should have waited a few more minutes.',
      'Trafikte kalmış olabilir, bu yüzden birkaç dakika daha beklemeliydik.'
    ]
  }),
  buildUnit({
    g: 11,
    n: 7,
    en: 'FACTS ABOUT TURKEY',
    cefr: 'B1+',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Türkiye’nin tarihi ve doğal güzellikleri (Anıtkabir, Pamukkale, Efes, Süleymaniye, Gelibolu) ve Passive Voice.',
    out: [
      'E11.7.L1: Bir anıt veya tarihi alan tanıtımındaki temel bilgileri yakalar.',
      'E11.7.S1: Türkiye’deki tarihi bir mekânı edilgen çatı (Passive Voice) ile sunar.',
      'E11.7.W1: Türkiye’de görülmesi gereken yerleri öneren bir blog yazısı yazar.'
    ],
    gt: 'Passive Voice (Present & Past)',
    gf: 'Anıtkabir is located in Ankara. / Süleymaniye Mosque was designed by Mimar Sinan.',
    gn: 'Eylemi yapandan çok nesne veya eser önemliyse "am/is/are + V3" veya "was/were + V3" edilgen yapısı kullanılır.',
    v: [
      ['monument', '/ˈmɒnjumənt/', 'anıt', 'Anıtkabir is a monumental symbol located in Ankara.', 'Anıtkabir Ankara’da bulunan anıtsal bir simgedir.', 'noun'],
      ['travertine', '/ˈtrævətiːn/', 'traverten', 'Pamukkale is famous for its white travertine terraces.', 'Pamukkale beyaz traverten teraslarıyla ünlüdür.', 'noun'],
      ['landmark', '/ˈlændmɑːk/', 'simge yapı', 'Every city has a historic landmark worth visiting.', 'Her şehrin görülmeye değer tarihi bir simge yapısı vardır.', 'noun'],
      ['locate', '/ləʊˈkeɪt/', 'konumlandırmak', 'The ancient city of Ephesus is located near Selçuk.', 'Antik Efes kenti Selçuk yakınlarında yer alır.', 'verb'],
      ['historic site', '/hɪˈstɒrɪk saɪt/', 'tarihi alan', 'Gallipoli is an unforgettable historic site for every visitor.', 'Gelibolu her ziyaretçi için unutulmaz bir tarihi alandır.', 'noun'],
      ['architectural', '/ˌɑːkɪˈtektʃərəl/', 'mimari', 'Süleymaniye Mosque is celebrated for its architectural harmony.', 'Süleymaniye Camii mimari uyumuyla tanınır.', 'adjective']
    ],
    d: [
      ['A', 'Claire', 'What are the must-see attractions in Türkiye?', 'Türkiye’de mutlaka görülmesi gereken yerler neler?'],
      ['B', 'Yaren', 'Anıtkabir is located in Ankara, and Ephesus was founded centuries ago.', 'Anıtkabir Ankara’dadır ve Efes yüzyıllar önce kurulmuştur.'],
      ['A', 'Claire', 'Who built the Süleymaniye Mosque?', 'Süleymaniye Camii’ni kim yaptı?'],
      ['B', 'Yaren', 'It was designed by Mimar Sinan, the great architect. Pamukkale is also worth seeing!', 'Büyük mimar Mimar Sinan tarafından tasarlandı. Pamukkale de görülmeye değer!']
    ],
    w: [
      'Geçmiş zaman edilgen çatı cümlesini tamamla.',
      'Süleymaniye Mosque was designed by Mimar Sinan.',
      'Süleymaniye Mosque ___ designed by Mimar Sinan.',
      'was',
      'Tekil özne ve geçmiş edilgen çatı.'
    ],
    s: [
      'Bir tarihi eseri tanıtırken Passive Voice kullanan doğru cümleyi seç.',
      'Choose the accurately written passive sentence.',
      [
        ['Several castles in Anatolia were built by the Romans.', true, '"were + V3 + by" edilgen yapısı doğrudur.'],
        ['Several castles were build by the Romans.', false, 'Fiilin 3. hali "built" olmalıdır.'],
        ['Anıtkabir is locate in Ankara.', false, 'Edilgen yapıda "located" kullanılır.']
      ],
      'Pamukkale travertines and Ephesus are visited by millions of travellers every year.',
      'Pamukkale travertenleri ve Efes her yıl milyonlarca gezgin tarafından ziyaret edilir.'
    ]
  }),
  buildUnit({
    g: 11,
    n: 8,
    en: 'SPORTS',
    cefr: 'B1+',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Ekstrem sporlar, Paralimpik Oyunları, spor röportajları ve Reported Speech (Dolaylı Anlatım).',
    out: [
      'E11.8.L1: Ekstrem sporlarla ilgili konuşmalarda özel terimleri tanır.',
      'E11.8.S2: Bir sporcuyla röportaj yapmak için uygun sorular oluşturur.',
      'E11.8.W1: Yapılan spor röportajını dolaylı anlatım kullanarak raporlar.'
    ],
    gt: 'Reported Speech (Statements)',
    gf: 'She says that women can achieve their goals. / He told me he loved cliff diving.',
    gn: 'Başkasının sözlerini aktarırken "say/tell + (that)" yapısı kullanılır; geçmiş aktarımda zaman bir derece geriye kayar.',
    v: [
      ['cliff diving', '/klɪf ˈdaɪvɪŋ/', 'uçurum dalışı', 'Cliff diving is the acrobatic art of diving into deep water.', 'Uçurum dalışı derin suya akrobatik biçimde dalma sanatıdır.', 'noun'],
      ['wingsuit flying', '/ˈwɪŋsuːt ˈflaɪɪŋ/', 'kanatlı tulumla uçuş', 'Wingsuit flying requires specially designed parachute equipment.', 'Kanatlı tulumla uçuş özel tasarlanmış paraşüt ekipmanı gerektirir.', 'noun'],
      ['Paralympic Games', '/ˌpærəˈlɪmpɪk ɡeɪmz/', 'Paralimpik Oyunları', 'The Paralympic Games inspire athletes with incredible courage.', 'Paralimpik Oyunları inanılmaz cesaretiyle sporculara ilham verir.', 'noun'],
      ['agile', '/ˈædʒaɪl/', 'çevik', 'Successful gymnasts are smart, agile, and disciplined.', 'Başarılı jimnastikçiler zeki, çevik ve disiplinlidir.', 'adjective'],
      ['parachute', '/ˈpærəʃuːt/', 'paraşüt', 'Always inspect your parachute carefully before jumping.', 'Atlamadan önce paraşütünü her zaman dikkatle kontrol et.', 'noun'],
      ['extreme sport', '/ɪkˈstriːm spɔːt/', 'ekstrem spor', 'Some teens prefer team games while others enjoy an extreme sport.', 'Bazı gençler takım oyunlarını severken bazıları ekstrem sporlardan hoşlanır.', 'noun']
    ],
    d: [
      ['A', 'Reporter', 'What did the coach say about the young athletes?', 'Antrenör genç sporcular hakkında ne söyledi?'],
      ['B', 'Meltem', 'She said that sports help teens develop confidence and friendship.', 'Sporun gençlerde öz güven ve dostluk geliştirdiğini söyledi.'],
      ['A', 'Reporter', 'Which event fascinated you most?', 'Seni en çok hangi etkinlik etkiledi?'],
      ['B', 'Meltem', 'The Paralympic Games! The athletes were so agile and determined.', 'Paralimpik Oyunları! Sporcular çok çevik ve kararlıydı.']
    ],
    w: [
      'Dolaylı anlatım cümlesinde bağlacı yaz.',
      'The psychologist says that doing sports improves teamwork.',
      'The psychologist says ___ doing sports improves teamwork.',
      'that',
      'Reported Speech cümlesini bağlayan kelime.'
    ],
    s: [
      'Bir sporcunun sözünü doğru şekilde aktaran cümleyi bul.',
      'Choose the accurately reported statement.',
      [
        ['The athlete said that she was training for the Paralympic Games.', true, 'Zaman ve zamir uyumu doğru aktarılmıştır.'],
        ['The athlete told that she is happy.', false, '"tell" fiilinden sonra nesne (me/us) gereklidir.'],
        ['He says me he loves cliff diving.', false, '"say" ile kişi eklenirken "to" gerekir: "says to me".']
      ],
      'Our coach announced that our team will compete in the national finals.',
      'Antrenörümüz takımımızın ulusal finallerde yarışacağını duyurdu.'
    ]
  }),
  buildUnit({
    g: 11,
    n: 9,
    en: 'MY FRIENDS',
    cefr: 'B1+',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Sadık arkadaşlık, memleket tanıtımı ve Relative Clauses (who / where / which) ile betimleme.',
    out: [
      'E11.9.L1: Bir kişi veya olayla ilgili anlatıda belirleyici ayrıntıları sıralar.',
      'E11.9.S1: Tanıdığı bir kişiyi veya mekânı ilgi cümlecikleriyle netleştirir.',
      'E11.9.W2: Memleketini tanıtan bilgilendirici bir kitapçık hazırlar.'
    ],
    gt: 'Relative Clauses (who / where / which)',
    gf: 'True companions are those who keep promises. / The park where we met is peaceful.',
    gn: 'Kişilerde "who", yerlerde "where", nesnelerde "which" kullanılarak cümleler birbirine açıklayıcı şekilde bağlanır.',
    v: [
      ['companion', '/kəmˈpænjən/', 'yoldaş / arkadaş', 'A loyal companion keeps promises and shows respect.', 'Sadık bir arkadaş sözünü tutar ve saygı gösterir.', 'noun'],
      ['easygoing', '/ˌiːziˈɡəʊɪŋ/', 'uyumlu / rahat', 'She is the most easygoing friend in our study group.', 'Çalışma grubumuzdaki en uyumlu arkadaştır.', 'adjective'],
      ['loyal', '/ˈlɔɪəl/', 'sadık', 'Loyal friends stand beside you during both joy and hardship.', 'Sadık arkadaşlar hem sevinçte hem zorlukta yanında durur.', 'adjective'],
      ['hometown', '/ˈhəʊmtaʊn/', 'memleket', 'I prepared a small booklet describing my hometown.', 'Memleketimi anlatan küçük bir kitapçık hazırladım.', 'noun'],
      ['clarification', '/ˌklærɪfɪˈkeɪʃən/', 'açıklık getirme', 'Asking polite questions gives clarification in discussions.', 'Nazik sorular sormak tartışmalarda konuya açıklık getirir.', 'noun'],
      ['respect', '/rɪˈspekt/', 'saygı', 'Strong friendships grow when people always show respect.', 'İnsanlar her zaman saygı gösterdiğinde güçlü dostluklar büyür.', 'noun']
    ],
    d: [
      ['A', 'Deniz', 'Who is the teacher you mentioned yesterday?', 'Dün bahsettiğin öğretmen kimdi?'],
      ['B', 'Sarp', 'Mr Richardson, who teaches physics, helped us with the project.', 'Fizik öğreten Bay Richardson projede bize yardım etti.'],
      ['A', 'Deniz', 'And where did you take that lovely photo?', 'Peki o güzel fotoğrafı nerede çektin?'],
      ['B', 'Sarp', 'At the coastal park where we went on our school picnic.', 'Okul pikniğine gittiğimiz sahil parkında.']
    ],
    w: [
      'Bir yeri tanımlayan ilgi zamirini yaz.',
      'The town where my best friend grew up sits beside a quiet lake.',
      'The town ___ my best friend grew up sits beside a quiet lake.',
      'where',
      'Mekân tanımlarken kullanılan relative adverb.'
    ],
    s: [
      'Bir arkadaşı veya memleketi doğru ilgi zamiriyle tanımlayan cümleyi bul.',
      'Choose the accurately written relative clause.',
      [
        ['True friends are people who keep promises and show respect.', true, 'İnsanlar "who" ile doğru tanımlanmıştır.'],
        ['The café which we met yesterday was cosy.', false, 'Mekânda eylem yapıldığı için "where" gerekir.'],
        ['My hometown, who is sunny, attracts tourists.', false, 'Yerler için "who" kullanılmaz.']
      ],
      'I cherish friends who are loyal, easygoing, and always ready to listen.',
      'Sadık, uyumlu ve her zaman dinlemeye hazır olan arkadaşlarıma değer veririm.'
    ]
  }),
  buildUnit({
    g: 11,
    n: 10,
    en: 'VALUES AND NORMS',
    cefr: 'B1+',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Toplumsal değerler, Nasreddin Hoca, Yunus Emre, Mevlana ve eşli bağlaçlar (both...and, not only...but also, neither...nor).',
    out: [
      'E11.10.L1: Kayıtlı bir metinde değerler ve toplumsal normlarla ilgili ana fikri belirler.',
      'E11.10.S2: Farklı kültürlerdeki ahlaki değerler ve normlar üzerine yorum yapar.',
      'E11.10.W1: Değerlerin toplumdaki etkisini anlatan bir deneme (essay) yazar.'
    ],
    gt: 'Correlative Conjunctions',
    gf: 'not only...but also / both...and / neither...nor',
    gn: 'İki ögeyi birlikte vurgularken "both...and" ve "not only...but also", ikisini de reddederken "neither...nor" kullanılır.',
    v: [
      ['hospitable', '/hɒˈspɪtəbəl/', 'misafirperver', 'Turkish people are known as warm and hospitable hosts.', 'Türk insanı sıcak ve misafirperver ev sahipleri olarak tanınır.', 'adjective'],
      ['humility', '/hjuːˈmɪləti/', 'alçakgönüllülük', 'Humility and empathy help build peaceful communities.', 'Alçakgönüllülük ve empati barışçıl toplumlar kurmaya yardımcı olur.', 'noun'],
      ['equality', '/ɪˈkwɒləti/', 'eşitlik', 'Every individual deserves fairness and equality.', 'Her birey adaleti ve eşitliği hak eder.', 'noun'],
      ['wisdom', '/ˈwɪzdəm/', 'bilgelik', 'Nasreddin Hodja combined gentle humour with timeless wisdom.', 'Nasreddin Hoca ince mizahı zamansız bilgelikle birleştirdi.', 'noun'],
      ['morals', '/ˈmɒrəlz/', 'ahlaki değerler', 'Stories of Yunus Emre celebrate universal morals and love.', 'Yunus Emre’nin sözleri evrensel ahlaki değerleri ve sevgiyi yüceltir.', 'noun'],
      ['tolerance', '/ˈtɒlərəns/', 'hoşgörü', 'Rumi inspired humanity with messages of peace and tolerance.', 'Mevlana barış ve hoşgörü mesajlarıyla insanlığa ilham verdi.', 'noun']
    ],
    d: [
      ['A', 'İrem', 'What do you think about Nasreddin Hodja’s stories?', 'Nasreddin Hoca hikâyeleri hakkında ne düşünüyorsun?'],
      ['B', 'Fatih', 'He is not only a great humorist but also a wise philosopher.', 'O sadece harika bir mizah ustası değil aynı zamanda bilge bir filozoftur.'],
      ['A', 'İrem', 'And Yunus Emre and Rumi shared values of both morals and humanity.', 'Yunus Emre ve Mevlana da hem ahlak hem insanlık değerlerini paylaştı.'],
      ['B', 'Fatih', 'True! Neither men nor women deserve inequality; respect unites us all.', 'Doğru! Ne erkekler ne kadınlar eşitsizliği hak eder; saygı hepimizi birleştirir.']
    ],
    w: [
      'Olumsuz eşli bağlacı tamamla.',
      'Neither men nor women deserve inequality in society.',
      'Neither men ___ women deserve inequality in society.',
      'nor',
      '"neither ... nor" kalıbı birlikte kullanılır.'
    ],
    s: [
      'Eşli bağlaçları doğru eşleştiren cümleyi seç.',
      'Choose the correctly paired correlative conjunction sentence.',
      [
        ['Good company supports both morals and mutual respect.', true, '"both ... and" doğru eşli bağlaç kullanımıdır.'],
        ['Neither patience or kindness should be ignored.', false, '"neither" ile "or" değil "nor" kullanılır.'],
        ['He is not only wise nor generous.', false, '"not only" ile "but also" kullanılır.']
      ],
      'Nasreddin Hodja was not only humorous but also remarkably wise about human values.',
      'Nasreddin Hoca sadece nükteli değil aynı zamanda insani değerler konusunda son derece bilgeydi.'
    ]
  })
];
