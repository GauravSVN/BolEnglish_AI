import { MockInterviewItem, StoryPassageItem } from "@/types/learning";

export const STORY_PASSAGES: StoryPassageItem[] = [
  {
    id: "story-1",
    number: 1,
    title: "Nuclear vs Joint Family",
    hindiTitle: "एकल परिवार बनाम संयुक्त परिवार",
    level: "intermediate",
    category: "Society & Values",
    enText:
      "In today's fast-paced cities, nuclear families are becoming more common because people move for education and jobs. While a nuclear family offers privacy and quick decision-making, a joint family provides unmatched emotional support, shared responsibilities, and constant care for children and elders. Both setups have strengths when family members communicate with warmth and respect.",
    hiSummary:
      "आधुनिक शहरों में पढ़ाई और नौकरी के कारण एकल परिवार (Nuclear Family) बढ़ रहे हैं। जहाँ एकल परिवार में निजता और आज़ादी मिलती है, वहीं संयुक्त परिवार (Joint Family) में भावनात्मक सहारा, बच्चों की देखभाल और मिल-बाँटकर ज़िम्मेदारी निभाने की ताकत होती है।",
    keyVocab: [
      { word: "Fast-paced", enMeaning: "Moving or changing very rapidly", hiMeaning: "तेज़ रफ़्तार वाला" },
      { word: "Privacy", enMeaning: "Personal space free from interference", hiMeaning: "निजता" },
      { word: "Shared responsibilities", enMeaning: "Duties divided among multiple members", hiMeaning: "साझा ज़िम्मेदारियाँ" },
    ],
    comprehension: {
      question: "According to the passage, what is a key advantage of a joint family?",
      options: [
        "Complete isolation from relatives",
        "Emotional support and shared care for elders and children",
        "Never needing to communicate",
      ],
      correctIndex: 1,
    },
    retellPrompt: "Compare one benefit of a nuclear family and one strength of a joint family in 3-4 spoken sentences.",
  },
  {
    id: "story-2",
    number: 2,
    title: "John Love — A Piece of Iron",
    hindiTitle: "जॉन लव — लोहे का एक टुकड़ा (मज़बूत इरादे की कहानी)",
    level: "intermediate",
    category: "Inspirational Story",
    enText:
      "There once lived a hardworking blacksmith named John Love who looked as tough as a piece of iron. Whenever challenges threatened his village during harsh winters, John never complained. Instead, he forged tools for farmers before sunrise and taught young apprentices patience: just as iron becomes strong only through heat and hammering, human character shines brightest after overcoming tough days.",
    hiSummary:
      "जॉन लव नाम का एक मेहनती लोहार था जो लोहे की तरह मज़बूत इरादों वाला था। कठिन सर्दियों में जब गाँव पर संकट आता, तो वह शिकायत करने के बजाय सुबह से किसानों के औज़ार बनाता और युवाओं को सिखाता कि जैसे आग और हथौड़े से तपकर लोहा मज़बूत बनता है, वैसे ही कठिनाइयाँ इंसान का चरित्र निखारती हैं।",
    keyVocab: [
      { word: "Blacksmith", enMeaning: "Person who shapes iron with tools", hiMeaning: "लोहार" },
      { word: "Apprentice", enMeaning: "Beginner learning a craft from an expert", hiMeaning: "प्रशिक्षु / शिष्य" },
      { word: "Overcome", enMeaning: "Successfully deal with a difficulty", hiMeaning: "काबू पाना / जीतना" },
    ],
    comprehension: {
      question: "What lesson did John Love teach young apprentices?",
      options: [
        "Avoid hard winters altogether",
        "Strength and character grow through facing difficult challenges",
        "Never share your tools",
      ],
      correctIndex: 1,
    },
    retellPrompt: "Explain John Love's message about iron and human character in your own words.",
  },
  {
    id: "story-3",
    number: 3,
    title: "Call Centers & Customer Conversations",
    hindiTitle: "कॉल सेंटर्स और आधुनिक ग्राहक सेवा",
    level: "intermediate",
    category: "Career & Industry",
    enText:
      "Call centers play a vital role in modern banking, telecom, and e-commerce companies. Agents handle dozens of callers daily, requiring sharp listening skills, polite phrasing, and patience even with frustrated customers. Clear pronunciation and a reassuring tone often resolve problems much faster than technical jargon.",
    hiSummary:
      "बैंकिंग, टेलीकॉम और ई-कॉमर्स में कॉल सेंटर्स की बड़ी भूमिका है। वहाँ काम करने वालों को रोज़ कई ग्राहकों की बात ध्यान से सुनकर धैर्य और विनम्रता से समाधान देना होता है — स्पष्ट उच्चारण और शांत लहजा आधी समस्या खुद हल कर देता है।",
    keyVocab: [
      { word: "Reassuring tone", enMeaning: "Voice that removes worry and builds trust", hiMeaning: "भरोसा दिलाने वाला लहजा" },
      { word: "Technical jargon", enMeaning: "Complex specialist terms hard for laypeople", hiMeaning: "जटिल तकनीकी शब्दावली" },
      { word: "Vital", enMeaning: "Absolutely necessary", hiMeaning: "अत्यंत महत्वपूर्ण" },
    ],
    comprehension: {
      question: "What resolves customer issues faster than technical jargon?",
      options: [
        "Speaking loudly",
        "Clear pronunciation, careful listening, and a reassuring tone",
        "Ending the call quickly",
      ],
      correctIndex: 1,
    },
    retellPrompt: "Describe why polite tone and listening matter in customer service.",
  },
  {
    id: "story-4",
    number: 4,
    title: "Colors of Life",
    hindiTitle: "जीवन के विविध रंग",
    level: "beginner",
    category: "Life Reflection",
    enText:
      "Life resembles a painter's palette filled with bright yellow mornings of hope, calm blue afternoons of routine work, and occasional grey clouds of disappointment. If every day looked identical, we would barely notice happiness. Embracing each season patiently turns ordinary days into a meaningful canvas.",
    hiSummary:
      "जीवन एक चित्रकार के रंगों जैसा है जिसमें उम्मीद की पीली सुबह, काम की शांत दोपहर और कभी-कभार निराशा के भूरे बादल भी आते हैं। हर दिन एक जैसा होता तो हमें खुशी की कद्र न होती; हर मौसम को धैर्य से स्वीकारना ही जीवन को खूबसूरत बनाता है।",
    keyVocab: [
      { word: "Resemble", enMeaning: "To look or be similar to something", hiMeaning: "के समान होना" },
      { word: "Palette", enMeaning: "Range of colors used by an artist", hiMeaning: "रंग-पट्टिका" },
      { word: "Disappointment", enMeaning: "Sadness when expectations are unmet", hiMeaning: "निराशा" },
    ],
    comprehension: {
      question: "Why are mixed experiences compared to colors on a palette?",
      options: [
        "Variety helps us appreciate joyful moments",
        "Grey clouds should never happen",
        "Only painters enjoy life",
      ],
      correctIndex: 0,
    },
    retellPrompt: "Summarize the 'Colors of Life' idea in 3 simple English sentences.",
  },
  {
    id: "story-5",
    number: 5,
    title: "Diwali — Festival of Lights & Warmth",
    hindiTitle: "दीपावली — रोशनी और खुशियों का त्योहार",
    level: "beginner",
    category: "Culture & Festivals",
    enText:
      "Diwali brings families together across towns and cities every autumn. Days ahead of the festival, homes are cleaned, balconies sparkle with earthen lamps, and kitchens fill with aromatic sweets. Beyond decorations, the true spirit of Diwali lies in forgiving old misunderstandings and spreading warmth to neighbors and people in need.",
    hiSummary:
      "दीपावली हर शरद ऋतु में परिवारों को एक साथ लाती है। घर साफ़ किए जाते हैं, मिट्टी के दीये जगमगाते हैं और मिठाइयाँ बनती हैं। सजावट से बढ़कर दीपावली का असली संदेश पुरानी कड़वाहट भुलाकर सभी के साथ खुशियाँ बाँटना है।",
    keyVocab: [
      { word: "Earthen lamps", enMeaning: "Traditional clay diyas", hiMeaning: "मिट्टी के दीये" },
      { word: "Aromatic", enMeaning: "Having a pleasant smell", hiMeaning: "सुगंधित" },
      { word: "Forgiving", enMeaning: "Letting go of anger toward someone", hiMeaning: "क्षमा करना" },
    ],
    comprehension: {
      question: "What is described as the true spirit of Diwali?",
      options: [
        "Only buying expensive gifts",
        "Forgiving past misunderstandings and sharing warmth",
        "Working late at the office",
      ],
      correctIndex: 1,
    },
    retellPrompt: "Describe how you celebrate Diwali or your favorite festival in 4 sentences.",
  },
  {
    id: "story-6",
    number: 6,
    title: "When I Was a Kid",
    hindiTitle: "जब मैं बच्चा था (बचपन की यादें)",
    level: "beginner",
    category: "Personal Story",
    enText:
      "When I was a kid, summer evenings used to feel endless. There were no smartphone notifications back then; we raced paper boats in rain puddles, borrowed comic books from friends, and waited eagerly for our grandmother's bedtime stories. Those simple, unhurried hours taught me how little we actually need to feel joyful.",
    hiSummary:
      "जब मैं बच्चा था, गर्मियों की शामें अनंत लगती थीं। तब स्मार्टफोन नहीं थे; हम बारिश के पानी में कागज़ की नावें चलाते, दोस्तों से कॉमिक्स बदलते और दादी की कहानियों का इंतज़ार करते थे। उन शांत पलों ने सिखाया कि खुश रहने के लिए बहुत कम चीज़ें काफी हैं।",
    keyVocab: [
      { word: "Puddle", enMeaning: "Small pool of rainwater on the ground", hiMeaning: "पानी का छोटा गड्ढा" },
      { word: "Eagerly", enMeaning: "With excited anticipation", hiMeaning: "उत्सुकता से" },
      { word: "Unhurried", enMeaning: "Relaxed without rushing", hiMeaning: "आरामदेह / बिना जल्दबाज़ी के" },
    ],
    comprehension: {
      question: "How did children spend rainy evenings in this childhood memory?",
      options: [
        "Checking phone notifications",
        "Racing paper boats and listening to bedtime stories",
        "Attending online meetings",
      ],
      correctIndex: 1,
    },
    retellPrompt: "Share one favorite childhood memory using 'When I was a kid, I used to...'",
  },
  {
    id: "story-7",
    number: 7,
    title: "Social Protest & Peaceful Dialogue (Jantar Mantar)",
    hindiTitle: "जन संवाद और शांतिपूर्ण प्रदर्शन (जंतर मंतर)",
    level: "advanced",
    category: "Current Affairs",
    enText:
      "Across democratic societies, public spaces like Jantar Mantar symbolize citizens' constitutional right to voice concerns peacefully. Whether advocating for cleaner air, transparent recruitment, or fair wages, constructive protest succeeds best when demands are presented factually, respectfully, and without disrupting public safety.",
    hiSummary:
      "लोकतांत्रिक समाज में जंतर मंतर जैसे स्थान नागरिकों के शांतिपूर्ण ढंग से अपनी बात रखने के अधिकार का प्रतीक हैं। स्वच्छ हवा या पारदर्शी नीतियों की माँग तभी प्रभावी होती है जब वह तथ्यों, सम्मान और शांति के साथ रखी जाए।",
    keyVocab: [
      { word: "Constitutional", enMeaning: "Guaranteed by a nation's constitution", hiMeaning: "संवैधानिक" },
      { word: "Constructive", enMeaning: "Useful and aimed at improvement", hiMeaning: "रचनात्मक / सकारात्मक" },
      { word: "Disrupting", enMeaning: "Causing disorder or interruption", hiMeaning: "बाधा डालना" },
    ],
    comprehension: {
      question: "When is public advocacy most effective according to the passage?",
      options: [
        "When grounded in facts and peaceful discipline",
        "When blocking emergency vehicles",
        "When ignoring citizen concerns",
      ],
      correctIndex: 0,
    },
    retellPrompt: "Express your view on peaceful public dialogue in 3 sentences.",
  },
  {
    id: "story-8",
    number: 8,
    title: "Understanding Poverty & Empowering Skills",
    hindiTitle: "गरीबी की समझ और कौशल से सशक्तिकरण",
    level: "advanced",
    category: "Social Essay",
    enText:
      "Poverty is far more than an empty wallet; it also limits access to quality schooling, healthcare, and career guidance. While short-term charity relieves immediate hunger, lasting change comes from vocational training, digital literacy, and English communication skills that help young adults earn dignified livelihoods.",
    hiSummary:
      "गरीबी सिर्फ पैसों की कमी नहीं बल्कि अच्छी शिक्षा, स्वास्थ्य और मार्गदर्शन से वंचित रहना भी है। तात्कालिक मदद से भूख मिटती है, लेकिन स्थायी बदलाव कौशल विकास, डिजिटल साक्षरता और संवाद क्षमता से आता है जो सम्मानजनक रोज़गार दिलाती है।",
    keyVocab: [
      { word: "Vocational training", enMeaning: "Practical job-focused skill learning", hiMeaning: "व्यावसायिक प्रशिक्षण" },
      { word: "Dignified", enMeaning: "Worthy of respect and honor", hiMeaning: "सम्मानजनक" },
      { word: "Livelihood", enMeaning: "Means of earning basic living", hiMeaning: "आजीविका" },
    ],
    comprehension: {
      question: "What creates long-term transformation beyond temporary aid?",
      options: [
        "Job skills, digital literacy, and communication",
        "Waiting passively for luck",
        "Closing community schools",
      ],
      correctIndex: 0,
    },
    retellPrompt: "Explain how practical skills help uplift families over the long run.",
  },
  {
    id: "story-9",
    number: 9,
    title: "The Boy & The Guitar",
    hindiTitle: "लड़का और उसका गिटार (धैर्य की सीख)",
    level: "intermediate",
    category: "Short Story",
    enText:
      "A young boy bought an old guitar hoping to play songs on the very first evening. Instead, his fingertips ached and every chord buzzed out of tune. Disappointed, he was about to lock it in a cupboard when his music teacher visited and said, 'Every skilled guitarist sounded clumsy on day one—ten honest minutes daily is the bridge between noise and melody.'",
    hiSummary:
      "एक लड़के ने पुराना गिटार खरीदा इस उम्मीद में कि वह पहले ही दिन गाने बजा लेगा। उँगलियाँ दुखने और बेसुरे स्वर आने पर वह उसे अलमारी में बंद करने ही वाला था, तभी उसके गुरु ने समझाया कि हर महान संगीतकार ने पहले दिन बेसुरा ही बजाया था — रोज़ दस मिनट का ईमानदार अभ्यास ही शोर को संगीत बनाता है।",
    keyVocab: [
      { word: "Clumsy", enMeaning: "Awkward in movement or beginner skill", hiMeaning: "अनाड़ी / बेढंगा" },
      { word: "Melody", enMeaning: "Pleasant musical sequence of notes", hiMeaning: "मधुर धुन" },
      { word: "Ached", enMeaning: "Felt steady dull pain", hiMeaning: "दर्द होना" },
    ],
    comprehension: {
      question: "How is learning spoken English similar to the boy's guitar journey?",
      options: [
        "Only prodigies succeed on day one",
        "Early mistakes are normal; 10–15 minutes daily transforms clumsiness into fluency",
        "You should quit after the first week",
      ],
      correctIndex: 1,
    },
    retellPrompt: "Retell the story of the boy and his guitar teacher and connect it to learning English.",
  },
  {
    id: "story-10",
    number: 10,
    title: "Uncertainty of Life & Best Day of My Life",
    hindiTitle: "जीवन की अनिश्चितता और सबसे खूबसूरत दिन",
    level: "intermediate",
    category: "Reflective Story",
    enText:
      "Nothing in life comes with a guarantee—plans change unexpectedly, trains get delayed, and sudden opportunities knock when least expected. Yet the best day of my life arrived not from a grand lottery, but on the morning my father smiled proudly after hearing me deliver my first fearless presentation in English. That moment proved preparation always meets chance eventually.",
    hiSummary:
      "जीवन में कुछ भी निश्चित नहीं होता — योजनाएँ बदलती हैं और अचानक अवसर भी मिलते हैं। मेरे जीवन का सबसे बेहतरीन दिन तब आया जब मैंने बिना डरे अंग्रेज़ी में अपनी पहली प्रस्तुति दी और अपने पिता के चेहरे पर गर्व की मुस्कान देखी। उस पल ने साबित किया कि तैयारी हमेशा सही मौके से जा मिलती है।",
    keyVocab: [
      { word: "Uncertainty", enMeaning: "State of not being predictable", hiMeaning: "अनिश्चितता" },
      { word: "Fearless", enMeaning: "Brave without hesitation", hiMeaning: "निडर" },
      { word: "Eventually", enMeaning: "At the end after effort or time", hiMeaning: "आखिरकार" },
    ],
    comprehension: {
      question: "What made that morning the narrator's best day?",
      options: [
        "Winning a lottery ticket",
        "Seeing their father proud after a confident English presentation",
        "Catching a delayed train",
      ],
      correctIndex: 1,
    },
    retellPrompt: "Describe either a surprising turn in life or the best day you remember so far.",
  },
];

export const MOCK_INTERVIEWS: MockInterviewItem[] = [
  {
    id: "int-1",
    number: 1,
    title: "Interview I: Fresh Graduate Self-Intro",
    role: "Junior Executive / Fresher",
    level: "beginner",
    hindiFocus: "कॉलेज के बाद पहले इंटरव्यू में आत्मविश्वास से अपना परिचय देना।",
    qa: [
      {
        q: "Tell me something about yourself beyond what is written on your resume.",
        sampleA: "I am a recent Commerce graduate from Lucknow. Alongside my studies, I volunteered to coordinate college events, which improved my teamwork and spoken communication.",
        hiTip: "अंकों के बजाय अपनी कौशल, कॉलेज प्रोजेक्ट या सक्रिय भूमिका का संक्षिप्त उदाहरण दें।",
      },
      {
        q: "Why do you want to join our company?",
        sampleA: "Your company focuses strongly on training freshers and transparent growth, which matches my eagerness to learn practical skills from day one.",
        hiTip: "कंपनी की सीखने की संस्कृति और अपनी सीखने की इच्छा को जोड़ें।",
      },
    ],
  },
  {
    id: "int-2",
    number: 2,
    title: "Interview II: BPO / Voice Support Round",
    role: "Customer Care Executive",
    level: "beginner",
    hindiFocus: "कस्टमर केयर और वॉयस प्रोसेस के लिए धैर्य व स्पष्ट बोली दिखाना।",
    qa: [
      {
        q: "How would you handle an angry customer on a support call?",
        sampleA: "First, I would listen calmly without interrupting so they feel heard. Then I would apologize sincerely for the inconvenience and offer a clear step-by-step fix.",
        hiTip: "Listen -> Empathize/Apologize -> Solve यह 3-कदम का गोल्डन फॉर्मूला बताएं।",
      },
      {
        q: "Are you comfortable working in rotational or night shifts?",
        sampleA: "Yes, I am flexible with shifts because serving clients across time zones is a core part of customer support.",
        hiTip: "सीधा और सकारात्मक उत्तर दें।",
      },
    ],
  },
  {
    id: "int-3",
    number: 3,
    title: "Interview III: Strengths & Weakness Calibration",
    role: "HR Screening Panel",
    level: "intermediate",
    hindiFocus: "ताकत (Strength) और कमज़ोरी (Weakness) को परिपक्वता से बताना।",
    qa: [
      {
        q: "What is your biggest strength and how has it helped you?",
        sampleA: "My key strength is structured follow-through. Whenever a task is assigned, I break it into small deadlines so nothing slips at the last minute.",
        hiTip: "कम से कम एक असली उदाहरण देकर अपनी ताकत साबित करें।",
      },
      {
        q: "Share one area where you are currently working to improve.",
        sampleA: "Earlier I used to get nervous speaking in large groups, so I now practice a 2-minute summary every morning and lead weekly team updates.",
        hiTip: "कमज़ोरी के साथ यह ज़रूर बताएं कि आप उसे सुधारने के लिए क्या कर रहे हैं।",
      },
    ],
  },
  {
    id: "int-4",
    number: 4,
    title: "Interview IV: Career Gap / Branch Change",
    role: "HR Panel",
    level: "intermediate",
    hindiFocus: "गैप ईयर या स्ट्रीम बदलने का तर्कपूर्ण और ईमानदार जवाब।",
    qa: [
      {
        q: "Why did you shift your focus from your academic stream to this role?",
        sampleA: "While studying my degree, I discovered through practical projects that I enjoy problem-solving and client interaction much more, so I upskilled over the last six months.",
        hiTip: "गैप या बदलाव पर झिझकें नहीं — उस दौरान सीखे गए स्किल पर ज़ोर दें।",
      },
    ],
  },
  {
    id: "int-5",
    number: 5,
    title: "Interview V: Sales & Persuasion Scenarios",
    role: "Business Development",
    level: "intermediate",
    hindiFocus: "'मुझे यह पेन बेचकर दिखाओ' जैसे प्रैक्टिकल सेल्स सवाल।",
    qa: [
      {
        q: "Sell me this pen in 30 seconds.",
        sampleA: "Before I offer this pen, may I ask how often you sign important documents or take quick notes in meetings? If reliability matters, this smooth-flow pen never skips ink during critical signatures.",
        hiTip: "फीचर्स गिनाने से पहले सामने वाले की ज़रूरत (Need) के बारे में एक सवाल पूछें!",
      },
    ],
  },
  {
    id: "int-6",
    number: 6,
    title: "Interview VI: Handling Tight Deadlines",
    role: "Operations / Analyst",
    level: "intermediate",
    hindiFocus: "दबाव में काम करने और प्राथमिकताएँ तय करने की क्षमता।",
    qa: [
      {
        q: "Describe a time you had two urgent tasks due on the same day.",
        sampleA: "I listed both deliverables, confirmed which one impacted the client first, completed the high-priority report by noon, and communicated a realistic 4 PM timeline for the second.",
        hiTip: "STAR विधि (Situation -> Task -> Action -> Result) अपनाएं।",
      },
    ],
  },
  {
    id: "int-7",
    number: 7,
    title: "Interview VII: Technical Explanation for Non-Tech HR",
    role: "Software / IT Fresher",
    level: "intermediate",
    hindiFocus: "तकनीकी प्रोजेक्ट को सरल आम बोलचाल की अंग्रेज़ी में समझाना।",
    qa: [
      {
        q: "Explain your final-year project so anyone outside IT can understand it.",
        sampleA: "We built a web tool that turns long study notes into quick flashcards and voice quizzes, helping students revise a chapter in 10 minutes instead of reading 30 pages.",
        hiTip: "भारी टेक्निकल शब्दों के बजाय 'किसकी कौन-सी समस्या हल हुई' यह बताएं।",
      },
    ],
  },
  {
    id: "int-8",
    number: 8,
    title: "Interview VIII: Conflict Resolution in Teams",
    role: "Team Lead / Associate",
    level: "advanced",
    hindiFocus: "टीम के साथी से मतभेद को बिना अहं के सुलझाना।",
    qa: [
      {
        q: "What if a teammate strongly disagrees with your approach?",
        sampleA: "I treat disagreements around ideas, never people. I invite them to walk through both pros and cons against our project goal so we pick whichever solution saves the client time.",
        hiTip: "लक्ष्य को सबसे ऊपर रखें और सम्मानजनक संवाद दिखाएं।",
      },
    ],
  },
  {
    id: "int-9",
    number: 9,
    title: "Interview IX: Extempore Word-Chain Challenge",
    role: "Spontaneous Fluency Round",
    level: "intermediate",
    hindiFocus: "PDF इंटरव्यू IX का प्रसिद्ध खेल: 4 असंबद्ध शब्दों ('Black -> Mobile -> Games -> Water') को लगातार जोड़कर बोलना!",
    extemporeTopic: "Connect 4 random words into 1 smooth spoken story!",
    wordChainSeed: ["Black", "Mobile", "Games", "Water"],
    qa: [
      {
        q: "Speak continuously for 45 seconds linking these four words: Black -> Mobile -> Games -> Water.",
        sampleA: "Yesterday evening, power went out and everything turned pitch black. I picked up my mobile to pass time by playing puzzle games, until suddenly rain poured outside and reminded me to store fresh drinking water!",
        hiTip: "दिमाग में पहले छोटा लिंक सोचें और Connectors ('Then', 'Suddenly', 'Which reminded me') से शब्दों को जोड़ते जाएं!",
      },
    ],
  },
  {
    id: "int-10",
    number: 10,
    title: "Interview X: Relocation & Work Culture Fit",
    role: "Corporate Onboarding",
    level: "intermediate",
    hindiFocus: "शहर बदलने, टीम कल्चर और 5-साल के लक्ष्य का जवाब।",
    qa: [
      {
        q: "Where do you see yourself three to five years from now?",
        sampleA: "Over the next three years, I aim to master core operations here, mentor new team members, and take ownership of larger client accounts.",
        hiTip: "सीखने, योगदान देने और ज़िम्मेदारी संभालने की स्पष्ट दिशा बताएं।",
      },
    ],
  },
  {
    id: "int-11",
    number: 11,
    title: "Interview XI: Salary Expectation Diplomacy",
    role: "Final HR Negotiation",
    level: "advanced",
    hindiFocus: "सैलरी और मुआवज़े पर संतुलित और पेशेवर बात करना।",
    qa: [
      {
        q: "What are your salary expectations for this position?",
        sampleA: "Based on my current skills and industry standards for this role, I am flexible and open to a competitive offer in line with your company structure.",
        hiTip: "पहले रोल और ज़िम्मेदारी को महत्व दें, और बाज़ार के मानक के अनुसार विनम्र रेंज रखें।",
      },
    ],
  },
  {
    id: "int-12",
    number: 12,
    title: "Interview XII: Candidate Questions for the Panel",
    role: "Executive Closing Round",
    level: "advanced",
    hindiFocus: "इंटरव्यू के अंत में 'क्या आपका कोई प्रश्न है?' का स्मार्ट उत्तर।",
    qa: [
      {
        q: "Before we wrap up, do you have any questions for us?",
        sampleA: "Thank you! Could you share what success looks like in the first 90 days for someone stepping into this role?",
        hiTip: "'No questions' कभी न कहें! 90-दिन के लक्ष्य या टीम के काम करने के तरीके पर एक विचारशील सवाल पूछें।",
      },
    ],
  },
];
