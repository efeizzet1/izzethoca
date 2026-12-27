import type { CurriculumUnit } from '../types';
import { buildUnit } from './unitHelper';

export const G12_UNITS: CurriculumUnit[] = [
  buildUnit({
    g: 12,
    n: 1,
    en: 'MUSIC',
    cefr: 'B2',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Müzik türleri, kişisel tercihler, katılma/katılmama (agreeing/disagreeing) ifadeleri ve anket raporu.',
    out: [
      'E12.1.L1: Şarkı ve medya içeriklerindeki gizli anlam ve bilgileri fark eder.',
      'E12.1.S2: Müzik üzerine fikir alışverişinde katılma veya karşı çıkma ifadelerini kullanır.',
      'E12.1.W1: Arkadaşlarının müzik tercihlerini özetleyen bir anket raporu yazar.'
    ],
    gt: 'Agreeing, Disagreeing & Preferences',
    gf: 'I tend to agree with you. / In my opinion, classical music is soothing.',
    gn: 'Görüş bildirirken "In my opinion / According to...", katılırken "I tend to agree", karşı çıkarken "I disagree because..." kullanılır.',
    v: [
      ['preference', '/ˈprefərəns/', 'tercih', 'Our survey compares students’ music preference across grades.', 'Anketimiz sınıflar arasındaki müzik tercihlerini karşılaştırıyor.', 'noun'],
      ['survey', '/ˈsɜːveɪ/', 'anket', 'The majority of students in the survey listen to music daily.', 'Anketteki öğrencilerin çoğunluğu her gün müzik dinliyor.', 'noun'],
      ['majority', '/məˈdʒɒrəti/', 'çoğunluk', 'The majority believe live concerts feel more energetic.', 'Çoğunluk canlı konserlerin daha enerjik hissettirdiğine inanıyor.', 'noun'],
      ['melody', '/ˈmelədi/', 'melodi / ezgi', 'A calm melody helps many learners focus while reading.', 'Sakin bir melodi birçok öğrencinin okurken odaklanmasına yardımcı olur.', 'noun'],
      ['tend to', '/tend tuː/', 'eğiliminde olmak', 'I tend to agree that lyrics reflect cultural emotions.', 'Şarkı sözlerinin kültürel duyguları yansıttığına katılma eğilimindeyim.', 'verb'],
      ['soothing', '/ˈsuːðɪŋ/', 'rahatlatıcı', 'Instrumental jazz has a soothing effect after long exams.', 'Enstrümantal caz uzun sınavlardan sonra rahatlatıcı bir etki yapar.', 'adjective']
    ],
    d: [
      ['A', 'Dilara', 'What do you think about our school music survey results?', 'Okul müzik anketi sonuçları hakkında ne düşünüyorsun?'],
      ['B', 'Mert', 'According to the chart, the majority prefer acoustic and indie songs.', 'Grafiğe göre çoğunluk akustik ve bağımsız şarkıları tercih ediyor.'],
      ['A', 'Dilara', 'I tend to agree with them; soothing melodies help me concentrate.', 'Onlara katılma eğilimindeyim; rahatlatıcı melodiler odaklanmama yardımcı oluyor.'],
      ['B', 'Mert', 'My explanation is similar to yours—music really shapes our mood.', 'Açıklamam seninkine benziyor; müzik gerçekten ruh halimizi şekillendiriyor.']
    ],
    w: [
      'Kibar bir katılma ifadesini tamamla.',
      'I tend to agree with your opinion about live acoustic music.',
      'I tend to ___ with your opinion about live acoustic music.',
      'agree',
      'İngilizcede "agree with" kalıbı kullanılır.'
    ],
    s: [
      'Bir tartışmada fikrini nazikçe destekleyen cümleyi seç.',
      'Which phrase expresses polite agreement?',
      [
        ['I tend to agree with you; my idea is similar to yours.', true, 'Akademik ve kibar bir katılma ifadesidir.'],
        ['You are completely wrong because music bad.', false, 'Kaba ve dil bilgisi açısından yanlıştır.'],
        ['I am agree with the survey.', false, '"agree" fiilinden önce "am" kullanılmaz.']
      ],
      'According to the survey, the majority believe music positively affects study habits.',
      'Ankete göre çoğunluk müziğin ders çalışma alışkanlıklarını olumlu etkilediğine inanıyor.'
    ]
  }),
  buildUnit({
    g: 12,
    n: 2,
    en: 'FRIENDSHIP',
    cefr: 'B2',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Gerçek arkadaşlık nitelikleri, benzerlik/farklılık yapıları ve çıkarım kipleri (must be / can’t be).',
    out: [
      'E12.2.L2: Arkadaşlar arası bir konuşmadan niteliklere dair çıkarımlar yapar.',
      'E12.2.S2: Kişilikleri "as...as, similar to, differ from" yapılarıyla karşılaştırır.',
      'E12.2.W1: İyi bir arkadaşın özelliklerini gerekçelendirerek bir görüş yazısı yazar.'
    ],
    gt: 'Comparisons & Modals of Deduction',
    gf: 'She must be supportive. / He can’t be in his 60s. / They differ in their attitude.',
    gn: 'Güçlü olumlu çıkarımda "must be", olumsuz imkânsızlıkta "can’t be" kullanılır; karşılaştırmada "similar to / differ from" yapıları öne çıkar.',
    v: [
      ['supportive', '/səˈpɔːtɪv/', 'destekleyici', 'A good friend is generous, supportive, and deeply patient.', 'İyi bir arkadaş cömert, destekleyici ve son derece sabırlıdır.', 'adjective'],
      ['attitude', '/ˈætɪtjuːd/', 'tutum / tavır', 'The twins differ in their attitude towards extreme sports.', 'İkizler ekstrem sporlara karşı tutumlarında farklılık gösterir.', 'noun'],
      ['similarity', '/ˌsɪməˈlærəti/', 'benzerlik', 'One similarity between them is their love for volunteering.', 'Aralarındaki bir benzerlik gönüllülüğe duydukları sevgidir.', 'noun'],
      ['have in common', '/hæv ɪn ˈkɒmən/', 'ortak noktası olmak', 'What do you have in common with your closest friend?', 'En yakın arkadaşınla hangi ortak noktaların var?', 'verb'],
      ['deduce', '/dɪˈdjuːs/', 'sonuç çıkarmak', 'From her thoughtful letter, we can deduce she is loyal.', 'Düşünceli mektubundan onun sadık olduğunu çıkarabiliriz.', 'verb'],
      ['reliable', '/rɪˈlaɪəbəl/', 'güvenilir', 'Reliable companions keep your trust in difficult moments.', 'Güvenilir arkadaşlar zor anlarda güvenini korur.', 'adjective']
    ],
    d: [
      ['A', 'Ceren', 'She writes to her childhood friend every single day!', 'Çocukluk arkadaşına her gün yazıyor!'],
      ['B', 'Altan', 'They must be very close and have a lot in common.', 'Çok yakın olmalılar ve pek çok ortak noktaları olmalı.'],
      ['A', 'Ceren', 'How do they differ from each other?', 'Birbirlerinden hangi yönlerden farklılar?'],
      ['B', 'Altan', 'One is outgoing while the other is quiet, yet both are equally supportive.', 'Biri dışa dönük diğeri sessiz ama ikisi de eşit derecede destekleyici.']
    ],
    w: [
      'Güçlü olumsuz çıkarım (olamaz) kalıbını tamamla.',
      'He looks so energetic; he can’t be in his sixties!',
      'He looks so energetic; he ___ be in his sixties!',
      "can't",
      'İmkânsızlık çıkarımında "can’t be" kullanılır.'
    ],
    s: [
      'Benzerlik ve farklılığı doğru ifade eden cümleyi bul.',
      'Choose the accurately written comparison.',
      [
        ['The twins are similar to each other, though they differ in taste.', true, '"similar to" ve "differ in" edatları doğrudur.'],
        ['They are similar from each other.', false, 'Doğru edat "similar to"dur.'],
        ['She mustn’t be in her sixties for deduction.', false, 'Olumsuz çıkarımda "mustn’t" değil "can’t" kullanılır.']
      ],
      'She must be a generous friend because she listens patiently and differs from nobody in respect.',
      'Cömert bir arkadaş olmalı çünkü sabırla dinler ve saygı konusunda kimseyi ayırmaz.'
    ]
  }),
  buildUnit({
    g: 12,
    n: 3,
    en: 'HUMAN RIGHTS',
    cefr: 'B2',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Eşit haklar, çocuk hakları, engelli hakları, ifade özgürlüğü ve çözüm odaklı tartışma.',
    out: [
      'E12.3.L2: Kayıtlı bir metinde insan haklarına dair olumlu ve olumsuz ifadeleri ayırt eder.',
      'E12.3.S1: Dezavantajlı bireylerin haklarını iyileştirmek için öneriler sunar.',
      'E12.3.W2: İnsan hakları sloganları ve çözüm önerileri içeren tartışma yazısı yazar.'
    ],
    gt: 'Opinions, Suggestions & Modal "should"',
    gf: 'Everyone deserves equal rights. / All governments should meet the needs of disabled people.',
    gn: 'Hak savunuculuğunda güçlü gereklilik için "should / must", çözüm sunarken "All children have the right to..." kalıbı kullanılır.',
    v: [
      ['equal rights', '/ˈiːkwəl raɪts/', 'eşit haklar', 'Every citizen deserves equal rights and fair opportunities.', 'Her vatandaş eşit hakları ve adil fırsatları hak eder.', 'noun'],
      ['freedom of expression', '/ˈfriːdəm əv ɪkˈspreʃən/', 'ifade özgürlüğü', 'Freedom of expression is a fundamental human right.', 'İfade özgürlüğü temel bir insan hakkıdır.', 'noun'],
      ['disadvantaged', '/ˌdɪsədˈvɑːntɪdʒd/', 'dezavantajlı', 'Education projects create hope for disadvantaged communities.', 'Eğitim projeleri dezavantajlı topluluklar için umut yaratır.', 'adjective'],
      ['deserve', '/dɪˈzɜːv/', 'hak etmek', 'Every child deserves access to healthcare and quality schooling.', 'Her çocuk sağlık hizmetine ve kaliteli eğitime erişimi hak eder.', 'verb'],
      ['accessible', '/əkˈsesəbəl/', 'erişilebilir', 'Public buildings should be fully accessible for everyone.', 'Kamu binaları herkes için tamamen erişilebilir olmalıdır.', 'adjective'],
      ['slogan', '/ˈsləʊɡən/', 'slogan', 'Students designed inspiring slogans celebrating human dignity.', 'Öğrenciler insan onurunu kutlayan ilham verici sloganlar tasarladı.', 'noun']
    ],
    d: [
      ['A', 'Zehra', 'What slogan did your team choose for Human Rights Day?', 'Ekibiniz İnsan Hakları Günü için hangi sloganı seçti?'],
      ['B', 'Ömer', '"Every child has the right to education, health, and safety."', '"Her çocuğun eğitim, sağlık ve güvenlik hakkı vardır."'],
      ['A', 'Zehra', 'How can schools support disabled students better?', 'Okullar engelli öğrencileri daha iyi nasıl destekleyebilir?'],
      ['B', 'Ömer', 'By making classrooms accessible and ensuring equal opportunities for all.', 'Sınıfları erişilebilir hâle getirerek ve herkes için eşit fırsat sağlayarak.']
    ],
    w: [
      'İnsan hakları bağlamında "hak etmek" anlamındaki fiili yaz.',
      'Everyone deserves equal rights regardless of background.',
      'Everyone ___ equal rights regardless of background.',
      'deserves',
      'Geniş zaman 3. tekil şahıs (-s).'
    ],
    s: [
      'İfade özgürlüğü ve eşitlik üzerine en doğru cümleyi seç.',
      'Which sentence expresses a human rights principle accurately?',
      [
        ['All governments should do their best to protect disabled people’s rights.', true, '"should + V1" ile doğru ve güçlü bir hak önerisi sunulmuştur.'],
        ['Every child have the right to go school.', false, '"Every child" tekildir; "has" ve "to school" gerekir.'],
        ['Freedom expression are basic.', false, '"of" edatı ve tekil fiil "is" eksiktir.']
      ],
      'Everyone deserves equal rights, accessible education, and freedom of expression.',
      'Herkes eşit hakları, erişilebilir eğitimi ve ifade özgürlüğünü hak eder.'
    ]
  }),
  buildUnit({
    g: 12,
    n: 4,
    en: 'COMING SOON',
    cefr: 'B2',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Sanal gerçeklik, sürücüsüz araçlar, biyo-enerji, siber güvenlik ve geleceğe yönelik kesinlik dereceleri.',
    out: [
      'E12.4.L2: Kayıtlı bölümleri sanal ve gerçek dünya kavramlarıyla eşleştirir.',
      'E12.4.S2: Sanal gerçeklik ve siber oyunlar hakkında görüş alışverişi yapar.',
      'E12.4.W1: Hayali bir gelecek şehri ve teknolojilerini betimler.'
    ],
    gt: 'Future Predictions & Degrees of Certainty',
    gf: 'I imagine driverless cars will be common. / Air pollution is going to decrease due to bio-energy.',
    gn: 'Tahminde "I guess/imagine + will", mevcut kanıta dayalı öngörüde "be going to", kesinlikten uzak tahminlerde "may/might" kullanılır.',
    v: [
      ['driverless car', '/ˈdraɪvələs kɑː/', 'sürücüsüz araç', 'I imagine driverless cars will be common on future highways.', 'Sürücüsüz araçların gelecekte otoyollarda yaygın olacağını düşünüyorum.', 'noun'],
      ['bio-energy', '/ˌbaɪəʊ ˈenədʒi/', 'biyo-enerji', 'Bio-energy helps reduce air pollution and carbon footprints.', 'Biyo-enerji hava kirliliğini ve karbon ayak izini azaltmaya yardımcı olur.', 'noun'],
      ['cyber crime', '/ˈsaɪbə kraɪm/', 'siber suç', 'Strong passwords help protect users against cyber crime.', 'Güçlü şifreler kullanıcıları siber suçlara karşı korumaya yardım eder.', 'noun'],
      ['verify', '/ˈverɪfaɪ/', 'doğrulamak', 'Please verify your email address before creating an avatar.', 'Bir avatar oluşturmadan önce lütfen e-posta adresini doğrula.', 'verb'],
      ['high-tech', '/ˌhaɪˈtek/', 'yüksek teknolojili', 'The next century will bring high-tech cities powered by clean energy.', 'Gelecek yüzyıl temiz enerjiyle çalışan yüksek teknolojili şehirler getirecek.', 'adjective'],
      ['avatar', '/ˈævətɑː/', 'avatar / sanal karakter', 'Players customise their avatar inside the virtual reality world.', 'Oyuncular sanal gerçeklik dünyasında avatarlarını özelleştirir.', 'noun']
    ],
    d: [
      ['A', 'Emir', 'What do you think will happen in transport by 2035?', '2035’e kadar ulaşımda sence neler olacak?'],
      ['B', 'Melisa', 'I guess there won’t be petrol-run cars; driverless electric ones will lead.', 'Sanırım benzinli arabalar kalmayacak; sürücüsüz elektrikli araçlar öne çıkacak.'],
      ['A', 'Emir', 'And what about air pollution?', 'Peki hava kirliliği ne olacak?'],
      ['B', 'Melisa', 'It is going to decrease rapidly because of clean bio-energy solutions.', 'Temiz biyo-enerji çözümleri sayesinde hızla azalacak.']
    ],
    w: [
      'Hesap güvenliğini doğrulama anlamına gelen fiili yaz.',
      'Please verify your account before downloading the cyber game.',
      'Please ___ your account before downloading the cyber game.',
      'verify',
      'İngilizcede "doğrulamak" fiili.'
    ],
    s: [
      'Mevcut eğilime dayalı gelecek öngörüsünü doğru kuran cümleyi bul.',
      'Which sentence predicts the future grammatically?',
      [
        ['Air pollution is going to decrease due to bio-energy innovations.', true, 'Kanıta dayalı öngörü "is going to + V1" ile doğrudur.'],
        ['Driverless cars will being common soon.', false, '"will" sonrasında yalın fiil "be" gelir.'],
        ['If people use resources excessively, nature won’t survival.', false, '"won’t" sonrasında fiil "survive" gerekir.']
      ],
      'I imagine driverless cars and bio-energy will build cleaner high-tech cities.',
      'Sürücüsüz araçların ve biyo-enerjinin daha temiz yüksek teknolojili şehirler kuracağını hayal ediyorum.'
    ]
  }),
  buildUnit({
    g: 12,
    n: 5,
    en: 'PSYCHOLOGY',
    cefr: 'B2',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Ruh halleri, stres yönetimi, psikolojik danışmanlık ve öneri kalıpları (suggest, I’d rather, Let’s).',
    out: [
      'E12.5.L2: Konuşmacının ruh halini ve tonunu bağlamdan belirler.',
      'E12.5.S1: Danışman-öğrenci rol yapmasında öneri ve rahatlama teknikleri paylaşır.',
      'E12.5.W1: Kendi ruh halini yaratıcı bir yazıyla betimler.'
    ],
    gt: 'Making Suggestions & Expressing Moods',
    gf: 'I suggest you take a nap. / Let’s take a break. / I’d rather go for a walk.',
    gn: 'Öneride "suggest + subject + V1 / V-ing", "Why don’t you...?", "Let’s..." ve tercihte "I’d rather + V1" kullanılır.',
    v: [
      ['exhausted', '/ɪɡˈzɔːstɪd/', 'tükenmiş / çok yorgun', 'I feel exhausted after studying all afternoon and need a break.', 'Tüm öğleden sonra çalıştıktan sonra tükenmiş hissediyorum ve molaya ihtiyacım var.', 'adjective'],
      ['concentrate', '/ˈkɒnsəntreɪt/', 'odaklanmak', 'A short walk helps clear my mind so I can concentrate better.', 'Kısa bir yürüyüş zihnimi boşaltarak daha iyi odaklanmamı sağlar.', 'verb'],
      ['suggest', '/səˈdʒest/', 'önermek', 'I suggest taking five deep breaths when you feel stressed.', 'Stresli hissettiğinde beş derin nefes almanı öneririm.', 'verb'],
      ['relaxation', '/ˌriːlækˈseɪʃən/', 'gevşeme / rahatlama', 'Relaxation techniques lower tension during busy weeks.', 'Rahatlama teknikleri yoğun haftalarda gerginliği azaltır.', 'noun'],
      ['mood', '/muːd/', 'ruh hali', 'Calm music can quickly turn a negative mood positive.', 'Sakin müzik olumsuz bir ruh halini hızla olumluya çevirebilir.', 'noun'],
      ['counselling', '/ˈkaʊnsəlɪŋ/', 'danışmanlık', 'School counselling offers practical guidance for exam pressure.', 'Okul danışmanlığı sınav baskısı için pratik rehberlik sunar.', 'noun']
    ],
    d: [
      ['A', 'Student', 'I feel exhausted and I can’t concentrate on my essays.', 'Tükenmiş hissediyorum ve kompozisyonlarıma odaklanamıyorum.'],
      ['B', 'Counsellor', 'Let’s take a short break. I suggest you breathe deeply and go for a walk.', 'Kısa bir mola verelim. Derin nefes alıp yürüyüşe çıkmanı öneririm.'],
      ['A', 'Student', 'Actually, I’d rather join a music club to clear my mind after school.', 'Aslında okuldan sonra zihnimi boşaltmak için müzik kulübüne katılmayı tercih ederim.'],
      ['B', 'Counsellor', 'Wonderful idea! Healthy routines keep your mood balanced.', 'Harika bir fikir! Sağlıklı rutinler ruh halini dengeli tutar.']
    ],
    w: [
      'Öneri bildiren fiili doğru biçimiyle tamamla.',
      'I suggest that you take a short nap before revising.',
      'I ___ that you take a short nap before revising.',
      'suggest',
      '"Önermek" anlamına gelen ana fiil.'
    ],
    s: [
      'Olumsuz bir ruh halini iyileştirmek için en doğru öneri cümlesini seç.',
      'Which suggestion is grammatically accurate?',
      [
        ['I suggest taking a break, or why don’t you join a music club?', true, '"suggest + V-ing" ve "why don’t you + V1" doğru öneri kalıplarıdır.'],
        ['I suggest you to taking a nap.', false, '"suggest" sonrasında "to V-ing" kullanılmaz.'],
        ['Let’s taking deep breaths now.', false, '"Let’s" sonrasında yalın fiil kullanılır.']
      ],
      'When I feel exhausted, I close my eyes, breathe deeply, and go for a quiet walk.',
      'Tükenmiş hissettiğimde gözlerimi kapatır, derin nefes alır ve sakin bir yürüyüşe çıkarım.'
    ]
  }),
  buildUnit({
    g: 12,
    n: 6,
    en: 'FAVORS',
    cefr: 'B2',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Kibar ricalar, yardım isteme/reddetme (Would you mind...?), hayır kurumları ve burs başvuruları.',
    out: [
      'E12.6.S1: İstekleri kabul ve reddederken resmi/samimi dil ayrımını doğru yapar.',
      'E12.6.R1: Bir yardım vakfı veya kuruluş hakkında özel bilgileri metinden tarar.',
      'E12.6.W2: Bir kuruluşa burs (scholarship) başvuru mektubu yazar.'
    ],
    gt: 'Polite Requests (Would you mind...?)',
    gf: 'Would you mind lending me your notes? / Do you mind if I open the window?',
    gn: '"Would you mind + V-ing?" ve "Do you mind if + I + V1?" çok kibar rica kalıplarıdır. "I was wondering if..." resmi talep oluşturur.',
    v: [
      ['scholarship', '/ˈskɒləʃɪp/', 'burs', 'She wrote an impressive application letter for a university scholarship.', 'Üniversite bursu için etkileyici bir başvuru mektubu yazdı.', 'noun'],
      ['charity', '/ˈtʃærəti/', 'hayır kurumu', 'The charity invites volunteers to support local youth programmes.', 'Hayır kurumu gönüllüleri yerel gençlik programlarına destek olmaya davet eder.', 'noun'],
      ['formal', '/ˈfɔːməl/', 'resmi', 'Scholarship letters always require a respectful formal register.', 'Burs mektupları her zaman saygılı ve resmi bir üslup gerektirir.', 'adjective'],
      ['would you mind', '/wʊd juː maɪnd/', 'sakıncası var mı', 'Would you mind turning on the air conditioner for a moment?', 'Kısa süreliğine klimayı açmanın sakıncası var mı?', 'expression'],
      ['decline', '/dɪˈklaɪn/', 'nazikçe reddetmek', 'Always offer a polite reason when you decline a favour.', 'Bir ricayı reddederken her zaman nazik bir sebep sun.', 'verb'],
      ['lend', '/lend/', 'ödünç vermek', 'Could you lend me your laptop for the charity presentation?', 'Hayır kurumu sunumu için dizüstü bilgisayarını ödünç verebilir misin?', 'verb']
    ],
    d: [
      ['A', 'Ece', 'Would you mind lending me your notes for today’s seminar?', 'Bugünkü seminer için notlarını ödünç vermenin sakıncası var mı?'],
      ['B', 'Tarik', 'Not at all! Help yourself.', 'Hiç sakıncası yok! Buyur al.'],
      ['A', 'Ece', 'And do you mind if I ask you to check my scholarship letter?', 'Peki burs mektubumu kontrol etmeni istesem sakıncası olur mu?'],
      ['B', 'Tarik', 'I would be glad to help! Formal wording makes a strong impression.', 'Yardımcı olmaktan memnuniyet duyarım! Resmi ifade güçlü bir izlenim bırakır.']
    ],
    w: [
      'Kibar rica kalıbından sonra gelen fiili "-ing" ile tamamla.',
      'Would you mind lending me your bike this afternoon?',
      'Would you mind ___ me your bike this afternoon?',
      'lending',
      '"Would you mind" sonrasında fiil -ing alır.'
    ],
    s: [
      'Bir ricanın en kibar ve doğru yapısını seç.',
      'Choose the accurately formed polite request.',
      [
        ['Do you mind if I borrow your pen for the form?', true, '"Do you mind if + I + V1" kibar ve doğru bir sorudur.'],
        ['Would you mind to lend me your phone?', false, '"Would you mind" sonrası "-ing" gerektirir.'],
        ['I wondering if you help me.', false, '"I was wondering if you could..." yapısı kullanılır.']
      ],
      'I was wondering if you could write a reference for my scholarship application.',
      'Burs başvurum için bir referans yazıp yazamayacağınızı merak ediyordum.'
    ]
  }),
  buildUnit({
    g: 12,
    n: 7,
    en: 'NEWS STORIES',
    cefr: 'B2',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Haber metinleri, sırasal geçmiş olaylar, bağlaçlar (meanwhile, following) ve Past Perfect + Past Simple.',
    out: [
      'E12.7.L1: Kayıtlı bir haber anlatısında olayların sırasını doğru listeler.',
      'E12.7.R2: Karışık verilmiş bir haber hikâyesinin olaylarını doğru sıraya koyar.',
      'E12.7.W2: Sıralama bağlaçlarını kullanarak özgün bir haber metni yazar.'
    ],
    gt: 'Sequential Past Events & Past Perfect',
    gf: 'By the time he turned forty, he had published twenty novels. / Meanwhile, rescuers arrived.',
    gn: 'Daha önce gerçekleşen olayı "had + V3" ile vurgularız; eş zamanlı veya ardışık haber akışını "meanwhile, following this event, after" ile bağlarız.',
    v: [
      ['headline', '/ˈhedlaɪn/', 'haber başlığı', 'The bold headline caught every reader’s attention immediately.', 'Kalın haber başlığı her okuyucunun dikkatini hemen çekti.', 'noun'],
      ['meanwhile', '/ˈmiːnwaɪl/', 'bu arada / o sırada', 'Rescuers reached the roof; meanwhile, neighbours called for help.', 'Kurtarma ekipleri çatıya ulaştı; bu arada komşular yardım çağırdı.', 'adverb'],
      ['without a scratch', '/wɪˈðaʊt ə skrætʃ/', 'yara almadan', 'Fortunately, the driver survived the accident without a scratch.', 'Neyse ki sürücü kazadan hiç yara almadan kurtuldu.', 'expression'],
      ['narrate', '/nəˈreɪt/', 'anlatmak / nakletmek', 'Reporters narrate sequential events clearly and accurately.', 'Muhabirler ardışık olayları açık ve doğru şekilde anlatır.', 'verb'],
      ['paraphrase', '/ˈpærəfreɪz/', 'kendi sözleriyle yeniden yazmak', 'Learn to paraphrase news reports without changing key facts.', 'Haber raporlarını temel gerçekleri değiştirmeden kendi sözlerinle yazmayı öğren.', 'verb'],
      ['following', '/ˈfɒləʊɪŋ/', 'ardından / sonrasında', 'Following this event, the city upgraded its safety lights.', 'Bu olayın ardından şehir güvenlik ışıklarını yeniledi.', 'preposition']
    ],
    d: [
      ['A', 'Reporter', 'What happened in the bridge news story this morning?', 'Bu sabahki köprü haberinde ne oldu?'],
      ['B', 'Witness', 'Before the storm hit, firefighters had already closed the road.', 'Fırtına vurmadan önce itfaiyeciler yolu zaten kapatmıştı.'],
      ['A', 'Reporter', 'Did anyone get injured?', 'Yaralanan oldu mu?'],
      ['B', 'Witness', 'Fortunately, everyone reached safety without a scratch.', 'Neyse ki herkes tek bir çizik bile almadan güvenliğe ulaştı.']
    ],
    w: [
      '"Bu arada / o esnada" anlamına gelen haber bağlacını yaz.',
      'The reporter interviewed the witness; meanwhile, the camera crew filmed.',
      'The reporter interviewed the witness; ___, the camera crew filmed.',
      'meanwhile',
      'Eş zamanlı geçiş sağlayan zarf.'
    ],
    s: [
      'Haber akışında geçmiş zaman uyumunu doğru kullanan cümleyi bul.',
      'Choose the accurately sequenced news sentence.',
      [
        ['When the award arrived, the author had already published twenty novels.', true, 'Daha önce tamamlanan eylem Past Perfect ile doğrudur.'],
        ['When the award had arrived, she publishes novels.', false, 'Zamanlar tutarsızdır.'],
        ['Following event, survived without scratch.', false, 'Özne ve tanımlık eksiktir.']
      ],
      'Before the emergency crew arrived, volunteers had already guided everyone out safely.',
      'Acil durum ekibi gelmeden önce gönüllüler herkesi güvenle dışarı çıkarmıştı.'
    ]
  }),
  buildUnit({
    g: 12,
    n: 8,
    en: 'ALTERNATIVE ENERGY',
    cefr: 'B2',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Aşırı enerji tüketimi, sorun bildirme, kibar şikâyet ve alternatif enerji çözüm önerileri.',
    out: [
      'E12.8.L1: Aşırı enerji tüketiminin çözüm önerilerini dinleme metninden not eder.',
      'E12.8.S1: Enerji ve çevre sorunları üzerine kibar şikâyet ve çözümler ifade eder.',
      'E12.8.W1: Yerel bir yönetime çözüm öneren resmi şikâyet/öneri e-postası yazar.'
    ],
    gt: 'Describing Problems & Offering Solutions',
    gf: 'In order to solve this problem, we must... / Another way of looking at this is...',
    gn: 'Sorun belirtirken "Sorry to bother you, but there’s a problem that requires an urgent solution.", çözümde "In order to solve..." kalıpları kullanılır.',
    v: [
      ['alternative energy', '/ɔːlˈtɜːnətɪv ˈenədʒi/', 'alternatif enerji', 'Investing in alternative energy lowers long-term pollution.', 'Alternatif enerjiye yatırım yapmak uzun vadeli kirliliği azaltır.', 'noun'],
      ['excessive', '/ɪkˈsesɪv/', 'aşırı', 'Excessive energy consumption strains both grids and ecosystems.', 'Aşırı enerji tüketimi hem şebekeleri hem ekosistemleri zorlar.', 'adjective'],
      ['urgent', '/ˈɜːdʒənt/', 'acil', 'Plastic waste in rivers requires an urgent solution.', 'Nehirlerdeki plastik atıklar acil bir çözüm gerektirir.', 'adjective'],
      ['solar panel', '/ˈsəʊlə ˈpænəl/', 'güneş paneli', 'Installing a solar panel cuts household electricity bills.', 'Güneş paneli kurmak ev elektrik faturalarını düşürür.', 'noun'],
      ['complaint', '/kəmˈpleɪnt/', 'şikâyet', 'Citizens sent a formal complaint regarding wasted street lighting.', 'Vatandaşlar boşa yanan sokak lambaları için resmi bir şikâyet gönderdi.', 'noun'],
      ['solution', '/səˈluːʃən/', 'çözüm', 'Another way of looking at this problem is upgrading insulation.', 'Bu soruna bakmanın başka bir yolu yalıtımı geliştirmektir.', 'noun']
    ],
    d: [
      ['A', 'Derya', 'Sorry to bother you, but the hall lights stay on all night.', 'Rahatsız ettiğim için özür dilerim ama koridor ışıkları bütün gece açık kalıyor.'],
      ['B', 'Manager', 'Thank you for telling me—that requires an urgent solution.', 'Söylediğin için teşekkür ederim; bu acil bir çözüm gerektiriyor.'],
      ['A', 'Derya', 'In order to solve this, we should install motion sensors and solar panels.', 'Bunu çözmek için hareket sensörleri ve güneş panelleri kurmalıyız.'],
      ['B', 'Manager', 'Don’t get me wrong, I completely support switching to alternative energy!', 'Beni yanlış anlama, alternatif enerjiye geçmeyi tamamen destekliyorum!']
    ],
    w: [
      'Çözüm kalıbındaki eksik kelimeyi yaz.',
      'In order to solve this problem, we must reduce excessive use.',
      'In ___ to solve this problem, we must reduce excessive use.',
      'order',
      'Amaç bildiren "in order to" kalıbı.'
    ],
    s: [
      'Bir sorunu dile getirip çözüm öneren en profesyonel ifadeyi seç.',
      'Choose the most effective problem-solution sentence.',
      [
        ['The solution to this problem is investing in clean alternative energy.', true, 'Akademik ve açık bir çözüm cümlesidir.'],
        ['In order solve this problem must energy.', false, '"to" ve özne eksiktir.'],
        ['Sorry bother you urgent energy.', false, 'Dil bilgisi açısından eksiktir.']
      ],
      'In order to reduce excessive consumption, our school should switch to solar energy.',
      'Aşırı tüketimi azaltmak için okulumuz güneş enerjisine geçmelidir.'
    ]
  }),
  buildUnit({
    g: 12,
    n: 9,
    en: 'TECHNOLOGY',
    cefr: 'B2',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Akıllı cihazlar, garanti ve teknik destek işlemleri ile Ettirgen Yapılar (Causatives: have/get/make/let).',
    out: [
      'E12.9.L1: Yapılması gereken teknik işlemleri dinleme metninde belirler.',
      'E12.9.S2: Teknolojinin sosyal yaşama etkisi üzerine bir röportaj yapar.',
      'E12.9.W2: Teknoloji üzerine lehte ve aleyhte (for and against) bir deneme yazar.'
    ],
    gt: 'Causatives (have/get sth done, make/let sb do)',
    gf: 'I’ll have the computer formatted. / She wants her phone fixed. / They don’t let us use phones in class.',
    gn: 'Bir işi başkasına yaptırırken "have/get + nesne + V3", izin verirken "let + kişi + V1", zorlarken "make + kişi + V1" kullanılır.',
    v: [
      ['warranty', '/ˈwɒrənti/', 'garanti', 'Could you please get the warranty approved at the desk?', 'Lütfen garantiyi danışmada onaylatabilir misiniz?', 'noun'],
      ['format', '/ˈfɔːmæt/', 'biçimlendirmek / format atmak', 'I need to have my laptop formatted after the update failed.', 'Güncelleme başarısız olduktan sonra bilgisayarıma format attırmam gerekiyor.', 'verb'],
      ['device', '/dɪˈvaɪs/', 'cihaz', 'Keep every smart device updated for better security.', 'Daha iyi güvenlik için her akıllı cihazı güncel tutun.', 'noun'],
      ['research', '/rɪˈsɜːtʃ/', 'araştırma', 'The teacher made the class do online research on AI ethics.', 'Öğretmen sınıfa yapay zekâ etiği üzerine çevrimiçi araştırma yaptırdı.', 'noun'],
      ['approval', '/əˈpruːvəl/', 'onay', 'We are waiting for official approval to replace the battery.', 'Bataryayı değiştirmek için resmi onay bekliyoruz.', 'noun'],
      ['for and against', '/fɔːr ənd əˈɡenst/', 'lehte ve aleyhte', 'We wrote a for and against essay on smart phones in schools.', 'Okullarda akıllı telefonlar üzerine lehte ve aleyhte bir deneme yazdık.', 'expression']
    ],
    d: [
      ['A', 'Customer', 'My phone screen cracked. Can I get it fixed under warranty?', 'Telefon ekranım çatladı. Garanti kapsamında tamir ettirebilir miyim?'],
      ['B', 'Technician', 'Sure! First we will get the warranty approved, then fix it today.', 'Elbette! Önce garantiyi onaylatır, sonra bugün tamir ederiz.'],
      ['A', 'Customer', 'Also, my teacher made us do research with an educational app.', 'Ayrıca öğretmenimiz bize bir eğitim uygulamasıyla araştırma yaptırdı.'],
      ['B', 'Technician', 'We won’t let any of your files disappear—we’ll back everything up.', 'Hiçbir dosyanızın kaybolmasına izin vermeyeceğiz; her şeyi yedekleyeceğiz.']
    ],
    w: [
      'Ettirgen yapıda (have + sth + V3) eksik fiil formunu tamamla.',
      'I will have the warranty approved before tomorrow morning.',
      'I will have the warranty ___ before tomorrow morning.',
      'approved',
      'Edilgen ettirgen yapıda fiilin 3. hali kullanılır.'
    ],
    s: [
      'Ettirgen yapıları (have/get/make/let) doğru kullanan cümleyi bul.',
      'Choose the accurately formed causative sentence.',
      [
        ['The teacher doesn’t let students use their phones during exams.', true, '"let + kişi + yalın fiil" doğru ettirgen kullanımdır.'],
        ['The teacher made the class to do online research.', false, '"make" etken yapısında "to" kullanılmaz.'],
        ['She wants her smart phone fixing.', false, 'Nesne + V3 kuralı gereği "fixed" olmalıdır.']
      ],
      'I’ll get the computer formatted and have the warranty approved at the service centre.',
      'Bilgisayara format attıracağım ve servis merkezinde garantiyi onaylatacağım.'
    ]
  }),
  buildUnit({
    g: 12,
    n: 10,
    en: 'MANNERS',
    cefr: 'B2',
    prog: 'MEB 2018',
    pre: 'Theme',
    min: 22,
    sum: 'Görgü kuralları, kültürel nezaket, özür dileme ifadeleri ve "I wish / If only" ile dilek/pişmanlık.',
    out: [
      'E12.10.L1: Kayıtlı konuşmada dilek, pişmanlık ve özür ifadelerini belirler.',
      'E12.10.S2: Farklı kültürlerdeki görgü kurallarını karşılaştırarak tartışır.',
      'E12.10.W1: Bir özür notu, dilek veya kişisel mektup yazar.'
    ],
    gt: 'Apologizing & Wishes / Regrets',
    gf: 'Please accept my apology for... / I wish you wouldn’t check your phone at dinner.',
    gn: 'Başkasının rahatsız edici alışkanlığından yakınırken "I wish + would", geçmiş pişmanlıkta "I wish + had V3" kullanılır.',
    v: [
      ['apology', '/əˈpɒlədʒi/', 'özür', 'Please accept my sincere apology for arriving late yesterday.', 'Dün geç geldiğim için lütfen içten özrümü kabul et.', 'noun'],
      ['intention', '/ɪnˈtenʃən/', 'niyet', 'It was not my intention to interrupt your presentation.', 'Sunumunu bölmek niyetim değildi.', 'noun'],
      ['manners', '/ˈmænəz/', 'görgü kuralları', 'Good table manners reflect respect across every culture.', 'İyi sofra görgü kuralları her kültürde saygıyı yansıtır.', 'noun'],
      ['courtesy', '/ˈkɜːtəsi/', 'nezaket', 'Speaking politely is a universal sign of courtesy.', 'Nazikçe konuşmak evrensel bir nezaket göstergesidir.', 'noun'],
      ['terribly sorry', '/ˈterəbli ˈsɒri/', 'çok üzgün', 'I am terribly sorry about forgetting to reply to your note.', 'Notuna yanıt vermeyi unuttuğum için çok üzgünüm.', 'expression'],
      ['misunderstand', '/ˌmɪsʌndəˈstænd/', 'yanlış anlamak', 'I didn’t mean to hurt you; please don’t misunderstand.', 'Seni incitmek istemedim; lütfen yanlış anlama.', 'verb']
    ],
    d: [
      ['A', 'Emre', 'Please accept my apology for yesterday. It was not my intention to be rude.', 'Dün için lütfen özrümü kabul et. Kaba olmak niyetim değildi.'],
      ['B', 'Eda', 'Thank you for saying that. I really appreciate your courtesy.', 'Bunu söylediğin için teşekkür ederim. Nezaketini gerçekten takdir ediyorum.'],
      ['A', 'Emre', 'I shouldn’t have spoken so hastily during the meeting.', 'Toplantı sırasında bu kadar aceleci konuşmamalıydım.'],
      ['B', 'Eda', 'It is forgotten! I just wish everyone listened with such manners.', 'Unutuldu gitti! Keşke herkes böyle görgü kurallarıyla dinlese.']
    ],
    w: [
      'Resmi özür ifadesindeki eksik kelimeyi tamamla.',
      'Please accept my apology for interrupting your speech.',
      'Please ___ my apology for interrupting your speech.',
      'accept',
      'Kalıp ifade: "accept my apology".'
    ],
    s: [
      'Hem özür hem niyet belirten en nazik cümleyi bul.',
      'Which sentence apologises politely?',
      [
        ['Please accept my apology; it was not my intention to hurt you.', true, 'Saygılı ve doğru bir resmi özür kalıbıdır.'],
        ['I wish I didn’t woke up late yesterday.', false, 'Geçmiş pişmanlıkta "hadn’t woken" kullanılır.'],
        ['I am terribly sorry to yesterday.', false, 'Doğru edat "for / about yesterday"dir.']
      ],
      'I wish I had woken up earlier, and please accept my sincere apology for the delay.',
      'Keşke daha erken uyansaydım; gecikme için lütfen içten özrümü kabul edin.'
    ]
  })
];
