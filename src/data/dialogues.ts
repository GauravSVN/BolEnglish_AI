import { DialogueScenario } from "@/types/learning";

export const DIALOGUES: DialogueScenario[] = [
  {
    id: "dlg-beg-1",
    level: "beginner",
    title: "Ordering Coffee & Asking Politely",
    setting: "At a Local Cafe",
    hindiSummary: "कैफ़े में ऑर्डर देना और विनम्रता से सवाल पूछना सीखें।",
    lines: [
      {
        speaker: "A",
        name: "Barista",
        english: "Good morning! What can I get for you today?",
        hindi: "सुप्रभात! आज मैं आपके लिए क्या ला सकता हूँ?",
      },
      {
        speaker: "B",
        name: "Aarav",
        english: "Good morning! Could I have one medium cappuccino, please?",
        hindi: "सुप्रभात! क्या मुझे एक मीडियम कैपुचीनो मिल सकती है, कृपया?",
      },
      {
        speaker: "A",
        name: "Barista",
        english: "Sure! Would you like it with regular or less sugar?",
        hindi: "ज़रूर! क्या आपको सामान्य चीनी चाहिए या कम?",
      },
      {
        speaker: "B",
        name: "Aarav",
        english: "Less sugar, please. How much does it cost?",
        hindi: "कम चीनी, कृपया। इसकी कीमत कितनी है?",
      },
    ],
    comprehension: {
      question: "How did Aarav politely ask for his coffee?",
      options: [
        "Give me coffee fast.",
        "Could I have one medium cappuccino, please?",
        "I am wanting coffee.",
      ],
      correctIndex: 1,
    },
  },
  {
    id: "dlg-beg-2",
    level: "beginner",
    title: "Meeting a New Classmate",
    setting: "College Campus",
    hindiSummary: "नए सहपाठी से सहज परिचय और बातचीत की शुरुआत।",
    lines: [
      {
        speaker: "A",
        name: "Riya",
        english: "Hi! Is this seat taken?",
        hindi: "हाय! क्या इस सीट पर कोई बैठा है?",
      },
      {
        speaker: "B",
        name: "Kabir",
        english: "No, please sit down. My name is Kabir. What is your name?",
        hindi: "नहीं, कृपया बैठ जाइए। मेरा नाम कबीर है। आपका नाम क्या है?",
      },
      {
        speaker: "A",
        name: "Riya",
        english: "I am Riya. I just joined the morning batch today.",
        hindi: "मैं रिया हूँ। मैंने आज ही सुबह का बैच जॉइन किया है।",
      },
      {
        speaker: "B",
        name: "Kabir",
        english: "Welcome! Let me know if you need the notes from yesterday.",
        hindi: "स्वागत है! अगर आपको कल के नोट्स चाहिए तो बताइएगा।",
      },
    ],
    comprehension: {
      question: "What polite question did Riya ask before sitting?",
      options: ["Move away.", "Is this seat taken?", "Who sits here?"],
      correctIndex: 1,
    },
  },
  {
    id: "dlg-int-1",
    level: "intermediate",
    title: "HR Screening Phone Call",
    setting: "Job Interview Call",
    hindiSummary: "HR कॉल पर अनुभव और सैलरी/नोटिस पीरियड के बारे में आत्मविश्वास से बात करना।",
    lines: [
      {
        speaker: "A",
        name: "HR Recruiter",
        english: "Hi Rahul, thanks for picking up. Do you have two minutes to chat?",
        hindi: "हाय राहुल, कॉल उठाने के लिए धन्यवाद। क्या आपके पास बात करने के लिए 2 मिनट हैं?",
      },
      {
        speaker: "B",
        name: "Rahul",
        english: "Yes, of course! Now is a great time. Please go ahead.",
        hindi: "हाँ, बिल्कुल! अभी बिल्कुल सही समय है। कृपया बताइए।",
      },
      {
        speaker: "A",
        name: "HR Recruiter",
        english: "Could you briefly share your experience in customer support?",
        hindi: "क्या आप कस्टमर सपोर्ट में अपने अनुभव के बारे में संक्षेप में बता सकते हैं?",
      },
      {
        speaker: "B",
        name: "Rahul",
        english: "Sure! I have two years of experience handling client escalations and training new hires.",
        hindi: "ज़रूर! मेरे पास क्लाइंट एस्केलेशन संभालने और नए लोगों को ट्रेन करने का 2 साल का अनुभव है।",
      },
    ],
    comprehension: {
      question: "How did Rahul correctly describe his experience?",
      options: [
        "I am having 2 years experience.",
        "I have two years of experience...",
        "Myself having 2 years.",
      ],
      correctIndex: 1,
    },
  },
  {
    id: "dlg-int-2",
    level: "intermediate",
    title: "Polite Disagreement in a Team Sync",
    setting: "Office Meeting",
    hindiSummary: "ऑफिस मीटिंग में बिना रूड हुए अपना अलग सुझाव रखना।",
    lines: [
      {
        speaker: "A",
        name: "Teammate",
        english: "I think we should release the new app tonight without waiting.",
        hindi: "मुझे लगता है हमें बिना इंतज़ार किए आज रात नया ऐप रिलीज़ कर देना चाहिए।",
      },
      {
        speaker: "B",
        name: "Neha",
        english: "I see your point; however, we haven't tested the payment flow on mobile yet.",
        hindi: "मैं आपकी बात समझती हूँ; लेकिन हमने अभी मोबाइल पर पेमेंट फ्लो टेस्ट नहीं किया है।",
      },
      {
        speaker: "A",
        name: "Teammate",
        english: "Fair enough! How long will a quick test take?",
        hindi: "बात तो सही है! एक जल्दी टेस्ट में कितना समय लगेगा?",
      },
      {
        speaker: "B",
        name: "Neha",
        english: "Just thirty minutes. Let's verify it first and then launch safely.",
        hindi: "सिर्फ 30 मिनट। पहले जाँच लेते हैं फिर सुरक्षित लॉन्च करते हैं।",
      },
    ],
    comprehension: {
      question: "Which phrase did Neha use to disagree politely?",
      options: [
        "Your idea is bad.",
        "I see your point; however...",
        "No, don't do that.",
      ],
      correctIndex: 1,
    },
  },
  {
    id: "dlg-adv-1",
    level: "advanced",
    title: "Negotiating Scope with an Enterprise Client",
    setting: "Client Strategy Call",
    hindiSummary: "क्लाइंट के साथ डेडलाइन और स्कोप पर प्रोफेशनल नेगोशिएशन।",
    lines: [
      {
        speaker: "A",
        name: "Client",
        english: "We need the analytics dashboard plus three extra reports by next Friday.",
        hindi: "हमें अगले शुक्रवार तक एनालिटिक्स डैशबोर्ड के साथ 3 अतिरिक्त रिपोर्ट भी चाहिए।",
      },
      {
        speaker: "B",
        name: "Gaurav",
        english: "I appreciate the urgency. To keep Friday's deadline intact, could we prioritize the core dashboard first?",
        hindi: "मैं आपकी तात्कालिकता समझता हूँ। शुक्रवार की डेडलाइन बनाए रखने के लिए क्या हम पहले मुख्य डैशबोर्ड को प्राथमिकता दे सकते हैं?",
      },
      {
        speaker: "A",
        name: "Client",
        english: "When would the remaining three reports be ready then?",
        hindi: "तो बाकी तीन रिपोर्ट कब तक तैयार हो जाएंगी?",
      },
      {
        speaker: "B",
        name: "Gaurav",
        english: "We can deliver those in phase two by Wednesday, so both teams stay on the same page.",
        hindi: "हम उन्हें दूसरे चरण में बुधवार तक डिलीवर कर सकते हैं, ताकि दोनों टीमें एक ही पेज पर रहें।",
      },
    ],
    comprehension: {
      question: "How did Gaurav handle the extra request without saying a harsh 'No'?",
      options: [
        "He refused completely.",
        "He offered a phased rollout trade-off.",
        "He ignored the deadline.",
      ],
      correctIndex: 1,
    },
  },
];
