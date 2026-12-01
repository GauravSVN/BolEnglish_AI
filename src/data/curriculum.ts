import { LearningLevel, LessonItem } from "@/types/learning";

export const LEVEL_METADATA: Record<
  LearningLevel,
  {
    title: string;
    subtitle: string;
    problemSolved: string;
    highlights: string[];
    badgeLabel: string;
  }
> = {
  beginner: {
    title: "Zero to Basic Speaking",
    subtitle: "Words dimaag mein aate hain par sentence nahi banta; bolne mein jhijhak lagti hai.",
    problemSolved: "Daily-use sentences, speaking tenses, phonics aur Hindi-to-English bridge.",
    highlights: [
      "Daily-use survival phrases (Intro, greetings, routine, shopping)",
      "Speaking-focused basic tenses (is/am/are, do/does, did, will)",
      "Hindi-to-English bridge taaki word-by-word translation ruke",
      "Slow 0.75x Listen & Repeat (Shadowing) + Phonics",
    ],
    badgeLabel: "Level 1 • Beginner",
  },
  intermediate: {
    title: "Fluency & Real Roleplays",
    subtitle: "Samajh sab aata hai, par bolte waqt atak jaate hain ya interview mein nervous hote hain.",
    problemSolved: "Real-life roleplays, common mistake fixer, connectors & timed speaking.",
    highlights: [
      "Real-life roleplays (Job interviews, office meetings, phone calls)",
      "Common Mistake Fixer (Indian-English & preposition errors)",
      "Phrasal verbs, idioms & connectors (Actually, In my opinion)",
      "30–60s Timed Speaking Prompts + Self-Recording Playback",
    ],
    badgeLabel: "Level 2 • Intermediate",
  },
  advanced: {
    title: "Executive Polish & Impact",
    subtitle: "Fluent hain, par meetings, presentations aur debates mein commanding tone chahiye.",
    problemSolved: "Business English, negotiation, JAM debates, tone control & filler reduction.",
    highlights: [
      "Business & executive English (Negotiation, pitching, leadership)",
      "Impromptu Speaking (JAM) & structured debates",
      "Tone, intonation, pacing & filler-word reduction",
      "Storytelling frameworks & advanced collocations",
    ],
    badgeLabel: "Level 3 • Advanced",
  },
};

export const LESSONS: LessonItem[] = [
  // BEGINNER
  {
    id: "beg-day-1",
    level: "beginner",
    dayNumber: 1,
    title: "Confident Self-Introduction & Greetings",
    durationMinutes: 15,
    hindiSummary: "Apna naam, kaam aur shehar bina jhijhak natural English mein batana seekhein.",
    focusSkill: "Survival Phrases & Greetings",
    grammarTip: "Never say 'Myself Rahul'. Always use 'I am Rahul' or 'My name is Rahul'.",
    shadowingLines: [
      {
        english: "Hello! My name is Ananya, and I am from Lucknow.",
        hindi: "नमस्ते! मेरा नाम अनन्या है, और मैं लखनऊ से हूँ।",
        phonetic: "/həˈloʊ! maɪ neɪm ɪz əˈnʌnjə/",
      },
      {
        english: "I am currently a college student, and I love learning new skills.",
        hindi: "मैं अभी कॉलेज की छात्रा हूँ, और मुझे नई चीज़ें सीखना पसंद है।",
        phonetic: "/aɪ æm ˈkɜːrəntli ə ˈkɑːlɪdʒ ˈstuːdənt/",
      },
      {
        english: "It is really nice to meet you today.",
        hindi: "आज आपसे मिलकर मुझे बहुत अच्छा लगा।",
        phonetic: "/ɪt ɪz ˈrɪəli naɪs tuː miːt juː təˈdeɪ/",
      },
    ],
    quiz: [
      {
        id: "beg-1-q1",
        question: "Which is the most natural way to introduce yourself?",
        hindiPrompt: "अपना परिचय देने का सबसे सही तरीका कौन सा है?",
        options: [
          "Myself Ananya from Lucknow.",
          "Hello, I am Ananya from Lucknow.",
          "Me name Ananya is.",
        ],
        correctIndex: 1,
        explanation: "'I am [Name]' or 'My name is [Name]' is natural English; avoid 'Myself'.",
      },
      {
        id: "beg-1-q2",
        question: "What do you say politely at the end of an introduction?",
        hindiPrompt: "परिचय के अंत में विनम्रता से क्या कहें?",
        options: [
          "It is nice to meet you.",
          "Ok bye now.",
          "You know me now.",
        ],
        correctIndex: 0,
        explanation: "'It is nice to meet you' sounds warm and polite in every setting.",
      },
    ],
  },
  {
    id: "beg-day-2",
    level: "beginner",
    dayNumber: 2,
    title: "Daily Routine Sentences (is / am / are / do)",
    durationMinutes: 15,
    hindiSummary: "Rozmarra ki baatein jaise subah uthna, nashta karna aur kaam par jaana bolna seekhein.",
    focusSkill: "Speaking Tenses (Present Simple)",
    grammarTip: "Use base verb for I/You/We/They ('I wake up'), and add -s/-es for He/She ('She wakes up').",
    shadowingLines: [
      {
        english: "I usually wake up at six-thirty in the morning.",
        hindi: "मैं आमतौर पर सुबह 6:30 बजे उठता हूँ।",
        phonetic: "/aɪ ˈjuːʒuəli weɪk ʌp æt sɪks ˈθɜːrti/",
      },
      {
        english: "After having breakfast, I get ready for my classes.",
        hindi: "नाश्ता करने के बाद, मैं अपनी क्लास के लिए तैयार होता हूँ।",
        phonetic: "/ˈæftər ˈhævɪŋ ˈbrekfəst, aɪ ɡet ˈredi/",
      },
      {
        english: "Do you drink tea or coffee in the morning?",
        hindi: "क्या आप सुबह चाय पीते हैं या कॉफ़ी?",
        phonetic: "/duː juː drɪŋk tiː ɔːr ˈkɔːfi/",
      },
    ],
    quiz: [
      {
        id: "beg-2-q1",
        question: "Choose the correct daily routine sentence:",
        hindiPrompt: "रोज़ की आदत बताने वाला सही वाक्य चुनें:",
        options: [
          "I am waking up every day at 7 AM.",
          "I wake up at 7 AM every day.",
          "I waking up at 7 AM.",
        ],
        correctIndex: 1,
        explanation: "Daily habits use Simple Present ('I wake up'), not '-ing'.",
      },
    ],
  },
  {
    id: "beg-day-3",
    level: "beginner",
    dayNumber: 3,
    title: "Shopping, Market & Polite Requests",
    durationMinutes: 15,
    hindiSummary: "Dukaan, restaurant ya phone par polite tarike se sawal poochna aur price samajhna.",
    focusSkill: "Phonics & Survival Requests",
    grammarTip: "Start polite questions with 'Could you please...' or 'How much does this cost?'",
    shadowingLines: [
      {
        english: "Excuse me, how much does this jacket cost?",
        hindi: "माफ़ कीजिए, इस जैकेट की कीमत कितनी है?",
        phonetic: "/ɪkˈskjuːz miː, haʊ mʌtʃ dʌz ðɪs ˈdʒækɪt kɔːst/",
      },
      {
        english: "Could you please show me a smaller size?",
        hindi: "क्या आप कृपया मुझे थोड़ा छोटा साइज़ दिखा सकते हैं?",
        phonetic: "/kʊd juː pliːz ʃoʊ miː ə ˈsmɔːlər saɪz/",
      },
    ],
    quiz: [
      {
        id: "beg-3-q1",
        question: "How do you ask politely for help in a shop?",
        hindiPrompt: "दुकान में विनम्रता से मदद कैसे माँगें?",
        options: [
          "Give me another size.",
          "Could you please show me another size?",
          "Show size now.",
        ],
        correctIndex: 1,
        explanation: "'Could you please...' makes any request sound respectful and fluent.",
      },
    ],
  },

  // INTERMEDIATE
  {
    id: "int-day-1",
    level: "intermediate",
    dayNumber: 1,
    title: "Tell Me About Yourself (Interview Hook)",
    durationMinutes: 15,
    hindiSummary: "Job interview mein Present-Past-Future formula se 60 seconds mein crisp answer dena seekhein.",
    focusSkill: "Interview Storytelling",
    grammarTip: "Use Past Simple ('I worked / I built') for past achievements, never 'I am having experience'.",
    shadowingLines: [
      {
        english: "Currently, I work as a junior analyst, where I handle client reporting.",
        hindi: "वर्तमान में मैं जूनियर एनालिस्ट के रूप में काम करता हूँ, जहाँ मैं क्लाइंट रिपोर्टिंग संभालता हूँ।",
        phonetic: "/ˈkɜːrəntli, aɪ wɜːrk æz ə ˈdʒuːniər ˈænəlɪst/",
      },
      {
        english: "In my previous role, I automated a weekly report that saved four hours.",
        hindi: "अपनी पिछली भूमिका में मैंने एक साप्ताहिक रिपोर्ट ऑटोमेट की जिससे चार घंटे बचे।",
        phonetic: "/ɪn maɪ ˈpriːviəs roʊl, aɪ ˈɔːtəmeɪtɪd/",
      },
      {
        english: "I am excited to bring this problem-solving mindset to your team.",
        hindi: "मैं यही प्रॉब्लम-सॉल्विंग सोच आपकी टीम के साथ जोड़ने के लिए उत्साहित हूँ।",
        phonetic: "/aɪ æm ɪkˈsaɪtɪd tuː brɪŋ ðɪs/",
      },
    ],
    quiz: [
      {
        id: "int-1-q1",
        question: "Which sentence correctly describes experience in an interview?",
        hindiPrompt: "इंटरव्यू में अपना अनुभव बताने का सही वाक्य कौन सा है?",
        options: [
          "I am having two years experience.",
          "I have two years of experience in customer support.",
          "I had having two years experience.",
        ],
        correctIndex: 1,
        explanation: "Use 'have' (not 'am having') for possession/experience, plus 'of'.",
      },
    ],
  },
  {
    id: "int-day-2",
    level: "intermediate",
    dayNumber: 2,
    title: "Polite Disagreeing & Connectors in Meetings",
    durationMinutes: 15,
    hindiSummary: "Office ya college GD mein bina rude lage apna alag point rakhne ke natural connectors.",
    focusSkill: "Connectors & Workplace Fluency",
    grammarTip: "Acknowledge first ('I see your point'), then pivot with 'however' or 'on the other hand'.",
    shadowingLines: [
      {
        english: "Actually, I see your point; however, we also need to check the budget.",
        hindi: "दरअसल, मैं आपकी बात समझता हूँ; लेकिन हमें बजट भी देखना होगा।",
        phonetic: "/ˈæktʃuəli, aɪ siː jʊr pɔɪnt; haʊˈevər/",
      },
      {
        english: "In my opinion, launching a pilot version first is much safer.",
        hindi: "मेरी राय में, पहले एक पायलट वर्ज़न लॉन्च करना ज़्यादा सुरक्षित है।",
        phonetic: "/ɪn maɪ əˈpɪnjən, ˈlɔːntʃɪŋ ə ˈpaɪlət/",
      },
    ],
    quiz: [
      {
        id: "int-2-q1",
        question: "Pick the most professional way to disagree in a meeting:",
        hindiPrompt: "मीटिंग में विनम्रता से असहमत होने का सबसे बेहतर तरीका:",
        options: [
          "You are totally wrong about this.",
          "I see your perspective; however, I think we should test it first.",
          "No, listen to me instead.",
        ],
        correctIndex: 1,
        explanation: "Validating the other person before adding 'however' keeps you calm and respected.",
      },
    ],
  },
  {
    id: "int-day-3",
    level: "intermediate",
    dayNumber: 3,
    title: "Phone Calls & Explaining Problems Clearly",
    durationMinutes: 15,
    hindiSummary: "Call par aawaz saaf na aane par ya kisi issue ko explain karte waqt fluent phrasal verbs use karein.",
    focusSkill: "Phone Etiquette & Phrasal Verbs",
    grammarTip: "Instead of 'Your voice is cutting', say 'You are breaking up a little'.",
    shadowingLines: [
      {
        english: "Sorry, you are breaking up a little. Could you repeat that last part?",
        hindi: "माफ़ कीजिए, आपकी आवाज़ थोड़ी कट रही है। क्या आप आखिरी बात दोहरा सकते हैं?",
        phonetic: "/ˈsɑːri, juː ɑːr ˈbreɪkɪŋ ʌp ə ˈlɪtəl/",
      },
      {
        english: "Let me look into this issue and get back to you by five PM.",
        hindi: "मैं इस समस्या को देखता हूँ और शाम 5 बजे तक आपको वापस बताता हूँ।",
        phonetic: "/let miː lʊk ˈɪntuː ðɪs ˈɪʃuː/",
      },
    ],
    quiz: [
      {
        id: "int-3-q1",
        question: "What is the natural phrase for replying after checking something?",
        hindiPrompt: "जाँच करने के बाद वापस जवाब देने के लिए natural phrase क्या है?",
        options: [
          "I will revert back to you.",
          "I will get back to you shortly.",
          "I will back reply you.",
        ],
        correctIndex: 1,
        explanation: "'Revert back' is redundant; 'get back to you' is crisp global English.",
      },
    ],
  },

  // ADVANCED
  {
    id: "adv-day-1",
    level: "advanced",
    dayNumber: 1,
    title: "Executive Storytelling & Pitch Structure",
    durationMinutes: 20,
    hindiSummary: "Stakeholders ya leadership ke saamne data ko compelling story (Situation-Action-Impact) mein present karein.",
    focusSkill: "Executive Communication",
    grammarTip: "Lead with the outcome ('To put this in perspective...') before diving into technical details.",
    shadowingLines: [
      {
        english: "To put this in perspective, our strategic pivot reduced churn by twenty percent.",
        hindi: "इसे सही संदर्भ में देखें तो, हमारे रणनीतिक बदलाव ने ग्राहक छोड़ने की दर 20% कम कर दी।",
        phonetic: "/tə pʊt ðɪs ɪn pərˈspektɪv/",
      },
      {
        english: "The key takeaway here is that faster onboarding directly drives retention.",
        hindi: "यहाँ मुख्य बात यह है कि तेज़ ऑनबोर्डिंग सीधे तौर पर ग्राहकों को जोड़े रखती है।",
        phonetic: "/ðə kiː ˈteɪkəweɪ hɪr ɪz ðæt/",
      },
    ],
    quiz: [
      {
        id: "adv-1-q1",
        question: "Which opener best commands attention in an executive summary?",
        hindiPrompt: "एग्ज़ीक्यूटिव प्रेजेंटेशन में ध्यान खींचने के लिए सबसे प्रभावी शुरुआत:",
        options: [
          "So basically I wanted to tell like many things...",
          "The key takeaway from Q3 is a twenty percent drop in churn.",
          "Let me read slide one word by word.",
        ],
        correctIndex: 1,
        explanation: "Cutting filler words ('so basically, like') and leading with the takeaway projects authority.",
      },
    ],
  },
  {
    id: "adv-day-2",
    level: "advanced",
    dayNumber: 2,
    title: "Negotiation & Diplomatic Pushback",
    durationMinutes: 20,
    hindiSummary: "Deadlines ya budget par 'No' bole bina firm aur diplomatic tarike se negotiate karna seekhein.",
    focusSkill: "Negotiation & Tone Control",
    grammarTip: "Trade constraints positively: 'We can hit that date if we prioritize X over Y.'",
    shadowingLines: [
      {
        english: "I appreciate the urgency; if we move the deadline up, we will need to trim scope.",
        hindi: "मैं आपकी तात्कालिकता समझता हूँ; अगर हम डेडलाइन पहले लाते हैं, तो हमें स्कोप थोड़ा कम करना होगा।",
        phonetic: "/aɪ əˈpriːʃieɪt ði ˈɜːrdʒənsi/",
      },
      {
        english: "Would you be open to a phased rollout so both teams stay on the same page?",
        hindi: "क्या आप चरणबद्ध रोलआउट के लिए तैयार होंगे ताकि दोनों टीमें एक ही पेज पर रहें?",
        phonetic: "/wʊd juː biː ˈoʊpən tuː ə feɪzd ˈroʊlaʊt/",
      },
    ],
    quiz: [
      {
        id: "adv-2-q1",
        question: "How do you push back diplomatically on an unrealistic deadline?",
        hindiPrompt: "असंभव डेडलाइन पर डिप्लोमैटिक तरीके से अपनी बात कैसे रखें?",
        options: [
          "That is impossible, we cannot do it.",
          "We can accelerate delivery if we prioritize core features first.",
          "Why did you commit without asking?",
        ],
        correctIndex: 1,
        explanation: "Framing trade-offs constructively turns conflict into collaborative problem-solving.",
      },
    ],
  },
];
