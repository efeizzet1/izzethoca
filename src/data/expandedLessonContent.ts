import {
  DialogueTurn,
  ExpandedComprehensionQuestion,
  ExpandedUnitContent,
  GrammarGuideSection,
  TrackLang,
} from '../types';

export interface ExpandedLessonParams {
  unitKey: string;
  title: string;
  titleTr?: string;
  lang: TrackLang;
  level: string;
  grammarTopic?: string;
  seedVocab?: { word: string; tr: string }[];
  baseReading?: string;
  baseDialogue?: { speaker: string; line: string; tr?: string }[];
}

function buildEnglishGrammarGuide(
  title: string,
  grammarTopic: string,
  level: string,
  v1: string,
  v2: string,
  v3: string
): GrammarGuideSection {
  const topicLabel = grammarTopic || `Key Structures for ${title}`;
  return {
    title: `${topicLabel} (${level})`,
    summary: `In "${title}", we combine accurate sentence structure with active vocabulary (${v1}, ${v2}, ${v3}) so you can express ideas naturally across speaking, listening, reading, and writing.`,
    rules: [
      `Always check subject–verb agreement before finishing a sentence (e.g., I/We/They use base forms; He/She/It adds -s in present simple).`,
      `Place time expressions (every morning, yesterday, next week) either at the start or at the end of the clause for natural rhythm.`,
      `Use linking words (because, however, first, then, finally) to turn short sentences into cohesive paragraphs.`,
      `Match modal verbs (can, should, must, might) with the base verb without adding "to" or "-ing".`,
      `Form polite questions by inverting the auxiliary verb (Do/Does/Did/Can/Would) before the subject.`,
    ],
    table: [
      {
        form: 'Affirmative',
        structure: 'Subject + Verb / Auxiliary + Object',
        example: `Students use ${v1} carefully during class.`,
        tr: `Öğrenciler ders sırasında ${v1} ifadesini dikkatle kullanır.`,
      },
      {
        form: 'Negative',
        structure: 'Subject + do/does/did not + Base Verb',
        example: `We do not ignore ${v2} in our project.`,
        tr: `Projemizde ${v2} konusunu göz ardı etmeyiz.`,
      },
      {
        form: 'Question',
        structure: 'Auxiliary + Subject + Base Verb + ...?',
        example: `Can you describe ${v3} in your own words?`,
        tr: `${v3} kavramını kendi sözlerinle tarif edebilir misin?`,
      },
      {
        form: 'Polite Request',
        structure: 'Could / Would you + Base Verb + please?',
        example: `Could you share one example with ${v1}, please?`,
        tr: `Lütfen ${v1} ile ilgili bir örnek paylaşabilir misiniz?`,
      },
      {
        form: 'Reason Clause',
        structure: 'Main Clause + because / since + Reason',
        example: `I practice ${v2} daily because fluency takes rhythm.`,
        tr: `Akıcılık ritim gerektirdiği için her gün ${v2} çalışırım.`,
      },
    ],
    commonMistakes: [
      {
        wrong: `She don't like talking about ${v1}.`,
        right: `She doesn't like talking about ${v1}.`,
        note: 'With he/she/it, use "doesn\'t" instead of "don\'t" in the present simple.',
      },
      {
        wrong: `We should to review ${v2} before the quiz.`,
        right: `We should review ${v2} before the quiz.`,
        note: 'Never put "to" immediately after modal verbs (can, should, must, may, might).',
      },
      {
        wrong: `Yesterday I go to the workshop on ${v3}.`,
        right: `Yesterday I went to the workshop on ${v3}.`,
        note: 'Past time expressions (yesterday, last week, ago) require past simple verb forms.',
      },
    ],
    extraExamples: [
      { text: `First, notice how ${v1} fits into everyday dialogue.`, tr: `İlk olarak ${v1} ifadesinin günlük diyaloğa nasıl uyduğunu fark et.` },
      { text: `In our school club, everyone values ${v2}.`, tr: `Okul kulübümüzde herkes ${v2} kavramına değer verir.` },
      { text: `My partner asked me to explain ${v3} clearly.`, tr: `Partnerim benden ${v3} konusunu açıkça açıklamamı istedi.` },
      { text: `Although it seemed tricky at first, ${v1} became easy with practice.`, tr: `Başta zor görünse de ${v1} pratikle kolaylaştı.` },
      { text: `Should we prepare two flashcards for ${v2}?`, tr: `${v2} için iki çalışma kartı hazırlamalı mıyız?` },
      { text: `While listening, focus on the exact meaning of ${v3}.`, tr: `Dinlerken ${v3} ifadesinin tam anlamına odaklan.` },
      { text: `They are currently creating a short poster about ${v1}.`, tr: `Şu anda ${v1} hakkında kısa bir poster hazırlıyorlar.` },
      { text: `If you practice aloud, your confidence with ${v2} grows quickly.`, tr: `Sesli pratik yaparsan ${v2} konusundaki özgüvenin hızla artar.` },
    ],
  };
}

function buildGermanGrammarGuide(
  title: string,
  grammarTopic: string,
  level: string,
  v1: string,
  v2: string,
  v3: string
): GrammarGuideSection {
  const topicLabel = grammarTopic || `Wichtige Strukturen: ${title}`;
  return {
    title: `${topicLabel} (${level})`,
    summary: `In der Einheit "${title}" üben wir klare Satzstrukturen mit dem aktiven Wortschatz (${v1}, ${v2}, ${v3}). Achte auf die Verbposition an zweiter Stelle und die richtigen Artikel.`,
    rules: [
      'Im normalen Aussagesatz steht das konjugierte Verb immer an Position 2.',
      'Im Ja/Nein-Fragesatz wandert das konjugierte Verb an Position 1.',
      'Lerne jedes Nomen immer zusammen mit seinem Artikel (der / die / das) und Plural.',
      'Alle Nomen werden im Deutschen großgeschrieben.',
      'Bei trennbaren Verben (z. B. aufstehen, einkaufen) steht die Vorsilbe am Satzende.',
    ],
    table: [
      {
        form: 'Aussagesatz',
        structure: 'Subjekt + Verb (Pos. 2) + Ergänzung',
        example: `Wir üben heute ${v1} im Kurs.`,
        tr: `Bugün kursta ${v1} çalışıyoruz.`,
      },
      {
        form: 'Verneinung',
        structure: 'Subjekt + Verb + nicht / kein(e)',
        example: `Das ist heute nicht zu schwer für ${v2}.`,
        tr: `Bu bugün ${v2} için çok zor değil.`,
      },
      {
        form: 'W-Frage',
        structure: 'W-Wort + Verb (Pos. 2) + Subjekt?',
        example: `Wie erklärt man ${v3} einfach?`,
        tr: `${v3} nasıl basitçe açıklanır?`,
      },
      {
        form: 'Ja/Nein-Frage',
        structure: 'Verb (Pos. 1) + Subjekt + ...?',
        example: `Hast du Zeit für ${v1}?`,
        tr: `${v1} için zamanın var mı?`,
      },
      {
        form: 'Begründung',
        structure: 'Hauptsatz, weil + Subjekt + ... + Verb',
        example: `Ich lerne täglich, weil ${v2} Spaß macht.`,
        tr: `${v2} eğlenceli olduğu için her gün çalışıyorum.`,
      },
    ],
    commonMistakes: [
      {
        wrong: `Heute wir lernen ${v1}.`,
        right: `Heute lernen wir ${v1}.`,
        note: 'Wenn die Zeitangabe am Anfang steht, bleibt das Verb trotzdem an Position 2 (Inversion).',
      },
      {
        wrong: `Ich aufstehe um sieben Uhr.`,
        right: `Ich stehe um sieben Uhr auf.`,
        note: 'Trennbare Verben trennen die Vorsilbe und setzen sie ans Satzende.',
      },
      {
        wrong: `weil ich gehe zur schule.`,
        right: `weil ich zur Schule gehe.`,
        note: 'Nach "weil" steht das konjugierte Verb am Ende des Nebensatzes und Nomen werden großgeschrieben.',
      },
    ],
    extraExamples: [
      { text: `Zuerst hören wir einen Dialog über ${v1}.`, tr: `Önce ${v1} hakkında bir diyalog dinliyoruz.` },
      { text: `Kannst du bitte ein Beispiel mit ${v2} nennen?`, tr: `Lütfen ${v2} ile bir örnek söyleyebilir misin?` },
      { text: `In unserer Gruppe sprechen wir über ${v3}.`, tr: `Grubumuzda ${v3} hakkında konuşuyoruz.` },
      { text: `Morgen wiederholen wir die wichtigsten Ausdrücke.`, tr: `Yarın en önemli ifadeleri tekrar edeceğiz.` },
      { text: `Ich schreibe neue Wörter sofort ins Heft.`, tr: `Yeni kelimeleri hemen deftere yazarım.` },
      { text: `Sprich langsam, damit alle gut verstehen.`, tr: `Herkesin iyi anlaması için yavaş konuş.` },
      { text: `Nach dem Unterricht üben wir noch zehn Minuten.`, tr: `Dersten sonra on dakika daha alıştırma yaparız.` },
      { text: `Regelmäßiges Hören macht die Aussprache sicher.`, tr: `Düzenli dinleme telaffuzu sağlamlaştırır.` },
    ],
  };
}

export function getExpandedUnitContent(params: ExpandedLessonParams): ExpandedUnitContent {
  const { title, titleTr, lang, level, grammarTopic = '', seedVocab = [], baseReading, baseDialogue } = params;
  const v1 = seedVocab[0]?.word || (lang === 'de' ? 'die Sprache' : 'communication');
  const v2 = seedVocab[1]?.word || (lang === 'de' ? 'der Alltag' : 'daily practice');
  const v3 = seedVocab[2]?.word || (lang === 'de' ? 'das Beispiel' : 'teamwork');
  const v4 = seedVocab[3]?.word || (lang === 'de' ? 'die Übung' : 'curiosity');
  const displayTr = titleTr || title;

  if (lang === 'de') {
    const grammarGuide = buildGermanGrammarGuide(title, grammarTopic, level, v1, v2, v3);
    const readingParagraphs = [
      baseReading ||
        `Im Mittelpunkt der Einheit "${title}" (${level}) steht das aktive Sprechen und Verstehen im Alltag. Viele Lernende bemerken schnell, dass Wörter wie ${v1}, ${v2} und ${v3} erst im Zusammenhang wirklich lebendig werden. Deshalb verbinden wir hier kurze Texte, Hörübungen und echte Dialoge.`,
      `Am Morgen bereiten sich zwei Kursteilnehmer, Lukas und Elif, gemeinsam auf ein kleines Projekt vor. Sie notieren wichtige Nomen mit ihren Artikeln, lesen die Sätze zweimal laut vor und erklären sich gegenseitig neue Bedeutungen. Schon nach fünfzehn Minuten können sie frei über ${v2} sprechen.`,
      `Am Ende des Tages fassen sie ihre Fortschritte zusammen: Wer regelmäßig kleine Einheiten übt, gewinnt Sicherheit bei der Wortstellung und beim Hörverstehen. Fehler sind dabei kein Hindernis, sondern ein hilfreicher Teil des Lernprozesses rund um ${v4}.`,
    ];

    const listeningDialogue: DialogueTurn[] =
      baseDialogue && baseDialogue.length >= 4
        ? baseDialogue.map((d) => ({
            speaker: d.speaker,
            line: d.line,
            tr: d.tr || 'Bu cümleyi bağlam içinde dinleyip tekrar edin.',
          }))
        : [
            { speaker: 'Elif', line: `Hallo Lukas! Hast du heute Zeit für die Einheit "${title}"?`, tr: `Merhaba Lukas! Bugün "${title}" ünitesi için zamanın var mı?` },
            { speaker: 'Lukas', line: `Ja, sehr gern! Ich möchte vor allem ${v1} und ${v2} üben.`, tr: `Evet, memnuniyetle! Özellikle ${v1} ve ${v2} çalışmak istiyorum.` },
            { speaker: 'Elif', line: `Perfekt. Zuerst lesen wir den Text langsam und achten auf die Verben.`, tr: `Harika. Önce metni yavaşça okuyalım ve fiillere dikkat edelim.` },
            { speaker: 'Lukas', line: `Gute Idee. Danach bilden wir fünf eigene Sätze mit ${v3}.`, tr: `İyi fikir. Sonra ${v3} ile beş kendi cümlemizi kuralım.` },
            { speaker: 'Elif', line: `Und zum Schluss machen wir das Quiz für extra Erfahrungspunkte!`, tr: `Ve sonunda ekstra XP için testi çözelim!` },
            { speaker: 'Lukas', line: `Abgemacht! Wenn wir laut sprechen, merken wir uns alles viel schneller.`, tr: `Anlaştık! Yüksek sesle konuşursak her şeyi çok daha hızlı hatırlarız.` },
          ];

    const readingQuestions: ExpandedComprehensionQuestion[] = [
      {
        q: `Worum geht es im ersten Absatz der Einheit "${title}"?`,
        options: [
          'Nur um mathematische Formeln',
          'Um aktives Sprechen und Wörter im Zusammenhang',
          'Um lange Ferien ohne Lernen',
          'Um das Abschalten von Büchern',
        ],
        answer: 1,
        explanation: 'Der Text betont, dass Wörter erst im Zusammenhang (Dialoge und Texte) lebendig werden.',
      },
      {
        q: 'Wie bereiten sich Lukas und Elif auf das Projekt vor?',
        options: [
          'Sie notieren Nomen mit Artikeln und lesen laut vor.',
          'Sie schlafen den ganzen Vormittag.',
          'Sie schreiben nur Zahlen auf.',
          'Sie ignorieren alle neuen Wörter.',
        ],
        answer: 0,
        explanation: 'Beide notieren Artikel, lesen laut vor und erklären sich Bedeutungen gegenseitig.',
      },
      {
        q: 'Wie lange üben sie, bevor sie frei sprechen können?',
        options: ['Drei Stunden', 'Zwei Wochen', 'Fünfzehn Minuten', 'Eine Minute'],
        answer: 2,
        explanation: 'Im zweiten Absatz steht: "Schon nach fünfzehn Minuten können sie frei sprechen."',
      },
      {
        q: 'Welche Rolle spielen Fehler laut dem Text?',
        options: [
          'Sie beenden das Lernen sofort.',
          'Sie sind ein hilfreicher Teil des Lernprozesses.',
          'Sie dürfen nie besprochen werden.',
          'Sie sind nur bei Prüfungen erlaubt.',
        ],
        answer: 1,
        explanation: 'Der dritte Absatz erklärt, dass Fehler ein hilfreicher Teil des Lernens sind.',
      },
      {
        q: 'Was stärkt regelmäßiges Üben in kleinen Einheiten?',
        options: [
          'Wortstellung und Hörverstehen',
          'Nur das Zeichnen',
          'Nur das Tippen auf dem Handy',
          'Vergessen von Artikeln',
        ],
        answer: 0,
        explanation: 'Kleine tägliche Einheiten bringen Sicherheit bei Wortstellung und Hörverstehen.',
      },
    ];

    const listeningQuestions: ExpandedComprehensionQuestion[] = [
      {
        q: 'Was möchte Lukas besonders üben?',
        options: [`${v1} und ${v2}`, 'Nur Sportarten', 'Nur Wetterdaten', 'Nur Farben'],
        answer: 0,
        explanation: `Lukas sagt deutlich, dass er vor allem ${v1} und ${v2} üben möchte.`,
      },
      {
        q: 'Was machen Elif und Lukas zuerst?',
        options: [
          'Sie verlassen das Klassenzimmer.',
          'Sie lesen den Text langsam und achten auf Verben.',
          'Sie überspringen den Dialog.',
          'Sie schreiben sofort die Prüfung.',
        ],
        answer: 1,
        explanation: 'Elif schlägt vor, den Text zuerst langsam zu lesen und auf die Verben zu achten.',
      },
      {
        q: `Wie viele eigene Sätze bilden sie mit ${v3}?`,
        options: ['Zwei', 'Drei', 'Fünf', 'Zehn'],
        answer: 2,
        explanation: `Lukas sagt: "Danach bilden wir fünf eigene Sätze mit ${v3}."`,
      },
      {
        q: 'Was machen sie zum Schluss?',
        options: ['Ein Quiz für extra XP', 'Eine Pause von zwei Tagen', 'Ein Lied singen', 'Nichts'],
        answer: 0,
        explanation: 'Elif möchte zum Schluss das Quiz machen.',
      },
      {
        q: 'Warum sprechen sie laut?',
        options: [
          'Weil sie im Konzert sind',
          'Weil man sich so alles viel schneller merkt',
          'Weil das Licht aus ist',
          'Weil sie kein Heft haben',
        ],
        answer: 1,
        explanation: 'Lautes Sprechen hilft beim schnelleren Merken.',
      },
    ];

    return {
      grammarGuide,
      readingTitle: `Lesetext: ${title} im Alltag`,
      readingParagraphs,
      readingQuestions,
      listeningTitle: `Hördialog: Gemeinsam lernen (${title})`,
      listeningDialogue,
      listeningQuestions,
      speakingTasks: [
        {
          title: `Rollenspiel: ${title}`,
          scenario: `Du sprichst mit einem Lernpartner über ${displayTr} und möchtest drei neue Wörter anwenden.`,
          roleA: `Frag deinen Partner, wie er oder sie ${v1} im Alltag verwendet.`,
          roleB: `Antworte freundlich und gib ein klares Beispiel mit ${v2}.`,
          keyPhrases: [
            `Meiner Meinung nach ist ${v1} sehr wichtig.`,
            `Kannst du mir ein Beispiel mit ${v2} geben?`,
            `Ich übe ${v3} gern laut.`,
          ],
          modelAnswer: `Hallo! Im Alltag benutze ich ${v1} oft mit Freunden. Zum Beispiel üben wir ${v2} jeden Nachmittag zehn Minuten lang.`,
          tip: 'Achte darauf, das Verb immer auf Position 2 zu halten und deutlich zu betonen.',
        },
        {
          title: 'Mini-Präsentation (60 Sekunden)',
          scenario: `Stelle das Thema "${title}" in 5–6 klaren Sätzen vor.`,
          roleA: 'Nenne das Thema, zwei Schlüsselwörter und ein eigenes Erlebnis.',
          roleB: 'Höre zu und stelle zwei W-Fragen (Was? Warum? Wann?).',
          keyPhrases: [
            `Heute spreche ich über ${title}.`,
            `Besonders interessant finde ich ${v3}.`,
            `Zum Schluss möchte ich sagen, dass ...`,
          ],
          modelAnswer: `Heute spreche ich über ${title}. Ich finde ${v1} besonders nützlich. Wenn wir jeden Tag üben, verstehen wir ${v4} immer besser.`,
          tip: 'Atme ruhig vor jedem neuen Satz und sprich langsam.',
        },
      ],
      writingWorkshop: {
        title: `Schreibwerkstatt: ${title}`,
        prompt: `Schreibe einen kurzen Abschnitt über "${title}". Nutze mindestens drei Wörter aus der Einheit (${v1}, ${v2}, ${v3}) und zwei Verbindungswörter.`,
        minWords: 45,
        connectors: ['zuerst', 'danach', 'aber', 'weil', 'deshalb', 'zum Schluss'],
        outline: [
          'Einleitung: Nenne das Thema in einem klaren Satz.',
          'Hauptteil: Gib zwei konkrete Beispiele mit Nomen + Artikel.',
          'Schluss: Schreibe einen kurzen Tipp oder deine Meinung.',
        ],
        modelText: `Heute lerne ich das Thema "${title}". Zuerst wiederhole ich wichtige Wörter wie ${v1} und ${v2}, weil sie im Alltag oft vorkommen. Danach schreibe ich zwei Beispiele mit ${v3} in mein Heft. Manchmal mache ich einen kleinen Fehler, aber deshalb lerne ich weiter. Zum Schluss überprüfe ich alle Artikel und Großbuchstaben.`,
        rubric: [
          'Verbposition (Pos. 2) korrekt',
          'Nomen großgeschrieben & mit Artikel',
          'Mindestens 3 Einheitswörter verwendet',
          'Verbindungswörter sinnvoll eingebaut',
        ],
      },
      checkpointQuiz: [
        ...readingQuestions.slice(0, 3),
        {
          q: 'Wo steht das konjugierte Verb im deutschen Aussagesatz?',
          options: ['Am Satzende', 'Immer an Position 2', 'Immer nach dem Komma', 'An Position 4'],
          answer: 1,
          explanation: 'Die Grundregel im deutschen Aussagesatz ist Verb an Position 2.',
        },
        {
          q: 'Welcher Satz ist grammatikalisch richtig?',
          options: [
            `Heute ich lerne ${v1}.`,
            `Heute lerne ich ${v1}.`,
            `Heute lernen ich ${v1}.`,
            `Heute ich lernen ${v1}.`,
          ],
          answer: 1,
          explanation: 'Nach "Heute" folgt direkt das konjugierte Verb "lerne", danach das Subjekt "ich".',
        },
        {
          q: 'Was gilt für alle deutschen Nomen?',
          options: [
            'Sie werden immer kleingeschrieben.',
            'Sie werden immer großgeschrieben.',
            'Sie haben niemals Artikel.',
            'Sie stehen nur in Fragen.',
          ],
          answer: 1,
          explanation: 'Im Deutschen werden sämtliche Nomen großgeschrieben.',
        },
      ],
    };
  }

  // English expanded lesson content
  const grammarGuide = buildEnglishGrammarGuide(title, grammarTopic, level, v1, v2, v3);
  const readingParagraphs = [
    baseReading ||
      `In "${title}" (${level}), learners explore real-life communication through rich vocabulary, structured grammar, and meaningful stories. Rather than memorizing isolated words like ${v1} or ${v2}, we observe how speakers combine them naturally inside clear everyday situations.`,
    `During this week's project, two classmates—Deniz and Emma—compared how they prepare for lessons on ${title}. Deniz listens to short dialogues twice before checking the transcript, while Emma writes three personalized sentences using ${v1}, ${v2}, and ${v3}. Together they noticed that mixing listening, reading, and speaking turns passive recognition into confident fluency.`,
    `By the end of the unit, every student can describe key ideas related to ${title}, ask polite follow-up questions, and write a well-organized paragraph. Steady daily curiosity about ${v4} builds lasting language confidence across school exams and real international conversations.`,
  ];

  const listeningDialogue: DialogueTurn[] =
    baseDialogue && baseDialogue.length >= 4
      ? baseDialogue.map((d) => ({
          speaker: d.speaker,
          line: d.line,
          tr: d.tr || 'Bu satırı dikkatle dinleyip tonlamayı taklit edin.',
        }))
      : [
          { speaker: 'Deniz', line: `Hi Emma! Ready to practice our unit "${title}"?`, tr: `Selam Emma! "${title}" ünitemizi çalışmaya hazır mısın?` },
          { speaker: 'Emma', line: `Definitely! I want to get comfortable using ${v1} and ${v2}.`, tr: `Kesinlikle! ${v1} ve ${v2} ifadelerini rahatça kullanmak istiyorum.` },
          { speaker: 'Deniz', line: `Let's listen to the passage first and take quick notes on key details.`, tr: `Önce parçayı dinleyelim ve önemli ayrıntılara hızlıca not alalım.` },
          { speaker: 'Emma', line: `Great plan. After that, I'll ask you two questions about ${v3}.`, tr: `Harika plan. Ondan sonra sana ${v3} hakkında iki soru soracağım.` },
          { speaker: 'Deniz', line: `Sounds good! Remember to connect your answers with because or however.`, tr: `Kulağa hoş geliyor! Yanıtlarını because veya however ile bağlamayı unutma.` },
          { speaker: 'Emma', line: `Deal! Then we'll take the checkpoint quiz and unlock the next skill node.`, tr: `Anlaştık! Sonra kontrol testini çözer ve bir sonraki beceri adımının kilidini açarız.` },
        ];

  const readingQuestions: ExpandedComprehensionQuestion[] = [
    {
      q: `What is the main focus of the unit "${title}"?`,
      options: [
        'Memorizing isolated word lists silently',
        'Using real-life vocabulary and grammar inside meaningful situations',
        'Skipping reading and listening completely',
        'Copying sentences without understanding',
      ],
      answer: 1,
      explanation: 'Paragraph 1 emphasizes combining vocabulary and grammar inside authentic contexts.',
    },
    {
      q: 'How does Deniz prepare for listening tasks?',
      options: [
        'He reads only the final word.',
        'He listens to short dialogues twice before checking the transcript.',
        'He avoids audio entirely.',
        'He memorizes page numbers.',
      ],
      answer: 1,
      explanation: 'Paragraph 2 states that Deniz listens twice before looking at the transcript.',
    },
    {
      q: 'What strategy does Emma use with new vocabulary?',
      options: [
        'She deletes unfamiliar words.',
        'She writes three personalized sentences with target words.',
        'She waits until the night before an exam.',
        'She translates only nouns.',
      ],
      answer: 1,
      explanation: 'Emma builds three personalized sentences using the unit target words.',
    },
    {
      q: 'What happens when students mix listening, reading, and speaking?',
      options: [
        'They lose focus quickly.',
        'Passive recognition turns into confident fluency.',
        'Grammar becomes irrelevant.',
        'Pronunciation stays unchanged.',
      ],
      answer: 1,
      explanation: 'Combining all core skills transforms passive knowledge into active fluency.',
    },
    {
      q: 'According to the text, what fuels lasting language confidence?',
      options: [
        'Studying once a month for four hours',
        'Steady daily curiosity and organized practice',
        'Avoiding mistakes at all costs',
        'Speaking only single words',
      ],
      answer: 1,
      explanation: 'Paragraph 3 highlights steady daily curiosity and consistent practice.',
    },
  ];

  const listeningQuestions: ExpandedComprehensionQuestion[] = [
    {
      q: 'Which two vocabulary items does Emma want to practice most?',
      options: [`${v1} and ${v2}`, 'Colors and numbers only', 'Days of the week', 'Sports equipment'],
      answer: 0,
      explanation: `Emma explicitly mentions getting comfortable with ${v1} and ${v2}.`,
    },
    {
      q: 'What does Deniz suggest doing first?',
      options: [
        'Taking the final exam immediately',
        'Listening to the passage and taking quick notes',
        'Writing a five-page story',
        'Turning off the audio',
      ],
      answer: 1,
      explanation: 'Deniz proposes listening first and taking notes on key details.',
    },
    {
      q: `How many questions will Emma ask about ${v3}?`,
      options: ['One', 'Two', 'Four', 'Six'],
      answer: 1,
      explanation: `Emma says she will ask two questions about ${v3}.`,
    },
    {
      q: 'Which linking words does Deniz remind Emma to use?',
      options: ['Always and never', 'Because and however', 'Fast and slow', 'Big and small'],
      answer: 1,
      explanation: 'Deniz encourages connecting answers with "because" or "however".',
    },
    {
      q: 'What will they do after finishing the practice?',
      options: [
        'Take the checkpoint quiz and unlock the next skill node',
        'Close the website immediately',
        'Forget their notes',
        'Repeat only the first greeting',
      ],
      answer: 0,
      explanation: 'They plan to take the checkpoint quiz to advance along the skill tree.',
    },
  ];

  return {
    grammarGuide,
    readingTitle: `Reading Passage: Exploring ${title}`,
    readingParagraphs,
    readingQuestions,
    listeningTitle: `Listening Studio: ${title} in Action`,
    listeningDialogue,
    listeningQuestions,
    speakingTasks: [
      {
        title: `Pair Roleplay: ${title}`,
        scenario: `You and a classmate are discussing ${displayTr} during an international exchange meetup.`,
        roleA: `Ask your partner politely how ${v1} affects their daily routine or school life.`,
        roleB: `Respond with two clear details using ${v2} and connect your reason with "because".`,
        keyPhrases: [
          `In my opinion, ${v1} plays an important role because...`,
          `Could you give me an example of ${v2}?`,
          `That sounds interesting! What about ${v3}?`,
        ],
        modelAnswer: `Personally, I think ${v1} makes daily life much clearer. For example, whenever I practice ${v2} with a friend, I feel more confident speaking about ${v3}.`,
        tip: 'Pause slightly after linking words (however, for example, finally) so your listener follows effortlessly.',
      },
      {
        title: '60-Second Fluency Challenge',
        scenario: `Deliver a mini-talk explaining why "${title}" matters to young learners today.`,
        roleA: 'Open with a hook, share two supporting points, and end with a short recommendation.',
        roleB: 'Listen actively and ask one follow-up question starting with "Why" or "How".',
        keyPhrases: [
          `Today I'd like to talk about ${title}.`,
          `First of all, ${v3} helps us...`,
          `To sum up, small daily steps make a huge difference.`,
        ],
        modelAnswer: `Today I'd like to talk about ${title}. First, understanding ${v1} helps us communicate clearly. Second, practicing ${v4} builds confidence every week. To sum up, consistent practice always beats cramming.`,
        tip: 'Keep a steady, calm pace instead of rushing through your sentences.',
      },
    ],
    writingWorkshop: {
      title: `Writing Workshop: ${title}`,
      prompt: `Write a structured paragraph about "${title}". Use at least three target words (${v1}, ${v2}, ${v3}) and at least two connectors from the list below.`,
      minWords: 50,
      connectors: ['first', 'in addition', 'however', 'because', 'for example', 'finally'],
      outline: [
        'Topic Sentence: State your main idea about the unit theme clearly.',
        'Supporting Sentences: Give 2 concrete examples using unit vocabulary.',
        'Concluding Sentence: Summarize your thought or offer practical advice.',
      ],
      modelText: `Exploring "${title}" has helped me communicate more naturally in English. First, I learned how to use ${v1} and ${v2} inside real sentences instead of memorizing isolated lists. For example, when I describe ${v3} to a classmate, I always explain my reason using clear linking words. In addition, listening twice improves both pronunciation and confidence. However, fluency never happens overnight. Finally, practicing a few minutes every day brings steady progress.`,
      rubric: [
        'Clear topic sentence & logical conclusion',
        'Correct grammar & verb tense consistency',
        'At least 3 unit vocabulary terms used naturally',
        'Cohesive connectors (first, however, because, finally)',
      ],
    },
    checkpointQuiz: [
      ...readingQuestions.slice(0, 3),
      {
        q: 'Choose the grammatically accurate sentence.',
        options: [
          `She don't understand ${v1}.`,
          `She doesn't understand ${v1}.`,
          `She not understands ${v1}.`,
          `She doesn't understands ${v1}.`,
        ],
        answer: 1,
        explanation: 'Present simple negatives with he/she/it use "doesn\'t + base verb".',
      },
      {
        q: 'Which option uses a modal verb correctly?',
        options: [
          `We should to practice ${v2}.`,
          `We should practicing ${v2}.`,
          `We should practice ${v2}.`,
          `We shoulds practice ${v2}.`,
        ],
        answer: 2,
        explanation: 'Modal verbs like "should" are always followed directly by the base verb.',
      },
      {
        q: 'Which connector introduces a contrast between two ideas?',
        options: ['Because', 'First', 'However', 'Finally'],
        answer: 2,
        explanation: '"However" signals contrast between the previous idea and the next one.',
      },
    ],
  };
}
