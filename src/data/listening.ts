import { LearningLevel } from "@/types/learning";

export type ListeningCategory =
  | "daily-routine"
  | "speeches"
  | "conversations"
  | "stories-news";

export interface ListeningLine {
  en: string;
  hi: string;
}

export interface ListeningQuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationHi: string;
}

export interface ListeningTrack {
  id: string;
  category: ListeningCategory;
  level: LearningLevel;
  title: string;
  hindiTitle: string;
  durationLabel: string;
  speaker: string;
  accent: "en-US" | "en-GB" | "en-IN";
  summaryEn: string;
  summaryHi: string;
  videoTopicQuery: string;
  lines: ListeningLine[];
  quiz: ListeningQuizItem[];
}

export const LISTENING_CATEGORIES: {
  id: "all" | ListeningCategory;
  label: string;
  hindiLabel: string;
  icon: string;
}[] = [
  { id: "all", label: "All Topics", hindiLabel: "सभी विषय", icon: "🎧" },
  { id: "daily-routine", label: "Daily Routine", hindiLabel: "दिनचर्या", icon: "☀️" },
  { id: "speeches", label: "Speeches & Talks", hindiLabel: "भाषण व मोटिवेशन", icon: "🎙️" },
  { id: "conversations", label: "Real Conversations", hindiLabel: "असली बातचीत", icon: "💬" },
  { id: "stories-news", label: "Stories & News", hindiLabel: "कहानियाँ व समाचार", icon: "📰" },
];

export const LISTENING_TRACKS: ListeningTrack[] = [
  {
    id: "listen-morning-routine",
    category: "daily-routine",
    level: "beginner",
    title: "My Productive Morning Routine",
    hindiTitle: "मेरी सुबह की दिनचर्या (Morning Routine)",
    durationLabel: "1:30 min",
    speaker: "Aarav (Clear Indian English)",
    accent: "en-IN",
    summaryEn: "Listen to simple present tense sentences describing waking up, exercise, breakfast, and starting work.",
    summaryHi: "सुबह उठने से लेकर नाश्ते और काम शुरू करने तक के आसान अंग्रेज़ी वाक्य सुनें और समझें।",
    videoTopicQuery: "daily morning routine english listening practice slow",
    lines: [
      {
        en: "I usually wake up at six o'clock every morning without hitting snooze.",
        hi: "मैं आमतौर पर हर सुबह छह बजे बिना अलार्म बंद किए उठ जाता हूँ।",
      },
      {
        en: "First, I drink a glass of warm water and stretch for ten minutes.",
        hi: "सबसे पहले मैं एक गिलास गुनगुना पानी पीता हूँ और दस मिनट स्ट्रेचिंग करता हूँ।",
      },
      {
        en: "After taking a quick shower, I get dressed and eat a healthy breakfast.",
        hi: "जल्दी नहाने के बाद, मैं तैयार होता हूँ और स्वस्थ नाश्ता करता हूँ।",
      },
      {
        en: "Before leaving home, I check my top three tasks for the day.",
        hi: "घर से निकलने से पहले मैं दिन के तीन मुख्य काम देख लेता हूँ।",
      },
      {
        en: "This simple routine keeps my mind calm and focused all day.",
        hi: "यह आसान दिनचर्या पूरे दिन मेरे दिमाग को शांत और एकाग्र रखती है।",
      },
    ],
    quiz: [
      {
        id: "q-mr-1",
        question: "What is the very first thing Aarav does after waking up?",
        options: [
          "Checks his email",
          "Drinks a glass of warm water and stretches",
          "Eats breakfast immediately",
        ],
        correctIndex: 1,
        explanationHi: "स्पीकर ने कहा: 'First, I drink a glass of warm water and stretch for ten minutes.'",
      },
      {
        id: "q-mr-2",
        question: "How many top tasks does he check before leaving home?",
        options: ["Two tasks", "Three tasks", "Five tasks"],
        correctIndex: 1,
        explanationHi: "अंतिम से पहले वाक्य में उसने 'top three tasks for the day' बताया।",
      },
    ],
  },
  {
    id: "listen-evening-winddown",
    category: "daily-routine",
    level: "beginner",
    title: "Evening & Night Routine at Home",
    hindiTitle: "शाम और रात की दिनचर्या (Evening & Dinner)",
    durationLabel: "1:20 min",
    speaker: "Meera (US Accent)",
    accent: "en-US",
    summaryEn: "Practice listening to everyday home phrases: coming back from work, dinner with family, and reading.",
    summaryHi: "शाम को घर लौटने, परिवार के साथ खाना खाने और सोने से पहले की अंग्रेज़ी बातचीत सुनें।",
    videoTopicQuery: "evening daily routine english listening conversation",
    lines: [
      {
        en: "I get back home around six thirty in the evening after a busy day.",
        hi: "व्यस्त दिन के बाद मैं शाम करीब साढ़े छह बजे घर लौटती हूँ।",
      },
      {
        en: "I wash my face, change into comfortable clothes, and make a cup of tea.",
        hi: "मैं मुँह धोती हूँ, आरामदायक कपड़े पहनती हूँ और एक कप चाय बनाती हूँ।",
      },
      {
        en: "At eight o'clock, my whole family sits together for dinner without phones.",
        hi: "आठ बजे पूरा परिवार बिना फोन के एक साथ रात के खाने के लिए बैठता है।",
      },
      {
        en: "Before going to sleep, I read ten pages of a book and practice five English sentences.",
        hi: "सोने से पहले मैं किताब के दस पन्ने पढ़ती हूँ और पाँच अंग्रेज़ी वाक्यों का अभ्यास करती हूँ।",
      },
    ],
    quiz: [
      {
        id: "q-er-1",
        question: "What rule does the family follow during dinner at 8 o'clock?",
        options: [
          "They watch TV together",
          "They eat without phones",
          "They eat in separate rooms",
        ],
        correctIndex: 1,
        explanationHi: "उन्होंने कहा: 'my whole family sits together for dinner without phones.'",
      },
    ],
  },
  {
    id: "listen-speech-confidence",
    category: "speeches",
    level: "intermediate",
    title: "Speech: How Daily 15-Minute Habits Build Fluency",
    hindiTitle: "भाषण: रोज़ 15 मिनट की आदत कैसे आत्मविश्वास बनाती है",
    durationLabel: "2:00 min",
    speaker: "Keynote Speaker (US Accent)",
    accent: "en-US",
    summaryEn: "Listen to a motivating short speech with clear pauses, emphasis, and inspiring vocabulary.",
    summaryHi: "स्पष्ट विराम और प्रभावशाली शब्दों वाला छोटा मोटिवेशनल भाषण सुनें।",
    videoTopicQuery: "motivational speech english listening practice subtitles",
    lines: [
      {
        en: "Most people wait for a magical day when they will suddenly feel confident.",
        hi: "ज़्यादातर लोग किसी जादुई दिन का इंतज़ार करते हैं जब उन्हें अचानक आत्मविश्वास महसूस होगा।",
      },
      {
        en: "The truth is that confidence does not come before action; it comes after action.",
        hi: "सच्चाई यह है कि आत्मविश्वास काम करने से पहले नहीं, काम करने के बाद आता है।",
      },
      {
        en: "If you speak English for just fifteen minutes every single day, your brain adapts.",
        hi: "अगर आप हर दिन सिर्फ़ पंद्रह मिनट अंग्रेज़ी बोलते हैं, तो आपका दिमाग ढलने लगता है।",
      },
      {
        en: "Do not be afraid of making small mistakes, because every mistake teaches your tongue a new rhythm.",
        hi: "छोटी गलतियों से मत डरें, क्योंकि हर गलती आपकी ज़ुबान को एक नई लय सिखाती है।",
      },
      {
        en: "Start small today, stay consistent for thirty days, and watch your hesitation disappear.",
        hi: "आज छोटी शुरुआत करें, तीस दिन लगातार टिके रहें और अपनी झिझक गायब होते देखें।",
      },
    ],
    quiz: [
      {
        id: "q-sp-1",
        question: "According to the speaker, when does confidence arrive?",
        options: [
          "Before you start practicing",
          "After taking consistent action",
          "Only after memorizing a dictionary",
        ],
        correctIndex: 1,
        explanationHi: "स्पीकर ने कहा: 'confidence does not come before action; it comes after action.'",
      },
    ],
  },
  {
    id: "listen-speech-stage-fear",
    category: "speeches",
    level: "advanced",
    title: "TED-Style Talk: Speaking Clearly Under Pressure",
    hindiTitle: "टॉक: दबाव में भी स्पष्ट और शांत कैसे बोलें",
    durationLabel: "2:15 min",
    speaker: "Executive Coach (UK Accent)",
    accent: "en-GB",
    summaryEn: "Train your ear on British English pacing, strategic pauses, and executive presentation phrasing.",
    summaryHi: "ब्रिटिश उच्चारण, सही पॉज़ (pause) और मीटिंग/मंच पर शांत बोलने का तरीका सुनें।",
    videoTopicQuery: "ted talk how to speak so people want to listen english listening",
    lines: [
      {
        en: "When we feel nervous in an interview or meeting, our instinct is to speak faster.",
        hi: "जब हम इंटरव्यू या मीटिंग में घबराते हैं, तो हमारी आदत तेज़ बोलने की हो जाती है।",
      },
      {
        en: "However, rushing your words makes your message harder to follow and increases anxiety.",
        hi: "हालाँकि, शब्दों को जल्दी-जल्दी बोलने से आपकी बात समझना मुश्किल होता है और घबराहट बढ़ती है।",
      },
      {
        en: "Instead, take one steady breath, lower your shoulders, and pause for one full second.",
        hi: "इसके बजाय, एक गहरी साँस लें, कंधे ढीले छोड़ें और एक पूरा सेकंड रुकें।",
      },
      {
        en: "A deliberate pause signals authority and gives your listener time to absorb your key point.",
        hi: "सोच-समझकर लिया गया विराम आत्मविश्वास दिखाता है और सुनने वाले को आपकी मुख्य बात समझने का समय देता है।",
      },
    ],
    quiz: [
      {
        id: "q-sf-1",
        question: "What does a deliberate pause signal to your listener?",
        options: [
          "That you forgot your lines",
          "Authority and clarity",
          "Lack of preparation",
        ],
        correctIndex: 1,
        explanationHi: "आखिरी वाक्य में बताया गया: 'A deliberate pause signals authority...'",
      },
    ],
  },
  {
    id: "listen-conv-cafe",
    category: "conversations",
    level: "beginner",
    title: "Ordering Food & Coffee Politely",
    hindiTitle: "कैफ़े / रेस्टोरेंट में विनम्र बातचीत",
    durationLabel: "1:30 min",
    speaker: "Customer & Barista (US Accent)",
    accent: "en-US",
    summaryEn: "Natural everyday polite requests using 'Could I have...', 'Would you like...', and 'Here you go'.",
    summaryHi: "बाहर कॉफ़ी या खाना ऑर्डर करते समय विनम्र अंग्रेज़ी वाक्य सुनें और दोहराएं।",
    videoTopicQuery: "ordering food restaurant english listening conversation",
    lines: [
      {
        en: "Barista: Good afternoon! Welcome to Green Leaf Cafe. What can I get for you today?",
        hi: "बरिस्ता: नमस्ते! ग्रीन लीफ कैफ़े में आपका स्वागत है। आज आपके लिए क्या लाऊँ?",
      },
      {
        en: "Customer: Hi! Could I please have a medium cappuccino with less sugar?",
        hi: "ग्राहक: नमस्ते! क्या मुझे कम चीनी वाली एक मीडियम कैपुचीनो मिल सकती है?",
      },
      {
        en: "Barista: Sure! Would you like to have it here or take it to go?",
        hi: "बरिस्ता: ज़रूर! आप इसे यहीं पिएंगे या पैक कराएंगे?",
      },
      {
        en: "Customer: To go, please. Also, could I add one blueberry muffin?",
        hi: "ग्राहक: पैक कर दीजिए। और क्या मैं एक ब्लूबेरी मफ़िन भी जोड़ सकता हूँ?",
      },
      {
        en: "Barista: Certainly! That comes to two hundred forty rupees. Your order will be ready in three minutes.",
        hi: "बरिस्ता: बिल्कुल! कुल दो सौ चालीस रुपये हुए। आपका ऑर्डर तीन मिनट में तैयार हो जाएगा।",
      },
    ],
    quiz: [
      {
        id: "q-cf-1",
        question: "How did the customer ask for the coffee?",
        options: [
          "To drink inside the cafe",
          "To take it to go",
          "With extra sugar",
        ],
        correctIndex: 1,
        explanationHi: "ग्राहक ने कहा: 'To go, please.' (पैक करने के लिए)।",
      },
    ],
  },
  {
    id: "listen-conv-interview",
    category: "conversations",
    level: "intermediate",
    title: "Office & HR Interview Warmup Call",
    hindiTitle: "ऑफिस कॉल और HR इंटरव्यू की बातचीत",
    durationLabel: "1:50 min",
    speaker: "HR Recruiter & Candidate (Indian English)",
    accent: "en-IN",
    summaryEn: "Hear how a calm candidate answers availability, notice period, and role expectations clearly.",
    summaryHi: "HR कॉल पर सलीके से समय, नोटिस पीरियड और रोल के बारे में बात करना सुनें।",
    videoTopicQuery: "job interview phone call english listening practice",
    lines: [
      {
        en: "Recruiter: Hello, am I speaking with Riya? I am calling from Horizon Tech regarding your application.",
        hi: "एचआर: नमस्ते, क्या मेरी बात रिया से हो रही है? मैं होराइज़न टेक से आपके आवेदन के संबंध में कॉल कर रही हूँ।",
      },
      {
        en: "Riya: Yes, speaking! Thank you so much for reaching out. Is this a good time to talk?",
        hi: "रिया: जी, मैं ही बोल रही हूँ! संपर्क करने के लिए धन्यवाद। क्या अभी बात करना सही रहेगा?",
      },
      {
        en: "Recruiter: Yes, it will just take two minutes. Are you available for a video interview this Thursday at eleven AM?",
        hi: "एचआर: हाँ, बस दो मिनट लगेंगे। क्या आप इस गुरुवार सुबह 11 बजे वीडियो इंटरव्यू के लिए उपलब्ध हैं?",
      },
      {
        en: "Riya: Thursday at eleven AM works perfectly for me. Could you please share the meeting link on my email?",
        hi: "रिया: गुरुवार सुबह 11 बजे मेरे लिए बिल्कुल ठीक है। क्या आप कृपया मीटिंग लिंक मेरे ईमेल पर भेज देंगी?",
      },
    ],
    quiz: [
      {
        id: "q-iv-1",
        question: "When is the video interview scheduled?",
        options: [
          "Friday at 10 AM",
          "Thursday at 11 AM",
          "Monday at 4 PM",
        ],
        correctIndex: 1,
        explanationHi: "रिक्रूटर ने पूछा: 'this Thursday at eleven AM?' और रिया ने हाँ कहा।",
      },
    ],
  },
  {
    id: "listen-story-determined",
    category: "stories-news",
    level: "intermediate",
    title: "Story: From Silent Listener to Confident Speaker",
    hindiTitle: "कहानी: झिझक से आत्मविश्वास तक का सफ़र",
    durationLabel: "2:00 min",
    speaker: "Narrator (UK Accent)",
    accent: "en-GB",
    summaryEn: "An engaging short story about a student who transformed her spoken English through daily listening.",
    summaryHi: "एक ऐसी छात्रा की कहानी जिसने रोज़ अंग्रेज़ी सुनकर अपनी झिझक दूर की।",
    videoTopicQuery: "learn english through story listening practice subtitles",
    lines: [
      {
        en: "Two years ago, Kavita understood English movies, yet she froze whenever someone asked her a question.",
        hi: "दो साल पहले, कविता अंग्रेज़ी फिल्में समझ लेती थी, लेकिन कोई सवाल पूछ ले तो वह रुक जाती थी।",
      },
      {
        en: "One evening, her mentor gave her a simple challenge: listen to one short English audio every morning and repeat it aloud.",
        hi: "एक शाम उसके मेंटर ने एक आसान चुनौती दी: रोज़ सुबह एक छोटा अंग्रेज़ी ऑडियो सुनो और ज़ोर से दोहराओ।",
      },
      {
        en: "At first, her voice sounded hesitant, and she had to pause after every sentence.",
        hi: "शुरू में उसकी आवाज़ में झिझक थी, और उसे हर वाक्य के बाद रुकना पड़ता था।",
      },
      {
        en: "Within two months, natural phrases began coming to her mind automatically without Hindi translation.",
        hi: "दो महीने के अंदर ही बिना हिंदी अनुवाद किए स्वाभाविक वाक्य उसके दिमाग में अपने आप आने लगे।",
      },
    ],
    quiz: [
      {
        id: "q-st-1",
        question: "What challenge did Kavita's mentor give her?",
        options: [
          "Memorize 100 grammar rules",
          "Listen to one short English audio daily and repeat aloud",
          "Stop speaking Hindi completely",
        ],
        correctIndex: 1,
        explanationHi: "मेंटर ने कहा: 'listen to one short English audio every morning and repeat it aloud.'",
      },
    ],
  },
  {
    id: "listen-news-tech",
    category: "stories-news",
    level: "advanced",
    title: "News Brief: How AI Tools Are Changing Workplace Skills",
    hindiTitle: "समाचार सारांश: AI से बदलते कामकाज के कौशल",
    durationLabel: "1:50 min",
    speaker: "News Anchor (US Accent)",
    accent: "en-US",
    summaryEn: "Practice clear news-style English listening with crisp numbers, formal connectors, and modern vocabulary.",
    summaryHi: "समाचार शैली की स्पष्ट अंग्रेज़ी सुनने का अभ्यास करें।",
    videoTopicQuery: "english news listening practice slow clear accent",
    lines: [
      {
        en: "Good evening. In today's technology brief, companies across the globe are investing heavily in workplace AI training.",
        hi: "शुभ संध्या। आज के टेक्नोलॉजी समाचार में, दुनिया भर की कंपनियाँ वर्कप्लेस AI ट्रेनिंग में बड़ा निवेश कर रही हैं।",
      },
      {
        en: "A recent survey shows that clear communication and problem-solving remain the top skills employers value most.",
        hi: "हाल के एक सर्वे के अनुसार, स्पष्ट संवाद और समस्या समाधान आज भी नियोक्ताओं के लिए सबसे ज़रूरी कौशल हैं।",
      },
      {
        en: "Experts recommend combining technical tools with strong spoken English to stand out in global teams.",
        hi: "विशेषज्ञों का सुझाव है कि ग्लोबल टीमों में अलग पहचान बनाने के लिए तकनीकी टूल्स के साथ मज़बूत स्पोकन इंग्लिश जोड़ें।",
      },
    ],
    quiz: [
      {
        id: "q-nw-1",
        question: "Which skills do employers still value most according to the survey?",
        options: [
          "Clear communication and problem-solving",
          "Typing speed only",
          "Working without any team",
        ],
        correctIndex: 0,
        explanationHi: "न्यूज़ में बताया गया: 'clear communication and problem-solving remain the top skills...'",
      },
    ],
  },
];
