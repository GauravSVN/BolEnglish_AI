import { FlashcardItem, LearningLevel, MistakeFixItem } from "@/types/learning";

export const FLASHCARDS: FlashcardItem[] = [
  // BEGINNER — Everyday Daily-Use Words & Phrases
  {
    id: "fc-1",
    level: "beginner",
    category: "Daily Phrase",
    phrase: "Could you repeat that?",
    phonetic: "/kʊd juː rɪˈpiːt ðæt/",
    meaning: "Polite way to ask someone to say something again.",
    hindiMeaning: "कृपया क्या आप वह बात दोबारा कह सकते हैं?",
    example: "Sorry, I missed that. Could you repeat that please?",
    usageTip: "Far more polite than saying 'What?' or 'Speak again'.",
  },
  {
    id: "fc-2",
    level: "beginner",
    category: "Survival Phrase",
    phrase: "I'm still learning",
    phonetic: "/aɪm stɪl ˈlɜːrnɪŋ/",
    meaning: "Honest, confident way to lower pressure while speaking.",
    hindiMeaning: "मैं अभी सीख रहा/रही हूँ।",
    example: "Please speak slowly — I'm still learning English!",
    usageTip: "Removes hesitation immediately during real conversations.",
  },
  {
    id: "fc-8",
    level: "beginner",
    category: "Daily Response",
    phrase: "No worries",
    phonetic: "/noʊ ˈwɜːriz/",
    meaning: "Friendly way to say 'It is okay' or 'Do not worry about it'.",
    hindiMeaning: "कोई बात नहीं / चिंता मत कीजिए।",
    example: "No worries at all — take your time and send it tomorrow.",
    usageTip: "Great everyday replacement for overly formal 'No problem'.",
  },
  {
    id: "fc-9",
    level: "beginner",
    category: "Daily Phrase",
    phrase: "I'm running late",
    phonetic: "/aɪm ˈrʌnɪŋ leɪt/",
    meaning: "You are going to arrive a few minutes after the planned time.",
    hindiMeaning: "मुझे थोड़ी देर हो रही है।",
    example: "Hey, I'm stuck in traffic and running 10 minutes late.",
    usageTip: "Natural way to inform friends, teachers, or colleagues.",
  },
  {
    id: "fc-10",
    level: "beginner",
    category: "Polite Phrase",
    phrase: "Take your time",
    phonetic: "/teɪk jʊr taɪm/",
    meaning: "Do not rush; finish comfortably whenever you are ready.",
    hindiMeaning: "आराम से कीजिए, कोई जल्दी नहीं है।",
    example: "There is no hurry — please take your time.",
    usageTip: "Shows patience and warmth in both personal and work chats.",
  },
  {
    id: "fc-11",
    level: "beginner",
    category: "Daily Word",
    phrase: "Exactly",
    phonetic: "/ɪɡˈzæktli/",
    meaning: "Used to agree completely with someone's point.",
    hindiMeaning: "बिल्कुल सही / ठीक यही बात है।",
    example: "Exactly! That is what I was trying to explain.",
    usageTip: "Use instead of repeating 'Yes, yes, same thing'.",
  },
  {
    id: "fc-12",
    level: "beginner",
    category: "Daily Phrase",
    phrase: "Hang on a second",
    phonetic: "/hæŋ ɑːn ə ˈsekənd/",
    meaning: "Wait for a brief moment.",
    hindiMeaning: "एक सेकंड रुकिए।",
    example: "Hang on a second, let me grab a pen and note that down.",
    usageTip: "Natural on phone calls and quick conversations.",
  },
  {
    id: "fc-13",
    level: "beginner",
    category: "Daily Phrase",
    phrase: "Excuse me, where is...?",
    phonetic: "/ɪkˈskjuːz miː wer ɪz/",
    meaning: "Polite way to ask for directions or location.",
    hindiMeaning: "माफ़ कीजिए, ... कहाँ है?",
    example: "Excuse me, where is the nearest metro station?",
    usageTip: "Always start with 'Excuse me' before asking a stranger.",
  },
  {
    id: "fc-14",
    level: "beginner",
    category: "Daily Phrase",
    phrase: "Sounds good",
    phonetic: "/saʊndz ɡʊd/",
    meaning: "Used to say you like and agree with an idea or plan.",
    hindiMeaning: "बढ़िया रहेगा / ठीक लगता है।",
    example: "Let's meet at 5 PM near the library. — Sounds good!",
    usageTip: "Crisp, friendly response to invitations or plans.",
  },
  {
    id: "fc-15",
    level: "beginner",
    category: "Daily Phrase",
    phrase: "Let me check",
    phonetic: "/let miː tʃek/",
    meaning: "Tell someone you need a moment to verify information.",
    hindiMeaning: "मुझे देखने/जाँचने दीजिए।",
    example: "Let me check my schedule and confirm with you.",
    usageTip: "Buys you thinking time smoothly without saying 'uhhh'.",
  },

  // INTERMEDIATE — Everyday Fluency, Connectors & Phrasal Verbs
  {
    id: "fc-3",
    level: "intermediate",
    category: "Phrasal Verb",
    phrase: "Look forward to",
    phonetic: "/lʊk ˈfɔːrwərd tuː/",
    meaning: "Excitedly wait for something good in the future.",
    hindiMeaning: "किसी आने वाली अच्छी चीज़ का बेसब्री से इंतज़ार करना।",
    example: "I look forward to meeting you tomorrow.",
    usageTip: "Always use an '-ing' verb or noun after 'look forward to'!",
  },
  {
    id: "fc-4",
    level: "intermediate",
    category: "Connector",
    phrase: "On the other hand",
    phonetic: "/ɑːn ði ˈʌðər hænd/",
    meaning: "Used to introduce a contrasting point of view.",
    hindiMeaning: "दूसरी तरफ़ / इसके विपरीत।",
    example: "Remote work saves time; on the other hand, it can feel isolating.",
    usageTip: "Great connector for IELTS, Group Discussions, and interviews.",
  },
  {
    id: "fc-5",
    level: "intermediate",
    category: "Phrasal Verb",
    phrase: "Figure it out",
    phonetic: "/ˈfɪɡjər ɪt aʊt/",
    meaning: "Understand or solve a problem after thinking about it.",
    hindiMeaning: "किसी समस्या का हल या मतलब ढूँढ निकालना।",
    example: "Don't worry about the error — we will figure it out together.",
    usageTip: "Sounds much more natural in conversation than 'find the solution'.",
  },
  {
    id: "fc-16",
    level: "intermediate",
    category: "Connector",
    phrase: "By the way",
    phonetic: "/baɪ ðə weɪ/",
    meaning: "Used to introduce a new or extra topic naturally.",
    hindiMeaning: "वैसे / एक बात और।",
    example: "By the way, did you get a chance to review my email?",
    usageTip: "Smooth transition when shifting topics mid-conversation.",
  },
  {
    id: "fc-17",
    level: "intermediate",
    category: "Daily Phrase",
    phrase: "Makes sense",
    phonetic: "/meɪks sens/",
    meaning: "Something is logical, clear, and easy to understand.",
    hindiMeaning: "बात सही लगती है / समझ में आता है।",
    example: "Your explanation makes complete sense now. Thank you!",
    usageTip: "Say 'That makes sense' instead of 'I understood' in discussions.",
  },
  {
    id: "fc-18",
    level: "intermediate",
    category: "Daily Phrase",
    phrase: "Just in case",
    phonetic: "/dʒʌst ɪn keɪs/",
    meaning: "As a precaution for something that might happen.",
    hindiMeaning: "अगर ज़रूरत पड़ जाए तो / एहतियात के तौर पर।",
    example: "Carry an umbrella just in case it rains in the evening.",
    usageTip: "Very common in everyday planning and office emails.",
  },
  {
    id: "fc-19",
    level: "intermediate",
    category: "Phrasal Verb",
    phrase: "Catch up",
    phonetic: "/kætʃ ʌp/",
    meaning: "Talk to someone after some time to share updates, or finish pending work.",
    hindiMeaning: "पुराने हालचाल जानना / छूटा हुआ काम पूरा करना।",
    example: "Let's grab coffee this weekend and catch up!",
    usageTip: "Works both with friends and teammates ('catch up on work').",
  },
  {
    id: "fc-20",
    level: "intermediate",
    category: "Daily Phrase",
    phrase: "Fair enough",
    phonetic: "/fer ɪˈnʌf/",
    meaning: "You accept someone's reason or point as reasonable.",
    hindiMeaning: "ठीक है, आपकी बात भी वाजिब है।",
    example: "You prefer morning classes to avoid traffic? Fair enough!",
    usageTip: "Polite way to agree even if you initially thought differently.",
  },
  {
    id: "fc-21",
    level: "intermediate",
    category: "Connector",
    phrase: "To be honest",
    phonetic: "/tuː biː ˈɑːnɪst/",
    meaning: "Used to share your genuine opinion politely.",
    hindiMeaning: "सच कहूँ तो / ईमानदारी से बताऊँ तो।",
    example: "To be honest, I felt nervous during my first interview.",
    usageTip: "Great for giving authentic answers in speaking tests.",
  },
  {
    id: "fc-22",
    level: "intermediate",
    category: "Phrasal Verb",
    phrase: "Count on someone",
    phonetic: "/kaʊnt ɑːn ˈsʌmwʌn/",
    meaning: "Trust or rely on someone for support.",
    hindiMeaning: "किसी पर भरोसा करना / निर्भर रहना।",
    example: "You can count on me to finish the presentation before noon.",
    usageTip: "Builds trust in interviews and teamwork.",
  },

  // ADVANCED — Workplace, Idioms & Executive Fluency
  {
    id: "fc-6",
    level: "advanced",
    category: "Business Idiom",
    phrase: "On the same page",
    phonetic: "/ɑːn ðə seɪm peɪdʒ/",
    meaning: "Everyone agrees and shares the same understanding.",
    hindiMeaning: "सभी का एक ही बात पर सहमत और स्पष्ट होना।",
    example: "Let us have a quick sync so the whole team is on the same page.",
    usageTip: "Ideal for closing meetings and confirming action items.",
  },
  {
    id: "fc-7",
    level: "advanced",
    category: "Executive Collocation",
    phrase: "Put things in perspective",
    phonetic: "/pʊt θɪŋz ɪn pərˈspektɪv/",
    meaning: "Compare something to the bigger picture to show its true importance.",
    hindiMeaning: "किसी बात को बड़े संदर्भ में रखकर सही महत्व समझाना।",
    example: "To put things in perspective, our revenue doubled in six months.",
    usageTip: "Powerful opener before sharing statistics in presentations.",
  },
  {
    id: "fc-23",
    level: "advanced",
    category: "Daily Expression",
    phrase: "Long story short",
    phonetic: "/lɔːŋ ˈstɔːri ʃɔːrt/",
    meaning: "Used to summarize a long situation into the main point.",
    hindiMeaning: "संक्षेप में कहें तो / छोटी बात यह है कि।",
    example: "Long story short, we fixed the server right before the demo.",
    usageTip: "Keeps storytelling crisp and keeps listeners engaged.",
  },
  {
    id: "fc-24",
    level: "advanced",
    category: "Workplace Phrase",
    phrase: "Keep me posted",
    phonetic: "/kiːp miː ˈpoʊstɪd/",
    meaning: "Continue to give me updates as things progress.",
    hindiMeaning: "मुझे आगे की जानकारी देते रहना।",
    example: "Please keep me posted once the client reviews the proposal.",
    usageTip: "Professional alternative to 'Tell me what happens later'.",
  },
  {
    id: "fc-25",
    level: "advanced",
    category: "Business Idiom",
    phrase: "Break the ice",
    phonetic: "/breɪk ði aɪs/",
    meaning: "Make people feel comfortable at the start of a meeting or conversation.",
    hindiMeaning: "शुरुआती झिझक दूर करके बातचीत सहज बनाना।",
    example: "A quick question helped break the ice with the new team.",
    usageTip: "Useful for describing networking, interviews, or workshops.",
  },
  {
    id: "fc-26",
    level: "advanced",
    category: "Connector",
    phrase: "At the end of the day",
    phonetic: "/æt ði end əv ðə deɪ/",
    meaning: "Ultimately; considering the most important fact.",
    hindiMeaning: "आख़िरकार / सबसे ज़रूरी बात यह है कि।",
    example: "At the end of the day, consistent daily practice beats cramming.",
    usageTip: "Strong concluding phrase for speeches and debates.",
  },
  {
    id: "fc-27",
    level: "advanced",
    category: "Business Phrase",
    phrase: "Touch base",
    phonetic: "/tʌtʃ beɪs/",
    meaning: "Briefly connect with someone to check status or align.",
    hindiMeaning: "थोड़ी देर बात करके अपडेट लेना।",
    example: "Let's touch base on Friday morning to finalize the launch.",
    usageTip: "Common in global remote teams and corporate calls.",
  },
  {
    id: "fc-28",
    level: "advanced",
    category: "Daily Idiom",
    phrase: "Call it a day",
    phonetic: "/kɔːl ɪt ə deɪ/",
    meaning: "Stop working on something for today because enough is done.",
    hindiMeaning: "आज का काम यहीं समाप्त करना।",
    example: "We've finished all five modules — let's call it a day!",
    usageTip: "Warm, natural way to wrap up study or work sessions.",
  },
  {
    id: "fc-29",
    level: "advanced",
    category: "Executive Phrase",
    phrase: "The bottom line",
    phonetic: "/ðə ˈbɑːtəm laɪn/",
    meaning: "The final, most essential conclusion or result.",
    hindiMeaning: "मुख्य निष्कर्ष / असली बात।",
    example: "The bottom line is that speaking daily builds real confidence.",
    usageTip: "Helps you sound decisive and clear in leadership discussions.",
  },
  {
    id: "fc-30",
    level: "advanced",
    category: "Daily Idiom",
    phrase: "Get the hang of it",
    phonetic: "/ɡet ðə hæŋ əv ɪt/",
    meaning: "Start learning how to do something comfortably after practice.",
    hindiMeaning: "अभ्यास से किसी चीज़ को अच्छे से समझ जाना / हाथ बैठ जाना।",
    example: "English fluency feels tricky at first, but you'll soon get the hang of it.",
    usageTip: "Encouraging everyday idiom when talking about learning skills.",
  },
];

/**
 * Returns today's calendar key (YYYY-MM-DD in local time) so vocabulary rotates daily.
 */
export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Deterministically picks a rotated daily batch of flashcards based on today's date.
 * Words automatically change every day at midnight local time.
 */
export function getDailyFlashcards(
  cards: FlashcardItem[],
  dateKey: string = getLocalDateKey(),
  count = 8
): FlashcardItem[] {
  if (cards.length <= count) return cards;

  // Deterministic day index from YYYY-MM-DD
  const parts = dateKey.split("-").map(Number);
  const dayEpoch =
    parts.length === 3
      ? Math.floor(Date.UTC(parts[0], parts[1] - 1, parts[2]) / 86400000)
      : 0;

  // Deterministic shuffle seeded by dayEpoch? Better: smooth non-repeating sliding window
  // with stride so every consecutive day surfaces fresh daily-use words across levels.
  const stride = 5;
  const start = (Math.abs(dayEpoch) * stride) % cards.length;
  const result: FlashcardItem[] = [];
  for (let i = 0; i < count; i++) {
    result.push(cards[(start + i) % cards.length]);
  }
  return result;
}

export const MISTAKE_FIXES: MistakeFixItem[] = [
  {
    id: "mf-1",
    level: "beginner",
    wrong: "Myself Rahul Sharma.",
    natural: "I am Rahul Sharma. / My name is Rahul.",
    englishExplanation: "Never start an introduction with 'Myself'; always open directly with 'I am' or 'My name is'.",
    hindiExplanation: "'Myself' से वाक्य शुरू न करें — सीधा 'I am' या 'My name is' बोलें।",
  },
  {
    id: "mf-2",
    level: "beginner",
    wrong: "I didn't knew about this.",
    natural: "I didn't know about this.",
    englishExplanation: "Always pair 'did' or 'didn't' with the base verb form (V1: 'know', not 'knew').",
    hindiExplanation: "'Did / Didn't' के साथ हमेशा verb का पहला रूप (V1: know) आता है।",
  },
  {
    id: "mf-3",
    level: "intermediate",
    wrong: "I am having 2 years experience.",
    natural: "I have 2 years of experience.",
    englishExplanation: "Use simple 'have ... of' to state experience or possession, never 'am having'.",
    hindiExplanation: "अनुभव या अधिकार बताने के लिए 'am having' की जगह simple 'have' बोलें।",
  },
  {
    id: "mf-4",
    level: "intermediate",
    wrong: "Please revert back to me.",
    natural: "Please get back to me. / Please reply.",
    englishExplanation: "'Revert' already implies returning/replying, so adding 'back' is redundant.",
    hindiExplanation: "'Revert' का मतलब ही वापस जवाब देना होता है — इसके साथ 'back' न लगाएं।",
  },
  {
    id: "mf-5",
    level: "intermediate",
    wrong: "I am having a doubt.",
    natural: "I have a question. / Could you clarify this?",
    englishExplanation: "Use 'I have a question' to ask politely instead of 'having a doubt'.",
    hindiExplanation: "सवाल पूछने के लिए 'doubt' की जगह 'question' ज़्यादा natural और polite लगता है।",
  },
  {
    id: "mf-6",
    level: "advanced",
    wrong: "Let's discuss about the proposal.",
    natural: "Let's discuss the proposal.",
    englishExplanation: "'Discuss' takes a direct object without 'about' (say 'discuss the topic').",
    hindiExplanation: "'Discuss' के बाद 'about' नहीं लगता — सीधा object बोलें।",
  },
  {
    id: "mf-7",
    level: "beginner",
    wrong: "What is your good name?",
    natural: "May I know your name? / What is your name?",
    englishExplanation: "Avoid the literal idiom 'good name'; 'May I know your name?' is universally polite.",
    hindiExplanation: "'Good name' हिंदी के 'शुभ नाम' का सीधा अनुवाद है — 'May I know your name?' natural है।",
  },
  {
    id: "mf-8",
    level: "beginner",
    wrong: "I am going to home.",
    natural: "I am going home.",
    englishExplanation: "No preposition 'to' is needed before the adverb 'home' after movement verbs.",
    hindiExplanation: "'Home' से पहले 'to' नहीं लगता — सीधा 'going home' बोलें।",
  },
  {
    id: "mf-9",
    level: "beginner",
    wrong: "Yesterday night I slept late.",
    natural: "Last night I slept late.",
    englishExplanation: "In natural English, refer to the previous night as 'last night', not 'yesterday night'.",
    hindiExplanation: "कल रात के लिए 'Yesterday night' नहीं, 'Last night' बोलें।",
  },
  {
    id: "mf-10",
    level: "beginner",
    wrong: "I am agree with you.",
    natural: "I agree with you.",
    englishExplanation: "'Agree' is already a main action verb, so drop the helping verb 'am'.",
    hindiExplanation: "'Agree' खुद एक verb है — इसके पहले 'am' न लगाएं।",
  },
  {
    id: "mf-11",
    level: "intermediate",
    wrong: "Today morning I woke up early.",
    natural: "This morning I woke up early.",
    englishExplanation: "Use 'this morning / this afternoon / tonight' instead of 'today morning'.",
    hindiExplanation: "आज सुबह के लिए 'Today morning' नहीं, 'This morning' बोलें।",
  },
  {
    id: "mf-12",
    level: "intermediate",
    wrong: "Please repeat again.",
    natural: "Could you repeat that, please?",
    englishExplanation: "'Repeat' already means say again, so adding 'again' is repetitive.",
    hindiExplanation: "'Repeat' का मतलब ही दोबारा कहना है — साथ में 'again' की ज़रूरत नहीं।",
  },
  {
    id: "mf-13",
    level: "intermediate",
    wrong: "She is my cousin sister.",
    natural: "She is my cousin.",
    englishExplanation: "'Cousin' alone covers both male and female relatives — never add 'brother' or 'sister'.",
    hindiExplanation: "English में 'cousin' के साथ 'brother' या 'sister' नहीं जोड़ते।",
  },
  {
    id: "mf-14",
    level: "intermediate",
    wrong: "Do one thing, send me the file.",
    natural: "Could you please send me the file?",
    englishExplanation: "'Do one thing' sounds abrupt in global English; state the polite request directly.",
    hindiExplanation: "'Do one thing' थोड़ा rough लगता है — सीधा polite request करें।",
  },
  {
    id: "mf-15",
    level: "advanced",
    wrong: "Kindly prepone the meeting.",
    natural: "Could we move the meeting earlier?",
    englishExplanation: "Global workplaces use 'move earlier' or 'bring forward' instead of 'prepone'.",
    hindiExplanation: "'Prepone' की जगह global English में 'move earlier / bring forward' बोलें।",
  },
  {
    id: "mf-16",
    level: "advanced",
    wrong: "Kindly do the needful.",
    natural: "Could you please take care of this and update me?",
    englishExplanation: "'Do the needful' is outdated; specify the exact action and follow-up clearly.",
    hindiExplanation: "'Do the needful' पुराना और अस्पष्ट है — स्पष्ट action बोलें।",
  },
  {
    id: "mf-17",
    level: "advanced",
    wrong: "Despite of heavy rain, we reached.",
    natural: "Despite the heavy rain, we reached on time.",
    englishExplanation: "Say 'Despite' directly without 'of' (or use 'In spite of').",
    hindiExplanation: "'Despite' के साथ 'of' कभी नहीं आता ('In spite of' में आता है)।",
  },
  {
    id: "mf-18",
    level: "advanced",
    wrong: "One of my friend is joining today.",
    natural: "One of my friends is joining today.",
    englishExplanation: "'One of my...' is always followed by a plural noun ('friends', 'colleagues').",
    hindiExplanation: "'One of my' के बाद हमेशा plural noun ('friends') आता है।",
  },
];

const DYNAMIC_VOCAB_STORAGE_KEY = "bolenglish_dynamic_vocab_v1";

export function loadDynamicVocab(): FlashcardItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(DYNAMIC_VOCAB_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as FlashcardItem[]) : [];
  } catch {
    return [];
  }
}

export function appendDynamicVocab(incoming: FlashcardItem[]): FlashcardItem[] {
  const existing = loadDynamicVocab();
  const seen = new Set([
    ...FLASHCARDS.map((c) => c.phrase.toLowerCase()),
    ...existing.map((c) => c.phrase.toLowerCase()),
  ]);
  const fresh: FlashcardItem[] = [];
  for (const item of incoming) {
    const key = item.phrase.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    fresh.push(item);
  }
  const merged = [...fresh, ...existing];
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(DYNAMIC_VOCAB_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // ignore storage quota errors
    }
  }
  return merged;
}

export function mergeVocabPool(dynamicCards: FlashcardItem[]): FlashcardItem[] {
  const seen = new Set<string>();
  const combined: FlashcardItem[] = [];
  for (const item of [...dynamicCards, ...FLASHCARDS]) {
    const key = item.phrase.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    combined.push(item);
  }
  return combined;
}
