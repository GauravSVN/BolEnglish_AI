import { LearningLevel } from "@/types/learning";

export interface WritingMistakeRule {
  id: string;
  category: "Redundancy" | "Grammar Trap" | "Preposition" | "Email & Tone";
  wrong: string;
  correct: string;
  whyHi: string;
  whyEn: string;
}

export const WRITING_MISTAKES_AVOID: WritingMistakeRule[] = [
  {
    id: "wm-1",
    category: "Redundancy",
    wrong: "Please revert back / return back my call.",
    correct: "Please get back to me / return my call.",
    whyHi: "'Revert' और 'Return' में 'वापस' का मतलब पहले से है — इनके साथ 'back' कभी न लिखें।",
    whyEn: "'Revert' and 'Return' already mean 'back', so adding 'back' is redundant.",
  },
  {
    id: "wm-2",
    category: "Redundancy",
    wrong: "Let us discuss about the project today.",
    correct: "Let us discuss the project today.",
    whyHi: "'Discuss' के तुरंत बाद 'about' नहीं लगता; सीधा ऑब्जेक्ट लिखें।",
    whyEn: "'Discuss' directly takes the object without 'about'.",
  },
  {
    id: "wm-3",
    category: "Grammar Trap",
    wrong: "Myself Rahul, and I am having 2 years experience.",
    correct: "I am Rahul, and I have 2 years of experience.",
    whyHi: "अपना नाम 'Myself' से शुरू न करें और अनुभव बताने के लिए 'am having' की जगह 'have' लिखें।",
    whyEn: "Never open with 'Myself' as subject, and use 'have' (not 'am having') for experience.",
  },
  {
    id: "wm-4",
    category: "Grammar Trap",
    wrong: "I didn't knew about yesterday's meeting.",
    correct: "I didn't know about yesterday's meeting.",
    whyHi: "'Did / Didn't' के बाद हमेशा Verb की 1st form ('know') आती है, 2nd form ('knew') नहीं।",
    whyEn: "Always use base verb V1 ('know') after 'did' or 'didn't'.",
  },
  {
    id: "wm-5",
    category: "Preposition",
    wrong: "She is senior than me / I am good in English.",
    correct: "She is senior to me / I am good at English.",
    whyHi: "'Senior/Junior/Prefer' के साथ 'to' लगता है (than नहीं), और 'Good' के साथ 'at' लगता है।",
    whyEn: "Use 'to' after senior/junior/prefer, and 'good at' for skills.",
  },
  {
    id: "wm-6",
    category: "Email & Tone",
    wrong: "Give me 2 days leave urgently.",
    correct: "Could you please grant me two days of leave?",
    whyHi: "ऑफिस ईमेल या टीचर को लिखते समय सीधे आदेश ('Give me') की जगह विनम्र निवेदन ('Could you please...') लिखें।",
    whyEn: "Replace blunt commands with polite requests in emails and formal chats.",
  },
];

export interface WritingPromptTask {
  id: string;
  level: LearningLevel;
  category: "Office & Email" | "Opinion & Essay" | "Story & Creative" | "Daily Life";
  title: string;
  hindiTitle: string;
  promptEn: string;
  sampleAnswer: string;
  relatedLinks?: { label: string; url: string }[];
}

export const WRITING_PROMPTS: WritingPromptTask[] = [
  {
    id: "wp-1",
    level: "beginner",
    category: "Office & Email",
    title: "Leave Application / Sick Leave Message",
    hindiTitle: "छुट्टी के लिए विनम्र मैसेज लिखें",
    promptEn: "Write 3–4 polite lines to your manager or teacher asking for 1 day of leave due to fever.",
    sampleAnswer:
      "Good morning! I am writing to inform you that I have a mild fever today, so I will not be able to attend. Could you please grant me leave for one day? I will catch up on all pending work tomorrow.",
  },
  {
    id: "wp-2",
    level: "intermediate",
    category: "Office & Email",
    title: "Follow-Up After Job Interview",
    hindiTitle: "इंटरव्यू के बाद प्रोफेशनल फॉलो-अप ईमेल",
    promptEn: "Write a short thank-you and follow-up message after attending an HR/tech interview.",
    sampleAnswer:
      "Hello, thank you for taking the time to interview me yesterday for the Associate role. I really enjoyed learning about your team's goals and look forward to hearing about the next steps.",
  },
  {
    id: "wp-3",
    level: "advanced",
    category: "Opinion & Essay",
    title: "Opinion Paragraph: AI in Education",
    hindiTitle: "विचार पैराग्राफ: शिक्षा में AI की भूमिका",
    promptEn: "Write 4–5 structured sentences sharing your opinion on how AI helps students learn faster.",
    sampleAnswer:
      "In my opinion, AI tools are transforming how students practice languages. Instead of waiting for weekly feedback, learners can get instant grammar and pronunciation corrections anytime. However, students must still practice speaking aloud daily to build real confidence.",
  },
  {
    id: "wp-4",
    level: "intermediate",
    category: "Story & Creative",
    title: "Short Mystery / Story Paragraph",
    hindiTitle: "छोटी रहस्य या कहानी का पैराग्राफ लिखें",
    promptEn: "Write 4–5 sentences describing an unexpected surprise during a late evening train journey.",
    sampleAnswer:
      "Last Friday, I boarded the evening train during heavy rain. Halfway through the journey, the lights flickered and the train stopped near a quiet valley. While waiting, I started a warm conversation with an elderly writer sitting across from me, and his stories made the delay unforgettable.",
  },
  {
    id: "wp-5",
    level: "beginner",
    category: "Daily Life",
    title: "Gratitude & Daily Routine Reflection",
    hindiTitle: "आभार और दिनचर्या पर 4–5 वाक्य लिखें",
    promptEn: "Write 4 simple sentences about one habit that keeps your mind calm and productive.",
    sampleAnswer:
      "Every morning, I spend ten quiet minutes planning my day before checking my phone. This simple habit keeps me calm and focused. It also helps me finish my important tasks on time.",
  },
];

export interface GdTopicItem {
  id: string;
  title: string;
  hindiTitle: string;
  forPoints: string[];
  againstPoints: string[];
  openingLine: string;
}

export const GD_TOPICS: GdTopicItem[] = [
  {
    id: "gd-1",
    title: "Work From Home vs Work From Office",
    hindiTitle: "घर से काम (WFH) बनाम ऑफिस से काम",
    forPoints: [
      "Saves daily commute time and travel costs.",
      "Offers better work-life balance and focus for deep tasks.",
    ],
    againstPoints: [
      "Team bonding and quick mentoring suffer without face-to-face interaction.",
      "Home distractions can blur boundaries between work and rest.",
    ],
    openingLine:
      "Good morning everyone. Today's topic is very relevant. In my view, a hybrid model combines the flexibility of remote work with the collaboration of an office.",
  },
  {
    id: "gd-2",
    title: "Is AI Creating Jobs or Replacing Them?",
    hindiTitle: "क्या AI नौकरियाँ बना रहा है या कम कर रहा है?",
    forPoints: [
      "Automates repetitive tasks and boosts productivity.",
      "Creates new roles in AI engineering, data analysis, and prompt design.",
    ],
    againstPoints: [
      "Entry-level routine jobs face disruption if workers don't upskill.",
      "Requires continuous learning to stay relevant.",
    ],
    openingLine:
      "Thank you for the opportunity to speak. I believe AI will not replace humans directly, but professionals who use AI will replace those who ignore it.",
  },
  {
    id: "gd-3",
    title: "Skills vs Marks: What Matters More for Career?",
    hindiTitle: "कौशल (Skills) बनाम अंक (Marks): करियर में क्या ज़्यादा ज़रूरी है?",
    forPoints: [
      "Companies hire problem-solvers who can communicate and deliver results.",
      "Real projects and spoken confidence matter in interviews.",
    ],
    againstPoints: [
      "Good marks show consistency and help clear initial cutoffs.",
      "Strong academic basics support long-term technical growth.",
    ],
    openingLine:
      "Hello friends. While marks help us get our foot in the door, practical skills and clear communication decide how far we grow in our career.",
  },
];

export interface PersonalityTipItem {
  id: string;
  title: string;
  hindiTitle: string;
  ruleEn: string;
  ruleHi: string;
  actionDrill: string;
}

export const PERSONALITY_PILLARS: PersonalityTipItem[] = [
  {
    id: "pd-1",
    title: "Posture & First Impression (First 7 Seconds)",
    hindiTitle: "सही बॉडी लैंग्वेज और पहला प्रभाव",
    ruleEn: "Sit or stand tall with relaxed shoulders, keep a gentle natural smile, and offer a steady eye-contact greeting.",
    ruleHi: "कंधे सीधे और शांत रखें, चेहरे पर हल्की मुस्कान रखें और आँखों में देखकर आत्मविश्वास से अभिवादन करें।",
    actionDrill: "Practice saying 'Good morning! Great to meet you.' in front of a mirror for 30 seconds.",
  },
  {
    id: "pd-2",
    title: "Voice Modulation & Calm Pacing",
    hindiTitle: "आवाज़ का उतार-चढ़ाव और शांत गति",
    ruleEn: "Never rush when nervous. Pause briefly after key points and stress important verbs/numbers clearly.",
    ruleHi: "घबराने पर तेज़ न बोलें। मुख्य बात के बाद 1 सेकंड रुकें ताकि आपकी बात प्रभावशाली लगे।",
    actionDrill: "Read one sentence slowly, pause for 1 beat, then state your conclusion clearly.",
  },
  {
    id: "pd-3",
    title: "Polite Disagreement in GD & Meetings",
    hindiTitle: "GD और मीटिंग में विनम्रता से असहमति जताना",
    ruleEn: "Never say 'You are wrong.' Instead say: 'I see your point, however from another perspective...'",
    ruleHi: "कभी 'आप गलत हैं' न बोलें — इसके बजाय कहें 'मैं आपकी बात समझता हूँ, लेकिन एक और पहलू यह है...'",
    actionDrill: "Use 'I appreciate your view; I would like to add one more point...' in the AI GD simulator.",
  },
  {
    id: "pd-4",
    title: "Handling 'I Don't Know' Gracefully",
    hindiTitle: "जब जवाब न आए तो आत्मविश्वास से संभालना",
    ruleEn: "Honesty beats bluffing in interviews: 'I am not completely sure about that right now, but I will read up on it.'",
    ruleHi: "गलत अनुमान लगाने के बजाय ईमानदारी से कहें: 'मुझे अभी इसका पूरा उत्तर नहीं पता, लेकिन मैं इसे ज़रूर सीखूँगा।'",
    actionDrill: "Practice answering one tough interview question calmly without panicking.",
  },
];
