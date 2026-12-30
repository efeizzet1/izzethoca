import { ExpandedVocabWord, TrackLang } from '../types';

type RawWordTuple = [
  word: string,
  tr: string,
  pos: string,
  phonetic: string,
  example: string,
  exampleTr: string,
  category: string,
];

interface SeedWordInput {
  word: string;
  tr: string;
  pos?: string;
  phonetic?: string;
  example?: string;
  exampleTr?: string;
  category?: string;
}

const EN_POOLS: Record<string, RawWordTuple[]> = {
  school: [
    ['classroom', 'sınıf', 'n', '/ˈklɑːsruːm/', 'Our classroom is bright and clean.', 'Sınıfımız aydınlık ve temiz.', 'School & Classroom'],
    ['teacher', 'öğretmen', 'n', '/ˈtiːtʃər/', 'The teacher explains the rule clearly.', 'Öğretmen kuralı açıkça anlatıyor.', 'School & Classroom'],
    ['student', 'öğrenci', 'n', '/ˈstjuːdənt/', 'Every student brought a notebook.', 'Her öğrenci bir defter getirdi.', 'School & Classroom'],
    ['headteacher', 'okul müdürü', 'n', '/ˌhedˈtiːtʃər/', 'The headteacher welcomed the new families.', 'Okul müdürü yeni aileleri karşıladı.', 'School & Classroom'],
    ['librarian', 'kütüphaneci', 'n', '/laɪˈbreəriən/', 'The librarian recommended a history book.', 'Kütüphaneci bir tarih kitabı önerdi.', 'School & Classroom'],
    ['classmate', 'sınıf arkadaşı', 'n', '/ˈklɑːsmeɪt/', 'I practiced the dialogue with my classmate.', 'Diyalogu sınıf arkadaşımla çalıştım.', 'School & Classroom'],
    ['library', 'kütüphane', 'n', '/ˈlaɪbrəri/', 'We study quietly in the library.', 'Kütüphanede sessizce ders çalışıyoruz.', 'School & Classroom'],
    ['canteen', 'kantin', 'n', '/kænˈtiːn/', 'We met in the canteen during lunch break.', 'Öğle arasında kantinde buluştuk.', 'School & Classroom'],
    ['laboratory', 'laboratuvar', 'n', '/ləˈbɒrətri/', 'The science experiment takes place in the laboratory.', 'Fen deneyi laboratuvarda yapılıyor.', 'School & Classroom'],
    ['playground', 'oyun bahçesi', 'n', '/ˈpleɪɡraʊnd/', 'Children play basketball on the playground.', 'Çocuklar oyun bahçesinde basketbol oynuyor.', 'School & Classroom'],
    ['corridor', 'koridor', 'n', '/ˈkɒrɪdɔːr/', 'Please walk slowly in the corridor.', 'Lütfen koridorda yavaş yürüyün.', 'School & Classroom'],
    ['gymnasium', 'spor salonu', 'n', '/dʒɪmˈneɪziəm/', 'Volleyball training is inside the gymnasium.', 'Voleybol antrenmanı spor salonunda.', 'School & Classroom'],
    ['noticeboard', 'duyuru panosu', 'n', '/ˈnəʊtɪsbɔːd/', 'Check the noticeboard for club schedules.', 'Kulüp programları için duyuru panosuna bakın.', 'School & Classroom'],
    ['timetable', 'ders programı', 'n', '/ˈtaɪmteɪbəl/', 'English is the first lesson on our timetable.', 'İngilizce ders programımızdaki ilk derstir.', 'School & Classroom'],
    ['subject', 'ders, konu', 'n', '/ˈsʌbdʒɪkt/', 'Geography is my favorite school subject.', 'Coğrafya en sevdiğim okul dersidir.', 'School & Classroom'],
    ['assignment', 'ödev, görev', 'n', '/əˈsaɪnmənt/', 'Submit your writing assignment by Friday.', 'Yazma ödevinizi cuma gününe kadar teslim edin.', 'School & Classroom'],
    ['homework', 'ev ödevi', 'n', '/ˈhəʊmwɜːk/', 'I always finish my homework before dinner.', 'Ev ödevimi her zaman akşam yemeğinden önce bitiririm.', 'School & Classroom'],
    ['notebook', 'defter', 'n', '/ˈnəʊtbʊk/', 'Write the new words in your notebook.', 'Yeni kelimeleri defterinize yazın.', 'School & Classroom'],
    ['textbook', 'ders kitabı', 'n', '/ˈtekstbʊk/', 'Open your textbook to page forty-two.', 'Ders kitabınızın kırk ikinci sayfasını açın.', 'School & Classroom'],
    ['dictionary', 'sözlük', 'n', '/ˈdɪkʃənəri/', 'Look up unfamiliar terms in the dictionary.', 'Bilmediğin terimlere sözlükten bak.', 'School & Classroom'],
    ['sharpener', 'kalemtıraş', 'n', '/ˈʃɑːpənər/', 'Can I borrow your pencil sharpener?', 'Kalemtıraşını ödünç alabilir miyim?', 'School & Classroom'],
    ['eraser', 'silgi', 'n', '/ɪˈreɪzər/', 'I corrected the typo with my eraser.', 'Yazım hatasını silgimle düzelttim.', 'School & Classroom'],
    ['ruler', 'cetvel', 'n', '/ˈruːlər/', 'Draw a straight margin using a ruler.', 'Cetvel kullanarak düz bir kenar boşluğu çiz.', 'School & Classroom'],
    ['scissors', 'makas', 'n', '/ˈsɪzəz/', 'Cut the poster carefully with scissors.', 'Posteri makasla dikkatlice kes.', 'School & Classroom'],
    ['backpack', 'sırt çantası', 'n', '/ˈbækpæk/', 'My backpack feels heavy on Mondays.', 'Pazartesi günleri sırt çantam ağır oluyor.', 'School & Classroom'],
    ['whiteboard', 'beyaz tahta', 'n', '/ˈwaɪtbɔːd/', 'The teacher drew a timeline on the whiteboard.', 'Öğretmen beyaz tahtaya bir zaman çizelgesi çizdi.', 'School & Classroom'],
    ['projector', 'projektör', 'n', '/prəˈdʒektər/', 'Connect the laptop to the classroom projector.', 'Dizüstü bilgisayarı sınıf projektörüne bağla.', 'School & Classroom'],
    ['uniform', 'okul forması', 'n', '/ˈjuːnɪfɔːm/', 'Students wear a neat blue uniform.', 'Öğrenciler düzenli mavi bir forma giyer.', 'School & Classroom'],
    ['permission', 'izin', 'n', '/pəˈmɪʃən/', 'Ask for permission before leaving the room.', 'Odadan çıkmadan önce izin iste.', 'School & Classroom'],
    ['rule', 'kural', 'n', '/ruːl/', 'Listening respectfully is our main rule.', 'Saygıyla dinlemek temel kuralımızdır.', 'School & Classroom'],
    ['borrow', 'ödünç almak', 'v', '/ˈbɒrəʊ/', 'May I borrow a green marker?', 'Yeşil bir kalem ödünç alabilir miyim?', 'School & Classroom'],
    ['lend', 'ödünç vermek', 'v', '/lend/', 'I can lend you my extra pen.', 'Sana yedek kalemimi ödünç verebilirim.', 'School & Classroom'],
    ['repeat', 'tekrarlamak', 'v', '/rɪˈpiːt/', 'Could you repeat that sentence slowly?', 'O cümleyi yavaşça tekrarlayabilir misiniz?', 'School & Classroom'],
    ['revise', 'gözden geçirmek', 'v', '/rɪˈvaɪz/', 'We revise vocabulary before every quiz.', 'Her kısa sınavdan önce kelimeleri tekrar ederiz.', 'School & Classroom'],
    ['participate', 'katılmak', 'v', '/pɑːˈtɪsɪpeɪt/', 'She loves to participate in drama club.', 'Tiyatro kulübüne katılmayı çok seviyor.', 'School & Classroom'],
    ['concentrate', 'odaklanmak', 'v', '/ˈkɒnsəntreɪt/', 'Silence helps students concentrate better.', 'Sessizlik öğrencilerin daha iyi odaklanmasına yardımcı olur.', 'School & Classroom'],
    ['graduate', 'mezun olmak', 'v', '/ˈɡrædʒueɪt/', 'He will graduate from high school next June.', 'Gelecek haziranda liseden mezun olacak.', 'School & Classroom'],
    ['diploma', 'diploma', 'n', '/dɪˈpləʊmə/', 'She received her diploma with honors.', 'Diplomasını onur derecesiyle aldı.', 'School & Classroom'],
    ['assembly', 'okul töreni', 'n', '/əˈsembli/', 'Monday morning assembly starts at eight.', 'Pazartesi sabahı töreni sekizde başlar.', 'School & Classroom'],
    ['club', 'kulüp', 'n', '/klʌb/', 'Our robotics club meets every Wednesday.', 'Robotik kulübümüz her çarşamba toplanır.', 'School & Classroom'],
    ['quiz', 'kısa sınav', 'n', '/kwɪz/', 'We have a short grammar quiz today.', 'Bugün kısa bir dil bilgisi sınavımız var.', 'School & Classroom'],
    ['break', 'teneffüs', 'n', '/breɪk/', 'Let us talk during the ten-minute break.', 'On dakikalık teneffüste konuşalım.', 'School & Classroom'],
    ['punctual', 'dakik', 'adj', '/ˈpʌŋktʃuəl/', 'Punctual learners arrive before the bell.', 'Dakik öğrenciler zilden önce gelir.', 'School & Classroom'],
    ['curious', 'meraklı', 'adj', '/ˈkjʊəriəs/', 'Curious minds ask meaningful questions.', 'Meraklı zihinler anlamlı sorular sorar.', 'School & Classroom'],
    ['diplomatic', 'nazik ve uzlaşmacı', 'adj', '/ˌdɪpləˈmætɪk/', 'A diplomatic answer avoids classroom conflict.', 'Nazik ve uzlaşmacı bir yanıt sınıf içi çatışmayı önler.', 'School & Classroom'],
    ['tidy', 'düzenli', 'adj', '/ˈtaɪdi/', 'Keep your desk tidy after art class.', 'Resim dersinden sonra sıranı düzenli tut.', 'School & Classroom'],
    ['presentation', 'sunum', 'n', '/ˌprezənˈteɪʃən/', 'Our team gave a confident presentation.', 'Ekibimiz kendinden emin bir sunum yaptı.', 'School & Classroom'],
    ['dictionary entry', 'sözlük maddesi', 'n', '/ˈdɪkʃənəri ˈentri/', 'Read the entire dictionary entry carefully.', 'Sözlük maddesinin tamamını dikkatlice oku.', 'School & Classroom'],
    ['extracurricular', 'ders dışı', 'adj', '/ˌekstrəkəˈrɪkjələr/', 'Chess is a popular extracurricular activity.', 'Satranç popüler bir ders dışı etkinliktir.', 'School & Classroom'],
    ['scholarship', 'burs', 'n', '/ˈskɒləʃɪp/', 'She earned a full language scholarship.', 'Tam dil bursu kazandı.', 'School & Classroom'],
    ['seminar', 'seminer', 'n', '/ˈsemɪnɑːr/', 'We attended an online writing seminar.', 'Çevrim içi bir yazma seminerine katıldık.', 'School & Classroom'],
    ['assessment', 'değerlendirme', 'n', '/əˈsesmənt/', 'Continuous assessment supports steady growth.', 'Sürekli değerlendirme düzenli gelişimi destekler.', 'School & Classroom'],
    ['feedback', 'geri bildirim', 'n', '/ˈfiːdbæk/', 'Constructive feedback improves speaking fluency.', 'Yapıcı geri bildirim konuşma akıcılığını geliştirir.', 'School & Classroom'],
    ['syllable', 'hece', 'n', '/ˈsɪləbəl/', 'Count every syllable before stressing the word.', 'Kelimeyi vurgulamadan önce her heceyi say.', 'School & Classroom'],
    ['pronunciation', 'telaffuz', 'n', '/prəˌnʌnsiˈeɪʃən/', 'Clear pronunciation makes conversations effortless.', 'Net telaffuz sohbetleri zahmetsiz kılar.', 'School & Classroom'],
    ['fluent', 'akıcı', 'adj', '/ˈfluːənt/', 'Daily reading builds fluent expression.', 'Günlük okuma akıcı ifade gücü kazandırır.', 'School & Classroom'],
    ['accurate', 'doğru, hatasız', 'adj', '/ˈækjərət/', 'Check your essay for accurate spelling.', 'Yazını doğru yazım açısından kontrol et.', 'School & Classroom'],
    ['notebook margin', 'defter kenarı', 'n', '/ˈnəʊtbʊk ˈmɑːdʒɪn/', 'Add keywords inside the notebook margin.', 'Anahtar kelimeleri defter kenarına ekle.', 'School & Classroom'],
    ['attendance', 'devamlılık', 'n', '/əˈtendəns/', 'Regular attendance helps every learner succeed.', 'Düzenli devamlılık her öğrencinin başarısına yardım eder.', 'School & Classroom'],
    ['locker', 'dolap', 'n', '/ˈlɒkər/', 'Store your gym shoes inside your locker.', 'Spor ayakkabılarını dolabına koy.', 'School & Classroom'],
  ],
  people: [
    ['friendly', 'arkadaş canlısı', 'adj', '/ˈfrendli/', 'Our new neighbor is very friendly.', 'Yeni komşumuz çok arkadaş canlısı.', 'People & Traits'],
    ['honest', 'dürüst', 'adj', '/ˈɒnɪst/', 'An honest friend always tells the truth.', 'Dürüst bir arkadaş her zaman doğruyu söyler.', 'People & Traits'],
    ['generous', 'cömert', 'adj', '/ˈdʒenərəs/', 'He is generous with his time and notes.', 'Zamanı ve notları konusunda cömerttir.', 'People & Traits'],
    ['patient', 'sabırlı', 'adj', '/ˈpeɪʃənt/', 'Good coaches remain patient with beginners.', 'İyi antrenörler yeni başlayanlara karşı sabırlı kalır.', 'People & Traits'],
    ['reliable', 'güvenilir', 'adj', '/rɪˈlaɪəbəl/', 'She is the most reliable teammate we have.', 'Sahip olduğumuz en güvenilir takım arkadaşı o.', 'People & Traits'],
    ['outgoing', 'dışa dönük', 'adj', '/ˈaʊtɡəʊɪŋ/', 'Outgoing speakers enjoy meeting new people.', 'Dışa dönük konuşmacılar yeni insanlarla tanışmayı sever.', 'People & Traits'],
    ['cheerful', 'neşeli', 'adj', '/ˈtʃɪəfəl/', 'Her cheerful greeting brightened the room.', 'Neşeli selamlaması odayı aydınlattı.', 'People & Traits'],
    ['hardworking', 'çalışkan', 'adj', '/ˌhɑːdˈwɜːkɪŋ/', 'Hardworking students review a little every day.', 'Çalışkan öğrenciler her gün biraz tekrar yapar.', 'People & Traits'],
    ['polite', 'kibar', 'adj', '/pəˈlaɪt/', 'Polite requests start with could or may.', 'Kibar ricalar could veya may ile başlar.', 'People & Traits'],
    ['helpful', 'yardımsever', 'adj', '/ˈhelpfəl/', 'Thank you for your helpful advice.', 'Yardımsever tavsiyen için teşekkür ederim.', 'People & Traits'],
    ['brave', 'cesur', 'adj', '/breɪv/', 'It was brave to speak in front of everyone.', 'Herkesin önünde konuşmak cesurcaydı.', 'People & Traits'],
    ['creative', 'yaratıcı', 'adj', '/kriˈeɪtɪv/', 'Her creative poster won first prize.', 'Yaratıcı posteri birincilik ödülünü kazandı.', 'People & Traits'],
    ['thoughtful', 'düşünceli', 'adj', '/ˈθɔːtfəl/', 'He wrote a thoughtful thank-you card.', 'Düşünceli bir teşekkür kartı yazdı.', 'People & Traits'],
    ['determined', 'kararlı', 'adj', '/dɪˈtɜːmɪnd/', 'Determined learners never quit after mistakes.', 'Kararlı öğrenciler hatalardan sonra asla pes etmez.', 'People & Traits'],
    ['stubborn', 'inatçı', 'adj', '/ˈstʌbən/', 'Do not be too stubborn to listen.', 'Dinlemeyecek kadar inatçı olma.', 'People & Traits'],
    ['shy', 'utangaç', 'adj', '/ʃaɪ/', 'He felt shy on his first school day.', 'İlk okul gününde utangaç hissetti.', 'People & Traits'],
    ['easygoing', 'uysal, rahat', 'adj', '/ˌiːziˈɡəʊɪŋ/', 'My cousin is calm and easygoing.', 'Kuzenim sakin ve uysaldır.', 'People & Traits'],
    ['curly', 'kıvırcık', 'adj', '/ˈkɜːli/', 'She has short curly brown hair.', 'Kısa kıvırcık kahverengi saçları var.', 'People & Traits'],
    ['straight', 'düz (saç)', 'adj', '/streɪt/', 'He wears his straight hair neatly.', 'Düz saçlarını düzenli tarar.', 'People & Traits'],
    ['wavy', 'dalgalı', 'adj', '/ˈweɪvi/', 'Her wavy hair shines in the sunlight.', 'Dalgalı saçları güneş ışığında parlar.', 'People & Traits'],
    ['slim', 'ince yapılı', 'adj', '/slɪm/', 'The runner is tall and slim.', 'Koşucu uzun boylu ve ince yapılı.', 'People & Traits'],
    ['well-built', 'yapılı', 'adj', '/ˌwelˈbɪlt/', 'The swimmer looks strong and well-built.', 'Yüzücü güçlü ve yapılı görünüyor.', 'People & Traits'],
    ['handsome', 'yakışıklı', 'adj', '/ˈhænsəm/', 'The actor looked handsome in his suit.', 'Oyuncu takım elbisesi içinde yakışıklı görünüyordu.', 'People & Traits'],
    ['jacket', 'ceket', 'n', '/ˈdʒækɪt/', 'Take a warm jacket because it is windy.', 'Rüzgarlı olduğu için sıcak tutan bir ceket al.', 'People & Traits'],
    ['sweater', 'kazak', 'n', '/ˈswetər/', 'She knitted a soft wool sweater.', 'Yumuşak yün bir kazak ördü.', 'People & Traits'],
    ['trousers', 'pantolon', 'n', '/ˈtraʊzəz/', 'He ironed his dark blue trousers.', 'Lacivert pantolonunu ütüledi.', 'People & Traits'],
    ['trainers', 'spor ayakkabı', 'n', '/ˈtreɪnəz/', 'Wear comfortable trainers for the hike.', 'Doğa yürüyüşü için rahat spor ayakkabı giy.', 'People & Traits'],
    ['scarf', 'atkı, eşarp', 'n', '/skɑːf/', 'A knitted scarf protects your neck.', 'Örgü bir atkı boynunu korur.', 'People & Traits'],
    ['gloves', 'eldiven', 'n', '/ɡlʌvz/', 'Put on your gloves when it snows.', 'Kar yağdığında eldivenlerini tak.', 'People & Traits'],
    ['umbrella', 'şemsiye', 'n', '/ʌmˈbrelə/', 'Carry an umbrella during autumn showers.', 'Sonbahar sağanaklarında şemsiye taşı.', 'People & Traits'],
    ['glasses', 'gözlük', 'n', '/ˈɡlɑːsɪz/', 'She wears round reading glasses.', 'Yuvarlak okuma gözlüğü takıyor.', 'People & Traits'],
    ['friendship', 'arkadaşlık', 'n', '/ˈfrendʃɪp/', 'True friendship grows through mutual respect.', 'Gerçek arkadaşlık karşılıklı saygıyla büyür.', 'People & Traits'],
    ['trust', 'güven, güvenmek', 'v', '/trʌst/', 'I trust my best friend completely.', 'En iyi arkadaşıma tamamen güvenirim.', 'People & Traits'],
    ['apologize', 'özür dilemek', 'v', '/əˈpɒlədʒaɪz/', 'Always apologize when you hurt someone.', 'Birini kırdığında her zaman özür dile.', 'People & Traits'],
    ['empathy', 'empati', 'n', '/ˈempəθi/', 'Empathy helps us understand different feelings.', 'Empati farklı duyguları anlamamıza yardım eder.', 'People & Traits'],
    ['confidence', 'özgüven', 'n', '/ˈkɒnfɪdəns/', 'Practice builds natural speaking confidence.', 'Pratik yapmak doğal konuşma özgüveni kazandırır.', 'People & Traits'],
    ['shoulder', 'omuz', 'n', '/ˈʃəʊldər/', 'Relax your shoulders while presenting.', 'Sunum yaparken omuzlarını gevşet.', 'People & Traits'],
    ['forehead', 'alın', 'n', '/ˈfɔːhed/', 'He wiped the sweat from his forehead.', 'Alnındaki teri sildi.', 'People & Traits'],
    ['bracelet', 'bileklik', 'n', '/ˈbreɪslət/', 'She made a colorful woven bracelet.', 'Renkli dokuma bir bileklik yaptı.', 'People & Traits'],
    ['backpacker', 'sırt çantalı gezgin', 'n', '/ˈbækpækər/', 'The backpacker wore durable hiking boots.', 'Sırt çantalı gezgin dayanıklı yürüyüş botları giyiyordu.', 'People & Traits'],
  ],
  familyHome: [
    ['grandparent', 'büyükanne/büyükbaba', 'n', '/ˈɡrænpeərənt/', 'Every grandparent tells memorable stories.', 'Her büyükanne veya büyükbaba unutulmaz hikâyeler anlatır.', 'Family & Home'],
    ['cousin', 'kuzen', 'n', '/ˈkʌzən/', 'My cousin visits us every summer holiday.', 'Kuzenim her yaz tatilinde bizi ziyaret eder.', 'Family & Home'],
    ['aunt', 'teyze, hala', 'n', '/ɑːnt/', 'My aunt works as a pediatric nurse.', 'Teyzem çocuk hemşiresi olarak çalışıyor.', 'Family & Home'],
    ['uncle', 'amca, dayı', 'n', '/ˈʌŋkəl/', 'My uncle taught me how to play chess.', 'Amcam bana satranç oynamayı öğretti.', 'Family & Home'],
    ['sibling', 'kardeş', 'n', '/ˈsɪblɪŋ/', 'Sharing chores teaches siblings teamwork.', 'Ev işlerini paylaşmak kardeşlere takım çalışmasını öğretir.', 'Family & Home'],
    ['neighbor', 'komşu', 'n', '/ˈneɪbər/', 'Our neighbor brought fresh orchard apples.', 'Komşumuz bahçeden taze elmalar getirdi.', 'Family & Home'],
    ['kitchen', 'mutfak', 'n', '/ˈkɪtʃɪn/', 'Warm soup smelled wonderful in the kitchen.', 'Mutfakta sıcak çorba harika kokuyordu.', 'Family & Home'],
    ['bedroom', 'yatak odası', 'n', '/ˈbedruːm/', 'She painted her bedroom soft sky blue.', 'Yatak odasını yumuşak gök mavisine boyadı.', 'Family & Home'],
    ['bathroom', 'banyo', 'n', '/ˈbɑːθruːm/', 'Keep towels neatly folded in the bathroom.', 'Havluları banyoda düzgünce katlı tut.', 'Family & Home'],
    ['balcony', 'balkon', 'n', '/ˈbælkəni/', 'We grow mint and basil on the balcony.', 'Balkonda nane ve fesleğen yetiştiriyoruz.', 'Family & Home'],
    ['living room', 'oturma odası', 'n', '/ˈlɪvɪŋ ruːm/', 'The family gathered in the living room.', 'Aile oturma odasında toplandı.', 'Family & Home'],
    ['wardrobe', 'gardırop', 'n', '/ˈwɔːdrəʊb/', 'Hang your clean shirts in the wardrobe.', 'Temiz gömleklerini gardıroba as.', 'Family & Home'],
    ['cupboard', 'mutfak dolabı', 'n', '/ˈkʌbəd/', 'Plates are stored inside the top cupboard.', 'Tabaklar üst mutfak dolabında duruyor.', 'Family & Home'],
    ['armchair', 'koltuk', 'n', '/ˈɑːmtʃeər/', 'Grandpa reads newspapers in the armchair.', 'Dede koltukta gazete okur.', 'Family & Home'],
    ['cottage', 'kır evi', 'n', '/ˈkɒtɪdʒ/', 'They stayed in a cozy stone cottage.', 'Rahat bir taş kır evinde kaldılar.', 'Family & Home'],
    ['apartment', 'daire', 'n', '/əˈpɑːtmənt/', 'Our apartment overlooks the city park.', 'Dairemiz şehir parkına bakıyor.', 'Family & Home'],
    ['farmhouse', 'çiftlik evi', 'n', '/ˈfɑːmhaʊs/', 'The farmhouse has a wide wooden porch.', 'Çiftlik evinin geniş bir ahşap verandası var.', 'Family & Home'],
    ['furniture', 'mobilya', 'n', '/ˈfɜːnɪtʃər/', 'Wooden furniture gives the room warmth.', 'Ahşap mobilyalar odaya sıcaklık katar.', 'Family & Home'],
    ['laundry', 'çamaşır', 'n', '/ˈlɔːndri/', 'We fold the clean laundry on Sundays.', 'Temiz çamaşırları pazar günleri katlarız.', 'Family & Home'],
    ['vacuum', 'süpürmek (elektrikli)', 'v', '/ˈvækjuːm/', 'It is my turn to vacuum the hallway.', 'Koridoru süpürme sırası bende.', 'Family & Home'],
    ['dishwasher', 'bulaşık makinesi', 'n', '/ˈdɪʃwɒʃər/', 'Load the glasses into the dishwasher carefully.', 'Bardakları bulaşık makinesine dikkatlice yerleştir.', 'Family & Home'],
    ['dusting', 'toz alma', 'n', '/ˈdʌstɪŋ/', 'Dusting the bookshelves takes ten minutes.', 'Kitaplıkların tozunu almak on dakika sürer.', 'Family & Home'],
    ['garbage', 'çöp', 'n', '/ˈɡɑːbɪdʒ/', 'Take out the sorted recycling and garbage.', 'Ayrıştırılmış geri dönüşümü ve çöpü çıkar.', 'Family & Home'],
    ['routine', 'günlük rutin', 'n', '/ruːˈtiːn/', 'A morning routine reduces stress dramatically.', 'Sabah rutini stresi büyük ölçüde azaltır.', 'Family & Home'],
    ['wake up', 'uyanmak', 'v', '/weɪk ʌp/', 'I usually wake up at seven o clock.', 'Genellikle saat yedide uyanırım.', 'Family & Home'],
    ['brush', 'fırçalamak', 'v', '/brʌʃ/', 'Brush your teeth twice every single day.', 'Her gün dişlerini iki kez fırçala.', 'Family & Home'],
    ['prepare', 'hazırlamak', 'v', '/prɪˈpeər/', 'Parents prepare breakfast together on weekends.', 'Ebeveynler hafta sonları kahvaltıyı birlikte hazırlar.', 'Family & Home'],
    ['grocery', 'market alışverişi', 'n', '/ˈɡrəʊsəri/', 'Write a grocery list before leaving home.', 'Evden çıkmadan önce market listesi yaz.', 'Family & Home'],
    ['errand', 'günlük iş, ayak işi', 'n', '/ˈerənd/', 'She ran a quick errand at the pharmacy.', 'Eczanede kısa bir işini halletti.', 'Family & Home'],
    ['responsibility', 'sorumluluk', 'n', '/rɪˌspɒnsəˈbɪləti/', 'Feeding the cat is my daily responsibility.', 'Kediyi beslemek benim günlük sorumluluğum.', 'Family & Home'],
  ],
  cityTravel: [
    ['bakery', 'fırın', 'n', '/ˈbeɪkəri/', 'The bakery sells fresh sourdough every morning.', 'Fırın her sabah taze ekşi mayalı ekmek satar.', 'City & Travel'],
    ['pharmacy', 'eczane', 'n', '/ˈfɑːməsi/', 'The pharmacy is opposite the bus station.', 'Eczane otobüs durağının karşısında.', 'City & Travel'],
    ['museum', 'müze', 'n', '/mjuːˈziːəm/', 'We explored ancient ceramics at the museum.', 'Müzede antik seramikleri inceledik.', 'City & Travel'],
    ['art gallery', 'sanat galerisi', 'n', '/ɑːt ˈɡæləri/', 'Local painters exhibited at the art gallery.', 'Yerel ressamlar sanat galerisinde sergi açtı.', 'City & Travel'],
    ['square', 'meydan', 'n', '/skweər/', 'Music echoed across the central square.', 'Müzik merkez meydanda yankılandı.', 'City & Travel'],
    ['castle', 'kale', 'n', '/ˈkɑːsəl/', 'The hilltop castle offers panoramic views.', 'Tepedeki kale panoramik manzaralar sunar.', 'City & Travel'],
    ['monument', 'anıt', 'n', '/ˈmɒnjəmənt/', 'Tourists photographed the historic stone monument.', 'Turistler tarihi taş anıtın fotoğrafını çekti.', 'City & Travel'],
    ['harbor', 'liman', 'n', '/ˈhɑːbər/', 'Fishing boats returned safely to the harbor.', 'Balıkçı tekneleri limana güvenle döndü.', 'City & Travel'],
    ['bridge', 'köprü', 'n', '/brɪdʒ/', 'The suspension bridge connects two continents.', 'Asma köprü iki kıtayı birbirine bağlar.', 'City & Travel'],
    ['ferry', 'vapur, feribot', 'n', '/ˈferi/', 'Crossing the strait by ferry feels peaceful.', 'Boğazı vapurla geçmek huzur verici.', 'City & Travel'],
    ['tram', 'tramvay', 'n', '/træm/', 'The historic tram runs along the avenue.', 'Tarihi tramvay cadde boyunca ilerler.', 'City & Travel'],
    ['underground', 'metro', 'n', '/ˈʌndəɡraʊnd/', 'Take the underground to avoid rush hour.', 'Yoğun saatten kaçınmak için metroya bin.', 'City & Travel'],
    ['ticket', 'bilet', 'n', '/ˈtɪkɪt/', 'Keep your return ticket inside your wallet.', 'Dönüş biletini cüzdanında sakla.', 'City & Travel'],
    ['luggage', 'bagaj', 'n', '/ˈlʌɡɪdʒ/', 'Pack only light luggage for short trips.', 'Kısa geziler için sadece hafif bagaj hazırla.', 'City & Travel'],
    ['passport', 'pasaport', 'n', '/ˈpɑːspɔːt/', 'Check your passport expiry date early.', 'Pasaportunun son kullanma tarihini erken kontrol et.', 'City & Travel'],
    ['souvenir', 'hediyelik eşya', 'n', '/ˌsuːvəˈnɪər/', 'She bought a handmade ceramic souvenir.', 'El yapımı seramik bir hediyelik eşya aldı.', 'City & Travel'],
    ['guidebook', 'gezi rehberi', 'n', '/ˈɡaɪdbʊk/', 'The guidebook lists quiet coastal towns.', 'Gezi rehberi sakin sahil kasabalarını listeliyor.', 'City & Travel'],
    ['attraction', 'turistik yer', 'n', '/əˈtrækʃən/', 'The canyon is the region top attraction.', 'Kanyon bölgenin en popüler turistik yeridir.', 'City & Travel'],
    ['destination', 'varış noktası', 'n', '/ˌdestɪˈneɪʃən/', 'Our next holiday destination is Cappadocia.', 'Bir sonraki tatil varış noktamız Kapadokya.', 'City & Travel'],
    ['accommodation', 'konaklama', 'n', '/əˌkɒməˈdeɪʃən/', 'Book eco-friendly accommodation in advance.', 'Çevre dostu konaklamayı önceden ayırt.', 'City & Travel'],
    ['itinerary', 'gezi programı', 'n', '/aɪˈtɪnərəri/', 'Our itinerary includes two museums and a walk.', 'Gezi programımızda iki müze ve bir yürüyüş var.', 'City & Travel'],
    ['ancient', 'antik, kadim', 'adj', '/ˈeɪnʃənt/', 'Ephesus displays remarkable ancient architecture.', 'Efes dikkat çekici antik mimari sergiler.', 'City & Travel'],
    ['breathtaking', 'nefes kesici', 'adj', '/ˈbreθteɪkɪŋ/', 'The sunrise balloon flight was breathtaking.', 'Gün doğumu balon uçuşu nefes kesiciydi.', 'City & Travel'],
    ['crowded', 'kalabalık', 'adj', '/ˈkraʊdɪd/', 'The market gets crowded before noon.', 'Pazar öğleden önce kalabalıklaşıyor.', 'City & Travel'],
    ['historic', 'tarihi', 'adj', '/hɪˈstɒrɪk/', 'Historic streets require careful preservation.', 'Tarihi sokaklar dikkatli koruma gerektirir.', 'City & Travel'],
    ['directions', 'yol tarifi', 'n', '/daɪˈrekʃənz/', 'A local baker gave us clear directions.', 'Yerel bir fırıncı bize net yol tarifi verdi.', 'City & Travel'],
    ['countryside', 'kırsal kesim', 'n', '/ˈkʌntrisaɪd/', 'Fresh air defines life in the countryside.', 'Temiz hava kırsal kesimdeki yaşamı tanımlar.', 'City & Travel'],
    ['traffic jam', 'trafik sıkışıklığı', 'n', '/ˈtræfɪk dʒæm/', 'Cycling helps you skip the traffic jam.', 'Bisiklet sürmek trafik sıkışıklığını aşmana yardım eder.', 'City & Travel'],
    ['affordable', 'uygun fiyatlı', 'adj', '/əˈfɔːdəbəl/', 'Public transit stays clean and affordable.', 'Toplu taşıma temiz ve uygun fiyatlı kalıyor.', 'City & Travel'],
    ['sightseeing', 'şehir gezisi', 'n', '/ˈsaɪtsiːɪŋ/', 'We spent Saturday sightseeing on foot.', 'Cumartesi gününü yürüyerek şehir gezisiyle geçirdik.', 'City & Travel'],
  ],
  food: [
    ['ingredient', 'malzeme', 'n', '/ɪnˈɡriːdiənt/', 'Fresh olive oil is the key ingredient.', 'Taze zeytinyağı temel malzemedir.', 'Food & Kitchen'],
    ['recipe', 'tarif', 'n', '/ˈresəpi/', 'Grandmother shared her secret soup recipe.', 'Büyükanne gizli çorba tarifini paylaştı.', 'Food & Kitchen'],
    ['chop', 'doğramak', 'v', '/tʃɒp/', 'Chop the tomatoes into small cubes.', 'Domatesleri küçük küpler halinde doğra.', 'Food & Kitchen'],
    ['boil', 'haşlamak, kaynatmak', 'v', '/bɔɪl/', 'Boil the pasta for eight minutes.', 'Makarnayı sekiz dakika haşla.', 'Food & Kitchen'],
    ['slice', 'dilimlemek', 'v', '/slaɪs/', 'Slice the bread thinly for toast.', 'Tost için ekmeği ince dilimle.', 'Food & Kitchen'],
    ['bake', 'fırında pişirmek', 'v', '/beɪk/', 'Bake the cookies until lightly golden.', 'Kurabiyeleri hafif altın rengi olana kadar fırınla.', 'Food & Kitchen'],
    ['mix', 'karıştırmak', 'v', '/mɪks/', 'Mix the flour and yogurt gently.', 'Unu ve yoğurdu nazikçe karıştır.', 'Food & Kitchen'],
    ['stir', 'karıştırmak (kaşıkla)', 'v', '/stɜːr/', 'Stir the sauce so it stays smooth.', 'Sosun pürüzsüz kalması için karıştır.', 'Food & Kitchen'],
    ['roast', 'fırında kızartmak', 'v', '/rəʊst/', 'Roast the peppers with sea salt.', 'Biberleri deniz tuzuyla fırında kızart.', 'Food & Kitchen'],
    ['fry', 'kızartmak', 'v', '/fraɪ/', 'Avoid frying food in too much oil.', 'Yiyecekleri çok fazla yağda kızartmaktan kaçın.', 'Food & Kitchen'],
    ['spicy', 'baharatlı, acı', 'adj', '/ˈspaɪsi/', 'Spicy dishes pair nicely with cold ayran.', 'Baharatlı yemekler soğuk ayranla iyi gider.', 'Food & Kitchen'],
    ['delicious', 'lezzetli', 'adj', '/dɪˈlɪʃəs/', 'This homemade lentil soup tastes delicious.', 'Bu ev yapımı mercimek çorbası çok lezzetli.', 'Food & Kitchen'],
    ['sour', 'ekşi', 'adj', '/ˈsaʊər/', 'Lemons have a sharp sour flavor.', 'Limonların keskin ekşi bir tadı vardır.', 'Food & Kitchen'],
    ['bitter', 'acı', 'adj', '/ˈbɪtər/', 'Dark chocolate tastes slightly bitter.', 'Bitter çikolata hafif acı bir tada sahiptir.', 'Food & Kitchen'],
    ['crispy', 'çıtır', 'adj', '/ˈkrɪspi/', 'Serve the crispy pastry while warm.', 'Çıtır böreği sıcakken servis et.', 'Food & Kitchen'],
    ['healthy', 'sağlıklı', 'adj', '/ˈhelθi/', 'Colorful salads offer healthy daily energy.', 'Renkli salatalar sağlıklı günlük enerji verir.', 'Food & Kitchen'],
    ['cucumber', 'salatalık', 'n', '/ˈkjuːkʌmbər/', 'Add crisp cucumber to the breakfast plate.', 'Kahvaltı tabağına taze salatalık ekle.', 'Food & Kitchen'],
    ['spinach', 'ıspanak', 'n', '/ˈspɪnɪtʃ/', 'Fresh spinach grows quickly in spring.', 'Taze ıspanak ilkbaharda hızlı büyür.', 'Food & Kitchen'],
    ['broccoli', 'brokoli', 'n', '/ˈbrɒkəli/', 'Steamed broccoli keeps all its vitamins.', 'Buharda brokoli tüm vitaminlerini korur.', 'Food & Kitchen'],
    ['garlic', 'sarımsak', 'n', '/ˈɡɑːlɪk/', 'Garlic enriches almost every savory stew.', 'Sarımsak neredeyse her yemeği zenginleştirir.', 'Food & Kitchen'],
    ['olive', 'zeytin', 'n', '/ˈɒlɪv/', 'Black olives belong on every morning table.', 'Siyah zeytin her sabah sofrasına yakışır.', 'Food & Kitchen'],
    ['cheese', 'peynir', 'n', '/tʃiːz/', 'Try local white cheese with warm flatbread.', 'Sıcak pideyle yerel beyaz peyniri dene.', 'Food & Kitchen'],
    ['waiter', 'garson', 'n', '/ˈweɪtər/', 'The waiter recommended the seasonal menu.', 'Garson mevsimlik menüyü önerdi.', 'Food & Kitchen'],
    ['dessert', 'tatlı', 'n', '/dɪˈzɜːt/', 'Baked figs make a light dessert.', 'Fırınlanmış incir hafif bir tatlı olur.', 'Food & Kitchen'],
    ['beverage', 'içecek', 'n', '/ˈbevərɪdʒ/', 'Mint tea is a refreshing warm beverage.', 'Nane çayı ferahlatıcı sıcak bir içecektir.', 'Food & Kitchen'],
  ],
  natureScience: [
    ['environment', 'çevre', 'n', '/ɪnˈvaɪrənmənt/', 'Protecting our environment starts at home.', 'Çevremizi korumak evde başlar.', 'Nature & Science'],
    ['wildlife', 'yaban hayatı', 'n', '/ˈwaɪldlaɪf/', 'National parks shelter rare mountain wildlife.', 'Milli parklar nadir dağ yaban hayatını korur.', 'Nature & Science'],
    ['habitat', 'yaşam alanı', 'n', '/ˈhæbɪtæt/', 'Wetlands form a vital bird habitat.', 'Sulak alanlar hayati bir kuş yaşam alanı oluşturur.', 'Nature & Science'],
    ['endangered', 'nesli tükenmekte olan', 'adj', '/ɪnˈdeɪndʒəd/', 'Volunteers monitor endangered sea turtles.', 'Gönüllüler nesli tükenmekte olan deniz kaplumbağalarını izler.', 'Nature & Science'],
    ['recycle', 'geri dönüştürmek', 'v', '/ˌriːˈsaɪkəl/', 'Sort paper and glass to recycle efficiently.', 'Verimli geri dönüşüm için kâğıt ve camı ayır.', 'Nature & Science'],
    ['renewable', 'yenilenebilir', 'adj', '/rɪˈnjuːəbəl/', 'Solar power is a clean renewable resource.', 'Güneş enerjisi temiz ve yenilenebilir bir kaynaktır.', 'Nature & Science'],
    ['pollution', 'kirlilik', 'n', '/pəˈluːʃən/', 'Cycling lowers urban air pollution.', 'Bisiklet sürmek şehir içi hava kirliliğini azaltır.', 'Nature & Science'],
    ['deforestation', 'ormansızlaşma', 'n', '/diːˌfɒrɪˈsteɪʃən/', 'Planting trees helps reverse deforestation.', 'Ağaç dikmek ormansızlaşmayı tersine çevirmeye yardım eder.', 'Nature & Science'],
    ['climate', 'iklim', 'n', '/ˈklaɪmət/', 'Coastal regions have a mild climate.', 'Kıyı bölgelerinin ılıman bir iklimi vardır.', 'Nature & Science'],
    ['ecosystem', 'ekosistem', 'n', '/ˈiːkəʊsɪstəm/', 'Every insect supports the forest ecosystem.', 'Her böcek orman ekosistemini destekler.', 'Nature & Science'],
    ['earthquake', 'deprem', 'n', '/ˈɜːθkweɪk/', 'Schools practice earthquake safety drills yearly.', 'Okullar her yıl deprem güvenliği tatbikatı yapar.', 'Nature & Science'],
    ['drought', 'kuraklık', 'n', '/draʊt/', 'Long drought threatens local summer crops.', 'Uzun kuraklık yerel yaz mahsullerini tehdit eder.', 'Nature & Science'],
    ['flood', 'sel', 'n', '/flʌd/', 'Heavy rainfall caused a sudden street flood.', 'Şiddetli yağış ani bir sokak seline yol açtı.', 'Nature & Science'],
    ['avalanche', 'çığ', 'n', '/ˈævəlɑːnʃ/', 'Skier alerts prevent avalanche accidents.', 'Kayakçı uyarıları çığ kazalarını önler.', 'Nature & Science'],
    ['planet', 'gezegen', 'n', '/ˈplænɪt/', 'Mars is called the red planet.', 'Mars kızıl gezegen olarak adlandırılır.', 'Nature & Science'],
    ['universe', 'evren', 'n', '/ˈjuːnɪvɜːs/', 'Astronomers study the expanding universe.', 'Gökbilimciler genişleyen evreni inceler.', 'Nature & Science'],
    ['satellite', 'uydu', 'n', '/ˈsætəlaɪt/', 'A weather satellite sends real-time clouds data.', 'Bir hava uydusu gerçek zamanlı bulut verisi gönderir.', 'Nature & Science'],
    ['orbit', 'yörünge', 'n', '/ˈɔːbɪt/', 'Earth completes one solar orbit every year.', 'Dünya her yıl bir güneş yörüngesini tamamlar.', 'Nature & Science'],
    ['telescope', 'teleskop', 'n', '/ˈtelɪskəʊp/', 'We observed Saturn rings through a telescope.', 'Satürn halkalarını teleskopla gözlemledik.', 'Nature & Science'],
    ['gravity', 'yerçekimi', 'n', '/ˈɡrævəti/', 'Lower gravity lets astronauts float freely.', 'Düşük yerçekimi astronotların rahatça süzülmesini sağlar.', 'Nature & Science'],
    ['experiment', 'deney', 'n', '/ɪkˈsperɪmənt/', 'Record each step of the chemistry experiment.', 'Kimya deneyinin her adımını kaydet.', 'Nature & Science'],
    ['discovery', 'keşif', 'n', '/dɪˈskʌvəri/', 'The fossil discovery surprised every researcher.', 'Fosil keşfi her araştırmacıyı şaşırttı.', 'Nature & Science'],
    ['invention', 'icat', 'n', '/ɪnˈvenʃən/', 'The printing press was a historic invention.', 'Matbaa tarihi bir icattı.', 'Nature & Science'],
    ['microscope', 'mikroskop', 'n', '/ˈmaɪkrəskəʊp/', 'Cells appear clearly under the microscope.', 'Hücreler mikroskop altında net görünür.', 'Nature & Science'],
    ['browser', 'tarayıcı', 'n', '/ˈbraʊzər/', 'Update your browser for safer browsing.', 'Daha güvenli gezinme için tarayıcını güncelle.', 'Nature & Science'],
    ['download', 'indirmek', 'v', '/ˌdaʊnˈləʊd/', 'Download only verified educational files.', 'Yalnızca doğrulanmış eğitim dosyalarını indir.', 'Nature & Science'],
    ['upload', 'yüklemek', 'v', '/ˌʌpˈləʊd/', 'Upload your slides before the presentation.', 'Sunumdan önce slaytlarını yükle.', 'Nature & Science'],
    ['password', 'parola', 'n', '/ˈpɑːswɜːd/', 'Create a strong unique password today.', 'Bugün güçlü ve benzersiz bir parola oluştur.', 'Nature & Science'],
    ['cybersecurity', 'siber güvenlik', 'n', '/ˌsaɪbəsɪˈkjʊərəti/', 'Good habits improve personal cybersecurity.', 'İyi alışkanlıklar kişisel siber güvenliği artırır.', 'Nature & Science'],
    ['sustainable', 'sürdürülebilir', 'adj', '/səˈsteɪnəbəl/', 'Cities need sustainable transport networks.', 'Şehirlerin sürdürülebilir ulaşım ağlarına ihtiyacı var.', 'Nature & Science'],
  ],
  lifeCulture: [
    ['adventure', 'macera', 'n', '/ədˈventʃər/', 'Kayaking down the river felt like an adventure.', 'Nehirde kano yapmak bir macera gibiydi.', 'Sports & Culture'],
    ['kayaking', 'kano sporu', 'n', '/ˈkaɪækɪŋ/', 'Kayaking requires balance and calm focus.', 'Kano sporu denge ve sakin odaklanma gerektirir.', 'Sports & Culture'],
    ['cycling', 'bisiklet sürme', 'n', '/ˈsaɪklɪŋ/', 'Morning cycling keeps my energy steady.', 'Sabah bisiklet sürmek enerjimi dengede tutar.', 'Sports & Culture'],
    ['archery', 'okçuluk', 'n', '/ˈɑːtʃəri/', 'Traditional archery teaches patience and breath control.', 'Geleneksel okçuluk sabır ve nefes kontrolü öğretir.', 'Sports & Culture'],
    ['tournament', 'turnuva', 'n', '/ˈtʊənəmənt/', 'Twelve school teams entered the tournament.', 'Turnuvaya on iki okul takımı katıldı.', 'Sports & Culture'],
    ['champion', 'şampiyon', 'n', '/ˈtʃæmpiən/', 'The disciplined swimmer became national champion.', 'Disiplinli yüzücü ulusal şampiyon oldu.', 'Sports & Culture'],
    ['celebration', 'kutlama', 'n', '/ˌselɪˈbreɪʃən/', 'Lanterns lit the autumn harvest celebration.', 'Fenerler sonbahar hasat kutlamasını aydınlattı.', 'Sports & Culture'],
    ['tradition', 'gelenek', 'n', '/trəˈdɪʃən/', 'Hospitality is a cherished local tradition.', 'Misafirperverlik değerli bir yerel gelenektir.', 'Sports & Culture'],
    ['documentary', 'belgesel', 'n', '/ˌdɒkjəˈmentəri/', 'We watched a fascinating ocean documentary.', 'Büyüleyici bir okyanus belgeseli izledik.', 'Sports & Culture'],
    ['instrument', 'müzik aleti', 'n', '/ˈɪnstrəmənt/', 'Learning a new instrument trains memory.', 'Yeni bir müzik aleti öğrenmek hafızayı eğitir.', 'Sports & Culture'],
    ['biography', 'biyografi', 'n', '/baɪˈɒɡrəfi/', 'This biography highlights early scientific struggles.', 'Bu biyografi erken dönem bilimsel zorlukları vurguluyor.', 'Sports & Culture'],
    ['career', 'kariyer', 'n', '/kəˈrɪər/', 'Plan your future career around your strengths.', 'Gelecekteki kariyerini güçlü yönlerine göre planla.', 'Sports & Culture'],
    ['interview', 'röportaj, mülakat', 'n', '/ˈɪntəvjuː/', 'Practice clear answers before the interview.', 'Mülakattan önce net yanıtlar çalış.', 'Sports & Culture'],
    ['volunteer', 'gönüllü', 'n', '/ˌvɒlənˈtɪər/', 'Every volunteer planted five young saplings.', 'Her gönüllü beş genç fidan dikti.', 'Sports & Culture'],
    ['equality', 'eşitlik', 'n', '/ɪˈkwɒləti/', 'Fair classrooms promote dignity and equality.', 'Adil sınıflar onuru ve eşitliği destekler.', 'Sports & Culture'],
    ['human rights', 'insan hakları', 'n', '/ˈhjuːmən raɪts/', 'Education belongs to basic human rights.', 'Eğitim temel insan haklarına dahildir.', 'Sports & Culture'],
    ['psychology', 'psikoloji', 'n', '/saɪˈkɒlədʒi/', 'Color psychology influences reading focus.', 'Renk psikolojisi okuma odağını etkiler.', 'Sports & Culture'],
    ['resilience', 'dayanıklılık', 'n', '/rɪˈzɪliəns/', 'Resilience helps people recover from setbacks.', 'Dayanıklılık insanların aksiliklerden toparlanmasına yardım eder.', 'Sports & Culture'],
    ['journalism', 'gazetecilik', 'n', '/ˈdʒɜːnəlɪzəm/', 'Accurate journalism verifies every single claim.', 'Doğru gazetecilik her iddiayı doğrular.', 'Sports & Culture'],
    ['headline', 'manşet', 'n', '/ˈhedlaɪn/', 'Read beyond the headline for full context.', 'Tam bağlam için manşetin ötesini oku.', 'Sports & Culture'],
    ['manners', 'görgü kuralları', 'n', '/ˈmænəz/', 'Good manners reflect respect for everyone.', 'İyi görgü kuralları herkese saygıyı yansıtır.', 'Sports & Culture'],
    ['favor', 'iyilik, rica', 'n', '/ˈfeɪvər/', 'Could you do me a quick favor?', 'Bana kısa bir iyilik yapabilir misin?', 'Sports & Culture'],
    ['gratitude', 'minnettarlık', 'n', '/ˈɡrætɪtjuːd/', 'Express gratitude for small daily kindnesses.', 'Küçük günlük iyilikler için minnettarlık göster.', 'Sports & Culture'],
    ['hobby', 'hobi', 'n', '/ˈhɒbi/', 'Sketching landscapes is my relaxing hobby.', 'Manzara çizmek rahatlatıcı hobimdir.', 'Sports & Culture'],
    ['photography', 'fotoğrafçılık', 'n', '/fəˈtɒɡrəfi/', 'Nature photography teaches careful observation.', 'Doğa fotoğrafçılığı dikkatli gözlemi öğretir.', 'Sports & Culture'],
  ],
};

const DE_POOLS: Record<string, RawWordTuple[]> = {
  school: [
    ['die Schule', 'okul', 'n', '/ˈʃuːlə/', 'Die Schule beginnt um acht Uhr.', 'Okul saat sekizde başlar.', 'Schule & Alltag'],
    ['das Klassenzimmer', 'sınıf', 'n', '/ˈklasənˌtsɪmɐ/', 'Unser Klassenzimmer ist hell und groß.', 'Sınıfımız aydınlık ve geniş.', 'Schule & Alltag'],
    ['der Lehrer', 'erkek öğretmen', 'n', '/ˈleːʁɐ/', 'Der Lehrer erklärt die Grammatik klar.', 'Öğretmen dil bilgisini açıkça anlatır.', 'Schule & Alltag'],
    ['die Lehrerin', 'kadın öğretmen', 'n', '/ˈleːʁəʁɪn/', 'Die Lehrerin spricht sehr deutlich.', 'Öğretmen çok anlaşılır konuşur.', 'Schule & Alltag'],
    ['der Schüler', 'erkek öğrenci', 'n', '/ˈʃyːlɐ/', 'Der Schüler liest den Text laut vor.', 'Öğrenci metni yüksek sesle okur.', 'Schule & Alltag'],
    ['die Schülerin', 'kız öğrenci', 'n', '/ˈʃyːləʁɪn/', 'Die Schülerin stellt eine gute Frage.', 'Öğrenci güzel bir soru sorar.', 'Schule & Alltag'],
    ['das Heft', 'defter', 'n', '/hɛft/', 'Schreib die neuen Wörter ins Heft.', 'Yeni kelimeleri deftere yaz.', 'Schule & Alltag'],
    ['das Buch', 'kitap', 'n', '/buːx/', 'Das Buch liegt auf dem Tisch.', 'Kitap masanın üzerinde duruyor.', 'Schule & Alltag'],
    ['der Bleistift', 'kurşun kalem', 'n', '/ˈblaɪʃtɪft/', 'Ich brauche einen gespitzten Bleistift.', 'Açılmış bir kurşun kaleme ihtiyacım var.', 'Schule & Alltag'],
    ['der Kugelschreiber', 'tükenmez kalem', 'n', '/ˈkuːɡl̩ˌʃʁaɪbɐ/', 'Hast du einen blauen Kugelschreiber?', 'Mavi bir tükenmez kalemin var mı?', 'Schule & Alltag'],
    ['das Wörterbuch', 'sözlük', 'n', '/ˈvœʁtɐˌbuːx/', 'Schlag das Wort im Wörterbuch nach.', 'Kelimeye sözlükten bak.', 'Schule & Alltag'],
    ['die Tafel', 'yazı tahtası', 'n', '/ˈtaːfl̩/', 'Die Beispiele stehen an der Tafel.', 'Örnekler tahtada yazıyor.', 'Schule & Alltag'],
    ['der Radiergummi', 'silgi', 'n', '/ʁaˈdiːɐ̯ˌɡʊmi/', 'Leihst du mir kurz deinen Radiergummi?', 'Silgini bana kısaca ödünç verir misin?', 'Schule & Alltag'],
    ['der Rucksack', 'sırt çantası', 'n', '/ˈʁʊkˌzak/', 'Mein Rucksack ist heute ziemlich schwer.', 'Sırt çantam bugün oldukça ağır.', 'Schule & Alltag'],
    ['die Bibliothek', 'kütüphane', 'n', '/biblioˈteːk/', 'Wir lernen ruhig in der Bibliothek.', 'Kütüphanede sessizce çalışıyoruz.', 'Schule & Alltag'],
    ['die Hausaufgabe', 'ev ödevi', 'n', '/ˈhaʊsʔaʊfˌɡaːbə/', 'Ich mache meine Hausaufgabe am Nachmittag.', 'Ev ödevimi öğleden sonra yaparım.', 'Schule & Alltag'],
    ['die Pause', 'teneffüs, mola', 'n', '/ˈpaʊzə/', 'In der Pause essen wir Obst.', 'Teneffüste meyve yeriz.', 'Schule & Alltag'],
    ['der Stundenplan', 'ders programı', 'n', '/ˈʃtʊndn̩ˌplaːn/', 'Deutsch steht dreimal im Stundenplan.', 'Almanca ders programında üç kez var.', 'Schule & Alltag'],
    ['die Prüfung', 'sınav', 'n', '/ˈpʁyːfʊŋ/', 'Wir bereiten uns auf die Prüfung vor.', 'Sınava hazırlanıyoruz.', 'Schule & Alltag'],
    ['lernen', 'öğrenmek', 'v', '/ˈlɛʁnən/', 'Jeden Tag zwanzig Minuten lernen hilft sehr.', 'Her gün yirmi dakika çalışmak çok işe yarar.', 'Schule & Alltag'],
    ['sprechen', 'konuşmak', 'v', '/ˈʃpʁɛçn̩/', 'Wir sprechen im Kurs nur Deutsch.', 'Kursta sadece Almanca konuşuyoruz.', 'Schule & Alltag'],
    ['hören', 'dinlemek', 'v', '/ˈhøːʁən/', 'Hören Sie den Dialog zweimal.', 'Diyalogu iki kez dinleyin.', 'Schule & Alltag'],
    ['lesen', 'okumak', 'v', '/ˈleːzn̩/', 'Er liest gern kurze Geschichten.', 'O kısa hikâyeler okumayı sever.', 'Schule & Alltag'],
    ['schreiben', 'yazmak', 'v', '/ˈʃʁaɪbn̩/', 'Schreiben Sie fünf eigene Sätze.', 'Kendi beş cümlenizi yazın.', 'Schule & Alltag'],
    ['verstehen', 'anlamak', 'v', '/fɛɐ̯ˈʃteːən/', 'Ich verstehe die Aufgabe jetzt gut.', 'Görev şimdi bana gayet anlaşılır geliyor.', 'Schule & Alltag'],
    ['wiederholen', 'tekrarlamak', 'v', '/ˌviːdɐˈhoːlən/', 'Bitte wiederholen Sie das langsam.', 'Lütfen bunu yavaşça tekrarlayın.', 'Schule & Alltag'],
    ['erklären', 'açıklamak', 'v', '/ɛɐ̯ˈklɛːʁən/', 'Kannst du die Regel kurz erklären?', 'Kuralı kısaca açıklayabilir misin?', 'Schule & Alltag'],
    ['fragen', 'sormak', 'v', '/ˈfʁaːɡn̩/', 'Wer möchte eine Frage stellen?', 'Kim soru sormak istiyor?', 'Schule & Alltag'],
    ['antworten', 'cevaplamak', 'v', '/ˈantvɔʁtn̩/', 'Antworte bitte in einem ganzen Satz.', 'Lütfen tam bir cümleyle cevapla.', 'Schule & Alltag'],
    ['üben', 'alıştırma yapmak', 'v', '/ˈyːbn̩/', 'Wir üben heute die Aussprache.', 'Bugün telaffuz çalışıyoruz.', 'Schule & Alltag'],
  ],
  dailyLife: [
    ['die Familie', 'aile', 'n', '/faˈmiːli̯ə/', 'Meine Familie frühstückt sonntags zusammen.', 'Ailem pazar günleri birlikte kahvaltı yapar.', 'Familie & Wohnen'],
    ['die Mutter', 'anne', 'n', '/ˈmʊtɐ/', 'Meine Mutter arbeitet im Krankenhaus.', 'Annem hastanede çalışıyor.', 'Familie & Wohnen'],
    ['der Vater', 'baba', 'n', '/ˈfaːtɐ/', 'Mein Vater kocht abends oft Suppe.', 'Babam akşamları sık sık çorba pişirir.', 'Familie & Wohnen'],
    ['die Schwester', 'kız kardeş', 'n', '/ˈʃvɛstɐ/', 'Meine Schwester spielt Klavier.', 'Kız kardeşim piyano çalıyor.', 'Familie & Wohnen'],
    ['der Bruder', 'erkek kardeş', 'n', '/ˈbʁuːdɐ/', 'Mein Bruder fährt gern Fahrrad.', 'Erkek kardeşim bisiklet sürmeyi sever.', 'Familie & Wohnen'],
    ['die Wohnung', 'daire', 'n', '/ˈvoːnʊŋ/', 'Die Wohnung hat drei helle Zimmer.', 'Dairenin üç aydınlık odası var.', 'Familie & Wohnen'],
    ['das Zimmer', 'oda', 'n', '/ˈtsɪmɐ/', 'Mein Zimmer ist ordentlich und ruhig.', 'Odam düzenli ve sessiz.', 'Familie & Wohnen'],
    ['die Küche', 'mutfak', 'n', '/ˈkʏçə/', 'In der Küche riecht es nach Brot.', 'Mutfakta ekmek kokusu var.', 'Familie & Wohnen'],
    ['das Bad', 'banyo', 'n', '/baːt/', 'Das Bad ist links neben dem Flur.', 'Banyo koridorun sol tarafında.', 'Familie & Wohnen'],
    ['der Balkon', 'balkon', 'n', '/balˈkɔŋ/', 'Auf dem Balkon stehen Blumen.', 'Balkonda çiçekler duruyor.', 'Familie & Wohnen'],
    ['der Tisch', 'masa', 'n', '/tɪʃ/', 'Alle sitzen um den runden Tisch.', 'Herkes yuvarlak masanın etrafında oturuyor.', 'Familie & Wohnen'],
    ['der Stuhl', 'sandalye', 'n', '/ʃtuːl/', 'Dieser Stuhl ist sehr bequem.', 'Bu sandalye çok rahat.', 'Familie & Wohnen'],
    ['das Bett', 'yatak', 'n', '/bɛt/', 'Ich mache morgens sofort mein Bett.', 'Sabahları hemen yatağımı toplarım.', 'Familie & Wohnen'],
    ['der Nachbar', 'komşu', 'n', '/ˈnaxbaːɐ̯/', 'Unser Nachbar grüßt immer freundlich.', 'Komşumuz her zaman güler yüzle selam verir.', 'Familie & Wohnen'],
    ['der Freund', 'arkadaş', 'n', '/fʁɔɪnt/', 'Mein bester Freund hilft mir oft.', 'En iyi arkadaşım bana sık sık yardım eder.', 'Familie & Wohnen'],
    ['die Zeit', 'zaman', 'n', '/tsaɪt/', 'Am Wochenende habe ich mehr Zeit.', 'Hafta sonu daha fazla zamanım var.', 'Familie & Wohnen'],
    ['der Morgen', 'sabah', 'n', '/ˈmɔʁɡn̩/', 'Am Morgen trinke ich zuerst Wasser.', 'Sabahları önce su içerim.', 'Familie & Wohnen'],
    ['der Abend', 'akşam', 'n', '/ˈaːbn̩t/', 'Am Abend lese ich gern im Bett.', 'Akşamları yatakta okumayı severim.', 'Familie & Wohnen'],
    ['aufstehen', 'kalkmak', 'v', '/ˈaʊfˌʃteːən/', 'Ich stehe um sieben Uhr auf.', 'Saat yedide kalkarım.', 'Familie & Wohnen'],
    ['frühstücken', 'kahvaltı yapmak', 'v', '/ˈfʁyːˌʃtʏkn̩/', 'Wir frühstücken gegen halb acht.', 'Yedi buçuk civarı kahvaltı yaparız.', 'Familie & Wohnen'],
    ['einkaufen', 'alışveriş yapmak', 'v', '/ˈaɪnˌkaʊfn̩/', 'Heute kaufen wir frisches Gemüse ein.', 'Bugün taze sebze alışverişi yapıyoruz.', 'Familie & Wohnen'],
    ['kochen', 'yemek pişirmek', 'v', '/ˈkɔxn̩/', 'Zusammen kochen macht großen Spaß.', 'Birlikte yemek pişirmek çok keyifli.', 'Familie & Wohnen'],
    ['aufräumen', 'toplamak, düzenlemek', 'v', '/ˈaʊfˌʁɔɪmən/', 'Am Samstag räume ich mein Zimmer auf.', 'Cumartesi günü odamı toplarım.', 'Familie & Wohnen'],
    ['sauber', 'temiz', 'adj', '/ˈzaʊbɐ/', 'Halten wir die Stadt sauber.', 'Şehri temiz tutalım.', 'Familie & Wohnen'],
    ['gemütlich', 'rahat, sıcak', 'adj', '/ɡəˈmyːtlɪç/', 'Das Café wirkt sehr gemütlich.', 'Kafe çok sıcak ve rahat görünüyor.', 'Familie & Wohnen'],
    ['das Brot', 'ekmek', 'n', '/bʁoːt/', 'Frisches Brot schmeckt besonders gut.', 'Taze ekmek özellikle güzel olur.', 'Essen & Trinken'],
    ['der Käse', 'peynir', 'n', '/ˈkɛːzə/', 'Ich esse morgens Käse und Oliven.', 'Sabahları peynir ve zeytin yerim.', 'Essen & Trinken'],
    ['das Obst', 'meyve', 'n', '/oːpst/', 'Obst gibt natürliche Energie.', 'Meyve doğal enerji verir.', 'Essen & Trinken'],
    ['das Gemüse', 'sebze', 'n', '/ɡəˈmyːzə/', 'Gemüse gehört zu jeder Mahlzeit.', 'Sebze her öğüne yakışır.', 'Essen & Trinken'],
    ['das Wasser', 'su', 'n', '/ˈvasɐ/', 'Trink bitte genug klares Wasser.', 'Lütfen yeterince temiz su iç.', 'Essen & Trinken'],
  ],
  cityNature: [
    ['die Stadt', 'şehir', 'n', '/ʃtat/', 'Die Stadt hat viele ruhige Parks.', 'Şehrin birçok sakin parkı var.', 'Stadt & Natur'],
    ['die Straße', 'sokak, cadde', 'n', '/ˈʃtʁaːsə/', 'Diese Straße führt direkt zum Bahnhof.', 'Bu cadde doğrudan tren istasyonuna çıkar.', 'Stadt & Natur'],
    ['der Bahnhof', 'tren istasyonu', 'n', '/ˈbaːnˌhoːf/', 'Der Zug fährt pünktlich am Bahnhof ab.', 'Tren istasyondan tam vaktinde kalkar.', 'Stadt & Natur'],
    ['die Bushaltestelle', 'otobüs durağı', 'n', '/ˈbʊsˌhaltəʃtɛlə/', 'Die Bushaltestelle liegt um die Ecke.', 'Otobüs durağı hemen köşede.', 'Stadt & Natur'],
    ['das Museum', 'müze', 'n', '/muˈzeːʊm/', 'Im Museum sehen wir alte Karten.', 'Müzede eski haritalar görüyoruz.', 'Stadt & Natur'],
    ['die Apotheke', 'eczane', 'n', '/apoˈteːkə/', 'Die Apotheke ist gegenüber der Bank.', 'Eczane bankanın karşısında.', 'Stadt & Natur'],
    ['die Bäckerei', 'fırın', 'n', '/bɛkəˈʁaɪ/', 'Die Bäckerei öffnet sehr früh.', 'Fırın çok erken açılır.', 'Stadt & Natur'],
    ['der Park', 'park', 'n', '/paʁk/', 'Im Park joggen viele Menschen.', 'Parkta birçok kişi koşu yapıyor.', 'Stadt & Natur'],
    ['die Brücke', 'köprü', 'n', '/ˈbʁʏkə/', 'Über die Brücke fahren Straßenbahnen.', 'Köprünün üzerinden tramvaylar geçer.', 'Stadt & Natur'],
    ['die Fahrkarte', 'bilet', 'n', '/ˈfaːɐ̯ˌkaʁtə/', 'Vergiss deine Fahrkarte nicht.', 'Biletini unutma.', 'Stadt & Natur'],
    ['reisen', 'seyahat etmek', 'v', '/ˈʁaɪzn̩/', 'Ich reise gern mit dem Zug.', 'Trenle seyahat etmeyi severim.', 'Stadt & Natur'],
    ['besuchen', 'ziyaret etmek', 'v', '/bəˈzuːxn̩/', 'Wir besuchen am Freitag eine Ausstellung.', 'Cuma günü bir sergiyi ziyaret ediyoruz.', 'Stadt & Natur'],
    ['die Umwelt', 'çevre', 'n', '/ˈʊmˌvɛlt/', 'Wir müssen unsere Umwelt schützen.', 'Çevremizi korumalıyız.', 'Stadt & Natur'],
    ['der Wald', 'orman', 'n', '/valt/', 'Im Wald atmen wir frische Luft.', 'Ormanda temiz hava soluruz.', 'Stadt & Natur'],
    ['der Fluss', 'nehir', 'n', '/flʊs/', 'Der Fluss fließt ruhig durch das Tal.', 'Nehir vadiden sakinçe akar.', 'Stadt & Natur'],
    ['der Berg', 'dağ', 'n', '/bɛʁk/', 'Auf dem Berg liegt noch Schnee.', 'Dağda hâlâ kar var.', 'Stadt & Natur'],
    ['die Natur', 'doğa', 'n', '/naˈtuːɐ̯/', 'Zeit in der Natur beruhigt den Kopf.', 'Doğada geçirilen zaman zihni sakinleştirir.', 'Stadt & Natur'],
    ['das Wetter', 'hava durumu', 'n', '/ˈvɛtɐ/', 'Das Wetter ist heute sonnig und mild.', 'Hava bugün güneşli ve ılıman.', 'Stadt & Natur'],
    ['die Energie', 'enerji', 'n', '/enɛʁˈɡiː/', 'Sonnenenergie schont unser Klima.', 'Güneş enerjisi iklimimizi korur.', 'Stadt & Natur'],
    ['schützen', 'korumak', 'v', '/ˈʃʏtsn̩/', 'Bäume schützen den Boden vor Erosion.', 'Ağaçlar toprağı erozyondan korur.', 'Stadt & Natur'],
    ['der Beruf', 'meslek', 'n', '/bəˈʁuːf/', 'Welcher Beruf interessiert dich am meisten?', 'Seni en çok hangi meslek ilgilendiriyor?', 'Beruf & Zukunft'],
    ['die Arbeit', 'iş', 'n', '/ˈaʁbaɪt/', 'Teamarbeit macht Projekte erfolgreicher.', 'Takım çalışması projeleri daha başarılı kılar.', 'Beruf & Zukunft'],
    ['die Gesundheit', 'sağlık', 'n', '/ɡəˈzʊnthaɪt/', 'Schlaf ist wichtig für die Gesundheit.', 'Uyku sağlık için önemlidir.', 'Beruf & Zukunft'],
    ['der Sport', 'spor', 'n', '/ʃpɔʁt/', 'Regelmäßiger Sport stärkt Körper und Geist.', 'Düzenli spor bedeni ve zihni güçlendirir.', 'Beruf & Zukunft'],
    ['die Zukunft', 'gelecek', 'n', '/ˈtsuːkʊnft/', 'Fremdsprachen öffnen Türen für die Zukunft.', 'Yabancı diller gelecek için kapılar açar.', 'Beruf & Zukunft'],
    ['die Kultur', 'kültür', 'n', '/kʊlˈtuːɐ̯/', 'Musik verbindet jede Kultur der Welt.', 'Müzik dünyadaki her kültürü birbirine bağlar.', 'Beruf & Zukunft'],
    ['die Technologie', 'teknoloji', 'n', '/tɛçnoloˈɡiː/', 'Moderne Technologie erleichtert das Lernen.', 'Modern teknoloji öğrenmeyi kolaylaştırır.', 'Beruf & Zukunft'],
    ['freundlich', 'nazik, dostça', 'adj', '/ˈfʁɔɪntlɪç/', 'Alle waren sehr freundlich und offen.', 'Herkes çok nazik ve açıktı.', 'Beruf & Zukunft'],
    ['wichtig', 'önemli', 'adj', '/ˈvɪçtɪç/', 'Aussprache ist im Alltag sehr wichtig.', 'Telaffuz günlük yaşamda çok önemlidir.', 'Beruf & Zukunft'],
    ['einfach', 'basit, kolay', 'adj', '/ˈaɪnfax/', 'Kleine Schritte machen Lernen einfach.', 'Küçük adımlar öğrenmeyi kolaylaştırır.', 'Beruf & Zukunft'],
  ],
};

function selectPriorityPools(topic: string, lang: TrackLang): RawWordTuple[] {
  const lower = topic.toLowerCase();
  if (lang === 'de') {
    const ordered: RawWordTuple[] = [];
    if (/stadt|natur|reise|umwelt|welt|planet|city|nature|environment|tourism|adventure|universe/.test(lower)) {
      ordered.push(...DE_POOLS.cityNature, ...DE_POOLS.dailyLife, ...DE_POOLS.school);
    } else if (/famil|home|haus|wohn|food|essen|koch|kitchen|routine|chore|friend|personal|kleid|cloth/.test(lower)) {
      ordered.push(...DE_POOLS.dailyLife, ...DE_POOLS.school, ...DE_POOLS.cityNature);
    } else {
      ordered.push(...DE_POOLS.school, ...DE_POOLS.dailyLife, ...DE_POOLS.cityNature);
    }
    return ordered;
  }

  const buckets: { key: keyof typeof EN_POOLS; match: boolean }[] = [
    { key: 'school', match: /school|class|subject|rule|exam|study|education|learning/.test(lower) },
    { key: 'people', match: /person|appear|cloth|friend|manners|favor|psycho|character|cartoon|nationality/.test(lower) },
    { key: 'familyHome', match: /family|home|house|day|routine|chore|pet|neighbour|neighbor/.test(lower) },
    { key: 'cityTravel', match: /city|country|tourism|travel|building|transport|direction|neighbourhood/.test(lower) },
    { key: 'food', match: /food|drink|kitchen|cook|menu|meal|restaurant/.test(lower) },
    { key: 'natureScience', match: /nature|animal|wild|environment|planet|universe|science|tech|internet|energy|disaster|natural|phone|future/.test(lower) },
    { key: 'lifeCulture', match: /sport|hobby|free time|music|tv|television|celebration|dream|job|career|biograph|history|past|value|human|news|adventure|hard|life|heart/.test(lower) },
  ];

  const ordered: RawWordTuple[] = [];
  const used = new Set<string>();
  for (const b of buckets) {
    if (b.match && !used.has(b.key)) {
      ordered.push(...EN_POOLS[b.key]);
      used.add(b.key);
    }
  }
  for (const key of Object.keys(EN_POOLS) as (keyof typeof EN_POOLS)[]) {
    if (!used.has(key)) {
      ordered.push(...EN_POOLS[key]);
    }
  }
  return ordered;
}

const EN_SUPPLEMENT_WORDS: RawWordTuple[] = [
  ['ability', 'yetenek', 'n', '/əˈbɪləti/', 'Regular speaking improves your ability.', 'Düzenli konuşma yeteneğini geliştirir.', 'Core Expansion'],
  ['achieve', 'başarmak', 'v', '/əˈtʃiːv/', 'You can achieve steady progress daily.', 'Her gün düzenli ilerleme başarabilirsin.', 'Core Expansion'],
  ['advice', 'tavsiye', 'n', '/ədˈvaɪs/', 'She offered practical study advice.', 'Pratik çalışma tavsiyesi verdi.', 'Core Expansion'],
  ['agree', 'katılmak (fikre)', 'v', '/əˈɡriː/', 'I agree with your clear suggestion.', 'Net önerine katılıyorum.', 'Core Expansion'],
  ['announce', 'duyurmak', 'v', '/əˈnaʊns/', 'The principal will announce the winners.', 'Müdür kazananları duyuracak.', 'Core Expansion'],
  ['balance', 'denge', 'n', '/ˈbæləns/', 'Keep a healthy balance between rest and study.', 'Dinlenme ve çalışma arasında sağlıklı bir denge kur.', 'Core Expansion'],
  ['benefit', 'fayda', 'n', '/ˈbenɪfɪt/', 'Daily reading brings lasting benefit.', 'Günlük okuma kalıcı fayda sağlar.', 'Core Expansion'],
  ['challenge', 'zorluk, meydan okuma', 'n', '/ˈtʃælɪndʒ/', 'Treat each new chapter as a challenge.', 'Her yeni bölümü bir meydan okuma olarak gör.', 'Core Expansion'],
  ['choice', 'seçim', 'n', '/tʃɔɪs/', 'Walking to school is a smart choice.', 'Okula yürümek akıllıca bir seçimdir.', 'Core Expansion'],
  ['compare', 'karşılaştırmak', 'v', '/kəmˈpeər/', 'Compare both notes before answering.', 'Cevaplamadan önce her iki notu karşılaştır.', 'Core Expansion'],
  ['complete', 'tamamlamak', 'v', '/kəmˈpliːt/', 'Complete every node on your learning path.', 'Öğrenme yolundaki her adımı tamamla.', 'Core Expansion'],
  ['connect', 'bağlamak', 'v', '/kəˈnekt/', 'Connect new words to real life.', 'Yeni kelimeleri gerçek hayatla bağla.', 'Core Expansion'],
  ['context', 'bağlam', 'n', '/ˈkɒntekst/', 'Learn expressions inside natural context.', 'İfadeleri doğal bağlam içinde öğren.', 'Core Expansion'],
  ['conversation', 'sohbet', 'n', '/ˌkɒnvəˈseɪʃən/', 'We enjoyed a lively morning conversation.', 'Canlı bir sabah sohbetinin tadını çıkardık.', 'Core Expansion'],
  ['decision', 'karar', 'n', '/dɪˈsɪʒən/', 'Good preparation leads to a wise decision.', 'İyi hazırlık akıllıca bir karara götürür.', 'Core Expansion'],
  ['describe', 'tarif etmek', 'v', '/dɪˈskraɪb/', 'Describe your weekend in three sentences.', 'Hafta sonunu üç cümleyle tarif et.', 'Core Expansion'],
  ['detail', 'ayrıntı', 'n', '/ˈdiːteɪl/', 'Notice every useful detail in the text.', 'Metindeki her yararlı ayrıntıyı fark et.', 'Core Expansion'],
  ['effort', 'çaba', 'n', '/ˈefət/', 'Consistent effort always pays off.', 'İstikrarlı çaba her zaman karşılığını verir.', 'Core Expansion'],
  ['encourage', 'teşvik etmek', 'v', '/ɪnˈkʌrɪdʒ/', 'Teachers encourage curious questions.', 'Öğretmenler meraklı soruları teşvik eder.', 'Core Expansion'],
  ['explain', 'açıklamak', 'v', '/ɪkˈspleɪn/', 'Explain your choice using because.', 'Seçimini because kullanarak açıkla.', 'Core Expansion'],
  ['explore', 'keşfetmek', 'v', '/ɪkˈsplɔːr/', 'Explore new stories every weekend.', 'Her hafta sonu yeni hikâyeler keşfet.', 'Core Expansion'],
  ['focus', 'odaklanmak', 'v', '/ˈfəʊkəs/', 'Focus on accuracy before increasing speed.', 'Hızı artırmadan önce doğruluğa odaklan.', 'Core Expansion'],
  ['goal', 'hedef', 'n', '/ɡəʊl/', 'Set a small weekly vocabulary goal.', 'Küçük bir haftalık kelime hedefi belirle.', 'Core Expansion'],
  ['habit', 'alışkanlık', 'n', '/ˈhæbɪt/', 'Listening aloud is a great habit.', 'Sesli dinlemek harika bir alışkanlıktır.', 'Core Expansion'],
  ['imagine', 'hayal etmek', 'v', '/ɪˈmædʒɪn/', 'Imagine ordering breakfast in London.', 'Londra’da kahvaltı sipariş ettiğini hayal et.', 'Core Expansion'],
  ['improve', 'geliştirmek', 'v', '/ɪmˈpruːv/', 'Short reviews improve long-term memory.', 'Kısa tekrarlar uzun süreli hafızayı geliştirir.', 'Core Expansion'],
  ['include', 'içermek', 'v', '/ɪnˈkluːd/', 'Include two linking words in your paragraph.', 'Paragrafına iki bağlaç ekle.', 'Core Expansion'],
  ['invite', 'davet etmek', 'v', '/ɪnˈvaɪt/', 'Invite a friend to practice dialogue.', 'Diyalog çalışmak için bir arkadaşını davet et.', 'Core Expansion'],
  ['journey', 'yolculuk', 'n', '/ˈdʒɜːni/', 'Language learning is an exciting journey.', 'Dil öğrenmek heyecan verici bir yolculuktur.', 'Core Expansion'],
  ['knowledge', 'bilgi', 'n', '/ˈnɒlɪdʒ/', 'Share your knowledge generously.', 'Bilgini cömertçe paylaş.', 'Core Expansion'],
  ['meaning', 'anlam', 'n', '/ˈmiːnɪŋ/', 'Guess the meaning from nearby words.', 'Anlamı yakındaki kelimelerden tahmin et.', 'Core Expansion'],
  ['memory', 'hafıza, anı', 'n', '/ˈmeməri/', 'Flashcards strengthen active memory.', 'Kartlar aktif hafızayı güçlendirir.', 'Core Expansion'],
  ['message', 'mesaj', 'n', '/ˈmesɪdʒ/', 'Keep your written message polite and brief.', 'Yazılı mesajını nazik ve kısa tut.', 'Core Expansion'],
  ['mistake', 'hata', 'n', '/mɪˈsteɪk/', 'Every mistake teaches a clear lesson.', 'Her hata açık bir ders öğretir.', 'Core Expansion'],
  ['moment', 'an', 'n', '/ˈməʊmənt/', 'Wait a moment before clicking submit.', 'Gönder düğmesine basmadan önce bir an bekle.', 'Core Expansion'],
  ['opinion', 'fikir, görüş', 'n', '/əˈpɪnjən/', 'Support your opinion with one example.', 'Fikrini bir örnekle destekle.', 'Core Expansion'],
  ['opportunity', 'fırsat', 'n', '/ˌɒpəˈtjuːnəti/', 'Every dialogue is a speaking opportunity.', 'Her diyalog bir konuşma fırsatıdır.', 'Core Expansion'],
  ['organize', 'düzenlemek', 'v', '/ˈɔːɡənaɪz/', 'Organize ideas before writing your essay.', 'Yazını yazmadan önce fikirlerini düzenle.', 'Core Expansion'],
  ['pattern', 'kalıp', 'n', '/ˈpætən/', 'Notice the repeated sentence pattern.', 'Tekrarlanan cümle kalıbını fark et.', 'Core Expansion'],
  ['plan', 'planlamak', 'v', '/plæn/', 'Plan ten minutes for daily review.', 'Günlük tekrar için on dakika planla.', 'Core Expansion'],
  ['practice', 'pratik yapmak', 'v', '/ˈpræktɪs/', 'Practice speaking with natural rhythm.', 'Doğal ritimle konuşma pratiği yap.', 'Core Expansion'],
  ['predict', 'tahmin etmek', 'v', '/prɪˈdɪkt/', 'Predict the ending before reading further.', 'Devamını okumadan önce sonu tahmin et.', 'Core Expansion'],
  ['prefer', 'tercih etmek', 'v', '/prɪˈfɜːr/', 'I prefer audio stories to silent lists.', 'Sesli hikâyeleri sessiz listelere tercih ederim.', 'Core Expansion'],
  ['purpose', 'amaç', 'n', '/ˈpɜːpəs/', 'Identify the main purpose of the letter.', 'Mektubun ana amacını belirle.', 'Core Expansion'],
  ['question', 'soru', 'n', '/ˈkwestʃən/', 'Read each quiz question twice.', 'Her sınav sorusunu iki kez oku.', 'Core Expansion'],
  ['reason', 'sebep', 'n', '/ˈriːzən/', 'Explain your reason clearly and politely.', 'Sebebini açık ve kibar biçimde anlat.', 'Core Expansion'],
  ['remember', 'hatırlamak', 'v', '/rɪˈmembər/', 'Remember to stress the right syllable.', 'Doğru heceyi vurgulamayı hatırla.', 'Core Expansion'],
  ['respect', 'saygı göstermek', 'v', '/rɪˈspekt/', 'Respect every speaker during group work.', 'Grup çalışmasında her konuşmacıya saygı göster.', 'Core Expansion'],
  ['result', 'sonuç', 'n', '/rɪˈzʌlt/', 'Steady review brings a strong result.', 'Düzenli tekrar güçlü bir sonuç getirir.', 'Core Expansion'],
  ['review', 'tekrar etmek', 'v', '/rɪˈvjuː/', 'Review yesterday words every morning.', 'Dünkü kelimeleri her sabah tekrar et.', 'Core Expansion'],
  ['sentence', 'cümle', 'n', '/ˈsentəns/', 'Build one original sentence per word.', 'Her kelime için özgün bir cümle kur.', 'Core Expansion'],
  ['solution', 'çözüm', 'n', '/səˈluːʃən/', 'We found a creative team solution.', 'Yaratıcı bir takım çözümü bulduk.', 'Core Expansion'],
  ['strength', 'güçlü yön', 'n', '/streŋθ/', 'Listening is already your strength.', 'Dinleme zaten senin güçlü yönün.', 'Core Expansion'],
  ['success', 'başarı', 'n', '/səkˈses/', 'Daily curiosity fuels lasting success.', 'Günlük merak kalıcı başarıyı besler.', 'Core Expansion'],
  ['summary', 'özet', 'n', '/ˈsʌməri/', 'Write a brief summary of the story.', 'Hikâyenin kısa bir özetini yaz.', 'Core Expansion'],
  ['support', 'desteklemek', 'v', '/səˈpɔːt/', 'Good friends support one another.', 'İyi arkadaşlar birbirini destekler.', 'Core Expansion'],
  ['topic', 'konu', 'n', '/ˈtɒpɪk/', 'Choose a topic you genuinely enjoy.', 'Gerçekten sevdiğin bir konu seç.', 'Core Expansion'],
  ['understand', 'anlamak', 'v', '/ˌʌndəˈstænd/', 'Slow audio helps you understand more.', 'Yavaş ses daha fazlasını anlamanı sağlar.', 'Core Expansion'],
  ['useful', 'faydalı', 'adj', '/ˈjuːsfəl/', 'Short phrases are very useful abroad.', 'Kısa ifadeler yurt dışında çok faydalıdır.', 'Core Expansion'],
  ['vocabulary', 'kelime dağarcığı', 'n', '/vəˈkæbjələri/', 'Unit vocabulary grows naturally through games.', 'Ünite kelime dağarcığı oyunlarla doğal büyür.', 'Core Expansion'],
];

const DE_SUPPLEMENT_WORDS: RawWordTuple[] = [
  ['die Idee', 'fikir', 'n', '/iˈdeː/', 'Das ist eine sehr gute Idee.', 'Bu çok iyi bir fikir.', 'Wortschatz Plus'],
  ['das Ziel', 'hedef', 'n', '/tsiːl/', 'Mein Ziel ist flüssig sprechen.', 'Hedefim akıcı konuşmak.', 'Wortschatz Plus'],
  ['der Schritt', 'adım', 'n', '/ʃʁɪt/', 'Jeder kleine Schritt zählt.', 'Her küçük adım değerlidir.', 'Wortschatz Plus'],
  ['die Übung', 'alıştırma', 'n', '/ˈyːbʊŋ/', 'Übung macht den Meister.', 'Alıştırma ustalaştırır.', 'Wortschatz Plus'],
  ['das Beispiel', 'örnek', 'n', '/ˈbaɪʃpiːl/', 'Gib mir bitte ein klares Beispiel.', 'Bana lütfen açık bir örnek ver.', 'Wortschatz Plus'],
  ['die Antwort', 'cevap', 'n', '/ˈantvɔʁt/', 'Deine Antwort ist vollkommen richtig.', 'Cevabın tamamen doğru.', 'Wortschatz Plus'],
  ['der Satz', 'cümle', 'n', '/zats/', 'Lies den ganzen Satz laut vor.', 'Cümlenin tamamını yüksek sesle oku.', 'Wortschatz Plus'],
  ['das Wort', 'kelime', 'n', '/vɔʁt/', 'Dieses Wort hat zwei Bedeutungen.', 'Bu kelimenin iki anlamı var.', 'Wortschatz Plus'],
  ['die Geschichte', 'hikâye', 'n', '/ɡəˈʃɪçtə/', 'Die Geschichte endet überraschend.', 'Hikâye şaşırtıcı bitiyor.', 'Wortschatz Plus'],
  ['der Dialog', 'diyalog', 'n', '/diaˈloːk/', 'Wir spielen den Dialog zu zweit.', 'Diyalogu iki kişi canlandırıyoruz.', 'Wortschatz Plus'],
  ['der Urlaub', 'tatil', 'n', '/ˈuːɐ̯laʊp/', 'Im Sommer planen wir einen Urlaub.', 'Yazın bir tatil planlıyoruz.', 'Wortschatz Plus'],
  ['das Wochenende', 'hafta sonu', 'n', '/ˈvɔxn̩ˌʔɛndə/', 'Was machst du am Wochenende?', 'Hafta sonu ne yapıyorsun?', 'Wortschatz Plus'],
  ['die Musik', 'müzik', 'n', '/muˈziːk/', 'Ruhige Musik hilft beim Lesen.', 'Sakin müzik okurken yardımcı olur.', 'Wortschatz Plus'],
  ['das Kino', 'sinema', 'n', '/ˈkiːno/', 'Gehen wir heute Abend ins Kino?', 'Bu akşam sinemaya gidelim mi?', 'Wortschatz Plus'],
  ['der Film', 'film', 'n', '/fɪlm/', 'Der Film war sehr spannend.', 'Film çok heyecanlıydı.', 'Wortschatz Plus'],
  ['das Telefon', 'telefon', 'n', '/teleˈfoːn/', 'Das Telefon klingelt im Flur.', 'Telefon koridorda çalıyor.', 'Wortschatz Plus'],
  ['der Computer', 'bilgisayar', 'n', '/kɔmˈpjuːtɐ/', 'Ich arbeite kurz am Computer.', 'Bilgisayarda kısaca çalışıyorum.', 'Wortschatz Plus'],
  ['das Internet', 'internet', 'n', '/ˈɪntɐnɛt/', 'Im Internet findest du Hörtexte.', 'İnternette dinleme metinleri bulursun.', 'Wortschatz Plus'],
  ['der Brief', 'mektup', 'n', '/bʁiːf/', 'Sie schreibt einen netten Brief.', 'Hoş bir mektup yazıyor.', 'Wortschatz Plus'],
  ['die Einladung', 'davet', 'n', '/ˈaɪnˌlaːdʊŋ/', 'Vielen Dank für die Einladung.', 'Davet için çok teşekkürler.', 'Wortschatz Plus'],
  ['pünktlich', 'dakik', 'adj', '/ˈpʏŋktlɪç/', 'Der Bus kommt meistens pünktlich.', 'Otobüs genellikle dakik gelir.', 'Wortschatz Plus'],
  ['schnell', 'hızlı', 'adj', '/ʃnɛl/', 'Bitte sprich nicht zu schnell.', 'Lütfen çok hızlı konuşma.', 'Wortschatz Plus'],
  ['langsam', 'yavaş', 'adj', '/ˈlaŋzaːm/', 'Langsam lesen verbessert das Verstehen.', 'Yavaş okumak anlamayı geliştirir.', 'Wortschatz Plus'],
  ['ruhig', 'sakin', 'adj', '/ˈʁuːɪç/', 'Die Bibliothek ist angenehm ruhig.', 'Kütüphane hoş bir şekilde sakin.', 'Wortschatz Plus'],
  ['laut', 'yüksek sesli', 'adj', '/laʊt/', 'Sprich bitte etwas lauter.', 'Lütfen biraz daha yüksek sesle konuş.', 'Wortschatz Plus'],
  ['richtig', 'doğru', 'adj', '/ˈʁɪçtɪç/', 'Deine Aussprache klingt sehr richtig.', 'Telaffuzun çok doğru geliyor.', 'Wortschatz Plus'],
  ['falsch', 'yanlış', 'adj', '/falʃ/', 'Kein Problem, ein Fehler hilft.', 'Sorun değil, bir hata yardımcı olur.', 'Wortschatz Plus'],
  ['neu', 'yeni', 'adj', '/nɔɪ/', 'Jeden Tag lerne ich etwas Neues.', 'Her gün yeni bir şey öğrenirim.', 'Wortschatz Plus'],
  ['alt', 'eski, yaşlı', 'adj', '/alt/', 'Das alte Gebäude ist ein Museum.', 'Eski bina bir müzedir.', 'Wortschatz Plus'],
  ['stark', 'güçlü', 'adj', '/ʃtaʁk/', 'Zusammen sind wir stark.', 'Birlikte güçlüyüz.', 'Wortschatz Plus'],
  ['frei', 'boş, özgür', 'adj', '/fʁaɪ/', 'Bist du morgen Nachmittag frei?', 'Yarın öğleden sonra müsait misin?', 'Wortschatz Plus'],
  ['gern', 'severek', 'adv', '/ɡɛʁn/', 'Ich helfe dir sehr gern.', 'Sana memnuniyetle yardım ederim.', 'Wortschatz Plus'],
  ['immer', 'her zaman', 'adv', '/ˈɪmɐ/', 'Sie bleibt immer geduldig.', 'Her zaman sabırlı kalır.', 'Wortschatz Plus'],
  ['oft', 'sık sık', 'adv', '/ɔft/', 'Wir üben oft neue Dialoge.', 'Sık sık yeni diyaloglar çalışırız.', 'Wortschatz Plus'],
  ['manchmal', 'bazen', 'adv', '/ˈmançmaːl/', 'Manchmal fahre ich mit dem Zug.', 'Bazen trenle giderim.', 'Wortschatz Plus'],
  ['heute', 'bugün', 'adv', '/ˈhɔɪtə/', 'Heute lernen wir ein neues Thema.', 'Bugün yeni bir konu öğreniyoruz.', 'Wortschatz Plus'],
  ['morgen', 'yarın', 'adv', '/ˈmɔʁɡn̩/', 'Morgen machen wir eine Wiederholung.', 'Yarın bir tekrar yapacağız.', 'Wortschatz Plus'],
  ['gestern', 'dün', 'adv', '/ˈɡɛstɐn/', 'Gestern war das Wetter wunderbar.', 'Dün hava harikaydı.', 'Wortschatz Plus'],
  ['zusammen', 'birlikte', 'adv', '/tsuˈzamən/', 'Wir schaffen diese Aufgabe zusammen.', 'Bu görevi birlikte başarırız.', 'Wortschatz Plus'],
  ['allein', 'yalnız', 'adv', '/aˈlaɪn/', 'Allein üben geht natürlich auch.', 'Tek başına çalışmak da elbette olur.', 'Wortschatz Plus'],
];

function slugifyId(unitKey: string, word: string, idx: number): string {
  const clean = word
    .toLowerCase()
    .replace(/[^a-z0-9äöüßçğıİöşü]+/gi, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 28);
  return `${unitKey}-w${idx}-${clean || 'term'}`;
}

export function getUnitVocabulary100(
  unitKey: string,
  topic: string,
  lang: TrackLang,
  level: string,
  seedWords: SeedWordInput[] = []
): ExpandedVocabWord[] {
  const result: ExpandedVocabWord[] = [];
  const seen = new Set<string>();

  const pushUnique = (item: Omit<ExpandedVocabWord, 'id'>) => {
    const key = item.word.trim().toLowerCase();
    if (!key || seen.has(key)) return;
    seen.add(key);
    result.push({
      id: slugifyId(unitKey, item.word, result.length + 1),
      ...item,
    });
  };

  for (const s of seedWords) {
    pushUnique({
      word: s.word.trim(),
      tr: s.tr.trim(),
      pos: s.pos || 'term',
      phonetic: s.phonetic || '',
      example:
        s.example ||
        (lang === 'de'
          ? `Wir verwenden "${s.word}" heute im Dialog.`
          : `We practice using "${s.word}" in our lesson today.`),
      exampleTr:
        s.exampleTr ||
        (lang === 'de'
          ? `Bugün diyalogda "${s.word}" kelimesini kullanıyoruz.`
          : `Bugünkü dersimizde "${s.word}" kelimesini kullanıyoruz.`),
      category: s.category || 'Unit Core',
      level,
    });
  }

  const orderedPool = [
    ...selectPriorityPools(topic, lang),
    ...(lang === 'de' ? DE_SUPPLEMENT_WORDS : EN_SUPPLEMENT_WORDS),
  ];

  // Ensure deterministic topic rotation so different units lead with distinct sets
  let hash = 0;
  for (let i = 0; i < unitKey.length; i++) {
    hash = (hash * 31 + unitKey.charCodeAt(i)) >>> 0;
  }

  const coreChunk = orderedPool.slice(0, 120);
  const tailChunk = orderedPool.slice(120);
  const rotatedTail =
    tailChunk.length > 0
      ? tailChunk.map((_, idx) => tailChunk[(idx + hash) % tailChunk.length])
      : [];

  for (const [word, tr, pos, phonetic, example, exampleTr, category] of [...coreChunk, ...rotatedTail]) {
    if (result.length >= 110) break;
    pushUnique({ word, tr, pos, phonetic, example, exampleTr, category, level });
  }

  // Fallback safeguard: guarantee >= 100 unique entries even for unusual seeds
  const backup = lang === 'de' ? DE_POOLS.school : EN_POOLS.lifeCulture;
  for (const [word, tr, pos, phonetic, example, exampleTr, category] of backup) {
    if (result.length >= 100) break;
    pushUnique({ word, tr, pos, phonetic, example, exampleTr, category, level });
  }

  return result;
}
