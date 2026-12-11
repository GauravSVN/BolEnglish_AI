import { PdfTopicEntry } from "@/types/learning";

export const PDF_TOPICS_PART2: PdfTopicEntry[] = [
  {
    id: "topic-24",
    lessonNumber: 24,
    module: "voice-structures",
    level: "intermediate",
    title: "Active & Passive Voice (Tenses, Modals & Let)",
    hindiTitle: "Active से Passive Voice (सभी Tenses, Modals और Let)",
    coreRuleEn:
      "Use Passive Voice when the action or receiver matters more than the doer: Object becomes Subject + Helping Verb ('be' / 'being' / 'been') + ALWAYS V3 (+ by Doer if needed). Works across Tenses, Modals ('can be done'), and Let ('Let it be done').",
    coreRuleHi:
      "जब काम करने वाले (Subject) से ज़्यादा 'काम का होना' (Object) मुख्य हो: Passive Voice में हमेशा क्रिया की 3rd Form (V3) लगती है — चाहे Tense हो, Modal ('should be checked') हो या 'Let' ('Let the door be opened')।",
    formula: "Passive = Receiver + [am/is/are/was/were/be/being/been] + V3 (+ by Agent)",
    widgetType: "voice",
    examples: [
      {
        en: "English is spoken in meetings across every major office.",
        hi: "हर बड़े ऑफिस की मीटिंग में अंग्रेज़ी बोली जाती है।",
      },
      {
        en: "Your certificate has been generated and saved automatically.",
        hi: "आपका सर्टिफिकेट बन चुका है और अपने आप सेव हो गया है।",
      },
      {
        en: "This urgent report must be submitted before 5 PM.",
        hi: "यह ज़रूरी रिपोर्ट शाम 5 बजे से पहले जमा की जानी चाहिए।",
      },
    ],
    quickCheck: {
      question: "Convert to Passive Voice: 'Someone stole my bag.'",
      options: [
        "My bag was steal.",
        "My bag was stolen.",
        "My bag is stole.",
      ],
      correctIndex: 1,
      explanation: "Simple Past Passive uses 'was/were + V3 (stolen)'.",
    },
  },
  {
    id: "topic-25",
    lessonNumber: 25,
    module: "voice-structures",
    level: "intermediate",
    title: "Special Spoken Structures (Fond of, Keep on, Having+V3, Made of/in)",
    hindiTitle: "विशेष वाक्य संरचनाएँ (Fond of, Meant for, Keep on, Having+V3, The very)",
    coreRuleEn:
      "Speak like a native using high-frequency structures: 'Fond of + V-ing' (hobby), 'Keep on + V-ing' (continuity), 'Having + V3' (after finishing), 'Made in / Made of / Made by', 'The very' (same exact one), and 'Or so' (roughly).",
    coreRuleHi:
      "रोज़मर्रा की स्मार्ट संरचनाएँ: Fond of (शौकीन), Keep on (करते रहना), Having + V3 (करने के बाद), Made in/of/by, Get fever/cold (जुकाम होना), The very (वही खास), और Or so (लगभग)।",
    formula: "Fond of + V-ing | Keep on + V-ing | Having + V3, Sub... | The very + Noun",
    widgetType: "none",
    examples: [
      {
        en: "Having completed the course, she confidently cleared her HR interview.",
        hi: "कोर्स पूरा करने के बाद, उसने आत्मविश्वास से अपना एचआर इंटरव्यू पास किया।",
      },
      {
        en: "She is fond of reading mysteries, and this is the very book she wanted.",
        hi: "वह रहस्यमय किताबें पढ़ने की शौकीन है, और यही वह खास किताब है जो उसे चाहिए थी।",
      },
    ],
    quickCheck: {
      question: "Which phrase naturally means 'मैं बात करने के बाद सो गया'?",
      options: [
        "After talk, I slept.",
        "Having talked, I went to sleep.",
        "Talked having, I slept.",
      ],
      correctIndex: 1,
      explanation: "'Having + V3' neatly compresses 'After doing X, Subject did Y'.",
    },
  },
  {
    id: "topic-26",
    lessonNumber: 26,
    module: "voice-structures",
    level: "intermediate",
    title: "Natural Fillers & Question Tags Builder",
    hindiTitle: "बोलचाल के Fillers (Actually, To be honest) और Question Tags ('है न?')",
    coreRuleEn:
      "Avoid awkward 'umm' pauses using classy discourse markers ('To be honest', 'Well', 'On top of that'). Master Question Tags: Positive statement gets a Negative tag ('She speaks well, doesn't she?'); Negative gets Positive ('You didn't go, did you?').",
    coreRuleHi:
      "बात करते समय सोचने के लिए स्मार्ट Fillers ('Actually', 'You see', 'To be honest') इस्तेमाल करें। Question Tags का नियम: वाक्य पॉजिटिव तो Tag नेगेटिव ('isn't it?'), और वाक्य नेगेटिव तो Tag पॉजिटिव ('is it?')। I am का टैग 'aren't I?' होता है।",
    formula: "Positive Clause + , isn't/doesn't/didn't + pronoun?  |  I am right, aren't I?",
    widgetType: "none",
    examples: [
      {
        en: "To be honest, consistent speaking beats passive reading, doesn't it?",
        hi: "सच कहूँ तो, लगातार बोलना सिर्फ पढ़ने से बेहतर है, है न?",
      },
      {
        en: "I am improving steadily every week, aren't I?",
        hi: "मैं हर हफ्ते लगातार सुधार कर रहा हूँ, हूँ न?",
      },
    ],
    quickCheck: {
      question: "Add the accurate Question Tag: 'Rahul didn't miss the bus, ____?'",
      options: ["didn't he?", "did he?", "was he?"],
      correctIndex: 1,
      explanation: "Because 'didn't miss' is negative, the tag flips to positive: 'did he?'.",
    },
  },
  {
    id: "topic-27",
    lessonNumber: 27,
    module: "vocab-drills",
    level: "intermediate",
    title: "50+ High-Frequency Phrasal Verbs",
    hindiTitle: "50+ रोज़मर्रा के Phrasal Verbs (Give up, Look forward to, Put off...)",
    coreRuleEn:
      "A verb + preposition often creates a totally new idiomatic meaning: 'Put off' = postpone, 'Put up with' = tolerate, 'Run out of' = finish supply, 'Look after' = take care of, 'Carry on' = continue.",
    coreRuleHi:
      "क्रिया के साथ Preposition जुड़कर नया अर्थ बनता है: Give up (हार मानना), Put off (टालना), Look forward to (बेसब्री से इंतज़ार), Call off (रद्द करना), Get along (मिलजुल कर रहना)।",
    formula: "Verb + Preposition/Adverb = Phrasal Verb (e.g., Turn down = reject politely)",
    widgetType: "verbs",
    examples: [
      {
        en: "Never give up! Keep practicing until you get the hang of speaking.",
        hi: "कभी हार न मानें! तब तक अभ्यास जारी रखें जब तक बोलने की आदत न हो जाए।",
      },
      {
        en: "They had to call off the outdoor event because of heavy rain.",
        hi: "तेज़ बारिश के कारण उन्हें बाहरी कार्यक्रम रद्द करना पड़ा।",
      },
    ],
    quickCheck: {
      question: "What does 'put off a meeting' mean?",
      options: [
        "Start a meeting early",
        "Postpone a meeting to a later time",
        "Attend a meeting online",
      ],
      correctIndex: 1,
      explanation: "'Put off' means postpone or reschedule; 'Call off' means cancel.",
    },
  },
  {
    id: "topic-28",
    lessonNumber: 28,
    module: "vocab-drills",
    level: "advanced",
    title: "14 Essential Prepositional Phrases",
    hindiTitle: "14 प्रमुख Prepositional Phrases (In front of, Because of, By means of)",
    coreRuleEn:
      "Upgrade choppy sentences using fixed prepositional chunks: In spite of, Instead of, On behalf of, For the sake of, By means of, Owing to, With a view to (+ V-ing), In accordance with.",
    coreRuleHi:
      "वाक्य को प्रभावशाली बनाने वाले समूह: In spite of (के बावजूद), Instead of (के बजाय), On behalf of (की ओर से), Because of (के कारण), In front of (के सामने)।",
    formula: "On behalf of my team...  |  In spite of heavy traffic...  |  Instead of + V-ing",
    widgetType: "none",
    examples: [
      {
        en: "On behalf of the entire team, I warmly welcome you today.",
        hi: "पूरी टीम की ओर से, आज मैं आपका हार्दिक स्वागत करता हूँ।",
      },
      {
        en: "In spite of feeling nervous initially, she spoke clearly for two minutes.",
        hi: "शुरुआत में घबराहट महसूस होने के बावजूद, वह दो मिनट तक स्पष्ट बोली।",
      },
    ],
    quickCheck: {
      question: "Complete naturally: 'He walked slowly ____ his knee injury.'",
      options: ["instead of", "because of", "on behalf of"],
      correctIndex: 1,
      explanation: "'Because of + noun' clearly states the reason.",
    },
  },
  {
    id: "topic-29",
    lessonNumber: 29,
    module: "vocab-drills",
    level: "intermediate",
    title: "100 Confusing Similar Words (Accept/Except, Affect/Effect)",
    hindiTitle: "100 कन्फ्यूज़ करने वाले समान शब्द (Accept/Except, Lose/Loose, Advice/Advise)",
    coreRuleEn:
      "Eliminate spelling and speaking mix-ups: Accept (receive) vs Except (excluding); Advice (noun) vs Advise (verb); Lose (verb) vs Loose (adj); Principal (head/main) vs Principle (rule); Quiet (silent) vs Quite (very).",
    coreRuleHi:
      "एक जैसे दिखने या सुनने वाले शब्दों का सही अंतर: Advice (सलाह - Noun) vs Advise (सलाह देना - Verb), Lose (खोना) vs Loose (ढीला), Accept (स्वीकार) vs Except (सिवाय)।",
    formula: "Advice (c = Noun) | Advise (s = Verb)  ||  Affect (Verb) | Effect (Noun)",
    widgetType: "none",
    examples: [
      {
        en: "Everyone accepted the invitation except Rohan, who was travelling.",
        hi: "रोहन को छोड़कर बाकी सभी ने निमंत्रण स्वीकार कर लिया, जो यात्रा कर रहा था।",
      },
      {
        en: "Daily practice will positively affect your fluency and boost its effect.",
        hi: "दैनिक अभ्यास आपकी धाराप्रवाहता को सकारात्मक रूप से प्रभावित करेगा और उसका असर बढ़ाएगा।",
      },
    ],
    quickCheck: {
      question: "Pick the right pair: 'Please ____ me on how not to ____ my confidence.'",
      options: ["advice / loose", "advise / lose", "advise / loose"],
      correctIndex: 1,
      explanation: "'Advise' is the verb ('guide me') and 'lose' is the verb ('stop having').",
    },
  },
  {
    id: "topic-30",
    lessonNumber: 30,
    module: "vocab-drills",
    level: "advanced",
    title: "58 One-Word Substitutions for Crisp Speaking",
    hindiTitle: "वाक्यांश के लिए एक शब्द (58 One-Word Substitutions)",
    coreRuleEn:
      "Replace wordy phrases with one crisp term: Bilingual (speaks 2 languages), Optimist (looks at bright side), Versatile (many talents), Inevitable (cannot be avoided), Contemporary (of the same time).",
    coreRuleHi:
      "लंबी बात को एक सटीक शब्द में कहें: Optimist (आशावादी), Bilingual (दो भाषाएँ बोलने वाला), Versatile (बहुमुखी प्रतिभा), Audible (जो सुनाई दे), Inevitable (जिसे टाला न जा सके)।",
    formula: "One who sees the bright side -> Optimist | Speaks many languages -> Polyglot",
    widgetType: "none",
    examples: [
      {
        en: "As an optimist, she treats every mistake as a stepping stone.",
        hi: "एक आशावादी व्यक्ति के रूप में, वह हर गलती को सीखने की सीढ़ी मानती है।",
      },
      {
        en: "Please keep your voice loud enough so it remains audible at the back.",
        hi: "कृपया अपनी आवाज़ पर्याप्त तेज़ रखें ताकि पीछे तक सुनाई दे।",
      },
    ],
    quickCheck: {
      question: "A person who speaks two languages fluently is called:",
      options: ["Biannual", "Bilingual", "Biography"],
      correctIndex: 1,
      explanation: "'Bi-' (two) + 'lingual' (tongue/language) = Bilingual.",
    },
  },
  {
    id: "topic-31",
    lessonNumber: 31,
    module: "vocab-drills",
    level: "intermediate",
    title: "Special & Complex Daily Expressions (266+ Spoken Chunks)",
    hindiTitle: "विशेष बोलचाल के जटिल वाक्य (By the time, As far as, What if, Bound to)",
    coreRuleEn:
      "Sound effortless using native sentence starters: 'As far as I know', 'What if...', 'Chances are that...', 'Hardly had I...', 'Nothing short of', 'All of a sudden', and 'Bound to happen'.",
    coreRuleHi:
      "खास बोलचाल की शुरुआत: As far as I'm concerned (जहाँ तक मेरा सवाल है), What if (क्या होगा अगर), It is high time we started (अब सही समय आ गया है कि), Bound to (होना तय है)।",
    formula: "It is high time + Sub + V2  |  As far as + [perspective] + is concerned...",
    widgetType: "none",
    examples: [
      {
        en: "As far as fluency is concerned, speaking daily is bound to give results.",
        hi: "जहाँ तक धाराप्रवाहता की बात है, रोज़ बोलने से परिणाम मिलना तय है।",
      },
      {
        en: "It is high time we stopped translating in our heads.",
        hi: "अब सही समय आ गया है कि हम दिमाग में अनुवाद करना बंद करें।",
      },
    ],
    quickCheck: {
      question: "Which verb form follows 'It is high time you ____ speaking daily'?",
      options: ["start", "started", "will start"],
      correctIndex: 1,
      explanation: "'It is high time + Subject' always takes Past Simple (V2: 'started') to show urgency!",
    },
  },
  {
    id: "topic-32",
    lessonNumber: 32,
    module: "vocab-drills",
    level: "intermediate",
    title: "Extensive Translation Drills (Hindi Thought -> Natural English)",
    hindiTitle: "विस्तृत अनुवाद अभ्यास (सोच से सीधा अंग्रेज़ी वाक्य बनाना)",
    coreRuleEn:
      "Bridge Hindi thought to English structure smoothly by spotting Tense + Modality + Subject first, rather than translating word order backwards.",
    coreRuleHi:
      "वाक्य के अंत की पहचान ('रहा था', 'चाहिए था', 'करवाया') देखकर तुरंत Tense/Modal चुनें और शब्दों के क्रम को सीधा English पैटर्न (Sub + Verb + Object) में ढालें।",
    formula: "Identify: (1) Subject -> (2) Helping Verb / Tense -> (3) Action V -> (4) Object -> (5) Time/Place",
    widgetType: "none",
    examples: [
      {
        en: "Do you happen to know where the conference hall is located?",
        hi: "क्या आपको संयोग से पता है कि कॉन्फ्रेंस हॉल कहाँ स्थित है?",
      },
      {
        en: "Had I known about the traffic jam, I would have taken the metro.",
        hi: "अगर मुझे ट्रैफिक जाम के बारे में पता होता, तो मैं मेट्रो पकड़ लेता।",
      },
    ],
    quickCheck: {
      question: "Translate naturally: 'तुम्हें इस तरह गुस्सा नहीं होना चाहिए था।'",
      options: [
        "You shouldn't have got angry like this.",
        "You don't should angry like this.",
        "You haven't should angry.",
      ],
      correctIndex: 0,
      explanation: "Past regret negative uses 'shouldn't have + V3 (got/gotten)'.",
    },
  },
  {
    id: "topic-33",
    lessonNumber: 33,
    module: "vocab-drills",
    level: "intermediate",
    title: "Objective Grammar Drills: Verbs (50), Articles (50) & Prepositions (75)",
    hindiTitle: "175 वस्तुनिष्ठ अभ्यास (Verbs, Articles और Prepositions Tests)",
    coreRuleEn:
      "Sharpen instant accuracy on Subject-Verb Agreement ('Neither of the boys has...'), Articles ('the Ganga', zero article before sports), and tricky Prepositions ('good at', 'interested in', 'congratulate on', 'complain about').",
    coreRuleHi:
      "स्पोकन व परीक्षा दोनों के लिए सटीक नियम: Each/Every/Neither के साथ Singular Verb, खेल/विषय के पहले कोई Article नहीं, और Fixed Prepositions (Good at, Afraid of, Proud of, Congratulate on)।",
    formula: "Neither / Each of + Plural Noun + SINGULAR Verb | Good at | Afraid of | Rely on",
    widgetType: "none",
    examples: [
      {
        en: "Neither of the candidates was nervous during the panel round.",
        hi: "पैनल राउंड के दौरान दोनों उम्मीदवारों में से कोई भी घबराया नहीं था।",
      },
      {
        en: "She is remarkably good at explaining complex ideas simply.",
        hi: "वह जटिल विचारों को सरलता से समझाने में काफी अच्छी है।",
      },
    ],
    quickCheck: {
      question: "Fill the fixed preposition: 'I congratulate you ___ your promotion!'",
      options: ["for", "on", "with"],
      correctIndex: 1,
      explanation: "Always 'congratulate someone ON something' (never 'for').",
    },
  },
  {
    id: "topic-34",
    lessonNumber: 34,
    module: "fluency-mastery",
    level: "intermediate",
    title: "Sentence Correction Clinic (228 Classic Errors Fixed)",
    hindiTitle: "वाक्य शुद्धि (228 आम गलतियाँ और उनका सही रूप)",
    coreRuleEn:
      "Eliminate redundancy and Indian-English traps permanently: drop 'back' after return ('return it', not 'return back'), drop 'more' with 'better', say 'cousin' (not 'cousin brother'), 'discuss a topic' (no 'about'), and 'entered the room' (no 'into').",
    coreRuleHi:
      "दोहराव और गलत अनुवाद बंद करें: Return back -> Return, Cousin brother -> Cousin, Discuss about -> Discuss, Enter into the room -> Enter the room, Passed out -> Graduated.",
    formula: "Discuss [topic] (no about) | Return [item] (no back) | Order [coffee] (no for)",
    widgetType: "none",
    examples: [
      {
        en: "Let us discuss the quarterly roadmap. (Not: discuss about)",
        hi: "आइए तिमाही रोडमैप पर चर्चा करें। ('discuss about' गलत है)",
      },
      {
        en: "We ordered two sandwiches and coffee. (Not: ordered for)",
        hi: "हमने दो सैंडविच और कॉफ़ी ऑर्डर की।",
      },
    ],
    quickCheck: {
      question: "Pick the 100% error-free sentence:",
      options: [
        "Please return back my charger tomorrow.",
        "I am going to my cousin sister's wedding.",
        "She graduated from college last June and joined a startup.",
      ],
      correctIndex: 2,
      explanation: "Avoid 'return back' (use 'return') and 'cousin sister' (use 'cousin').",
    },
  },
  {
    id: "topic-35",
    lessonNumber: 35,
    module: "fluency-mastery",
    level: "intermediate",
    title: "Mixed Concept Speed Challenges & Mock Tests",
    hindiTitle: "मिश्रित ग्रामर और स्पोकन चैलेंज टेस्ट",
    coreRuleEn:
      "Combine Tenses, Modals, Conditionals, Voice, and Phrasal Verbs in rapid context switching — the exact skill needed in fast group discussions and unscripted conversations.",
    coreRuleHi:
      "असली बातचीत में Tense, Modal, Passive और Preposition एक साथ बदलते हैं — तेज मिक्स टेस्ट से दिमाग की रफ़्तार बढ़ाएं।",
    formula: "Listen Cue -> Identify Time/Role -> Choose Active/Passive/Modal -> Speak!",
    widgetType: "none",
    examples: [
      {
        en: "Hardly had the meeting started when the Wi-Fi was restored.",
        hi: "मीटिंग शुरू ही हुई थी कि वाई-फ़ाई वापस चालू हो गया।",
      },
      {
        en: "If he weren't busy, he would definitely have joined our call.",
        hi: "अगर वह व्यस्त न होता, तो निश्चित रूप से हमारी कॉल में जुड़ जाता।",
      },
    ],
    quickCheck: {
      question: "Spot the cohesive mixed-tense sentence:",
      options: [
        "Although she was tired, yet she submits the report.",
        "Although she was tired, she submitted the report on time.",
        "Although she tired, she had submit report.",
      ],
      correctIndex: 1,
      explanation: "Both clauses align naturally in Simple Past.",
    },
  },
  {
    id: "topic-36",
    lessonNumber: 36,
    module: "fluency-mastery",
    level: "intermediate",
    title: "Extensive Paragraph & Thought Flow Translation",
    hindiTitle: "पूरे पैराग्राफ बोलना और विचारों को जोड़ना (Connectors)",
    coreRuleEn:
      "Move beyond single sentences to 4–6 connected sentences using seamless transitions: 'First of all', 'On top of that', 'However', 'As a result', and 'Eventually'.",
    coreRuleHi:
      "एक-एक वाक्य से आगे बढ़कर पूरे पैराग्राफ बोलें: First of all (सबसे पहले), Moreover (इसके अलावा), Consequently (नतीजतन), और Finally (अंततः) से विचारों को जोड़ें।",
    formula: "Opening Point + Supporting Detail ('For instance') + Contrast ('However') + Takeaway",
    widgetType: "none",
    examples: [
      {
        en: "At first, speaking in front of colleagues feels intimidating; however, ten minutes of daily aloud practice gradually builds lasting confidence.",
        hi: "शुरुआत में सहकर्मियों के सामने बोलना डरावना लगता है; हालांकि, रोज़ दस मिनट ज़ोर से अभ्यास करने से धीरे-धीरे स्थायी आत्मविश्वास आता है।",
      },
    ],
    quickCheck: {
      question: "Which connector best introduces an opposite point smoothly?",
      options: ["Furthermore", "Nevertheless / However", "For example"],
      correctIndex: 1,
      explanation: "'However' or 'Nevertheless' signals a smooth contrast without sounding blunt.",
    },
  },
  {
    id: "topic-37",
    lessonNumber: 37,
    module: "fluency-mastery",
    level: "beginner",
    title: "30 Real-Life Written Conversations Practice",
    hindiTitle: "30 असली जीवन की बातचीत (Clinic, Shop, Bank, Hostel, Office)",
    coreRuleEn:
      "Practice real situations line-by-line: Doctor's Clinic, Toy Shop, Homework, Job Update, Teacher Doubt, Gym, Hostel, Medical Shop, Train/Bus, Bank Account, Bargain, Leave Application, Morning Routine, Party & more — live in the Courses -> Dialogues tab!",
    coreRuleHi:
      "डॉक्टर क्लिनिक, बैंक, बस कंडक्टर, मोलभाव, हॉस्टल, जिम, जॉब और टीचर से डाउट पूछने जैसी सभी 30 असली बातचीत Courses -> Dialogues में बोलकर अभ्यास करें!",
    formula: "Greeting -> Polite Request / Opening -> Natural Follow-up -> Courteous Closing",
    widgetType: "none",
    examples: [
      {
        en: "Excuse me, could you please guide me to the account opening counter?",
        hi: "माफ़ कीजिए, क्या आप कृपया मुझे खाता खोलने वाले काउंटर का रास्ता बता सकते हैं?",
      },
      {
        en: "Doctor, I've been having a mild headache and sore throat since yesterday evening.",
        hi: "डॉक्टर साहब, मुझे कल शाम से हल्का सिरदर्द और गले में खराश हो रही है।",
      },
    ],
    quickCheck: {
      question: "When asking a shopkeeper for a lower price politely, what sounds best?",
      options: [
        "Very costly! Give discount.",
        "Could you consider a slight discount if I take two?",
        "Why you sell high price?",
      ],
      correctIndex: 1,
      explanation: "'Could you consider...' sounds polite, confident, and persuasive.",
    },
  },
  {
    id: "topic-38",
    lessonNumber: 38,
    module: "fluency-mastery",
    level: "intermediate",
    title: "Pronunciation & Fluency Flow Checkpoints",
    hindiTitle: "स्वर-संधान, शब्द तनाव (Word Stress) और लयबद्ध उच्चारण",
    coreRuleEn:
      "Notice syllable stress shifts ('PRE-sent' as noun vs 'pre-SENT' as verb), clear ending consonants (-ed, -s), and smooth pausing at punctuation instead of rushing.",
    coreRuleHi:
      "सही शब्द पर ज़ोर (Stress), अंतिम अक्षरों (-s, -ed) का साफ़ उच्चारण और कॉमा/फुल-स्टॉप पर छोटा विराम आपकी आवाज़ को तुरंत स्पष्ट और प्रभावशाली बनाता है।",
    formula: "Pause briefly at commas (,) | Emphasize content words (Nouns, Main Verbs, Adjectives)",
    widgetType: "soundboard",
    examples: [
      {
        en: "We are going to pre-SENT our annual project PRE-sent today.",
        hi: "हम आज अपना वार्षिक प्रोजेक्ट प्रेजेंट करने जा रहे हैं।",
      },
    ],
    quickCheck: {
      question: "What makes spoken English easiest for listeners to understand?",
      options: [
        "Speaking as fast as possible",
        "Clear consonant endings, natural word stress, and short pauses",
        "Using only complicated words",
      ],
      correctIndex: 1,
      explanation: "Clarity comes from pacing, pauses, and crisp word endings—not speed!",
    },
  },
  {
    id: "topic-39",
    lessonNumber: 39,
    module: "fluency-mastery",
    level: "intermediate",
    title: "Storytelling & 10 Passage Listening Exercises",
    hindiTitle: "कहानी सुनाना और 10 गद्यांश श्रवण अभ्यास (Listening & Retell)",
    coreRuleEn:
      "Listen at 0.75x or 1.0x speed across 10 curated stories and essays (Nuclear vs Joint Family, John Love, Call Centers, Colors of Life, Diwali, Childhood, Best Day of My Life...), then retell the gist in your own words in our Story Studio!",
    coreRuleHi:
      "10 चुनिंदा कहानियाँ और निबंध (परिवार, दीपावली, बचपन, जीवन के रंग आदि) 0.75x या 1.0x स्पीड में सुनें, प्रश्न हल करें और AI को अपने शब्दों में सुनाएं!",
    formula: "Listen Active -> Note 3 Keywords -> Answer Quiz -> Retell Summary Aloud",
    widgetType: "none",
    examples: [
      {
        en: "In my childhood, evenings meant playing outdoors with neighborhood friends until dusk.",
        hi: "मेरे बचपन में शाम का मतलब अंधेरा होने तक मोहल्ले के दोस्तों के साथ बाहर खेलना होता था।",
      },
    ],
    quickCheck: {
      question: "What is the best technique after listening to a 1-minute English story?",
      options: [
        "Memorize every single word verbatim",
        "Retell the core plot in 4-5 simple sentences in your own words",
        "Skip directly without speaking",
      ],
      correctIndex: 1,
      explanation: "Retelling in your own words activates real speaking memory without rote stress.",
    },
  },
  {
    id: "topic-40",
    lessonNumber: 40,
    module: "fluency-mastery",
    level: "advanced",
    title: "61 Popular Idioms & 25 Proverbs (कहावतें और मुहावरे)",
    hindiTitle: "61 लोकप्रिय मुहावरे (Idioms) और 25 कहावतें (Proverbs)",
    coreRuleEn:
      "Sprinkle crisp idioms and proverbs in discussions: 'A piece of cake' (very easy), 'Break a leg' (good luck), 'Bite the bullet' (face difficulty bravely), 'Actions speak louder than words', 'Where there's a will, there's a way'.",
    coreRuleHi:
      "मुहावरे व कहावतें: Piece of cake (बहुत आसान), Once in a blue moon (ईद का चाँद), Blessing in disguise (छुपा हुआ वरदान), Honesty is the best policy, और Barking dogs seldom bite।",
    formula: "Idiom = Figurative phrase ('Hit the sack' = sleep) | Proverb = Wisdom saying",
    widgetType: "none",
    examples: [
      {
        en: "At first the new software seemed tough, but after a week it became a piece of cake.",
        hi: "शुरू में नया सॉफ्टवेयर कठिन लगा, पर एक हफ्ते बाद वह बाएँ हाथ का खेल बन गया।",
      },
      {
        en: "Always remember that actions speak louder than words in any workplace.",
        hi: "हमेशा याद रखें कि किसी भी कार्यस्थल में बातों से ज़्यादा काम बोलता है।",
      },
    ],
    quickCheck: {
      question: "What does 'a blessing in disguise' mean?",
      options: [
        "A visible misfortune with zero value",
        "Something that looks bad at first but turns out helpful later",
        "Hiding a gift box",
      ],
      correctIndex: 1,
      explanation: "A blessing in disguise is an apparent setback that brings unexpected good.",
    },
  },
  {
    id: "topic-41",
    lessonNumber: 41,
    module: "fluency-mastery",
    level: "intermediate",
    title: "Spoken Accuracy Review & Course Readiness Assessment",
    hindiTitle: "स्पोकन मूल्यांकन और कोर्स सर्टिफिकेट तैयारी (Assessment)",
    coreRuleEn:
      "Evaluate yourself across all pillars: Grammar Accuracy, Daily Vocabulary, Listening Comprehension, and Unscripted Speaking Fluency to unlock your verifiable BolEnglish AI Certificate on Dashboard.",
    coreRuleHi:
      "व्याकरण, शब्दावली, सुनकर समझने और बिना रुके बोलने की चारों क्षमताओं का आकलन करके Dashboard से अपना कोर्स सर्टिफिकेट प्राप्त करें।",
    formula: "Complete Track Lessons + Play AI Fun Tests + Maintain 15m/day Speaking Habit",
    widgetType: "none",
    examples: [
      {
        en: "Consistency over 30 days transforms hesitation into natural automatic speech.",
        hi: "30 दिनों की निरंतरता झिझक को स्वाभाविक धाराप्रवाह बोलचाल में बदल देती है।",
      },
    ],
    quickCheck: {
      question: "Which daily habit drives the fastest spoken fluency gain?",
      options: [
        "Passive silent reading alone",
        "Daily 15-minute mix of listening aloud + active speaking feedback",
        "Learning rare dictionary words once a month",
      ],
      correctIndex: 1,
      explanation: "Daily aloud practice paired with feedback trains both mouth muscles and real-time recall.",
    },
  },
  {
    id: "topic-42",
    lessonNumber: 42,
    module: "fluency-mastery",
    level: "advanced",
    title: "12 Real Job Interviews & Extempore Word-Chain Drills",
    hindiTitle: "12 असली जॉब इंटरव्यू (HR/BPO/Tech) और Extempore वर्ड-चेन गेम",
    coreRuleEn:
      "Prepare for BPO, HR, Sales, Fresher, and Tech interviews using structured Q&A models (Tell me about yourself, Strengths/Weaknesses, Handling Pressure) plus Extempore spontaneous speaking chains ('Black -> Mobile -> Games -> Water').",
    coreRuleHi:
      "HR, BPO, Fresher व Tech इंटरव्यू के 12 असली प्रश्न-उत्तर सेट और अचानक किसी भी विषय पर बोलने (Extempore Word Chain) का अभ्यास AI Lab -> Interviews टैब में करें।",
    formula: "Interview Answer = Present Role/Skill + Past Proof/Project + Future Value to Company",
    widgetType: "none",
    examples: [
      {
        en: "My greatest strength is staying calm under tight deadlines and communicating clearly with teammates.",
        hi: "मेरी सबसे बड़ी ताकत कम समय में शांत रहकर टीम के साथ स्पष्ट संवाद करना है।",
      },
    ],
    quickCheck: {
      question: "How should you answer 'What is your biggest weakness?'",
      options: [
        "Say 'I have no weaknesses at all.'",
        "Share a real, minor skill area and explain steps you are taking to improve it.",
        "Complain about your previous boss.",
      ],
      correctIndex: 1,
      explanation: "Self-awareness plus an active improvement plan impresses interviewers.",
    },
  },
  {
    id: "topic-43",
    lessonNumber: 43,
    module: "vocab-drills",
    level: "beginner",
    title: "A–Z Spoken Dictionary (Transitive vs Intransitive & POS)",
    hindiTitle: "A से Z स्पोकन डिक्शनरी (Part of Speech, Transitive/Intransitive सहित)",
    coreRuleEn:
      "Look up everyday words with Part of Speech tags, phonetic pronunciation, Transitive (requires object, e.g., 'raise') vs Intransitive (no object, e.g., 'rise') notes, plus instant AI Dictionary expansion inside Vocabulary!",
    coreRuleHi:
      "शब्द के उच्चारण, Part of Speech (Noun/Verb/Adj) और Transitive vs Intransitive नियम के साथ A–Z डिक्शनरी और तुरंत AI से किसी भी नए शब्द का अर्थ खोजें!",
    formula: "Transitive Verb + Direct Object ('open the door')  |  Intransitive ('sleep well')",
    widgetType: "verbs",
    examples: [
      {
        en: "Please raise (Transitive) your hand as questions arise (Intransitive).",
        hi: "जैसे ही प्रश्न उठें (arise), कृपया अपना हाथ ऊपर उठाएं (raise)।",
      },
    ],
    quickCheck: {
      question: "Which verb in 'The sun rises in the east' is used here?",
      options: ["Transitive Verb", "Intransitive Verb", "Conjunction"],
      correctIndex: 1,
      explanation: "'Rises' takes no direct object here, so it is Intransitive.",
    },
  },
  {
    id: "topic-44",
    lessonNumber: 44,
    module: "foundations",
    level: "beginner",
    title: "Hindi-to-English Bridge: Vowel & Consonant Sound Guide",
    hindiTitle: "हिंदी से अंग्रेज़ी ध्वनि सेतु (क ख ग / अ आ इ Sound Chart)",
    coreRuleEn:
      "Map Hindi phonetic sounds cleanly to English spellings (k=k/c, kh=kh, sh=sh, ch=ch, chh=chh, th=th, j=j vs z=z) so Indian names, cities, and unfamiliar words come out crisp and accurate.",
    coreRuleHi:
      "हिंदी अक्षरों (अ आ इ क ख श ष स थ द ज़ फ़) की सटीक अंग्रेज़ी स्पेलिंग और उच्चारण अंतर को समझकर नाम व नए शब्द बिना अटके पढ़ें।",
    formula: "श/ष = sh  |  स = s  |  ज = j  |  ज़ = z  |  फ = ph/p  |  फ़ = f",
    widgetType: "soundboard",
    examples: [
      {
        en: "Notice the difference between 'zero' (/z/) and 'jealous' (/dʒ/).",
        hi: "'ज़' (zero) और 'ज' (jealous) की ध्वनि के स्पष्ट अंतर पर ध्यान दें।",
      },
    ],
    quickCheck: {
      question: "Which pair accurately separates the /s/ and /ʃ/ sounds?",
      options: ["same / shame", "cat / bat", "pen / pan"],
      correctIndex: 0,
      explanation: "'Same' opens with /s/ (स) while 'shame' opens with /ʃ/ (श).",
    },
  },
  {
    id: "topic-45",
    lessonNumber: 45,
    module: "vocab-drills",
    level: "intermediate",
    title: "Daily Action Verbs & Conversation Collocations Bank",
    hindiTitle: "दैनिक क्रिया-शब्द और स्वाभाविक Collocations (Make vs Do, Take)",
    coreRuleEn:
      "Stop mispairing verbs and nouns: DO homework / a favor / business / your best; MAKE a mistake / a decision / tea / progress; TAKE a break / notes / a risk; PAY attention.",
    coreRuleHi:
      "सही शब्द-जोड़े (Collocations) अपनाएं: Make a mistake (गलती करना — 'do mistake' नहीं), Take an exam (परीक्षा देना — 'give exam' नहीं), और Pay attention (ध्यान देना)।",
    formula: "Do homework | Make a decision | Take a test | Pay attention | Catch a cold",
    widgetType: "verbs",
    examples: [
      {
        en: "Do your best, take notes during class, and don't worry about making small mistakes.",
        hi: "अपना सर्वश्रेष्ठ प्रयास करें, कक्षा में नोट्स लें, और छोटी गलतियाँ होने की चिंता न करें।",
      },
    ],
    quickCheck: {
      question: "Which verb pairs naturally with 'an English exam' when you are the student?",
      options: ["give an exam", "take an exam", "make an exam"],
      correctIndex: 1,
      explanation: "Students 'take' an exam while teachers 'give' (administer) an exam.",
    },
  },
  {
    id: "topic-46",
    lessonNumber: 46,
    module: "fluency-mastery",
    level: "advanced",
    title: "30-Day Fluency Integration & Public Speaking Habits",
    hindiTitle: "30-दिन की पूर्ण धाराप्रवाह कार्ययोजना और पब्लिक स्पीकिंग आदतें",
    coreRuleEn:
      "Bring all 45 lessons together every single day: 5 min Shadowing Audio + 5 min AI Roleplay or Mock Interview + 5 min Vocabulary/Fun Test. Record yourself weekly to hear steady gains in tone, stress, and confidence.",
    coreRuleHi:
      "पिछले 45 पाठों को रोज़ के 15 मिनट में जोड़ें: 5 मिनट सुनकर दोहराना + 5 मिनट AI स्पीकिंग लैब + 5 मिनट शब्दावली/गेम्स। हर हफ्ते अपनी रिकॉर्डिंग सुनकर प्रगति परखें।",
    formula: "5m Audio Shadowing + 5m AI Speaking Lab + 5m Games/Vocab = Real Fluency",
    widgetType: "none",
    examples: [
      {
        en: "Fluency isn't perfection without mistakes; fluency is expressing your ideas smoothly and fearlessly.",
        hi: "धाराप्रवाह बोलने का मतलब बिना किसी गलती के रटना नहीं, बल्कि बिना डर अपने विचार सहजता से रखना है।",
      },
    ],
    quickCheck: {
      question: "What proves true spoken fluency in daily life?",
      options: [
        "Waiting until grammar is 100% spotless before speaking a word",
        "Communicating thoughts clearly, politely, and steadily every day",
        "Never asking anyone to repeat a question",
      ],
      correctIndex: 1,
      explanation: "Clear, steady communication builds fluency fastest through daily real use.",
    },
  },
];

export interface SoundboardRuleItem {
  id: string;
  symbol: string;
  title: string;
  ruleEn: string;
  ruleHi: string;
  pairs: { word: string; sound: string; contrastWord: string; contrastSound: string }[];
}

export const PRONUNCIATION_SOUNDBOARD: SoundboardRuleItem[] = [
  {
    id: "snd-s-sh",
    symbol: "S vs SH",
    title: "स (/s/) vs श (/ʃ/) Distinction",
    ruleEn: "Keep tongue behind teeth for crisp /s/ ('seat'); curve tongue slightly back with rounded lips for /ʃ/ ('sheet').",
    ruleHi: "स (/s/) बोलने में दाँतों के पास से हवा निकलती है ('seat'), जबकि श (/ʃ/) में होंठ हल्के गोल होते हैं ('sheet')।",
    pairs: [
      { word: "seat", sound: "/siːt/", contrastWord: "sheet", contrastSound: "/ʃiːt/" },
      { word: "same", sound: "/seɪm/", contrastWord: "shame", contrastSound: "/ʃeɪm/" },
      { word: "sip", sound: "/sɪp/", contrastWord: "ship", contrastSound: "/ʃɪp/" },
    ],
  },
  {
    id: "snd-j-z",
    symbol: "J vs Z",
    title: "ज (/dʒ/) vs ज़ (/z/) Distinction",
    ruleEn: "'J' stops airflow then releases ('just'); 'Z' buzzes smoothly with gentle vibration ('zoo', 'zero').",
    ruleHi: "'ज' सामान्य है ('just', 'joy'), जबकि 'ज़' ('zero', 'zoom', 'prize') बोलते समय हल्की गूँज/कंपन आती है।",
    pairs: [
      { word: "jealous", sound: "/ˈdʒel.əs/", contrastWord: "zealous", contrastSound: "/ˈzel.əs/" },
      { word: "just", sound: "/dʒʌst/", contrastWord: "zest", contrastSound: "/zest/" },
      { word: "pledge", sound: "/pledʒ/", contrastWord: "please", contrastSound: "/pliːz/" },
    ],
  },
  {
    id: "snd-c",
    symbol: "Soft vs Hard C",
    title: "C Sounds: /s/ vs /k/",
    ruleEn: "C before e, i, or y usually sounds like /s/ (city, center, cycle). Otherwise it sounds like /k/ (call, cold, cup).",
    ruleHi: "C के बाद e, i या y आए तो 'स' पढ़ें (city, cycle); बाकी जगह 'क' पढ़ें (cat, call, computer)।",
    pairs: [
      { word: "center", sound: "/s/", contrastWord: "camera", contrastSound: "/k/" },
      { word: "cinema", sound: "/s/", contrastWord: "coffee", contrastSound: "/k/" },
      { word: "cycle", sound: "/s/", contrastWord: "culture", contrastSound: "/k/" },
    ],
  },
  {
    id: "snd-g",
    symbol: "Soft vs Hard G",
    title: "G Sounds: /dʒ/ vs /g/",
    ruleEn: "G before e, i, or y often softens to /dʒ/ (gem, giant, gym). Before a, o, u it is hard /g/ (gate, goal, gun).",
    ruleHi: "G के बाद e, i या y हो तो अक्सर 'ज' पढ़ा जाता है (gem, gym), और a, o, u से पहले 'ग' (game, go)।",
    pairs: [
      { word: "gentle", sound: "/dʒ/", contrastWord: "garden", contrastSound: "/g/" },
      { word: "giant", sound: "/dʒ/", contrastWord: "goal", contrastSound: "/g/" },
      { word: "gym", sound: "/dʒ/", contrastWord: "guide", contrastSound: "/g/" },
    ],
  },
  {
    id: "snd-the",
    symbol: "THE ('d' vs 'thee')",
    title: "When to Say 'द' vs 'दी'",
    ruleEn: "Pronounce 'the' as 'thee' (/ðiː/) before vowel sounds (the apple, the honest man) and 'thuh' (/ðə/) before consonants (the book, the university).",
    ruleHi: "Vowel sound (अ, आ, इ, उ, ए, ओ) से पहले 'दी' (the apple) और Consonant sound से पहले 'द' (the boy) बोलें।",
    pairs: [
      { word: "the apple", sound: "thee", contrastWord: "the banana", contrastSound: "d / thuh" },
      { word: "the hour", sound: "thee", contrastWord: "the horse", contrastSound: "d / thuh" },
      { word: "the MBA", sound: "thee", contrastWord: "the university", contrastSound: "d / thuh" },
    ],
  },
  {
    id: "snd-tion",
    symbol: "-TION / TH",
    title: "-tion (/shun/) & Hard/Soft TH",
    ruleEn: "Word endings '-tion' sound like '/shun/' (nation, action). 'TH' can be voiced /ð/ ('this, that') or unvoiced /θ/ ('think, thank').",
    ruleHi: "अंत में '-tion' को 'शन' पढ़ें (nation, station)। 'TH' के दो रूप हैं: 'द' (this, that) और 'थ' (think, thank)।",
    pairs: [
      { word: "action", sound: "/-ʃən/", contrastWord: "station", contrastSound: "/-ʃən/" },
      { word: "think", sound: "/θ/ (थ)", contrastWord: "this", contrastSound: "/ð/ (द)" },
      { word: "thank", sound: "/θ/ (थ)", contrastWord: "them", contrastSound: "/ð/ (द)" },
    ],
  },
];

export const WH_FAMILY_BANK: { wh: string; enMeaning: string; hiMeaning: string; example: string }[] = [
  { wh: "What", enMeaning: "Asking for information / thing", hiMeaning: "क्या / जो", example: "What brings you here today?" },
  { wh: "What else", enMeaning: "Asking what additional item/info", hiMeaning: "और क्या?", example: "What else would you like to learn?" },
  { wh: "Whatever", enMeaning: "Anything at all", hiMeaning: "जो कुछ भी", example: "Whatever happens, keep calm." },
  { wh: "When", enMeaning: "Asking about time", hiMeaning: "कब / जब", example: "When does the next batch begin?" },
  { wh: "Since when", enMeaning: "From what starting time", hiMeaning: "कब से (निश्चित समय)?", example: "Since when have you lived in Pune?" },
  { wh: "Until when", enMeaning: "Up to what time", hiMeaning: "कब तक?", example: "Until when is the office open today?" },
  { wh: "Where", enMeaning: "Asking about place/location", hiMeaning: "कहाँ / जहाँ", example: "Where did you buy this notebook?" },
  { wh: "From where", enMeaning: "Origin or source place", hiMeaning: "कहाँ से?", example: "From where are you joining the call?" },
  { wh: "Why", enMeaning: "Asking for reason/purpose", hiMeaning: "क्यों?", example: "Why did you choose this career?" },
  { wh: "Why so", enMeaning: "Asking why a particular case is true", hiMeaning: "ऐसा क्यों?", example: "Why is he looking so tired today?" },
  { wh: "Who", enMeaning: "Asking about person (Subject)", hiMeaning: "कौन / जिसने", example: "Who taught you English speaking?" },
  { wh: "Whom", enMeaning: "Asking about person (Object)", hiMeaning: "किसे / किसको", example: "Whom did you invite to the event?" },
  { wh: "With whom", enMeaning: "Asking companion", hiMeaning: "किसके साथ?", example: "With whom do you practice daily?" },
  { wh: "Whose", enMeaning: "Asking ownership/possession", hiMeaning: "किसका / किसकी / किसके", example: "Whose folder is lying on this desk?" },
  { wh: "Which", enMeaning: "Choosing from limited options", hiMeaning: "कौन-सा / कौन-सी", example: "Which course level fits you best?" },
  { wh: "How", enMeaning: "Asking manner, method or condition", hiMeaning: "कैसे?", example: "How do I start a polite conversation?" },
  { wh: "How many", enMeaning: "Quantity of countable items", hiMeaning: "कितने (गिनती)?", example: "How many chapters have you revised?" },
  { wh: "How much", enMeaning: "Amount of uncountable items / price", hiMeaning: "कितना (मात्रा/कीमत)?", example: "How much time do you spend practicing?" },
  { wh: "How long", enMeaning: "Duration of time", hiMeaning: "कितनी देर / कब तक?", example: "How long does the bus ride take?" },
  { wh: "How far", enMeaning: "Distance between places", hiMeaning: "कितनी दूर?", example: "How far is the station from your home?" },
  { wh: "How often", enMeaning: "Frequency of an action", hiMeaning: "कितनी बार?", example: "How often do you read aloud?" },
  { wh: "At what time", enMeaning: "Specific clock time", hiMeaning: "किस समय / कितने बजे?", example: "At what time should I call you back?" },
  { wh: "For what purpose", enMeaning: "Reason/aim of doing something", hiMeaning: "किस उद्देश्य से?", example: "For what purpose are you learning English?" },
  { wh: "What kind of", enMeaning: "Type or category", hiMeaning: "किस प्रकार का?", example: "What kind of books do you enjoy?" },
];

export const VERB_FORMS_BANK: { v1: string; v2: string; v3: string; enMeaning: string; hiMeaning: string; vIng: string }[] = [
  { v1: "Arise", v2: "Arose", v3: "Arisen", vIng: "Arising", enMeaning: "to come up / begin to exist", hiMeaning: "उठना / उत्पन्न होना" },
  { v1: "Awake", v2: "Awoke", v3: "Awoken", vIng: "Awaking", enMeaning: "to wake up from sleep", hiMeaning: "जागना / जगाना" },
  { v1: "Begin", v2: "Began", v3: "Begun", vIng: "Beginning", enMeaning: "to start doing something", hiMeaning: "शुरू करना" },
  { v1: "Bite", v2: "Bit", v3: "Bitten", vIng: "Biting", enMeaning: "to cut with teeth", hiMeaning: "दाँत से काटना" },
  { v1: "Blow", v2: "Blew", v3: "Blown", vIng: "Blowing", enMeaning: "air moving / breathe strongly", hiMeaning: "हवा चलना / फूँक मारना" },
  { v1: "Break", v2: "Broke", v3: "Broken", vIng: "Breaking", enMeaning: "to split into pieces", hiMeaning: "तोड़ना / टूटना" },
  { v1: "Bring", v2: "Brought", v3: "Brought", vIng: "Bringing", enMeaning: "to carry toward speaker", hiMeaning: "लाना" },
  { v1: "Build", v2: "Built", v3: "Built", vIng: "Building", enMeaning: "to construct or create", hiMeaning: "बनाना / निर्माण करना" },
  { v1: "Choose", v2: "Chose", v3: "Chosen", vIng: "Choosing", enMeaning: "to select an option", hiMeaning: "चुनना" },
  { v1: "Deal", v2: "Dealt", v3: "Dealt", vIng: "Dealing", enMeaning: "to handle or manage", hiMeaning: "सुलझाना / व्यवहार करना" },
  { v1: "Drive", v2: "Drove", v3: "Driven", vIng: "Driving", enMeaning: "to operate a vehicle", hiMeaning: "गाड़ी चलाना" },
  { v1: "Fly", v2: "Flew", v3: "Flown", vIng: "Flying", enMeaning: "to travel through air", hiMeaning: "उड़ना" },
  { v1: "Forbid", v2: "Forbade", v3: "Forbidden", vIng: "Forbidding", enMeaning: "to officially disallow", hiMeaning: "मना करना / रोकना" },
  { v1: "Forget", v2: "Forgot", v3: "Forgotten", vIng: "Forgetting", enMeaning: "to fail to remember", hiMeaning: "भूल जाना" },
  { v1: "Freeze", v2: "Froze", v3: "Frozen", vIng: "Freezing", enMeaning: "to turn to ice / stop moving", hiMeaning: "जम जाना" },
  { v1: "Give", v2: "Gave", v3: "Given", vIng: "Giving", enMeaning: "to hand over freely", hiMeaning: "देना" },
  { v1: "Grow", v2: "Grew", v3: "Grown", vIng: "Growing", enMeaning: "to develop or expand", hiMeaning: "बढ़ना / उगाना" },
  { v1: "Hide", v2: "Hid", v3: "Hidden", vIng: "Hiding", enMeaning: "to keep out of sight", hiMeaning: "छुपाना / छुपना" },
  { v1: "Know", v2: "Knew", v3: "Known", vIng: "Knowing", enMeaning: "to have information/skill", hiMeaning: "जानना" },
  { v1: "Lay", v2: "Laid", v3: "Laid", vIng: "Laying", enMeaning: "to place something down carefully", hiMeaning: "रखना / बिछाना" },
  { v1: "Lie", v2: "Lay", v3: "Lain", vIng: "Lying", enMeaning: "to rest flat (recline)", hiMeaning: "लेटना" },
  { v1: "Speak", v2: "Spoke", v3: "Spoken", vIng: "Speaking", enMeaning: "to express words aloud", hiMeaning: "बोलना" },
  { v1: "Steal", v2: "Stole", v3: "Stolen", vIng: "Stealing", enMeaning: "to take without permission", hiMeaning: "चुराना" },
  { v1: "Teach", v2: "Taught", v3: "Taught", vIng: "Teaching", enMeaning: "to instruct or train", hiMeaning: "सिखाना / पढ़ाना" },
  { v1: "Throw", v2: "Threw", v3: "Thrown", vIng: "Throwing", enMeaning: "to toss through air", hiMeaning: "फेंकना" },
  { v1: "Wear", v2: "Wore", v3: "Worn", vIng: "Wearing", enMeaning: "to have clothing on body", hiMeaning: "पहनना" },
  { v1: "Write", v2: "Wrote", v3: "Written", vIng: "Writing", enMeaning: "to mark words on paper/screen", hiMeaning: "लिखना" },
];
