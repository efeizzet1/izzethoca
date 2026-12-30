export type SchoolStageId = 'primary' | 'middle' | 'high';

export interface GermanVocabItem {
  de: string;
  tr: string;
  exampleDe: string;
}

export interface GermanStageQuiz {
  q: string;
  options: string[];
  answer: number;
  explanationTr: string;
}

export interface GermanSchoolUnit {
  id: string;
  grade: number;
  stage: SchoolStageId;
  unitNumber: number;
  titleDe: string;
  focusTr: string;
  grammarNoteTr: string;
  vocab: GermanVocabItem[];
  dialogue: { speaker: string; textDe: string }[];
  quiz: GermanStageQuiz[];
}

export const GERMAN_SCHOOL_UNITS: GermanSchoolUnit[] = [
  // İLKOKUL (2–4. Sınıf)
  {
    id: 'de-g2-u1',
    grade: 2,
    stage: 'primary',
    unitNumber: 1,
    titleDe: 'Hallo und Tschüss!',
    focusTr: 'Selamlaşma, vedalaşma ve adını söyleme',
    grammarNoteTr: 'Kendini tanıtırken "Ich heiße ..." (Benim adım ...) ve soru sorarken "Wie heißt du?" (Adın ne?) kalıbı kullanılır.',
    vocab: [
      { de: 'Hallo!', tr: 'Merhaba!', exampleDe: 'Hallo! Ich bin Ali.' },
      { de: 'Guten Morgen!', tr: 'Günaydın!', exampleDe: 'Guten Morgen, Frau Yılmaz!' },
      { de: 'Tschüss!', tr: 'Hoşça kal!', exampleDe: 'Tschüss, bis morgen!' },
      { de: 'der Apfel', tr: 'elma', exampleDe: 'Der Apfel ist rot.' },
      { de: 'der Ball', tr: 'top', exampleDe: 'Ich habe einen Ball.' },
      { de: 'die Katze', tr: 'kedi', exampleDe: 'Die Katze ist klein.' },
    ],
    dialogue: [
      { speaker: 'Elif', textDe: 'Hallo! Ich heiße Elif. Wie heißt du?' },
      { speaker: 'Can', textDe: 'Hallo Elif! Ich heiße Can. Wie geht es dir?' },
      { speaker: 'Elif', textDe: 'Gut, danke! Tschüss!' },
    ],
    quiz: [
      {
        q: 'Sabah okula girerken hangisini söyleriz?',
        options: ['Gute Nacht!', 'Guten Morgen!', 'Tschüss!', 'Danke!'],
        answer: 1,
        explanationTr: '"Guten Morgen!" günaydın demektir.',
      },
      {
        q: '"Benim adım Mira" cümlesinin Almancası hangisidir?',
        options: ['Ich wohne Mira.', 'Ich heiße Mira.', 'Du heißt Mira.', 'Wie heißt du?'],
        answer: 1,
        explanationTr: 'İsim söylerken "Ich heiße ..." kalıbı kullanılır.',
      },
    ],
  },
  {
    id: 'de-g3-u1',
    grade: 3,
    stage: 'primary',
    unitNumber: 1,
    titleDe: 'Farben, Zahlen und Schulsachen',
    focusTr: 'Renkler, 1–20 sayıları ve okul eşyaları',
    grammarNoteTr: '"Das ist ..." (Bu ...) kalıbı nesneleri tanıtmak için kullanılır: Das ist ein Bleistift.',
    vocab: [
      { de: 'der Bleistift', tr: 'kurşun kalem', exampleDe: 'Der Bleistift ist gelb.' },
      { de: 'das Heft', tr: 'defter', exampleDe: 'Das Heft ist blau.' },
      { de: 'die Schere', tr: 'makas', exampleDe: 'Wo ist die Schere?' },
      { de: 'rot', tr: 'kırmızı', exampleDe: 'Die Tasche ist rot.' },
      { de: 'grün', tr: 'yeşil', exampleDe: 'Mein Lineal ist grün.' },
      { de: 'zehn', tr: 'on', exampleDe: 'Ich zähle bis zehn.' },
    ],
    dialogue: [
      { speaker: 'Lina', textDe: 'Was ist das?' },
      { speaker: 'Ege', textDe: 'Das ist mein Heft. Es ist grün.' },
      { speaker: 'Lina', textDe: 'Und ich habe zwei blaue Bleistifte.' },
    ],
    quiz: [
      {
        q: '"grün" kelimesi hangi renktir?',
        options: ['mavi', 'sarı', 'yeşil', 'kırmızı'],
        answer: 2,
        explanationTr: '"grün" yeşil rengi ifade eder.',
      },
      {
        q: '"Bu bir defterdir." nasıl söylenir?',
        options: ['Das ist ein Heft.', 'Ich bin ein Heft.', 'Wo ist blau?', 'Danke sehr.'],
        answer: 0,
        explanationTr: 'Tekil nesne tanıtırken "Das ist ein/eine ..." kullanılır.',
      },
    ],
  },
  {
    id: 'de-g4-u1',
    grade: 4,
    stage: 'primary',
    unitNumber: 1,
    titleDe: 'Meine Familie und Haustiere',
    focusTr: 'Aile üyeleri ve evcil hayvanlar',
    grammarNoteTr: 'Sahiplik belirtirken eril/nötr için "mein", dişil için "meine" kullanılır: mein Vater, meine Mutter.',
    vocab: [
      { de: 'die Mutter', tr: 'anne', exampleDe: 'Meine Mutter heißt Ayşe.' },
      { de: 'der Vater', tr: 'baba', exampleDe: 'Mein Vater liest gern.' },
      { de: 'die Schwester', tr: 'kız kardeş', exampleDe: 'Meine Schwester ist acht Jahre alt.' },
      { de: 'der Bruder', tr: 'erkek kardeş', exampleDe: 'Mein Bruder spielt Fußball.' },
      { de: 'der Hund', tr: 'köpek', exampleDe: 'Unser Hund ist sehr freundlich.' },
      { de: 'der Vogel', tr: 'kuş', exampleDe: 'Der Vogel singt im Garten.' },
    ],
    dialogue: [
      { speaker: 'Deniz', textDe: 'Hast du Geschwister?' },
      { speaker: 'Mia', textDe: 'Ja, ich habe einen Bruder und eine Schwester.' },
      { speaker: 'Deniz', textDe: 'Und wir haben eine kleine Katze zu Hause.' },
    ],
    quiz: [
      {
        q: '"der Bruder" ne demektir?',
        options: ['dede', 'erkek kardeş', 'amca', 'komşu'],
        answer: 1,
        explanationTr: '"der Bruder" erkek kardeş anlamına gelir.',
      },
      {
        q: 'Doğru sahiplik zamiri hangisidir? "___ Mutter ist Lehrerin."',
        options: ['mein', 'meine', 'ich', 'du'],
        answer: 1,
        explanationTr: '"die Mutter" dişil olduğu için "meine" kullanılır.',
      },
    ],
  },

  // ORTAOKUL (5–8. Sınıf)
  {
    id: 'de-g5-u1',
    grade: 5,
    stage: 'middle',
    unitNumber: 1,
    titleDe: 'Mein Schultag und Fächer',
    focusTr: 'Dersler, günler ve okul programı',
    grammarNoteTr: 'Haftanın günleri önünde "am" edatı kullanılır: am Montag, am Freitag.',
    vocab: [
      { de: 'der Stundenplan', tr: 'ders programı', exampleDe: 'Heute habe ich Deutsch im Stundenplan.' },
      { de: 'die Mathematik', tr: 'matematik', exampleDe: 'Mathematik macht mir Spaß.' },
      { de: 'die Pause', tr: 'teneffüs', exampleDe: 'In der Pause essen wir Obst.' },
      { de: 'am Montag', tr: 'pazartesi günü', exampleDe: 'Am Montag haben wir Musik.' },
      { de: 'das Klassenzimmer', tr: 'sınıf', exampleDe: 'Unser Klassenzimmer ist hell.' },
      { de: 'die Lehrerin', tr: 'kadın öğretmen', exampleDe: 'Die Lehrerin erklärt die Aufgabe.' },
    ],
    dialogue: [
      { speaker: 'Emir', textDe: 'Welche Fächer hast du am Dienstag?' },
      { speaker: 'Sena', textDe: 'Ich habe Deutsch, Kunst und Sport.' },
      { speaker: 'Emir', textDe: 'Toll! Sport ist mein Lieblingsfach.' },
    ],
    quiz: [
      {
        q: '___ Freitag haben wir zwei Stunden Deutsch.',
        options: ['In', 'Am', 'Zu', 'Von'],
        answer: 1,
        explanationTr: 'Günlerin önünde her zaman "am" edatı gelir.',
      },
      {
        q: '"teneffüs" kelimesinin Almancası hangisidir?',
        options: ['die Schule', 'die Pause', 'der Stuhl', 'das Haus'],
        answer: 1,
        explanationTr: '"die Pause" mola / teneffüs anlamındadır.',
      },
    ],
  },
  {
    id: 'de-g6-u1',
    grade: 6,
    stage: 'middle',
    unitNumber: 1,
    titleDe: 'Essen, Trinken und Bestellen',
    focusTr: 'Yiyecek-içecekler ve sipariş verme',
    grammarNoteTr: 'Nazikçe bir şey isterken "Ich möchte ..." (İstiyorum / Rica ediyorum) kalıbı kullanılır.',
    vocab: [
      { de: 'das Frühstück', tr: 'kahvaltı', exampleDe: 'Zum Frühstück esse ich Käse und Brot.' },
      { de: 'die Suppe', tr: 'çorba', exampleDe: 'Die Tomatensuppe ist warm.' },
      { de: 'der Saft', tr: 'meyve suyu', exampleDe: 'Ich möchte einen Orangensaft.' },
      { de: 'das Gemüse', tr: 'sebze', exampleDe: 'Gemüse ist sehr gesund.' },
      { de: 'lecker', tr: 'lezzetli', exampleDe: 'Der Kuchen schmeckt lecker!' },
      { de: 'die Speisekarte', tr: 'menü', exampleDe: 'Kann ich bitte die Speisekarte haben?' },
    ],
    dialogue: [
      { speaker: 'Kellner', textDe: 'Was möchten Sie bestellen?' },
      { speaker: 'Arda', textDe: 'Ich möchte eine Suppe und ein Glas Wasser, bitte.' },
      { speaker: 'Kellner', textDe: 'Gern, kommt sofort!' },
    ],
    quiz: [
      {
        q: 'Sipariş verirken en nazik ifade hangisidir?',
        options: ['Ich möchte eine Suppe, bitte.', 'Gib mir Suppe!', 'Wo ist das Buch?', 'Bis später!'],
        answer: 0,
        explanationTr: '"Ich möchte ..., bitte." nazik sipariş kalıbıdır.',
      },
    ],
  },
  {
    id: 'de-g7-u1',
    grade: 7,
    stage: 'middle',
    unitNumber: 1,
    titleDe: 'Freizeit, Hobbys und Wetter',
    focusTr: 'Boş zaman etkinlikleri ve hava durumu',
    grammarNoteTr: '"gern" kelimesi bir eylemi severek yaptığımızı belirtir: Ich lese gern.',
    vocab: [
      { de: 'schwimmen', tr: 'yüzmek', exampleDe: 'Im Sommer schwimme ich im Meer.' },
      { de: 'Rad fahren', tr: 'bisiklete binmek', exampleDe: 'Wir fahren im Park Rad.' },
      { de: 'sonnig', tr: 'güneşli', exampleDe: 'Heute ist es warm und sonnig.' },
      { de: 'regnerisch', tr: 'yağmurlu', exampleDe: 'Im Herbst ist es oft regnerisch.' },
      { de: 'die Gitarre', tr: 'gitar', exampleDe: 'Sie spielt jeden Abend Gitarre.' },
      { de: 'der Verein', tr: 'kulüp / dernek', exampleDe: 'Er trainiert im Sportverein.' },
    ],
    dialogue: [
      { speaker: 'Merve', textDe: 'Was machst du gern am Wochenende?' },
      { speaker: 'Jonas', textDe: 'Wenn es sonnig ist, fahre ich gern Rad.' },
      { speaker: 'Merve', textDe: 'Und bei Regen? Dann spiele ich Schach.' },
    ],
    quiz: [
      {
        q: '"Heute ist es ___." (Bugün hava güneşli.)',
        options: ['kalt', 'sonnig', 'lecker', 'laut'],
        answer: 1,
        explanationTr: '"sonnig" güneşli demektir.',
      },
    ],
  },
  {
    id: 'de-g8-u1',
    grade: 8,
    stage: 'middle',
    unitNumber: 1,
    titleDe: 'Reisen, Medien und Pläne',
    focusTr: 'Seyahat planları, iletişim ve "weil" bağlacı',
    grammarNoteTr: 'Sebep bildirirken "weil" kullanılır ve yan cümlede çekimli fiil en sona gider.',
    vocab: [
      { de: 'die Reise', tr: 'seyahat', exampleDe: 'Wir planen eine Reise nach Istanbul.' },
      { de: 'der Koffer', tr: 'bavul', exampleDe: 'Ich packe meinen Koffer am Freitag.' },
      { de: 'pünktlich', tr: 'dakik / tam vaktinde', exampleDe: 'Der Bus kommt heute pünktlich.' },
      { de: 'die Nachricht', tr: 'mesaj / haber', exampleDe: 'Schreib mir bitte eine kurze Nachricht.' },
      { de: 'vorbereiten', tr: 'hazırlamak', exampleDe: 'Wir bereiten ein Projekt vor.' },
      { de: 'der Flughafen', tr: 'havalimanı', exampleDe: 'Wir fahren früh zum Flughafen.' },
    ],
    dialogue: [
      { speaker: 'Kerem', textDe: 'Warum lernst du so fleißig?' },
      { speaker: 'Defne', textDe: 'Weil ich nächstes Jahr einen Schüleraustausch machen möchte.' },
      { speaker: 'Kerem', textDe: 'Das ist eine großartige Idee!' },
    ],
    quiz: [
      {
        q: 'Ich nehme den Zug, weil er sehr pünktlich ___.',
        options: ['ist', 'bin', 'sind', 'seid'],
        answer: 0,
        explanationTr: '"weil" cümlesinde çekimli fiil "ist" cümle sonunda yer alır.',
      },
    ],
  },

  // LİSE (9–12. Sınıf)
  {
    id: 'de-g9-u1',
    grade: 9,
    stage: 'high',
    unitNumber: 1,
    titleDe: 'Persönlichkeit, Sprachen und Alltag',
    focusTr: 'Kendini ayrıntılı tanıtma, günlük rutin ve ayrılabilen fiiller',
    grammarNoteTr: 'Günlük rutinlerde ayrılabilen fiillerin ön eki cümle sonuna gider: Ich stehe um halb sieben auf.',
    vocab: [
      { de: 'aufwachen', tr: 'uyanmak', exampleDe: 'Ich wache um sechs Uhr dreißig auf.' },
      { de: 'zuverlässig', tr: 'güvenilir', exampleDe: 'Mein Klassenkamerad ist sehr zuverlässig.' },
      { de: 'die Muttersprache', tr: 'ana dil', exampleDe: 'Meine Muttersprache ist Türkisch.' },
      { de: 'hilfsbereit', tr: 'yardımsever', exampleDe: 'Die Schülerinnen sind hilfsbereit.' },
      { de: 'das Viertel', tr: 'mahalle / semt', exampleDe: 'In meinem Viertel gibt es eine Bibliothek.' },
      { de: 'sich vorstellen', tr: 'kendini tanıtmak', exampleDe: 'Darf ich mich kurz vorstellen?' },
    ],
    dialogue: [
      { speaker: 'Anna', textDe: 'Welche Sprachen sprichst du?' },
      { speaker: 'Yusuf', textDe: 'Ich spreche Türkisch, Englisch und ein bisschen Deutsch.' },
      { speaker: 'Anna', textDe: 'Wunderbar! Zusammen können wir Deutsch üben.' },
    ],
    quiz: [
      {
        q: 'Ich ___ jeden Morgen um sieben Uhr auf.',
        options: ['aufstehe', 'stehe', 'stehen', 'stehst'],
        answer: 1,
        explanationTr: 'Çekimli kök 2. sırada (stehe), ön ek "auf" cümle sonunda bulunur.',
      },
    ],
  },
  {
    id: 'de-g10-u1',
    grade: 10,
    stage: 'high',
    unitNumber: 1,
    titleDe: 'Wohnen, Konsum und Zukunftswünsche',
    focusTr: 'Ev yaşamı, bilinçli tüketim ve Perfekt anlatım',
    grammarNoteTr: 'Geçmişteki yaşantıları anlatırken haben/sein + Partizip II yapısı kullanılır.',
    vocab: [
      { de: 'die Wohnung', tr: 'daire', exampleDe: 'Unsere Wohnung hat einen großen Balkon.' },
      { de: 'sparen', tr: 'biriktirmek / tasarruf etmek', exampleDe: 'Wir sparen Strom und Wasser.' },
      { de: 'nachhaltig', tr: 'sürdürülebilir', exampleDe: 'Nachhaltiger Konsum schützt die Natur.' },
      { de: 'die Ausbildung', tr: 'mesleki eğitim', exampleDe: 'Nach der Schule plant er eine Ausbildung.' },
      { de: 'umziehen', tr: 'taşınmak', exampleDe: 'Letztes Jahr sind wir in eine neue Stadt umgezogen.' },
      { de: 'der Beruf', tr: 'meslek', exampleDe: 'Welcher Beruf interessiert dich besonders?' },
    ],
    dialogue: [
      { speaker: 'Ece', textDe: 'Wo hast du früher gewohnt?' },
      { speaker: 'Paul', textDe: 'Früher habe ich auf dem Land gewohnt, aber jetzt wohne ich in Köln.' },
      { speaker: 'Ece', textDe: 'Und was gefällt dir hier am besten?' },
    ],
    quiz: [
      {
        q: 'Letzten Sommer ___ wir eine Woche im Süden verbracht.',
        options: ['sind', 'haben', 'werden', 'bist'],
        answer: 1,
        explanationTr: '"verbringen" fiili Perfekt zamanda "haben" yardımcı fiilini alır.',
      },
    ],
  },
  {
    id: 'de-g11-u1',
    grade: 11,
    stage: 'high',
    unitNumber: 1,
    titleDe: 'Umwelt, Technologie und Berufswelt',
    focusTr: 'Çevre, teknoloji ve edilgen (Passiv) cümleler',
    grammarNoteTr: 'Bir sürecin nasıl işlediğini vurgularken Passiv (wird/werden + Partizip II) kullanılır.',
    vocab: [
      { de: 'recyceln', tr: 'geri dönüştürmek', exampleDe: 'Papier und Glas werden getrennt recycelt.' },
      { de: 'die Energie', tr: 'enerji', exampleDe: 'Sonnenenergie wird immer wichtiger.' },
      { de: 'das Bewerbungsgespräch', tr: 'iş görüşmesi', exampleDe: 'Morgen habe ich ein Bewerbungsgespräch.' },
      { de: 'die Verantwortung', tr: 'sorumluluk', exampleDe: 'Jeder trägt Verantwortung für die Umwelt.' },
      { de: 'die Entwicklung', tr: 'gelişme', exampleDe: 'Die technische Entwicklung schreitet schnell voran.' },
      { de: 'der Austausch', tr: 'paylaşım / değişim', exampleDe: 'Ein Schüleraustausch erweitert den Horizont.' },
    ],
    dialogue: [
      { speaker: 'Melis', textDe: 'Wie wird an eurer Schule Energie gespart?' },
      { speaker: 'Lukas', textDe: 'In allen Klassen werden LED-Lampen verwendet und Fenster isoliert.' },
      { speaker: 'Melis', textDe: 'Das sollte jede Schule so machen.' },
    ],
    quiz: [
      {
        q: 'In dieser Fabrik ___ moderne Fahrräder gebaut.',
        options: ['wird', 'werden', 'haben', 'sein'],
        answer: 1,
        explanationTr: '"moderne Fahrräder" çoğul olduğu için "werden" kullanılır.',
      },
    ],
  },
  {
    id: 'de-g12-u1',
    grade: 12,
    stage: 'high',
    unitNumber: 1,
    titleDe: 'Gesellschaft, Kultur und Perspektiven',
    focusTr: 'Kültür, toplumsal konular ve gerekçeli argüman kurma',
    grammarNoteTr: '"Einerseits ... andererseits ..." yapısı iki farklı bakış açısını dengeli biçimde karşılaştırır.',
    vocab: [
      { de: 'die Perspektive', tr: 'bakış açısı', exampleDe: 'Das Buch eröffnet eine neue Perspektive.' },
      { de: 'die Gemeinschaft', tr: 'topluluk', exampleDe: 'In einer starken Gemeinschaft hilft man sich.' },
      { de: 'beeinflussen', tr: 'etkilemek', exampleDe: 'Medien beeinflussen unsere Meinungen stark.' },
      { de: 'das Studium', tr: 'üniversite eğitimi', exampleDe: 'Nach dem Abitur beginne ich mein Studium.' },
      { de: 'zweifellos', tr: 'şüphesiz', exampleDe: 'Sprachkenntnisse sind zweifellos ein Vorteil.' },
      { de: 'argumentieren', tr: 'argüman sunmak', exampleDe: 'In der Debatte argumentierte sie sehr sachlich.' },
    ],
    dialogue: [
      { speaker: 'Kaan', textDe: 'Welche Rolle spielt Mehrsprachigkeit im Berufsleben?' },
      { speaker: 'Sofie', textDe: 'Einerseits eröffnet sie internationale Chancen, andererseits fördert sie interkulturelles Verständnis.' },
      { speaker: 'Kaan', textDe: 'Da stimme ich dir vollkommen zu.' },
    ],
    quiz: [
      {
        q: 'Karşıt iki yönü değerlendirirken kullanılan doğru yapı hangisidir?',
        options: ['Einerseits ... andererseits ...', 'Hallo ... tschüss ...', 'Und ... auch ...', 'Vor ... nach ...'],
        answer: 0,
        explanationTr: '"Einerseits ... andererseits ..." dengeli karşılaştırma bağlacıdır.',
      },
    ],
  },
];

export const SCHOOL_STAGE_META: Record<
  SchoolStageId,
  {
    labelTr: string;
    subtitleTr: string;
    grades: number[];
    rangeLabelTr: string;
    descriptionTr: string;
  }
> = {
  primary: {
    labelTr: 'İlkokul',
    subtitleTr: '2, 3 ve 4. Sınıf',
    grades: [2, 3, 4],
    rangeLabelTr: '2–4. Sınıf',
    descriptionTr:
      'Maarif Model uyumlu görsel ve işitsel etkinliklerle İngilizce veya Almanca ilk adımlarını eğlenceli ve sistemli şekilde at.',
  },
  middle: {
    labelTr: 'Ortaokul',
    subtitleTr: '5, 6, 7 ve 8. Sınıf',
    grades: [5, 6, 7, 8],
    rangeLabelTr: '5–8. Sınıf',
    descriptionTr:
      'Maarif Model uyumlu üniteler, kelime oyunları, dinleme diyalogları ve sınav hazırlık pratikleriyle iki dilde de sağlam temel kur.',
  },
  high: {
    labelTr: 'Lise',
    subtitleTr: '9, 10, 11 ve 12. Sınıf',
    grades: [9, 10, 11, 12],
    rangeLabelTr: '9–12. Sınıf',
    descriptionTr:
      'Maarif Model uyumlu lise kademelerinde hem İngilizce hem Almanca için okuma, dil bilgisi, iletişim ve sınav odaklı içeriklerle ilerle.',
  },
};
