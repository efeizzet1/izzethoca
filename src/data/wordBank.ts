export interface BankWord {
  word: string;
  tr: string;
  clue: string;
  exampleEn: string;
  category: string;
  level: 'A1–A2' | 'B1' | 'B2' | 'C1';
}

export interface WordDeckMeta {
  id: string;
  label: string;
  shortLabel: string;
  level: string;
  description: string;
}

export const WORD_DECKS: WordDeckMeta[] = [
  { id: 'all', label: 'Karma Sözcük Havuzu', shortLabel: 'Karma', level: 'A1–C1', description: 'Tüm kategorilerden dengeli seçilmiş kelimeler' },
  { id: 'daily', label: 'Günlük İletişim', shortLabel: 'Günlük', level: 'A1–A2', description: 'Ev, okul ve sosyal yaşamda sık geçen ifadeler' },
  { id: 'academic', label: 'Akademik Sözcükler', shortLabel: 'Akademik', level: 'B2–C1', description: 'Makale, rapor ve üniversite dersleri için temel terimler' },
  { id: 'lgs', label: 'LGS Hazırlık Paketi', shortLabel: 'LGS', level: 'A2–B1', description: '8. sınıf düzeyi diyalog ve okuma kelimeleri' },
  { id: 'ydt', label: 'YDT / YKS-Dil Paketi', shortLabel: 'YDT', level: 'B2–C1', description: 'Üniversite dil sınavı odaklı yüksek frekanslı kelimeler' },
  { id: 'yds', label: 'YDS / YÖKDİL Paketi', shortLabel: 'YDS', level: 'B2–C1', description: 'Bağlaç, fiil ve sıfat ağırlıklı akademik havuz' },
  { id: 'travel', label: 'Seyahat & Kültür', shortLabel: 'Seyahat', level: 'A2–B2', description: 'Yolculuk, konaklama ve keşif sözcükleri' },
  { id: 'tech', label: 'Teknoloji & Bilim', shortLabel: 'Teknoloji', level: 'B1–B2', description: 'Dijital dünya, veri ve buluş kavramları' },
  { id: 'health', label: 'Sağlık & Yaşam', shortLabel: 'Sağlık', level: 'A2–B2', description: 'Beslenme, spor ve iyi yaşam sözlüğü' },
  { id: 'nature', label: 'Doğa & Çevre', shortLabel: 'Doğa', level: 'A2–B2', description: 'İklim, sürdürülebilirlik ve ekosistem terimleri' },
  { id: 'phrasal', label: 'Phrasal Verbs', shortLabel: 'Phrasal', level: 'B1–B2', description: 'Günlük ve sınav İngilizcesinde deyimsel fiiller' },
  { id: 'idioms', label: 'Deyimler (Idioms)', shortLabel: 'Deyimler', level: 'B2–C1', description: 'Konuşma akıcılığı kazandıran özgün kalıplar' },
  { id: 'synant', label: 'Eş & Zıt Anlamlılar', shortLabel: 'Eş/Zıt', level: 'B1–C1', description: 'Sınavlarda sık karşılaştırılan anlam çiftleri' },
];

export const WORD_BANK: BankWord[] = [
  // Daily
  { word: 'cheerful', tr: 'neşeli', clue: 'Always smiling and spreading positive energy.', exampleEn: 'Our neighbor is remarkably cheerful even on rainy Mondays.', category: 'daily', level: 'A1–A2' },
  { word: 'borrow', tr: 'ödünç almak', clue: 'Take something temporarily and return it later.', exampleEn: 'Could I borrow your stapler for a minute?', category: 'daily', level: 'A1–A2' },
  { word: 'neighbor', tr: 'komşu', clue: 'Someone living right next door to you.', exampleEn: 'My neighbor baked fresh bread and shared a loaf.', category: 'daily', level: 'A1–A2' },
  { word: 'schedule', tr: 'program / takvim', clue: 'A written list showing times of tasks or classes.', exampleEn: 'I checked my weekly schedule before booking the dentist.', category: 'daily', level: 'A1–A2' },
  { word: 'polite', tr: 'kibar', clue: 'Speaking and acting with good manners.', exampleEn: 'A polite greeting makes every conversation easier.', category: 'daily', level: 'A1–A2' },
  { word: 'quiet', tr: 'sessiz', clue: 'Making very little or no noise.', exampleEn: 'The reading hall stays quiet during afternoon study.', category: 'daily', level: 'A1–A2' },
  { word: 'grocery', tr: 'market alışverişi', clue: 'Everyday food and household items from a store.', exampleEn: 'We wrote a short grocery list before heading out.', category: 'daily', level: 'A1–A2' },
  { word: 'umbrella', tr: 'şemsiye', clue: 'A foldable tool that keeps rain off you.', exampleEn: 'Grab an umbrella because dark clouds are gathering.', category: 'daily', level: 'A1–A2' },
  { word: 'laundry', tr: 'çamaşır', clue: 'Clothes waiting to be washed or folded.', exampleEn: 'Sunday morning is when we finish the laundry.', category: 'daily', level: 'A1–A2' },
  { word: 'tidy', tr: 'düzenli', clue: 'Clean and arranged neatly in order.', exampleEn: 'Keeping a tidy desk helps me concentrate better.', category: 'daily', level: 'A1–A2' },
  { word: 'recipe', tr: 'yemek tarifi', clue: 'Step-by-step instructions to prepare a dish.', exampleEn: 'My grandmother shared her secret lentil soup recipe.', category: 'daily', level: 'A1–A2' },
  { word: 'curious', tr: 'meraklı', clue: 'Eager to ask questions and learn new facts.', exampleEn: 'Curious learners discover answers much faster.', category: 'daily', level: 'A1–A2' },

  // Academic
  { word: 'analyze', tr: 'çözümlemek / incelemek', clue: 'Examine something carefully in detail to understand it.', exampleEn: 'Historians analyze primary letters to reconstruct events.', category: 'academic', level: 'B2' },
  { word: 'hypothesis', tr: 'varsayım / hipotez', clue: 'A testable explanation proposed before an experiment.', exampleEn: 'Their initial hypothesis was supported by the lab data.', category: 'academic', level: 'C1' },
  { word: 'evidence', tr: 'kanıt / bulgu', clue: 'Facts or signs proving whether a claim is true.', exampleEn: 'The essay needs stronger evidence from recent surveys.', category: 'academic', level: 'B2' },
  { word: 'evaluate', tr: 'değerlendirmek', clue: 'Judge the quality, value, or accuracy of something.', exampleEn: 'Teachers evaluate projects using clear criteria.', category: 'academic', level: 'B2' },
  { word: 'coherent', tr: 'tutarlı / bütünlüklü', clue: 'Logical, well-organized, and easy to follow.', exampleEn: 'A coherent argument connects each paragraph smoothly.', category: 'academic', level: 'C1' },
  { word: 'methodology', tr: 'yöntem bilimi', clue: 'A structured system of methods used in research.', exampleEn: 'The paper explains its research methodology in section two.', category: 'academic', level: 'C1' },
  { word: 'significant', tr: 'önemli / kayda değer', clue: 'Large or important enough to have a clear effect.', exampleEn: 'There was a significant rise in renewable energy use.', category: 'academic', level: 'B2' },
  { word: 'summarize', tr: 'özetlemek', clue: 'State the main points briefly in your own words.', exampleEn: 'Please summarize the chapter in five clear sentences.', category: 'academic', level: 'B2' },
  { word: 'perspective', tr: 'bakış açısı', clue: 'A particular attitude or way of viewing an issue.', exampleEn: 'Studying abroad offers a fresh cultural perspective.', category: 'academic', level: 'B2' },
  { word: 'framework', tr: 'çerçeve / yapı', clue: 'A basic structure supporting a theory or plan.', exampleEn: 'They built a practical framework for group debates.', category: 'academic', level: 'C1' },

  // LGS
  { word: 'reliable', tr: 'güvenilir', clue: 'Someone you can always count on and trust.', exampleEn: 'A reliable teammate never misses project deadlines.', category: 'lgs', level: 'B1' },
  { word: 'honest', tr: 'dürüst', clue: 'Always telling the truth without hiding facts.', exampleEn: 'She gave an honest opinion about my drawing.', category: 'lgs', level: 'A1–A2' },
  { word: 'backup', tr: 'desteklemek / yedek', clue: 'Stand by a friend or keep an extra copy of data.', exampleEn: 'Real companions always back each other up.', category: 'lgs', level: 'B1' },
  { word: 'ingredient', tr: 'malzeme (yemek)', clue: 'One of the items mixed together to cook a meal.', exampleEn: 'Fresh basil is the main ingredient in that sauce.', category: 'lgs', level: 'A1–A2' },
  { word: 'slice', tr: 'dilimlemek', clue: 'Cut bread, fruit, or cheese into thin flat pieces.', exampleEn: 'Slice two ripe tomatoes for the breakfast plate.', category: 'lgs', level: 'A1–A2' },
  { word: 'available', tr: 'müsait / uygun', clue: 'Free to meet or ready to be used.', exampleEn: 'I am afraid the manager is not available until noon.', category: 'lgs', level: 'B1' },
  { word: 'attachment', tr: 'dosya eki', clue: 'A file or image sent along with an email.', exampleEn: 'Do not forget to open the PDF attachment in my mail.', category: 'lgs', level: 'B1' },
  { word: 'cautious', tr: 'tedbirli / dikkatli', clue: 'Being careful to avoid unnecessary danger.', exampleEn: 'Climbers remain cautious whenever winds grow strong.', category: 'lgs', level: 'B1' },
  { word: 'ancient', tr: 'antik / çok eski', clue: 'Belonging to a period thousands of years ago.', exampleEn: 'Tourists admired the ancient stone amphitheater.', category: 'lgs', level: 'A1–A2' },
  { word: 'earthquake', tr: 'deprem', clue: 'A sudden shaking of the ground beneath us.', exampleEn: 'Every home should keep an earthquake emergency kit.', category: 'lgs', level: 'B1' },
  { word: 'invention', tr: 'icat / buluş', clue: 'A brand-new device or idea created for the first time.', exampleEn: 'The printing press was a life-changing invention.', category: 'lgs', level: 'B1' },
  { word: 'generous', tr: 'cömert', clue: 'Happy to share time, help, or belongings with others.', exampleEn: 'Our host was warm and generous with every guest.', category: 'lgs', level: 'B1' },

  // YDT
  { word: 'inevitable', tr: 'kaçınılmaz', clue: 'Certain to happen and impossible to avoid.', exampleEn: 'Gradual change is an inevitable part of urban growth.', category: 'ydt', level: 'C1' },
  { word: 'elaborate', tr: 'ayrıntılı / detaylandırmak', clue: 'Explain in greater detail or richly designed.', exampleEn: 'Could you elaborate on your second proposal?', category: 'ydt', level: 'C1' },
  { word: 'ambiguity', tr: 'belirsizlik / çok anlamlılık', clue: 'Having more than one possible interpretation.', exampleEn: 'Clear definitions eliminate ambiguity in legal texts.', category: 'ydt', level: 'C1' },
  { word: 'resilient', tr: 'dayanıklı / çabuk toparlanan', clue: 'Able to recover quickly after tough setbacks.', exampleEn: 'Local communities proved remarkably resilient after the storm.', category: 'ydt', level: 'C1' },
  { word: 'consequence', tr: 'sonuç / netice', clue: 'A result that follows directly from an action.', exampleEn: 'Water scarcity is a serious consequence of prolonged drought.', category: 'ydt', level: 'B2' },
  { word: 'diminish', tr: 'azalmak / küçülmek', clue: 'Become smaller, weaker, or less intense over time.', exampleEn: 'Noise levels diminish rapidly once the highway closes.', category: 'ydt', level: 'C1' },
  { word: 'prominent', tr: 'öne çıkan / seçkin', clue: 'Well-known, noticeable, and influential.', exampleEn: 'She is a prominent researcher in marine biology.', category: 'ydt', level: 'C1' },
  { word: 'substitute', tr: 'yerine koymak / vekil', clue: 'Use one thing or person in place of another.', exampleEn: 'You can substitute honey for refined sugar here.', category: 'ydt', level: 'B2' },
  { word: 'prevalent', tr: 'yaygın', clue: 'Widespread and commonly found in a region or era.', exampleEn: 'Remote collaboration is now prevalent across software teams.', category: 'ydt', level: 'C1' },
  { word: 'interpret', tr: 'yorumlamak', clue: 'Explain the meaning of a message, chart, or action.', exampleEn: 'Students learned to interpret climate graphs accurately.', category: 'ydt', level: 'B2' },

  // YDS
  { word: 'substantial', tr: 'önemli miktarda / büyük', clue: 'Considerable in size, amount, or importance.', exampleEn: 'Solar farms received substantial investment last year.', category: 'yds', level: 'C1' },
  { word: 'attribute', tr: 'atfetmek / bağlamak', clue: 'Regard something as caused by a particular factor.', exampleEn: 'Experts attribute the recovery to stricter protection laws.', category: 'yds', level: 'C1' },
  { word: 'crucial', tr: 'hayati / kritik', clue: 'Extremely important for the success of something.', exampleEn: 'Early diagnosis plays a crucial role in treatment.', category: 'yds', level: 'B2' },
  { word: 'implement', tr: 'uygulamak / hayata geçirmek', clue: 'Put a plan, policy, or decision into action.', exampleEn: 'The city plans to implement bike-only lanes this spring.', category: 'yds', level: 'B2' },
  { word: 'deteriorate', tr: 'kötüleşmek / bozulmak', clue: 'Gradually become worse in quality or condition.', exampleEn: 'Without maintenance, wooden bridges deteriorate quickly.', category: 'yds', level: 'C1' },
  { word: 'acknowledge', tr: 'kabul etmek / onaylamak', clue: 'Accept or admit the existence or truth of something.', exampleEn: 'The committee acknowledged the need for better lighting.', category: 'yds', level: 'B2' },
  { word: 'fluctuate', tr: 'dalgalanmak', clue: 'Rise and fall irregularly between levels.', exampleEn: 'Coastal temperatures fluctuate less than inland areas.', category: 'yds', level: 'C1' },
  { word: 'comprehensive', tr: 'kapsamlı', clue: 'Including nearly all elements or details.', exampleEn: 'They published a comprehensive guide on soil health.', category: 'yds', level: 'C1' },
  { word: 'mitigate', tr: 'hafifletmek / azaltmak', clue: 'Make a problem or risk less severe or harmful.', exampleEn: 'Planting shade trees helps mitigate urban heatwaves.', category: 'yds', level: 'C1' },
  { word: 'trigger', tr: 'tetiklemek / başlatmak', clue: 'Cause a sudden event or chain reaction.', exampleEn: 'A single spark can trigger a dangerous forest fire.', category: 'yds', level: 'B2' },

  // Travel
  { word: 'itinerary', tr: 'gezi planı', clue: 'A detailed route and schedule for a trip.', exampleEn: 'We mapped out a four-day itinerary for Cappadocia.', category: 'travel', level: 'B2' },
  { word: 'departure', tr: 'kalkış / ayrılış', clue: 'The act or scheduled time of leaving on a journey.', exampleEn: 'Check the departure screen for our gate number.', category: 'travel', level: 'B1' },
  { word: 'souvenir', tr: 'hediyelik eşya', clue: 'A small item bought to remember a visited place.', exampleEn: 'I bought a painted ceramic magnet as a souvenir.', category: 'travel', level: 'A1–A2' },
  { word: 'compass', tr: 'pusula', clue: 'An instrument that always points toward north.', exampleEn: 'Hikers carry a compass when trails lack signs.', category: 'travel', level: 'B1' },
  { word: 'luggage', tr: 'bagaj / bavul', clue: 'Bags and suitcases carried by a traveler.', exampleEn: 'Light luggage makes transferring between trains simple.', category: 'travel', level: 'A1–A2' },
  { word: 'harbor', tr: 'liman', clue: 'A sheltered area of water where boats dock safely.', exampleEn: 'Wooden fishing boats lined the quiet harbor at dawn.', category: 'travel', level: 'B1' },
  { word: 'landmark', tr: 'simge yapı', clue: 'A famous building or feature easily seen from afar.', exampleEn: 'The stone clock tower is the city’s best-known landmark.', category: 'travel', level: 'B1' },
  { word: 'destination', tr: 'varış noktası', clue: 'The place where someone is traveling to.', exampleEn: 'Our coastal destination is only two hours away.', category: 'travel', level: 'B1' },

  // Tech
  { word: 'algorithm', tr: 'algoritma', clue: 'A set of step-by-step rules a computer follows.', exampleEn: 'The search algorithm ranks accurate results at the top.', category: 'tech', level: 'B2' },
  { word: 'encryption', tr: 'şifreleme', clue: 'Converting readable data into a secret protected code.', exampleEn: 'Strong encryption keeps private messages safe online.', category: 'tech', level: 'B2' },
  { word: 'prototype', tr: 'ilk örnek / prototip', clue: 'An early working model built to test a design.', exampleEn: 'Engineers tested a solar drone prototype last month.', category: 'tech', level: 'B2' },
  { word: 'bandwidth', tr: 'bant genişliği', clue: 'The data capacity of an internet connection.', exampleEn: 'Video calls require reliable upload bandwidth.', category: 'tech', level: 'B2' },
  { word: 'sensor', tr: 'algılayıcı / sensör', clue: 'A device that detects heat, light, or movement.', exampleEn: 'The garden sensor turns on sprinklers when soil dries.', category: 'tech', level: 'B1' },
  { word: 'database', tr: 'veri tabanı', clue: 'An organized collection of stored digital records.', exampleEn: 'The library database holds over twenty thousand titles.', category: 'tech', level: 'B1' },
  { word: 'innovative', tr: 'yenilikçi', clue: 'Introducing fresh, original ideas or methods.', exampleEn: 'Their innovative battery charges in ten minutes.', category: 'tech', level: 'B2' },
  { word: 'wireless', tr: 'kablosuz', clue: 'Connecting devices without physical cables.', exampleEn: 'Wireless headphones make listening while walking easy.', category: 'tech', level: 'B1' },

  // Health
  { word: 'nutrition', tr: 'beslenme', clue: 'Getting the right food needed for growth and energy.', exampleEn: 'Balanced nutrition supports memory and daily focus.', category: 'health', level: 'B1' },
  { word: 'hydration', tr: 'sıvı alımı / hidrasyon', clue: 'Supplying the body with enough water to work well.', exampleEn: 'Proper hydration prevents fatigue during summer runs.', category: 'health', level: 'B2' },
  { word: 'symptom', tr: 'belirti', clue: 'A physical sign that indicates an illness.', exampleEn: 'A mild fever can be an early symptom of the flu.', category: 'health', level: 'B1' },
  { word: 'posture', tr: 'duruş', clue: 'The position in which you hold your body while sitting.', exampleEn: 'Good desk posture protects your neck and back.', category: 'health', level: 'B2' },
  { word: 'stamina', tr: 'dayanıklılık / direnç', clue: 'The energy to keep doing physical effort for long.', exampleEn: 'Swimming twice a week steadily builds stamina.', category: 'health', level: 'B2' },
  { word: 'immunity', tr: 'bağışıklık', clue: 'The body’s natural defense against infections.', exampleEn: 'Quality sleep strengthens overall immunity.', category: 'health', level: 'B2' },
  { word: 'stretch', tr: 'esneme hareketi yapmak', clue: 'Lengthen muscles gently before or after exercise.', exampleEn: 'Always stretch for five minutes after jogging.', category: 'health', level: 'A1–A2' },
  { word: 'wellness', tr: 'esenlik / zindelik', clue: 'The state of being healthy in body and mind.', exampleEn: 'Walking outdoors boosts both mood and wellness.', category: 'health', level: 'B1' },

  // Nature
  { word: 'ecosystem', tr: 'ekosistem', clue: 'A community of living things interacting with nature.', exampleEn: 'Coral reefs support a richly diverse ocean ecosystem.', category: 'nature', level: 'B2' },
  { word: 'renewable', tr: 'yenilenebilir', clue: 'Energy sources that naturally replace themselves.', exampleEn: 'Wind and sunlight are clean renewable resources.', category: 'nature', level: 'B1' },
  { word: 'drought', tr: 'kuraklık', clue: 'A long period with abnormally little rainfall.', exampleEn: 'Farmers adapted irrigation plans during the drought.', category: 'nature', level: 'B1' },
  { word: 'glacier', tr: 'buzul', clue: 'A huge slow-moving mass of ice on land or mountains.', exampleEn: 'Scientists monitor how fast each mountain glacier melts.', category: 'nature', level: 'B2' },
  { word: 'habitat', tr: 'yaşam alanı', clue: 'The natural home where a plant or animal lives.', exampleEn: 'Wetlands are a vital habitat for migrating birds.', category: 'nature', level: 'B1' },
  { word: 'recycle', tr: 'geri dönüştürmek', clue: 'Process used paper, glass, or metal to make new items.', exampleEn: 'We sort and recycle glass jars every Friday.', category: 'nature', level: 'A1–A2' },
  { word: 'canopy', tr: 'orman örtüsü / taç tabaka', clue: 'The high leafy layer formed by treetops.', exampleEn: 'Sunlight barely reaches beneath the thick rainforest canopy.', category: 'nature', level: 'C1' },
  { word: 'conservation', tr: 'koruma (doğa)', clue: 'Careful protection of wildlife and natural resources.', exampleEn: 'Forest conservation protects clean drinking water.', category: 'nature', level: 'B2' },

  // Phrasal Verbs
  { word: 'give up', tr: 'vazgeçmek', clue: 'Stop trying because something feels too difficult.', exampleEn: 'Never give up when a puzzle seems tricky at first.', category: 'phrasal', level: 'B1' },
  { word: 'look after', tr: 'ilgilenmek / bakmak', clue: 'Take care of a person, pet, or plant.', exampleEn: 'My cousin offered to look after our cat this weekend.', category: 'phrasal', level: 'A1–A2' },
  { word: 'run out of', tr: 'tüketmek / bitirmek', clue: 'Have none left of something you need.', exampleEn: 'We ran out of flour halfway through baking the pie.', category: 'phrasal', level: 'B1' },
  { word: 'turn down', tr: 'reddetmek / kısmak', clue: 'Politely refuse an offer or lower the volume.', exampleEn: 'She had to turn down the invitation due to exams.', category: 'phrasal', level: 'B1' },
  { word: 'carry out', tr: 'gerçekleştirmek / yürütmek', clue: 'Perform a task, survey, or scientific experiment.', exampleEn: 'The biology club will carry out a water test tomorrow.', category: 'phrasal', level: 'B2' },
  { word: 'come across', tr: 'tesadüfen rastlamak', clue: 'Find something or meet someone unexpectedly.', exampleEn: 'I came across an old postcard inside the dictionary.', category: 'phrasal', level: 'B2' },
  { word: 'figure out', tr: 'çözmek / anlamak', clue: 'Understand or solve something after careful thought.', exampleEn: 'It took ten minutes to figure out the locked box.', category: 'phrasal', level: 'B1' },
  { word: 'put off', tr: 'ertelemek', clue: 'Delay doing something until a later time.', exampleEn: 'Avoid putting off your revision until the final night.', category: 'phrasal', level: 'B1' },

  // Idioms
  { word: 'piece of cake', tr: 'çok kolay iş', clue: 'Something that is remarkably effortless to do.', exampleEn: 'After two practice rounds, the quiz felt like a piece of cake.', category: 'idioms', level: 'B2' },
  { word: 'break the ice', tr: 'ortamı yumuşatmak', clue: 'Say or do something to make strangers feel relaxed.', exampleEn: 'A quick riddle helped break the ice at the workshop.', category: 'idioms', level: 'B2' },
  { word: 'under the weather', tr: 'halsiz / biraz keyifsiz', clue: 'Feeling slightly ill, tired, or low on energy.', exampleEn: 'He stayed home today because he felt under the weather.', category: 'idioms', level: 'B2' },
  { word: 'once in a blue moon', tr: 'kırk yılda bir', clue: 'Happening extremely rarely.', exampleEn: 'Snow falls on that southern island once in a blue moon.', category: 'idioms', level: 'B2' },
  { word: 'hit the books', tr: 'sıkı ders çalışmak', clue: 'Start studying seriously and with full focus.', exampleEn: 'Finals start Monday, so it is time to hit the books.', category: 'idioms', level: 'B1' },
  { word: 'on the same page', tr: 'aynı fikirde olmak', clue: 'Sharing the exact same understanding or agreement.', exampleEn: 'Let us review the goals so everyone is on the same page.', category: 'idioms', level: 'C1' },

  // Syn/Ant
  { word: 'rapid', tr: 'hızlı (Eş: swift / Zıt: sluggish)', clue: 'Moving or happening at very high speed.', exampleEn: 'The rapid spread of fiber optics changed online learning.', category: 'synant', level: 'B2' },
  { word: 'scarce', tr: 'kıt / nadir (Eş: rare / Zıt: abundant)', clue: 'Available only in very small quantities.', exampleEn: 'Fresh water is scarce across arid desert valleys.', category: 'synant', level: 'C1' },
  { word: 'fragile', tr: 'kırılgan (Eş: delicate / Zıt: sturdy)', clue: 'Easily broken, cracked, or damaged.', exampleEn: 'Pack those fragile glass bowls inside soft towels.', category: 'synant', level: 'B2' },
  { word: 'vivid', tr: 'canlı / parlak (Eş: bright / Zıt: dull)', clue: 'Producing clear, strong images or rich colors.', exampleEn: 'The painter used vivid turquoise tones for the sea.', category: 'synant', level: 'B2' },
  { word: 'reluctant', tr: 'isteksiz (Eş: hesitant / Zıt: eager)', clue: 'Unwilling and hesitant to take action.', exampleEn: 'He was reluctant to speak before checking his notes.', category: 'synant', level: 'C1' },
  { word: 'broad', tr: 'geniş (Eş: wide / Zıt: narrow)', clue: 'Covering a large distance from side to side or many topics.', exampleEn: 'The book provides a broad overview of world music.', category: 'synant', level: 'B1' },
];

export interface SentenceChallenge {
  id: string;
  level: 'A1–A2' | 'B1' | 'B2–C1';
  tr: string;
  en: string;
  noteTr: string;
}

export const SENTENCE_BANK: SentenceChallenge[] = [
  { id: 's1', level: 'A1–A2', tr: 'Her sabah saat yedide uyanırım.', en: 'I wake up at seven every morning.', noteTr: 'Geniş zamanda zaman ifadeleri genellikle cümle sonunda yer alır.' },
  { id: 's2', level: 'A1–A2', tr: 'Kütüphane okul bahçesinin hemen yanında.', en: 'The library is right next to the school garden.', noteTr: 'Yer edatı olarak "next to" bitişik/yanında anlamı verir.' },
  { id: 's3', level: 'A1–A2', tr: 'Cumartesi günleri arkadaşlarımla bisiklete binerim.', en: 'I ride my bike with my friends on Saturdays.', noteTr: 'Gün adlarından önce her zaman "on" edatı kullanılır.' },
  { id: 's4', level: 'B1', tr: 'Eğer yağmur yağarsa pikniği iptal edeceğiz.', en: 'If it rains we will cancel the picnic.', noteTr: 'Birinci tip koşul cümlesi: If + Present Simple, will + fiil.' },
  { id: 's5', level: 'B1', tr: 'Üç yıldır gitar çalmayı öğreniyorum.', en: 'I have been learning to play the guitar for three years.', noteTr: 'Süreç bildiren "for" ile Present Perfect Continuous kullanılır.' },
  { id: 's6', level: 'B1', tr: 'Rapor bitmeden önce masamı temizlemem gerekiyor.', en: 'I need to tidy my desk before finishing the report.', noteTr: '"before" bağlacından sonra fiil -ing eki alarak kullanılır.' },
  { id: 's7', level: 'B2–C1', tr: 'Yenilenebilir enerji yatırımları hızla artmaya devam ediyor.', en: 'Investments in renewable energy continue to grow rapidly.', noteTr: 'Özne öbeği "Investments in renewable energy" çoğul fiil alır.' },
  { id: 's8', level: 'B2–C1', tr: 'Bileti daha erken alsaydık ön sırada otururduk.', en: 'If we had bought the tickets earlier we would sit in front.', noteTr: 'Geçmişteki koşulun bugünkü sonucunu gösteren karma koşul yapısı.' },
  { id: 's9', level: 'B2–C1', tr: 'Ekip yeni stratejiyi pazartesi toplantısında sunacak.', en: 'The team will present the new strategy at Monday’s meeting.', noteTr: 'Zaman + iyelik eki kullanımı (Monday’s meeting) doğal iş dilidir.' },
  { id: 's10', level: 'B1', tr: 'Bana yeni kelimeleri yüksek sesle tekrar etmemi önerdi.', en: 'She advised me to repeat the new words aloud.', noteTr: '"advise someone to do something" kalıbı mastar (to + V1) alır.' },
];

export interface OddOneOutItem {
  id: string;
  categoryHint: string;
  words: string[];
  oddIndex: number;
  explanationTr: string;
}

export const ODD_ONE_OUT_BANK: OddOneOutItem[] = [
  { id: 'o1', categoryHint: 'Mutfak & Pişirme', words: ['boil', 'roast', 'slice', 'orbit'], oddIndex: 3, explanationTr: '"orbit" yörüngede dönmek anlamındadır; diğerleri mutfak fiilleridir.' },
  { id: 'o2', categoryHint: 'Kişilik Sıfatları', words: ['reliable', 'generous', 'honest', 'luggage'], oddIndex: 3, explanationTr: '"luggage" bagaj demektir; diğerleri olumlu kişilik sıfatıdır.' },
  { id: 'o3', categoryHint: 'Doğa & Ekosistem', words: ['glacier', 'wetland', 'drought', 'keyboard'], oddIndex: 3, explanationTr: '"keyboard" bilgisayar klavyesidir; diğerleri doğa/iklim kavramlarıdır.' },
  { id: 'o4', categoryHint: 'İş & Ofis', words: ['invoice', 'agenda', 'deadline', 'pillow'], oddIndex: 3, explanationTr: '"pillow" yastık anlamındadır; diğerleri iş yaşamı terimleridir.' },
  { id: 'o5', categoryHint: 'Teknoloji', words: ['algorithm', 'sensor', 'bandwidth', 'cucumber'], oddIndex: 3, explanationTr: '"cucumber" salatalıktır; diğerleri teknoloji terimleridir.' },
  { id: 'o6', categoryHint: 'Seyahat', words: ['itinerary', 'compass', 'harbor', 'syrup'], oddIndex: 3, explanationTr: '"syrup" şurup demektir; diğerleri yolculuk ve yön kavramlarıdır.' },
  { id: 'o7', categoryHint: 'Zaman Zarfları (Geçmiş)', words: ['yesterday', 'last week', 'two days ago', 'tomorrow'], oddIndex: 3, explanationTr: '"tomorrow" gelecek zamanı; diğerleri geçmiş zamanı bildirir.' },
  { id: 'o8', categoryHint: 'Sağlık & Spor', words: ['stamina', 'hydration', 'posture', 'balcony'], oddIndex: 3, explanationTr: '"balcony" balkon demektir; diğerleri sağlık ve zindelik kavramlarıdır.' },
  { id: 'o9', categoryHint: 'Akademik Fiiller', words: ['evaluate', 'analyze', 'summarize', 'giggle'], oddIndex: 3, explanationTr: '"giggle" kıkırdamak demektir; diğerleri akademik analiz fiilleridir.' },
  { id: 'o10', categoryHint: 'Taşıtlar', words: ['ferry', 'tram', 'glider', 'apron'], oddIndex: 3, explanationTr: '"apron" önlük demektir; diğerleri ulaşım aracıdır.' },
  { id: 'o11', categoryHint: 'Duygu Durumları', words: ['eager', 'reluctant', 'calm', 'wrench'], oddIndex: 3, explanationTr: '"wrench" İngiliz anahtarıdır; diğerleri ruh hâli/tutum sıfatlarıdır.' },
  { id: 'o12', categoryHint: 'Coğrafya', words: ['valley', 'peninsula', 'plateau', 'recipe'], oddIndex: 3, explanationTr: '"recipe" yemek tarifidir; diğerleri yer şekilleridir.' },
];
