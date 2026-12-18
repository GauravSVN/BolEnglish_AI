import { LearningLevel } from "@/types/learning";

export interface ReadingArticle {
  id: string;
  category: "Daily Life" | "Career & Tech" | "Motivation" | "Social & Culture" | "Story";
  level: LearningLevel;
  title: string;
  hindiTitle: string;
  readMinutes: number;
  paragraphs: { en: string; hi: string }[];
  keyWords: { word: string; meaningHi: string; usage: string }[];
  checkQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    explanationHi: string;
  };
}

export const DAILY_READING_ARTICLES: ReadingArticle[] = [
  {
    id: "read-1",
    category: "Motivation",
    level: "beginner",
    title: "Why Small Daily Steps Beat Big Promises",
    hindiTitle: "बड़े वादों से बेहतर हैं रोज़ के छोटे कदम",
    readMinutes: 2,
    paragraphs: [
      {
        en: "Many learners decide on Monday that they will study English for three hours every day. By Thursday, they feel tired and stop completely.",
        hi: "कई छात्र सोमवार को तय करते हैं कि वे रोज़ तीन घंटे अंग्रेज़ी पढ़ेंगे। गुरुवार तक वे थक जाते हैं और पूरी तरह बंद कर देते हैं।",
      },
      {
        en: "A much smarter method is the fifteen-minute rule. When you read one short paragraph aloud and learn three useful phrases daily, your brain builds a steady habit without stress.",
        hi: "एक ज़्यादा समझदारी भरा तरीका 15-मिनट का नियम है। जब आप रोज़ एक छोटा पैराग्राफ ज़ोर से पढ़ते हैं और तीन उपयोगी वाक्यांश सीखते हैं, तो बिना तनाव के पक्की आदत बनती है।",
      },
    ],
    keyWords: [
      { word: "Steady", meaningHi: "लगातार / स्थिर", usage: "Make steady progress every week." },
      { word: "Habit", meaningHi: "आदत", usage: "Reading aloud is a great habit." },
      { word: "Stress", meaningHi: "तनाव", usage: "Learn calmly without stress." },
    ],
    checkQuestion: {
      question: "Why do many learners stop studying by Thursday?",
      options: [
        "Because they set an unrealistic 3-hour daily goal",
        "Because English books are too short",
        "Because 15 minutes is too long",
      ],
      correctIndex: 0,
      explanationHi: "पहले पैराग्राफ में बताया गया कि रोज़ 3 घंटे का बड़ा लक्ष्य जल्दी थका देता है।",
    },
  },
  {
    id: "read-2",
    category: "Career & Tech",
    level: "intermediate",
    title: "How to Write Clear Messages at Work",
    hindiTitle: "ऑफिस में स्पष्ट और सटीक मैसेज कैसे लिखें",
    readMinutes: 3,
    paragraphs: [
      {
        en: "In modern offices, people receive dozens of emails and chat messages every hour. Long, confusing paragraphs often get ignored or misunderstood.",
        hi: "आधुनिक ऑफिस में लोगों को हर घंटे दर्जनों ईमेल और चैट मिलते हैं। लंबे और उलझे हुए पैराग्राफ अक्सर अनदेखे रह जाते हैं।",
      },
      {
        en: "To sound professional, state your main point in the first line, keep sentences short, and clearly mention what action or reply you need and by when.",
        hi: "प्रोफेशनल दिखने के लिए पहली ही लाइन में मुख्य बात लिखें, वाक्य छोटे रखें, और साफ़ बताएँ कि आपको क्या मदद चाहिए और कब तक।",
      },
    ],
    keyWords: [
      { word: "Confusing", meaningHi: "उलझाने वाला", usage: "Avoid confusing technical jargon." },
      { word: "Ignored", meaningHi: "अनदेखा किया गया", usage: "Short emails are rarely ignored." },
      { word: "Professional", meaningHi: "पेशेवर", usage: "Keep your tone polite and professional." },
    ],
    checkQuestion: {
      question: "Where should you put your main point in a workplace message?",
      options: [
        "At the very end",
        "In the first line",
        "In a separate attachment",
      ],
      correctIndex: 1,
      explanationHi: "'State your main point in the first line' से मैसेज तुरंत समझ आता है।",
    },
  },
  {
    id: "read-3",
    category: "Daily Life",
    level: "beginner",
    title: "The Value of Digital Detox Before Sleep",
    hindiTitle: "सोने से पहले मोबाइल से दूरी का महत्व",
    readMinutes: 2,
    paragraphs: [
      {
        en: "Scrolling through social media late at night feels relaxing, yet bright screens keep our brain alert when it actually needs rest.",
        hi: "रात में देर तक सोशल मीडिया देखना आरामदायक लगता है, लेकिन तेज़ स्क्रीन हमारे दिमाग को जगाए रखती है जब उसे आराम की ज़रूरत होती है।",
      },
      {
        en: "If you keep your phone away thirty minutes before bedtime and read a physical book instead, you fall asleep faster and wake up fresher.",
        hi: "अगर आप सोने से 30 मिनट पहले फोन दूर रखकर कोई किताब पढ़ें, तो नींद जल्दी आती है और सुबह ताज़गी महसूस होती है।",
      },
    ],
    keyWords: [
      { word: "Alert", meaningHi: "जागरूक / सतर्क", usage: "Bright screens keep the brain alert." },
      { word: "Instead", meaningHi: "के बजाय", usage: "Read a book instead of scrolling." },
      { word: "Fresher", meaningHi: "अधिक तरोताज़ा", usage: "Good sleep makes you feel fresher." },
    ],
    checkQuestion: {
      question: "What happens when you keep your phone away 30 minutes before sleep?",
      options: [
        "You wake up tired",
        "You fall asleep faster and wake up fresher",
        "Your brain stays alert all night",
      ],
      correctIndex: 1,
      explanationHi: "आखिरी वाक्य में बताया गया: 'you fall asleep faster and wake up fresher.'",
    },
  },
  {
    id: "read-4",
    category: "Social & Culture",
    level: "intermediate",
    title: "Active Listening: The Secret Behind Great Conversations",
    hindiTitle: "ध्यान से सुनना: अच्छी बातचीत का असली राज़",
    readMinutes: 3,
    paragraphs: [
      {
        en: "Most people think being a good speaker means talking nonstop. In reality, people remember how well you listened to them.",
        hi: "ज़्यादातर लोग सोचते हैं कि अच्छा वक्ता होने का मतलब लगातार बोलना है। असल में लोग यह याद रखते हैं कि आपने उन्हें कितने ध्यान से सुना।",
      },
      {
        en: "When you maintain gentle eye contact, nod naturally, and ask a follow-up question based on what the other person said, every conversation becomes effortless.",
        hi: "जब आप सहज आँखों का संपर्क रखते हैं, सिर हिलाकर सहमति देते हैं और सामने वाले की बात पर अगला सवाल पूछते हैं, तो बातचीत अपने आप आसान हो जाती है।",
      },
    ],
    keyWords: [
      { word: "Nonstop", meaningHi: "लगातार बिना रुके", usage: "Don't talk nonstop in a group." },
      { word: "Follow-up", meaningHi: "आगे की बात / जुड़ा हुआ सवाल", usage: "Ask a thoughtful follow-up question." },
      { word: "Effortless", meaningHi: "सहज / बिना मेहनत के", usage: "Listening makes speaking effortless." },
    ],
    checkQuestion: {
      question: "What makes a conversation effortless?",
      options: [
        "Talking nonstop without pausing",
        "Maintaining eye contact and asking follow-up questions",
        "Checking your watch",
      ],
      correctIndex: 1,
      explanationHi: "दूसरे पैराग्राफ में eye contact और follow-up question को बातचीत का मुख्य आधार बताया गया है।",
    },
  },
  {
    id: "read-5",
    category: "Story",
    level: "advanced",
    title: "Turning Rejection Into Preparation",
    hindiTitle: "असफलता को तैयारी में बदलना",
    readMinutes: 3,
    paragraphs: [
      {
        en: "During his first campus interview, Arjun knew all the technical answers, yet he struggled to explain his project clearly in English.",
        hi: "अपने पहले कैंपस इंटरव्यू में अर्जुन को सभी तकनीकी जवाब आते थे, फिर भी वह अंग्रेज़ी में अपना प्रोजेक्ट स्पष्ट रूप से नहीं समझा पाया।",
      },
      {
        en: "Instead of losing heart, he recorded himself speaking for two minutes every evening, noted his repeated filler words, and practiced structured storytelling. Three weeks later, he cleared his dream company's final round.",
        hi: "हिम्मत हारने के बजाय, उसने हर शाम दो मिनट अपनी आवाज़ रिकॉर्ड की, बार-बार आने वाले अनावश्यक शब्द सुधारे और स्पष्ट कहानी कहने का अभ्यास किया। तीन हफ्ते बाद उसने अपनी पसंदीदा कंपनी का फाइनल राउंड पास कर लिया।",
      },
    ],
    keyWords: [
      { word: "Struggled", meaningHi: "संघर्ष किया / कठिनाई हुई", usage: "He struggled with pacing at first." },
      { word: "Losing heart", meaningHi: "हिम्मत हारना", usage: "Keep practicing without losing heart." },
      { word: "Structured", meaningHi: "व्यवस्थित / क्रमबद्ध", usage: "Give structured answers in interviews." },
    ],
    checkQuestion: {
      question: "How did Arjun improve his interview speaking in three weeks?",
      options: [
        "He stopped applying to companies",
        "He recorded himself daily and practiced structured storytelling",
        "He memorized someone else's resume",
      ],
      correctIndex: 1,
      explanationHi: "अर्जुन ने रोज़ 2 मिनट खुद को रिकॉर्ड करके अपनी गलतियाँ सुधारीं।",
    },
  },
];

export function getDailyTopicIndex(dateKey: string): number {
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) % DAILY_READING_ARTICLES.length;
  }
  return hash;
}
