import { PdfTopicEntry } from "@/types/learning";

export const PDF_TOPICS_PART1: PdfTopicEntry[] = [
  {
    id: "topic-1",
    lessonNumber: 1,
    module: "foundations",
    level: "beginner",
    title: "Letters, Greetings, Manners & Telling Time",
    hindiTitle: "अक्षर, अभिवादन, शिष्टाचार और समय बताना",
    coreRuleEn:
      "Master English greetings by time of day, polite golden words (Please, Excuse me, Kindly), and natural clock phrasing ('quarter past', 'half past', 'ten to').",
    coreRuleHi:
      "दिन के समय के अनुसार अभिवादन, शिष्टाचार वाले शब्द (Please, Excuse me) और अंग्रेज़ी में समय बताना ('quarter past', 'half past', 'ten to') सीखें।",
    formula: "It is + [minutes + past/to] + [hour]  |  e.g., It is quarter past eight (8:15)",
    widgetType: "clock",
    examples: [
      {
        en: "Good morning! Could you please tell me the time?",
        hi: "सुप्रभात! क्या आप कृपया मुझे समय बता सकते हैं?",
        note: "Use 'Good morning' until 12:00 PM.",
      },
      {
        en: "It is quarter past seven in the morning.",
        hi: "सुबह के सवा सात बजे हैं।",
        note: "15 minutes past = quarter past",
      },
      {
        en: "Excuse me, it is ten to five. I must leave now.",
        hi: "माफ़ कीजिए, पाँच बजने में दस मिनट बाकी हैं। मुझे अब निकलना होगा।",
        note: "Remaining minutes = minutes + to + next hour",
      },
    ],
    quickCheck: {
      question: "How do you naturally say '7:45' in spoken English?",
      options: [
        "It is forty-five to seven.",
        "It is quarter to eight.",
        "It is quarter past eight.",
      ],
      correctIndex: 1,
      explanation: "7:45 means 15 minutes remaining to 8:00 -> 'It is quarter to eight.'",
    },
  },
  {
    id: "topic-2",
    lessonNumber: 2,
    module: "foundations",
    level: "beginner",
    title: "Numerals, Punctuation, Days & Abbreviations",
    hindiTitle: "संख्याएँ, विराम चिह्न, दिन-महीने और संक्षिप्त रूप",
    coreRuleEn:
      "Distinguish Cardinals (1, 2, 3), Ordinals (1st, 2nd, 3rd), Fractions (one-third, three-fourths), Folds (twofold), and clear punctuation marks.",
    coreRuleHi:
      "गिनती (One, Two), क्रमसूचक (First, Second), भिन्न (One-third), गुणा (Twofold/Twice) तथा Punctuation (. , ? ! : ; ' \" ) और Abbreviations का सही प्रयोग सीखें।",
    formula: "Ordinal: 1st, 2nd, 3rd | Fraction: 1/4 = one-fourth | Fold: twice / threefold",
    widgetType: "none",
    examples: [
      {
        en: "My birthday falls on the twenty-third of November.",
        hi: "मेरा जन्मदिन तेईस नवंबर को पड़ता है।",
        note: "Dates always use Ordinals (23rd), not 23.",
      },
      {
        en: "Two-thirds of the class completed the project on time.",
        hi: "कक्षा के दो-तिहाई छात्रों ने प्रोजेक्ट समय पर पूरा किया।",
      },
      {
        en: "ASAP means 'As Soon As Possible' in office messages.",
        hi: "ऑफिस मैसेज में ASAP का मतलब 'जितनी जल्दी हो सके' होता है।",
      },
    ],
    quickCheck: {
      question: "Which sentence uses the Ordinal number properly?",
      options: [
        "He won the one prize.",
        "He won the first prize.",
        "He won firsts prize.",
      ],
      correctIndex: 1,
      explanation: "Ranks and positions use Ordinals: first, second, third.",
    },
  },
  {
    id: "topic-3",
    lessonNumber: 3,
    module: "foundations",
    level: "beginner",
    title: "Sentence Types, Subject-Verb-Object & Pronouns Chart",
    hindiTitle: "वाक्य के प्रकार, कर्ता-क्रिया-कर्म, एकवचन-बहुवचन और 's",
    coreRuleEn:
      "Every basic English statement follows Subject + Verb + Object. Know the 4 functional sentence types (Assertive, Interrogative, Imperative, Exclamatory) and 1st/2nd/3rd Person rules.",
    coreRuleHi:
      "सामान्य वाक्य की संरचना Subject + Verb + Object होती है। 4 प्रकार के वाक्य, 1st/2nd/3rd Person, This/That/These/Those, और 's (का/की/के) का सही उपयोग सीखें।",
    formula: "Subject (1st/2nd/3rd Person) + Verb + Object | Apostrophe 's = possession (Rahul's pen)",
    widgetType: "none",
    examples: [
      {
        en: "These books on the table belong to Rahul's sister.",
        hi: "मेज़ पर रखी ये किताबें राहुल की बहन की हैं।",
        note: "These = plural near objects; Rahul's = possession.",
      },
      {
        en: "Does she speak English fluently? (Interrogative)",
        hi: "क्या वह धाराप्रवाह अंग्रेज़ी बोलती है?",
      },
      {
        en: "What a wonderful idea! (Exclamatory)",
        hi: "कितना शानदार विचार है!",
      },
    ],
    quickCheck: {
      question: "Pick the sentence with correct Apostrophe ('s) usage for living possession:",
      options: [
        "The table's leg is broken.",
        "Rohan's laptop is on the desk.",
        "The house's roof is red.",
      ],
      correctIndex: 1,
      explanation: "Apostrophe 's is standard for living beings ('Rohan's laptop'); use 'of' for non-living things ('the leg of the table').",
    },
  },
  {
    id: "topic-4",
    lessonNumber: 4,
    module: "foundations",
    level: "beginner",
    title: "Pronunciation Rules & Daily Expression Bank",
    hindiTitle: "उच्चारण के नियम (A-U, S/SH, TH, C, G) और दैनिक बोलचाल",
    coreRuleEn:
      "Stop mispronouncing everyday words: distinguish /s/ vs /ʃ/ (seat vs sheet), /dʒ/ vs /z/ (just vs zoo), C before e/i/y sounds /s/ (city), and G before e/i/y sounds /dʒ/ (gem).",
    coreRuleHi:
      "S और SH ('seat' vs 'sheet'), J और Z ('just' vs 'zero'), C ('cat' /k/ vs 'city' /s/), G ('go' /g/ vs 'gym' /j/), और 'tion' (/shun/) के सही उच्चारण नियमों का अभ्यास करें।",
    formula: "C + e/i/y -> /s/ (center) | C + a/o/u -> /k/ (call) | -tion -> /shun/ (nation)",
    widgetType: "soundboard",
    examples: [
      {
        en: "Please share your seat number at the station.",
        hi: "कृपया स्टेशन पर अपना सीट नंबर साझा करें।",
        note: "Practice 'sh' in share (/ʃ/) vs 's' in seat (/s/).",
      },
      {
        en: "This gentle giant enjoys orange juice.",
        hi: "यह शांत दैत्य संतरे का जूस पसंद करता है।",
        note: "G + e/i/y -> soft /dʒ/ sound.",
      },
      {
        en: "What a pity! Wait a bit and let it go.",
        hi: "कितने दुख की बात है! थोड़ा रुकिए और जाने दीजिए।",
      },
    ],
    quickCheck: {
      question: "Why does 'C' sound like /s/ in 'Cinema' but /k/ in 'Camera'?",
      options: [
        "C followed by e, i, or y takes the soft /s/ sound.",
        "It depends on the length of the word.",
        "Every C at the start sounds like /s/.",
      ],
      correctIndex: 0,
      explanation: "Rule of C: C + e/i/y sounds like /s/ (cell, city, cycle), whereas C + a/o/u sounds like /k/.",
    },
  },
  {
    id: "topic-5",
    lessonNumber: 5,
    module: "foundations",
    level: "beginner",
    title: "Vocabulary Exercises & 75 WH-Family Question Words",
    hindiTitle: "दैनिक शब्दावली और 75 WH-Family प्रश्नवाचक शब्द",
    coreRuleEn:
      "Ask razor-sharp questions by combining basic WH words (What, Where, When, Why, Who, How) with prepositions and nouns (Since when, How often, Whom, Whose, At what time).",
    coreRuleHi:
      "Since when (कब से), How long (कितनी देर), How often (कितनी बार), Whom (किसे), और Whose (किसका) जैसे 75 WH शब्दों से सटीक सवाल पूछना सीखें।",
    formula: "WH Phrase + Helping Verb + Subject + Main Verb?",
    widgetType: "wh-finder",
    examples: [
      {
        en: "Since when have you been learning spoken English?",
        hi: "आप कब से स्पोकन इंग्लिश सीख रहे हैं?",
      },
      {
        en: "How often do you practice speaking in a week?",
        hi: "आप हफ्ते में कितनी बार बोलने का अभ्यास करते हैं?",
      },
      {
        en: "With whom are you going to the interview?",
        hi: "आप किसके साथ इंटरव्यू के लिए जा रहे हैं?",
      },
    ],
    quickCheck: {
      question: "Which WH phrase asks about frequency ('कितनी बार')?",
      options: ["How far", "How long", "How often"],
      correctIndex: 2,
      explanation: "'How often' asks frequency (daily, twice a week); 'How long' asks duration.",
    },
  },
  {
    id: "topic-6",
    lessonNumber: 6,
    module: "parts-of-speech",
    level: "beginner",
    title: "The 8 Parts of Speech & Noun Masterclass",
    hindiTitle: "शब्द भेद (8 Parts of Speech) और संज्ञा (Noun) के प्रकार",
    coreRuleEn:
      "Identify all 8 parts of speech (Noun, Pronoun, Verb, Adjective, Adverb, Preposition, Conjunction, Interjection) and distinguish Proper, Common, Collective, Material, Abstract & Gerund nouns.",
    coreRuleHi:
      "सभी 8 Parts of Speech तथा Proper, Common, Collective, Material, Abstract व Gerund (V-ing as noun) संज्ञाओं को पहचानना और सही एकवचन/बहुवचन लगाना सीखें।",
    formula: "V1 + ing acting as Subject/Object = Gerund Noun (e.g., Swimming is healthy)",
    widgetType: "none",
    examples: [
      {
        en: "Honesty (Abstract) is the best policy for every team (Collective).",
        hi: "हर टीम के लिए ईमानदारी सबसे अच्छी नीति है।",
      },
      {
        en: "Reading aloud every morning improves pronunciation. (Gerund)",
        hi: "हर सुबह ज़ोर से पढ़ना उच्चारण को बेहतर बनाता है।",
      },
      {
        en: "These scissors are sharp; please handle them carefully.",
        hi: "यह कैंची तेज़ है; कृपया इसे ध्यान से पकड़ें।",
        note: "Words like scissors, trousers, spectacles always take plural verbs.",
      },
    ],
    quickCheck: {
      question: "In 'Swimming keeps me energetic', what part of speech is 'Swimming'?",
      options: ["Adverb", "Gerund (Noun)", "Preposition"],
      correctIndex: 1,
      explanation: "'Swimming' acts as the subject of the verb 'keeps', making it a Gerund Noun.",
    },
  },
  {
    id: "topic-7",
    lessonNumber: 7,
    module: "parts-of-speech",
    level: "beginner",
    title: "Pronouns & My vs Mine / Himself Reflexives",
    hindiTitle: "सर्वनाम (Pronouns): Subject, Object, Possessive और Reflexive",
    coreRuleEn:
      "Master Subject (I/He), Object (Me/Him), Possessive Adjective + Noun ('my car'), standalone Possessive Pronoun ('mine'), and Reflexive ('myself' never as subject opener!).",
    coreRuleHi:
      "My/Your/Their के बाद Noun आता है, जबकि Mine/Yours/Theirs अकेले आते हैं। Myself को कभी भी परिचय के शुरू में Subject न बनाएं ('I am...', न कि 'Myself...')।",
    formula: "My + Noun ('my phone')  |  No Noun -> Mine ('This phone is mine')",
    widgetType: "none",
    examples: [
      {
        en: "That green notebook on the chair is mine, not yours.",
        hi: "कुर्सी पर रखी वह हरी नोटबुक मेरी है, आपकी नहीं।",
      },
      {
        en: "She prepared the entire presentation by herself.",
        hi: "उसने पूरी प्रेजेंटेशन खुद से तैयार की।",
      },
    ],
    quickCheck: {
      question: "Choose the correct sentence:",
      options: [
        "This seat is my.",
        "This seat is mine.",
        "Myself am taking this seat.",
      ],
      correctIndex: 1,
      explanation: "Standalone possessive pronoun without a following noun must be 'mine'.",
    },
  },
  {
    id: "topic-8",
    lessonNumber: 8,
    module: "parts-of-speech",
    level: "beginner",
    title: "Adjectives & 3 Degrees of Comparison",
    hindiTitle: "विशेषण (Adjectives) और तुलना की 3 अवस्थाएँ (Degrees)",
    coreRuleEn:
      "Describe nouns vividly and compare using Positive (tall), Comparative (-er / more + than), and Superlative (the + -est / most), including irregulars (good-better-best, little-less-least).",
    coreRuleHi:
      "विशेषण की तीनों अवस्थाएँ: Positive, Comparative ('than' के साथ) और Superlative ('the' के साथ), तथा Good-Better-Best जैसे अनियमित रूप सीखें।",
    formula: "A is [adj-er / more adj] than B  |  X is the [adj-est / most adj] of all",
    widgetType: "none",
    examples: [
      {
        en: "Morning practice is far more effective than late-night cramming.",
        hi: "सुबह का अभ्यास देर रात रटने से कहीं ज़्यादा असरदार होता है।",
      },
      {
        en: "This is the clearest explanation I have ever heard.",
        hi: "यह अब तक की सबसे स्पष्ट व्याख्या है जो मैंने सुनी है।",
      },
    ],
    quickCheck: {
      question: "Pick the grammatically accurate comparison:",
      options: [
        "She is more smarter than her brother.",
        "She is smarter than her brother.",
        "She is smartest than her brother.",
      ],
      correctIndex: 1,
      explanation: "Never use double comparatives ('more smarter'). Use 'smarter than'.",
    },
  },
  {
    id: "topic-9",
    lessonNumber: 9,
    module: "parts-of-speech",
    level: "beginner",
    title: "Verbs, Three Forms (V1-V2-V3) & Lay vs Lie",
    hindiTitle: "क्रिया (Verbs), V1-V2-V3 रूप और ट्रांसिटिव/इनट्रांसिटिव",
    coreRuleEn:
      "Separate Main Action Verbs from Helping Verbs, master irregular V1-V2-V3 forms, and avoid classic traps like 'Lie-Lay-Lain' (recline) vs 'Lay-Laid-Laid' (place an object).",
    coreRuleHi:
      "Main और Helping Verb का अंतर, V1-V2-V3 के 200+ ज़रूरी रूप, और 'Lie' (लेटना) बनाम 'Lay' (रखना) जैसे कन्फ्यूज़िंग वर्ब्स को ठीक से इस्तेमाल करें।",
    formula: "Lie -> Lay -> Lain (No object)  |  Lay -> Laid -> Laid (Takes an object)",
    widgetType: "verbs",
    examples: [
      {
        en: "Please lay the documents on the desk and lie down to rest.",
        hi: "कृपया कागज़ात मेज़ पर रख दें और आराम करने के लिए लेट जाएं।",
      },
      {
        en: "Have you already spoken to the HR manager? (Speak-Spoke-Spoken)",
        hi: "क्या आपने पहले ही एचआर मैनेजर से बात कर ली है?",
      },
    ],
    quickCheck: {
      question: "Which V3 (Past Participle) fits: 'I have ____ my keys on the shelf'?",
      options: ["lain", "laid", "lay"],
      correctIndex: 1,
      explanation: "'Lay' (place something) becomes 'laid' in V2 and V3.",
    },
  },
  {
    id: "topic-10",
    lessonNumber: 10,
    module: "parts-of-speech",
    level: "intermediate",
    title: "Adverbs & Interjections in Natural Speech",
    hindiTitle: "क्रियाविशेषण (Adverbs) और विस्मयादिबोधक (Interjections)",
    coreRuleEn:
      "Modify verbs, adjectives, or whole sentences with Adverbs of Manner (-ly), Time, Place, and Frequency (often, seldom), plus expressive Interjections (Wow!, Alas!, Bravo!).",
    coreRuleHi:
      "काम करने का तरीका (slowly, clearly), समय व बारंबारता (seldom, always) बताने वाले Adverbs और भावना व्यक्त करने वाले Interjections सीखें।",
    formula: "Sub + Adverb of Frequency + Main Verb  (e.g., He always speaks politely)",
    widgetType: "none",
    examples: [
      {
        en: "She answered every technical question calmly and confidently.",
        hi: "उसने हर तकनीकी सवाल का जवाब शांति और आत्मविश्वास से दिया।",
      },
      {
        en: "Bravo! You handled that client objection effortlessly.",
        hi: "शाबाश! आपने उस क्लाइंट की आपत्ति को बड़ी आसानी से संभाला।",
      },
    ],
    quickCheck: {
      question: "Where does 'usually' sound most natural?",
      options: [
        "I wake usually up at 6.",
        "I usually wake up at 6.",
        "Usually I am wake up at 6.",
      ],
      correctIndex: 1,
      explanation: "Adverbs of frequency normally sit right before the main action verb ('usually wake up').",
    },
  },
  {
    id: "topic-11",
    lessonNumber: 11,
    module: "parts-of-speech",
    level: "beginner",
    title: "Articles (A, An, The) & ' द ' vs ' दी ' Pronunciation",
    hindiTitle: "Articles (A, An, The), उच्चारण ('द' vs 'दी') और Omission",
    coreRuleEn:
      "Choose 'A' before consonant sounds (a university) and 'An' before vowel sounds (an honest man, an MBA). Say 'thee' before vowel sounds and 'd' before consonants; omit articles before meals, languages, and general plural nouns.",
    coreRuleHi:
      "A/An का चुनाव अक्षर नहीं ध्वनि (sound) देखकर करें ('an hour', 'a university')। Vowel sound से पहले The को 'दी' और Consonant से पहले 'द' बोलें। भाषाओं व भोजन के नाम से पहले Article न लगाएं।",
    formula: "Consonant Sound -> A / 'd'  |  Vowel Sound (अ/आ/इ/उ/ए/ओ) -> An / 'thee'",
    widgetType: "soundboard",
    examples: [
      {
        en: "He is an honest advisor working at a European university.",
        hi: "वह एक यूरोपीय विश्वविद्यालय में काम करने वाले ईमानदार सलाहकार हैं।",
        note: "honest -> vowel sound (/o/) = 'an'; European -> consonant /y/ = 'a'.",
      },
      {
        en: "Breakfast is ready. I don't speak French yet.",
        hi: "नाश्ता तैयार है। मैं अभी फ्रेंच नहीं बोलता।",
        note: "No 'the' before general meals or languages.",
      },
    ],
    quickCheck: {
      question: "Choose the correct phrase:",
      options: ["a honest decision", "an unique idea", "an M.B.A. graduate"],
      correctIndex: 2,
      explanation: "'M' starts with a vowel sound (/em/), so 'an M.B.A. graduate' is right; 'unique' starts with /y/ sound so it takes 'a'.",
    },
  },
  {
    id: "topic-12",
    lessonNumber: 12,
    module: "parts-of-speech",
    level: "intermediate",
    title: "25+ Essential Prepositions Mastery",
    hindiTitle: "25+ ज़रूरी संबंधसूचक अव्यय (Prepositions): In, On, At, By, Since, For",
    coreRuleEn:
      "Stop translating prepositions word-for-word from Hindi. Use 'At' for exact clock time/points, 'On' for days/dates/surfaces, 'In' for months/years/enclosed spaces, 'Since' for point of time, and 'For' for duration.",
    coreRuleHi:
      "At (निश्चित समय/छोटी जगह), On (दिन/तारीख/सतह), In (महीना/साल/बंद जगह), Since (निश्चित शुरुआती समय), For (अवधि), Between (2 के बीच), Among (2 से ज़्यादा) का सटीक अंतर सीखें।",
    formula: "At (6 PM) | On (Monday, May 5) | In (June, 2026) | Since (2020) | For (3 years)",
    widgetType: "none",
    examples: [
      {
        en: "The webinar starts at 7 PM on Saturday in May.",
        hi: "वेबिनार मई में शनिवार को शाम 7 बजे शुरू होगा।",
      },
      {
        en: "We have been waiting at the metro station since 9 o'clock.",
        hi: "हम 9 बजे से मेट्रो स्टेशन पर इंतज़ार कर रहे हैं।",
      },
      {
        en: "Divide the notes equally between Rahul and Priya (or among all four friends).",
        hi: "नोट्स को राहुल और प्रिया के बीच (या चारों दोस्तों में) बराबर बाँट दें।",
      },
    ],
    quickCheck: {
      question: "Fill in the right prepositions: 'Our meeting is ___ Friday ___ 10 AM.'",
      options: ["in / at", "on / at", "at / on"],
      correctIndex: 1,
      explanation: "Days use 'on' (on Friday), exact clock times use 'at' (at 10 AM).",
    },
  },
  {
    id: "topic-13",
    lessonNumber: 13,
    module: "parts-of-speech",
    level: "intermediate",
    title: "Determiners & Quantifiers (Some, Any, Few, Little)",
    hindiTitle: "निश्चयवाचक शब्द (Determiners): Little/Few, Much/Many, Each/Every",
    coreRuleEn:
      "Pair Countable plurals with Many / A few, and Uncountable nouns with Much / A little. Remember: 'few/little' means hardly any (negative), while 'a few/a little' means a small positive amount.",
    coreRuleHi:
      "गिनती योग्य के साथ Many / A few, और बिना गिनती वाले के साथ Much / A little लगाएं। 'Few/Little' का अर्थ 'न के बराबर' जबकि 'A few/A little' का अर्थ 'थोड़ा-सा (सकारात्मक)' होता है।",
    formula: "Countable -> few, a few, many | Uncountable -> little, a little, much",
    widgetType: "none",
    examples: [
      {
        en: "I still have a little time before the train leaves.",
        hi: "ट्रेन छूटने से पहले मेरे पास अभी थोड़ा समय बाकी है।",
      },
      {
        en: "Only a few seats are left for tomorrow's workshop.",
        hi: "कल की वर्कशॉप के लिए बस कुछ ही सीटें बची हैं।",
      },
    ],
    quickCheck: {
      question: "Pick the natural sentence meaning 'there is some hope left':",
      options: [
        "There is little hope left, don't worry.",
        "There is a little hope left; let us try again.",
        "There is a few hope left.",
      ],
      correctIndex: 1,
      explanation: "'Hope' is uncountable and a positive small amount requires 'a little'.",
    },
  },
  {
    id: "topic-14",
    lessonNumber: 14,
    module: "tenses-modals",
    level: "beginner",
    title: "Simple Sentences (No Action Verb: Is/Am/Are, Has/Have, Was/Had)",
    hindiTitle: "साधारण वाक्य (बिना क्रिया के): Is/Am/Are, Has/Have, Was/Were, Will be",
    coreRuleEn:
      "Describe state, identity, location, or possession when the subject performs no action: Category 1 uses Is/Am/Are, Was/Were, Will be; Category 2 (Possession/Relations) uses Has/Have, Had, Will have.",
    coreRuleHi:
      "जब वाक्य में Subject कोई काम न करे: पहचान/अवस्था के लिए Is/Am/Are, Was/Were, Will be और अधिकार/रिश्ते ('पास है/था') के लिए Has/Have, Had, Will have (Negative में Don't have / Didn't have) का उपयोग करें।",
    formula: "State: Sub + is/was/will be + Adj/Noun  |  Possession: Sub + has/have/had + Noun",
    widgetType: "none",
    examples: [
      {
        en: "My sister has two laptops, whereas I didn't have one last year.",
        hi: "मेरी बहन के पास दो लैपटॉप हैं, जबकि पिछले साल मेरे पास एक भी नहीं था।",
      },
      {
        en: "By next month, our team will be ready for the audit.",
        hi: "अगले महीने तक हमारी टीम ऑडिट के लिए तैयार होगी।",
      },
    ],
    quickCheck: {
      question: "How do you say 'मेरे पास कल समय नहीं था' naturally?",
      options: [
        "I had no did time yesterday.",
        "I didn't have time yesterday.",
        "I wasn't have time yesterday.",
      ],
      correctIndex: 1,
      explanation: "Past possession negative uses 'didn't have' + object.",
    },
  },
  {
    id: "topic-15",
    lessonNumber: 15,
    module: "tenses-modals",
    level: "beginner",
    title: "Use of 'There' (Missing Subject / Object Introducer)",
    hindiTitle: "'There' का सही प्रयोग (जब वाक्य में Subject या Object न दिखे)",
    coreRuleEn:
      "Start with 'There' whenever an English sentence expresses existence or location and lacks a clear opening subject (e.g., 'There is a book on the desk' — never 'A book is' alone when introducing something new).",
    coreRuleHi:
      "जब हिंदी वाक्य में 'एक राजा था', 'मेज़ पर किताब है' या 'क्लास में 40 छात्र हैं' जैसा अस्तित्व दिखाया जाए, तो वाक्य की शुरुआत 'There' से करें। Verb आगे आने वाले Noun के अनुसार लगेगा।",
    formula: "There + is/are/was/were/will be + Noun + Location",
    widgetType: "none",
    examples: [
      {
        en: "There are plenty of opportunities if you speak clearly.",
        hi: "यदि आप स्पष्ट बोलते हैं तो अवसरों की कोई कमी नहीं है।",
      },
      {
        en: "Was there any electricity issue in your area last night?",
        hi: "क्या कल रात आपके इलाके में बिजली की कोई समस्या थी?",
      },
    ],
    quickCheck: {
      question: "Complete correctly: '____ three important files inside that folder.'",
      options: ["There is", "There are", "It has"],
      correctIndex: 1,
      explanation: "'Three important files' is plural, so 'There are' agrees with it.",
    },
  },
  {
    id: "topic-16",
    lessonNumber: 16,
    module: "tenses-modals",
    level: "beginner",
    title: "Position Sense Visual Classroom Concept",
    hindiTitle: "Position Sense: Ahead of, Behind, Adjacent, Beside & Rows",
    coreRuleEn:
      "Describe exact seating, queues, and spatial positions in real life using: just/immediately before or behind, to the immediate left/right, adjacent to, two rows ahead of, and between.",
    coreRuleHi:
      "क्लासरूम, थिएटर या कतार में कौन किसके आगे (ahead of), ठीक पीछे (just behind), दाएं/बाएं (to the right/left) या बगल में (adjacent to) बैठा है — इसे दृश्य रूप में बोलना सीखें।",
    formula: "A is sitting [to the immediate left of / two seats ahead of / right behind] B.",
    widgetType: "position-grid",
    examples: [
      {
        en: "Riya is sitting directly behind Aman and to the left of Kabir.",
        hi: "रिया ठीक अमन के पीछे और कबीर के बाईं ओर बैठी है।",
      },
      {
        en: "Neha is two rows ahead of the last bench, adjacent to the window.",
        hi: "नेहा आखिरी बेंच से दो पंक्ति आगे, खिड़की के ठीक बगल में है।",
      },
    ],
    quickCheck: {
      question: "If Desk A1 is Front-Left and Desk B1 is Row 2-Left (facing front), where is Desk B1?",
      options: [
        "Directly ahead of A1",
        "Directly behind A1",
        "Opposite A1 across the room",
      ],
      correctIndex: 1,
      explanation: "Facing forward, Row 2 is right behind Row 1 ('directly behind A1').",
    },
  },
  {
    id: "topic-17",
    lessonNumber: 17,
    module: "tenses-modals",
    level: "intermediate",
    title: "All 12 Tenses Complete Blueprint",
    hindiTitle: "सभी 12 Tenses: Indefinite, Continuous, Perfect & Perfect Continuous",
    coreRuleEn:
      "Control Present, Past, and Future across all 4 aspects: Habit/Fact (Indefinite), Action in progress (Continuous), Completed action with effect (Perfect: Has/Have/Had + V3), and Duration + action (Perfect Continuous + Since/For).",
    coreRuleHi:
      "12 Tenses का पूरा नक्शा: ता है (Indefinite), रहा है (Continuous), चुका है/लिया है (Perfect), और समय से रहा है (Perfect Continuous + Since/For) — सही Helping Verb के साथ।",
    formula: "Simple (V1/V2/will V1) | Cont (be+V-ing) | Perf (have/had/will have + V3) | Perf Cont (+ been + V-ing + since/for)",
    widgetType: "tense-matrix",
    examples: [
      {
        en: "She goes to work by metro, and she has worked here since 2022.",
        hi: "वह मेट्रो से काम पर जाती है, और 2022 से यहाँ काम कर रही है।",
      },
      {
        en: "By the time I reached the station, the train had already departed.",
        hi: "जब तक मैं स्टेशन पहुँचा, ट्रेन पहले ही जा चुकी थी।",
      },
      {
        en: "I will be presenting our quarterly plan tomorrow at 11 AM.",
        hi: "मैं कल सुबह 11 बजे हमारी तिमाही योजना पेश कर रहा होऊँगा।",
      },
    ],
    quickCheck: {
      question: "Which sentence correctly uses Present Perfect Continuous?",
      options: [
        "I am practicing English since two hours.",
        "I have been practicing English for two hours.",
        "I have practicing English from two hours.",
      ],
      correctIndex: 1,
      explanation: "With duration ('for two hours') and an ongoing action, always use 'have/has been + V-ing'.",
    },
  },
  {
    id: "topic-18",
    lessonNumber: 18,
    module: "tenses-modals",
    level: "intermediate",
    title: "All 4 Spoken Concepts of 'It'",
    hindiTitle: "'It' के 4 मुख्य नियम: It vs This, मौसम/समय, 'हुए' व 'लगता है'",
    coreRuleEn:
      "Use 'It' for: (1) non-living/distance intro vs 'This' near intro, (2) Day, Date, Weather & Seasons ('It is raining'), (3) Elapsed time ('It has been 2 days since... / I have been waiting for 2 hours'), and (4) Effort/Duration ('It takes 20 minutes to reach').",
    coreRuleHi:
      "'It' के चारों अनूठे उपयोग: (1) निर्जीव परिचय, (2) दिन/मौसम/बारिश, (3) बीते समय ('मुझे सीखते हुए 3 महीने हो गए हैं'), और (4) समय लगना ('स्टेशन पहुँचने में 15 मिनट लगते हैं')।",
    formula: "It takes + [someone] + [time] + to [V1]  |  It has been + [time] + having [V3] / since...",
    widgetType: "none",
    examples: [
      {
        en: "It takes me thirty minutes to commute to the office.",
        hi: "मुझे ऑफिस आने-जाने में तीस मिनट लगते हैं।",
      },
      {
        en: "It has been two years since we last met in Delhi.",
        hi: "हमें दिल्ली में आखिरी बार मिले हुए दो साल हो गए हैं।",
      },
    ],
    quickCheck: {
      question: "Translate naturally: 'इंटरव्यू की तैयारी करने में दो घंटे लगे।'",
      options: [
        "It took two hours to prepare for the interview.",
        "Two hours was happened to prepare interview.",
        "It taking two hours in interview preparation.",
      ],
      correctIndex: 0,
      explanation: "'It takes/took + time + to + V1' is the cleanest English structure for duration spent.",
    },
  },
  {
    id: "topic-19",
    lessonNumber: 19,
    module: "tenses-modals",
    level: "intermediate",
    title: "All 19 Modals + Possibility Scale (Will, Must, May, Might)",
    hindiTitle: "सभी 19 Modals (Can, Could, Should, Must, Used to, Need, Dare...)",
    coreRuleEn:
      "Express ability (Can/Could), advice (Should/Ought to), compulsion (Must/Have to), past habit (Used to), polite request (Would/Could), and probability scale (Will = 100%, Must = ~90%, May = ~60%, Might = ~30%). Also 'Modal + have + V3' for past regret/possibility.",
    coreRuleHi:
      "Can/Could (सकना), Should (चाहिए), Must (ज़्यादा ज़रूरी), Used to (पुराना आदतन काम), और संभावना की डिग्री (Will -> Must -> May -> Might)। भूतकाल की सलाह के लिए 'Should have + V3' सीखें।",
    formula: "Present/Future: Sub + Modal + V1  |  Past Missed Action: Sub + Modal + have + V3",
    widgetType: "modals",
    examples: [
      {
        en: "You should have double-checked the attachment before sending the email.",
        hi: "ईमेल भेजने से पहले आपको अटैचमेंट दो बार जाँच लेना चाहिए था।",
      },
      {
        en: "She used to hesitate earlier, but now she might lead the workshop!",
        hi: "वह पहले हिचकिचाती थी, लेकिन अब शायद वह वर्कशॉप का नेतृत्व कर सकती है!",
      },
    ],
    quickCheck: {
      question: "How do you express 'तुम्हें कल आना चाहिए था' in English?",
      options: [
        "You should came yesterday.",
        "You should have come yesterday.",
        "You must coming yesterday.",
      ],
      correctIndex: 1,
      explanation: "Past unfulfilled advice uses 'should have + V3 (come)'.",
    },
  },
  {
    id: "topic-20",
    lessonNumber: 20,
    module: "tenses-modals",
    level: "intermediate",
    title: "30+ Conjunctions, WH-Connectors & 'If' Conditionals",
    hindiTitle: "संयोजक शब्द (Conjunctions): Although..yet, Lest..should & 3 If शर्तें",
    coreRuleEn:
      "Connect clauses effortlessly with pairs (Not only..but also, Either..or, Neither..nor, Although..yet, No sooner..than, Hardly..when, Lest..should) and master Type 1, 2 & 3 'If' conditionals.",
    coreRuleHi:
      "दो वाक्यों को जोड़ना: As well as, Although..yet, Lest..should (कहीं ऐसा न हो कि), No sooner..than, WH as Conjunction (बीच में), और तीनों If Conditionals (काश/यदि)।",
    formula: "Cond 1: If + Pres, will V1 | Cond 2: If + were/V2, would V1 | Cond 3: If + had V3, would have V3",
    widgetType: "conjunctions",
    examples: [
      {
        en: "Practice every day lest you should lose your fluency.",
        hi: "रोज़ अभ्यास करें कहीं ऐसा न हो कि आपकी धाराप्रवाहता कम हो जाए।",
        note: "'Lest' is always followed by 'should' (never 'not').",
      },
      {
        en: "If I had prepared better, I would have cleared the final round.",
        hi: "अगर मैंने बेहतर तैयारी की होती, तो मैं अंतिम राउंड पास कर लेता।",
      },
    ],
    quickCheck: {
      question: "Pick the paired conjunction rule that is grammatically right:",
      options: [
        "Although he tried hard, but he failed.",
        "Although he tried hard, yet he stayed calm.",
        "No sooner I arrived when it rained.",
      ],
      correctIndex: 1,
      explanation: "'Although' pairs with 'yet' or a comma — never with 'but'. 'No sooner' pairs with 'than'.",
    },
  },
  {
    id: "topic-21",
    lessonNumber: 21,
    module: "voice-structures",
    level: "beginner",
    title: "Imperative Sentences & Polite Spoken Requests",
    hindiTitle: "आज्ञासूचक वाक्य (Imperatives): ऑर्डर, सलाह और विनम्र निवेदन",
    coreRuleEn:
      "Start directly with V1 for commands/advice ('Speak clearly'), 'Don't + V1' or 'Never + V1' for negatives, 'Do + V1' for warm emphasis ('Do visit us!'), and 'Please / Kindly / Let's' for courteous requests.",
    coreRuleHi:
      "सीधे V1 से शुरू होने वाले वाक्य ('ध्यान से सुनें'), मना करने के लिए Don't / Never + V1, ज़ोर देने के लिए 'Do + V1' ('ज़रूर आएं!'), और 'Let's' ('चलो शुरू करें') का प्रयोग।",
    formula: "Positive: (Please) V1 + Obj | Negative: Don't / Never + V1 | Emphatic: Do + V1",
    widgetType: "none",
    examples: [
      {
        en: "Do practice for ten minutes daily without fail.",
        hi: "बिना नागा रोज़ दस मिनट ज़रूर अभ्यास करें।",
      },
      {
        en: "Let's wrap up this discussion and start the roleplay.",
        hi: "चलिए इस चर्चा को यहीं पूरा करें और रोलप्ले शुरू करें।",
      },
    ],
    quickCheck: {
      question: "Which imperative sounds warmly encouraging ('ज़रूर कॉल करना')?",
      options: ["Must call me.", "Do call me tomorrow.", "You calling me."],
      correctIndex: 1,
      explanation: "Adding 'Do' before V1 turns a command into a warm, emphatic invitation.",
    },
  },
  {
    id: "topic-22",
    lessonNumber: 22,
    module: "voice-structures",
    level: "intermediate",
    title: "Use of 'Let' Across All Tenses & 'Let's'",
    hindiTitle: "'Let' (करने देना) का सभी Tenses में प्रयोग और Let vs Let's",
    coreRuleEn:
      "'Let' expresses permission ('Allow someone to do something'): Let + Object Pronoun (me/him/her/them) + V1. Inflect 'let' normally across tenses (lets / is letting / let / will let). 'Let's' = 'Let us' (suggestion).",
    coreRuleHi:
      "'मुझे बोलने दो' = 'Let me speak'. ध्यान दें कि Let के बाद हमेशा Objective Pronoun (me, him, us, them) और V1 आता है। सभी Tenses में Let-Let-Let का रूप चलता है।",
    formula: "Let + [me / him / her / us / them] + V1   (e.g., He doesn't let me speak)",
    widgetType: "none",
    examples: [
      {
        en: "Please let me finish my explanation before interrupting.",
        hi: "बीच में टोकने से पहले कृपया मुझे अपनी बात पूरी करने दें।",
      },
      {
        en: "Her manager won't let anyone leave early before Friday's audit.",
        hi: "शुक्रवार के ऑडिट से पहले उनका मैनेजर किसी को जल्दी नहीं जाने देगा।",
      },
    ],
    quickCheck: {
      question: "Spot the grammatically accurate sentence:",
      options: [
        "Let I explain this topic.",
        "Let me to explain this topic.",
        "Let me explain this topic.",
      ],
      correctIndex: 2,
      explanation: "'Let' always takes the object pronoun ('me') and bare infinitive V1 ('explain' without 'to').",
    },
  },
  {
    id: "topic-23",
    lessonNumber: 23,
    module: "voice-structures",
    level: "intermediate",
    title: "Causative Verbs: Get vs Make (करवाना बनाम काम करना)",
    hindiTitle: "प्रेरणार्थक क्रिया (Causative): Get + Object + V3 vs Make + Person + V1",
    coreRuleEn:
      "When you cause someone else to do the work: use MAKE when you specify/compel the person doing it ('He made me laugh' -> Make + Living + V1), and GET when the focus is on the thing done ('I got my phone repaired' -> Get + Non-Living + V3).",
    coreRuleHi:
      "जब काम खुद न करके किसी और से करवाएं: यदि 'किससे करवाया' (व्यक्ति) मुख्य हो तो Make + Person + V1 ('उसने मुझसे पत्र लिखवाया = He made me write'), और यदि 'क्या करवाया' (चीज़) मुख्य हो तो Get + Thing + V3 ('मैंने कार रिपेयर करवाई = I got my car repaired')।",
    formula: "Make + Someone + V1   |   Get + Something + V3 (Past Participle)",
    widgetType: "voice",
    examples: [
      {
        en: "I will get my resume reviewed by a mentor tonight.",
        hi: "मैं आज रात एक मेंटर से अपना रिज़्यूमे रिव्यू करवाऊँगा।",
      },
      {
        en: "The coach made all of us practice introducing ourselves twice.",
        hi: "कोच ने हम सभी से दो बार अपना परिचय देने का अभ्यास करवाया।",
      },
    ],
    quickCheck: {
      question: "Choose the right causative sentence for 'मैंने अपने बाल कटवाए':",
      options: [
        "I cut my hair myself.",
        "I got my hair cut.",
        "I made my hair cutting.",
      ],
      correctIndex: 1,
      explanation: "Getting a service done on an object ('my hair') uses 'Get + Object + V3 (cut)'.",
    },
  },
];
