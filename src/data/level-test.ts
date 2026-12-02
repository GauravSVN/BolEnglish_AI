import { LevelTestQuestion } from "@/types/learning";

export const LEVEL_TEST_QUESTIONS: LevelTestQuestion[] = [
  {
    id: "lt-1",
    question: "Choose the most natural English introduction:",
    hindi: "परिचय देने का सबसे सही और natural वाक्य चुनें:",
    options: [
      { text: "Myself Priya from Jaipur.", points: 1 },
      { text: "I am Priya, and I am from Jaipur.", points: 2 },
      { text: "Allow me to introduce myself — I am Priya, based in Jaipur.", points: 3 },
    ],
  },
  {
    id: "lt-2",
    question: 'Complete: "Yesterday, I _____ to the office early."',
    hindi: "कल की बात के लिए सही verb चुनें:",
    options: [
      { text: "am go", points: 1 },
      { text: "went", points: 2 },
      { text: "had already arrived before anyone else", points: 3 },
    ],
  },
  {
    id: "lt-3",
    question: "How comfortable are you speaking English for 5 minutes?",
    hindi: "5 मिनट लगातार English बोलने में आप कितने comfortable हैं?",
    options: [
      {
        text: "Words aate hain par sentence nahi banta",
        englishText: "I know words, but struggle to form complete sentences",
        points: 1,
      },
      {
        text: "Samajh aata hai par bolte waqt atak jaata hoon",
        englishText: "I understand English well, but hesitate when speaking",
        points: 2,
      },
      {
        text: "Fluent hoon, ab executive polish aur tone chahiye",
        englishText: "I speak fluently and want executive polish and clarity",
        points: 3,
      },
    ],
  },
  {
    id: "lt-4",
    question: "Pick the polite way to disagree in a meeting:",
    hindi: "ऑफिस मीटिंग में विनम्रता से असहमत होने का तरीका:",
    options: [
      { text: "No, your point is wrong.", points: 1 },
      { text: "I understand, but I think differently.", points: 2 },
      { text: "I see your perspective; however, have we considered a phased rollout?", points: 3 },
    ],
  },
  {
    id: "lt-5",
    question: "What is your main goal right now?",
    hindi: "अभी आपका सबसे बड़ा लक्ष्य क्या है?",
    options: [
      { text: "Daily life basics & removing hesitation", points: 1 },
      { text: "Job interviews, college GD & smooth fluency", points: 2 },
      { text: "Presentations, negotiation & leadership communication", points: 3 },
    ],
  },
  {
    id: "lt-6",
    question: "Which sentence correctly talks about work experience?",
    hindi: "अनुभव बताने के लिए सही वाक्य चुनें:",
    options: [
      { text: "I am having 2 years experience.", points: 1 },
      { text: "I have 2 years of experience.", points: 2 },
      { text: "I bring over two years of hands-on experience in client delivery.", points: 3 },
    ],
  },
  {
    id: "lt-7",
    question: 'What is the best reply when someone says "Thank you so much"?',
    hindi: "जब कोई 'Thank you' कहे तो सबसे अच्छा जवाब क्या है?",
    options: [
      { text: "Ok fine.", points: 1 },
      { text: "You're welcome! Happy to help.", points: 2 },
      { text: "My pleasure — let me know if there's anything else I can assist with.", points: 3 },
    ],
  },
  {
    id: "lt-8",
    question: "Choose the natural way to ask someone to repeat on a phone call:",
    hindi: "फ़ोन कॉल पर बात दोबारा पूछने का सही तरीका:",
    options: [
      { text: "Say again, voice cutting.", points: 1 },
      { text: "Sorry, you're breaking up. Could you repeat that?", points: 2 },
      { text: "I missed that last point due to a brief connection drop — could you clarify?", points: 3 },
    ],
  },
  {
    id: "lt-9",
    question: 'Choose the right form: "She _____ to college every morning."',
    hindi: "रोज़ की आदत बताने के लिए सही verb चुनें:",
    options: [
      { text: "go", points: 1 },
      { text: "goes", points: 2 },
      { text: "commutes early every weekday morning", points: 3 },
    ],
  },
  {
    id: "lt-10",
    question: "Pick the natural sentence for asking a question in class or meeting:",
    hindi: "मीटिंग या क्लास में सवाल पूछने का natural तरीका:",
    options: [
      { text: "Sir, I am having one doubt.", points: 1 },
      { text: "Excuse me, I have a question about this part.", points: 2 },
      { text: "If I may ask, could you elaborate on how this timeline was estimated?", points: 3 },
    ],
  },
  {
    id: "lt-11",
    question: 'Fix the error: "Please revert back to me soon."',
    hindi: "'Revert back' की जगह सही और professional वाक्य चुनें:",
    options: [
      { text: "Please back reply me.", points: 1 },
      { text: "Please get back to me soon.", points: 2 },
      { text: "I look forward to your response at your earliest convenience.", points: 3 },
    ],
  },
  {
    id: "lt-12",
    question: 'Complete: "I didn\'t _____ about the schedule change."',
    hindi: "'Didn't' के साथ सही शब्द चुनें:",
    options: [
      { text: "knew", points: 1 },
      { text: "know", points: 2 },
      { text: "realize the meeting had been rescheduled until noon", points: 3 },
    ],
  },
  {
    id: "lt-13",
    question: "How do you express being slightly late?",
    hindi: "थोड़ी देर होने की सूचना देने का natural तरीका:",
    options: [
      { text: "I late coming.", points: 1 },
      { text: "Sorry, I'm running about 10 minutes late.", points: 2 },
      { text: "Apologies for the delay — I was held up in traffic and will join shortly.", points: 3 },
    ],
  },
  {
    id: "lt-14",
    question: "Choose the best connector to show contrast:",
    hindi: "दो विपरीत बातों को जोड़ने के लिए सही शब्द चुनें:",
    options: [
      { text: "And also", points: 1 },
      { text: "On the other hand", points: 2 },
      { text: "Notwithstanding the initial cost, long-term ROI remains strong", points: 3 },
    ],
  },
  {
    id: "lt-15",
    question: "How do you summarize a long story quickly?",
    hindi: "किसी लंबी बात को संक्षेप में बताने का तरीका:",
    options: [
      { text: "Full story small telling...", points: 1 },
      { text: "Long story short, we finished the task on time.", points: 2 },
      { text: "To put it concisely, the key takeaway was faster customer onboarding.", points: 3 },
    ],
  },
  {
    id: "lt-16",
    question: 'Complete: "I am looking forward to _____ you tomorrow."',
    hindi: "'Look forward to' के बाद सही रूप चुनें:",
    options: [
      { text: "meet", points: 1 },
      { text: "meeting", points: 2 },
      { text: "collaborating with your leadership team tomorrow", points: 3 },
    ],
  },
  {
    id: "lt-17",
    question: "Choose the correct sentence:",
    hindi: "इनमें से सही वाक्य चुनें:",
    options: [
      { text: "Let's discuss about the project.", points: 1 },
      { text: "Let's discuss the project.", points: 2 },
      { text: "Let's align on the key project milestones before Friday.", points: 3 },
    ],
  },
  {
    id: "lt-18",
    question: "What do you say when you need a moment to check information?",
    hindi: "जानकारी देखने के लिए थोड़ा समय माँगने का तरीका:",
    options: [
      { text: "Wait I seeing.", points: 1 },
      { text: "Hang on a second, let me check.", points: 2 },
      { text: "Allow me a brief moment to verify those figures and confirm.", points: 3 },
    ],
  },
  {
    id: "lt-19",
    question: "How do you ask for a smaller size at a store?",
    hindi: "दुकान में छोटा साइज़ माँगने का विनम्र तरीका:",
    options: [
      { text: "Give small size.", points: 1 },
      { text: "Could you please show me a smaller size?", points: 2 },
      { text: "Would you happen to have this in a more tailored fit?", points: 3 },
    ],
  },
  {
    id: "lt-20",
    question: "Choose the natural way to close a team discussion:",
    hindi: "टीम मीटिंग के अंत में सहमति जताने का वाक्य:",
    options: [
      { text: "Meeting finish, go now.", points: 1 },
      { text: "Great, so we are all on the same page.", points: 2 },
      { text: "To ensure complete alignment, let's recap our owners and next steps.", points: 3 },
    ],
  },
];

/**
 * Picks a fresh shuffled set of Level Test questions on every attempt,
 * while also shuffling options so memorizing A/B/C never works.
 */
export function pickRandomLevelTest(count = 7): LevelTestQuestion[] {
  const pool = [...LEVEL_TEST_QUESTIONS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length)).map((q) => {
    const opts = [...q.options];
    for (let k = opts.length - 1; k > 0; k--) {
      const m = Math.floor(Math.random() * (k + 1));
      [opts[k], opts[m]] = [opts[m], opts[k]];
    }
    return { ...q, options: opts };
  });
}
