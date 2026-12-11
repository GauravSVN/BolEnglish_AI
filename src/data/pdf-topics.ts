import { PdfModuleId, PdfTopicEntry } from "@/types/learning";
import { PDF_TOPICS_PART1 } from "@/data/pdf-topics-part1";
import {
  PDF_TOPICS_PART2,
  PRONUNCIATION_SOUNDBOARD,
  VERB_FORMS_BANK,
  WH_FAMILY_BANK,
} from "@/data/pdf-topics-part2";

export { PRONUNCIATION_SOUNDBOARD, VERB_FORMS_BANK, WH_FAMILY_BANK };

export const ALL_46_TOPICS: PdfTopicEntry[] = [
  ...PDF_TOPICS_PART1,
  ...PDF_TOPICS_PART2,
];

export const PDF_MODULES: {
  id: PdfModuleId;
  title: string;
  hindiTitle: string;
  lessonRange: string;
  badge: string;
}[] = [
  {
    id: "foundations",
    title: "Foundations, Sound & WH Words",
    hindiTitle: "नींव, समय, उच्चारण और WH शब्द",
    lessonRange: "Topics 1–5 & 44",
    badge: "Basics",
  },
  {
    id: "parts-of-speech",
    title: "Parts of Speech, Articles & Prepositions",
    hindiTitle: "8 शब्द भेद, Articles और Prepositions",
    lessonRange: "Topics 6–13",
    badge: "Core Grammar",
  },
  {
    id: "tenses-modals",
    title: "Tenses, Modals, It/There & Conditionals",
    hindiTitle: "12 Tenses, 19 Modals, There/It व शर्तें",
    lessonRange: "Topics 14–20",
    badge: "Engine",
  },
  {
    id: "voice-structures",
    title: "Voice, Causatives, Let & Tags",
    hindiTitle: "Passive Voice, Causatives, Let व Fillers",
    lessonRange: "Topics 21–26",
    badge: "Structures",
  },
  {
    id: "vocab-drills",
    title: "Phrasal Verbs, Dictionary & Confusing Words",
    hindiTitle: "Phrasal Verbs, A-Z डिक्शनरी व समान शब्द",
    lessonRange: "Topics 27–33, 43 & 45",
    badge: "Word Power",
  },
  {
    id: "fluency-mastery",
    title: "Stories, Conversations, Idioms & Interviews",
    hindiTitle: "कहानियाँ, 30 बातचीत, मुहावरे और इंटरव्यू",
    lessonRange: "Topics 34–42 & 46",
    badge: "Fluency",
  },
];

export const TENSE_MATRIX: {
  aspect: string;
  present: { rule: string; example: string; hi: string };
  past: { rule: string; example: string; hi: string };
  future: { rule: string; example: string; hi: string };
}[] = [
  {
    aspect: "Indefinite (Habit / Fact)",
    present: {
      rule: "Sub + V1(s/es) | Do/Does",
      example: "She practices English daily.",
      hi: "वह रोज़ अंग्रेज़ी का अभ्यास करती है।",
    },
    past: {
      rule: "Sub + V2 | Did + V1",
      example: "She practiced English yesterday.",
      hi: "उसने कल अंग्रेज़ी का अभ्यास किया।",
    },
    future: {
      rule: "Sub + will + V1",
      example: "She will practice tonight.",
      hi: "वह आज रात अभ्यास करेगी।",
    },
  },
  {
    aspect: "Continuous (Ongoing Action)",
    present: {
      rule: "is/am/are + V-ing",
      example: "He is speaking on stage now.",
      hi: "वह अभी मंच पर बोल रहा है।",
    },
    past: {
      rule: "was/were + V-ing",
      example: "He was speaking clearly then.",
      hi: "वह तब स्पष्ट बोल रहा था।",
    },
    future: {
      rule: "will be + V-ing",
      example: "He will be presenting at 10 AM.",
      hi: "वह सुबह 10 बजे प्रस्तुति दे रहा होगा।",
    },
  },
  {
    aspect: "Perfect (Completed Result)",
    present: {
      rule: "has/have + V3",
      example: "I have finished all 12 lessons.",
      hi: "मैंने सभी 12 पाठ पूरे कर लिए हैं।",
    },
    past: {
      rule: "had + V3",
      example: "The train had left before 6 PM.",
      hi: "शाम 6 बजे से पहले ट्रेन जा चुकी थी।",
    },
    future: {
      rule: "will have + V3",
      example: "By June, we will have graduated.",
      hi: "जून तक हम स्नातक हो चुके होंगे।",
    },
  },
  {
    aspect: "Perfect Continuous (Since/For)",
    present: {
      rule: "has/have been + V-ing + since/for",
      example: "They have been talking since 5 PM.",
      hi: "वे शाम 5 बजे से बात कर रहे हैं।",
    },
    past: {
      rule: "had been + V-ing + since/for",
      example: "It had been raining for two hours.",
      hi: "दो घंटे से बारिश हो रही थी।",
    },
    future: {
      rule: "will have been + V-ing + for",
      example: "She will have been working for 5 years.",
      hi: "वह 5 सालों से काम कर रही होगी।",
    },
  },
];

export const MODALS_MATRIX: {
  modal: string;
  usageEn: string;
  usageHi: string;
  example: string;
}[] = [
  { modal: "Can", usageEn: "Present ability / casual permission", usageHi: "सकना (क्षमता)", example: "I can explain this topic clearly." },
  { modal: "Could", usageEn: "Past ability / polite request", usageHi: "सका / विनम्र निवेदन", example: "Could you please speak a bit slower?" },
  { modal: "May", usageEn: "Formal permission / ~60% possibility", usageHi: "आज्ञा / संभावना", example: "May I join the meeting a minute late?" },
  { modal: "Might", usageEn: "Remote (~30%) possibility", usageHi: "शायद ही (कम संभावना)", example: "Rohan might attend tomorrow's seminar." },
  { modal: "Must", usageEn: "Strong obligation / ~90% certainty", usageHi: "ज़्यादा ज़रूरी / अवश्य", example: "You must practice speaking aloud daily." },
  { modal: "Should", usageEn: "Advice or moral expectation", usageHi: "चाहिए (सलाह)", example: "You should read one story every evening." },
  { modal: "Should have + V3", usageEn: "Past missed duty / regret", usageHi: "करना चाहिए था", example: "I should have called the client earlier." },
  { modal: "Used to", usageEn: "Discontinued past habit", usageHi: "किया करता था", example: "I used to hesitate before speaking in groups." },
  { modal: "Has/Have to", usageEn: "External compulsion / rule", usageHi: "करना पड़ता है", example: "I have to submit this report by 5 PM." },
  { modal: "Ought to", usageEn: "Moral duty toward others", usageHi: "नैतिक कर्तव्य", example: "We ought to respect every speaker's pace." },
  { modal: "Would", usageEn: "Polite offer / past habit / conditional", usageHi: "विनम्र पेशकश / कल्पना", example: "Would you like to roleplay an HR round?" },
  { modal: "Need to / Dare to", usageEn: "Necessity or courage", usageHi: "ज़ुर्रत / आवश्यकता", example: "You need to pause gently at commas." },
];
