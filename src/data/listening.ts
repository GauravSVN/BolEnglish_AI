import { LearningLevel } from "@/types/learning";

export type ListeningCategory =
  | "motivational"
  | "spiritual"
  | "daily-routine"
  | "speeches"
  | "conversations"
  | "stories-novels";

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

export interface RelatedLink {
  label: string;
  url: string;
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
  relatedLinks?: RelatedLink[];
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
  { id: "motivational", label: "Motivational", hindiLabel: "मोटिवेशनल", icon: "🔥" },
  { id: "spiritual", label: "Spiritual", hindiLabel: "आध्यात्मिक", icon: "🕉️" },
  { id: "daily-routine", label: "Daily Routine", hindiLabel: "दिनचर्या", icon: "☀️" },
  { id: "speeches", label: "Speeches & Talks", hindiLabel: "भाषण", icon: "🎙️" },
  { id: "conversations", label: "Conversations", hindiLabel: "बातचीत", icon: "💬" },
  { id: "stories-novels", label: "Stories, Horror & Novels", hindiLabel: "कहानियाँ व उपन्यास", icon: "📖" },
];

export const LISTENING_TRACKS: ListeningTrack[] = [
  {
    id: "listen-motivational-discipline",
    category: "motivational",
    level: "intermediate",
    title: "The Unstoppable Power of Self-Discipline",
    hindiTitle: "आत्म-अनुशासन की अजेय शक्ति (Long Motivational Speech)",
    durationLabel: "3:30 min",
    speaker: "Motivational Speaker (US Accent)",
    accent: "en-US",
    summaryEn: "A long-form motivational talk on building discipline, beating procrastination, and staying consistent even on hard days.",
    summaryHi: "आलस्य हराकर अनुशासन बनाने और मुश्किल दिनों में भी लगातार आगे बढ़ने पर विस्तृत मोटिवेशनल भाषण।",
    videoTopicQuery: "power of self discipline motivational speech english subtitles",
    relatedLinks: [
      { label: "YouTube: Discipline Speeches", url: "https://www.youtube.com/results?search_query=self+discipline+motivational+speech+english+subtitles" },
      { label: "YouTube: Morning Motivation Audio", url: "https://www.youtube.com/results?search_query=morning+motivation+english+listening+practice" },
    ],
    lines: [
      { en: "Everyone feels excited on the first day of a new goal, whether it is learning English or waking up early.", hi: "नए लक्ष्य के पहले दिन हर कोई उत्साहित महसूस करता है, चाहे वह अंग्रेज़ी सीखना हो या सुबह जल्दी उठना।" },
      { en: "Motivation is like a spark that starts the engine, yet motivation alone fades as soon as life gets busy.", hi: "प्रेरणा एक चिंगारी की तरह है जो इंजन चालू करती है, लेकिन जीवन व्यस्त होते ही केवल प्रेरणा फीकी पड़ जाती है।" },
      { en: "What carries successful people across the finish line is quiet, steady self-discipline.", hi: "जो चीज़ सफल लोगों को मंज़िल तक पहुँचाती है, वह है शांत और निरंतर आत्म-अनुशासन।" },
      { en: "Discipline means showing up for your fifteen-minute practice even when you feel tired or uninspired.", hi: "अनुशासन का अर्थ है थकान या आलस्य होने पर भी अपने पंद्रह मिनट के अभ्यास के लिए समय निकालना।" },
      { en: "Do not compare your chapter one to someone else's chapter twenty.", hi: "अपने पहले अध्याय की तुलना किसी और के बीसवें अध्याय से कभी न करें।" },
      { en: "Every single fluent speaker you admire once hesitated over simple sentences.", hi: "जिस भी धाराप्रवाह वक्ता की आप प्रशंसा करते हैं, वह कभी आसान वाक्यों में भी हिचकिचाता था।" },
      { en: "When you keep small promises to yourself every day, self-doubt slowly turns into unshakeable confidence.", hi: "जब आप खुद से किए छोटे वादे रोज़ निभाते हैं, तो आत्म-संदेह धीरे-धीरे अटूट आत्मविश्वास में बदल जाता है।" },
      { en: "Stop waiting for perfect conditions; start right where you are with the tools you already have.", hi: "परिस्थितियों के बिल्कुल सही होने का इंतज़ार बंद करें; जहाँ हैं वहीं से शुरुआत करें।" },
      { en: "Six months from today, you will thank yourself for not quitting when it felt difficult.", hi: "आज से छह महीने बाद, आप खुद को धन्यवाद देंगे कि मुश्किल लगने पर भी आपने हार नहीं मानी।" },
    ],
    quiz: [
      {
        id: "q-md-1",
        question: "According to the talk, what carries people across the finish line after motivation fades?",
        options: ["Waiting for perfect conditions", "Steady self-discipline", "Comparing yourself to others"],
        correctIndex: 1,
        explanationHi: "भाषण में बताया गया कि प्रेरणा कम होने पर भी आत्म-अनुशासन (self-discipline) मंज़िल तक पहुँचाता है।",
      },
    ],
  },
  {
    id: "listen-spiritual-peace",
    category: "spiritual",
    level: "intermediate",
    title: "Spiritual Wisdom: Inner Peace, Karma & Gratitude",
    hindiTitle: "आध्यात्मिक ज्ञान: मन की शांति, कर्म और कृतज्ञता",
    durationLabel: "3:40 min",
    speaker: "Mindfulness Teacher (Indian English)",
    accent: "en-IN",
    summaryEn: "A calm, extended spiritual reflection on controlling overthinking, focusing on karma (action), and practicing daily gratitude.",
    summaryHi: "अधिक सोचने की आदत छोड़कर कर्म, धैर्य और कृतज्ञता से मन को शांत रखने पर विस्तृत आध्यात्मिक पाठ।",
    videoTopicQuery: "spiritual wisdom inner peace bhagavad gita english speech",
    relatedLinks: [
      { label: "YouTube: Spiritual & Mindfulness Talks", url: "https://www.youtube.com/results?search_query=inner+peace+spiritual+speech+english+subtitles" },
      { label: "YouTube: Bhagavad Gita Life Lessons", url: "https://www.youtube.com/results?search_query=bhagavad+gita+lessons+in+english+listening" },
    ],
    lines: [
      { en: "Most of our daily stress comes not from what is happening right now, but from replaying the past or fearing the future.", hi: "हमारा ज़्यादातर दैनिक तनाव अभी हो रही घटनाओं से नहीं, बल्कि अतीत को दोहराने या भविष्य के डर से आता है।" },
      { en: "Ancient spiritual wisdom teaches a timeless secret: you have full right over your effort, never over the final fruit alone.", hi: "प्राचीन आध्यात्मिक ज्ञान एक शाश्वत रहस्य सिखाता है: आपका पूरा अधिकार अपने कर्म पर है, केवल परिणाम की चिंता पर नहीं।" },
      { en: "When you work with sincerity and let go of anxiety, your mind becomes clear like a calm mountain lake.", hi: "जब आप सच्ची निष्ठा से काम करते हैं और चिंता छोड़ देते हैं, तो मन पहाड़ी झील की तरह शांत और निर्मल हो जाता है।" },
      { en: "Start each morning by thanking life for three simple gifts: your breath, your family, and a fresh opportunity to grow.", hi: "हर सुबह की शुरुआत तीन सरल उपहारों के लिए धन्यवाद देकर करें: आपकी साँसें, आपका परिवार, और आगे बढ़ने का नया अवसर।" },
      { en: "Forgiveness is not for the other person; forgiveness is how you set your own heart free from heavy anger.", hi: "क्षमा दूसरे व्यक्ति के लिए नहीं होती; क्षमा वह तरीका है जिससे आप अपने हृदय को भारी क्रोध से मुक्त करते हैं।" },
      { en: "Speak words that are truthful, gentle, and helpful, because speech carries energy wherever it goes.", hi: "ऐसे शब्द बोलें जो सत्य, कोमल और सहायक हों, क्योंकि वाणी जहाँ भी जाती है अपनी ऊर्जा ले जाती है।" },
      { en: "Whenever the mind feels crowded, sit quietly for five minutes and simply watch your breath move in and out.", hi: "जब भी मन भरा-भरा लगे, पाँच मिनट शांत बैठकर केवल अपनी साँसों के आने-जाने को देखें।" },
      { en: "True spirituality is not escaping daily duties; it is performing every ordinary duty with love and calmness.", hi: "सच्चा अध्यात्म दैनिक कर्तव्यों से भागना नहीं है; बल्कि हर साधारण काम को प्रेम और शांति के साथ करना है।" },
    ],
    quiz: [
      {
        id: "q-spw-1",
        question: "Why does the speaker say forgiveness is important?",
        options: [
          "Because it frees your own heart from heavy anger",
          "Because it changes the past",
          "Because it avoids daily duties",
        ],
        correctIndex: 0,
        explanationHi: "स्पीकर ने बताया कि क्षमा आपके अपने मन को क्रोध के बोझ से आज़ाद करती है।",
      },
    ],
  },
  {
    id: "listen-horror-midnight-station",
    category: "stories-novels",
    level: "intermediate",
    title: "Horror & Mystery Story: The Midnight Train Platform",
    hindiTitle: "रोमांचक हॉरर कहानी: आधी रात का सुनसान स्टेशन",
    durationLabel: "3:45 min",
    speaker: "Storyteller (UK Accent)",
    accent: "en-GB",
    summaryEn: "A gripping 10-line horror-mystery story to practice suspenseful English vocabulary, past tense, and vivid descriptions.",
    summaryHi: "रोमांच और रहस्य से भरी लंबी कहानी — सुनकर Past Tense और कहानी सुनाने वाली अंग्रेज़ी सीखें।",
    videoTopicQuery: "english horror mystery story listening practice with subtitles",
    relatedLinks: [
      { label: "YouTube: Horror Stories in English", url: "https://www.youtube.com/results?search_query=english+horror+story+listening+with+subtitles" },
      { label: "YouTube: Mystery Audiobooks", url: "https://www.youtube.com/results?search_query=short+mystery+audiobook+english+subtitles" },
    ],
    lines: [
      { en: "It was nearly twelve thirty at night when Vikram's train halted at an old hillside station that was not on his map.", hi: "रात के लगभग साढ़े बारह बजे थे जब विक्रम की ट्रेन एक ऐसे पुराने पहाड़ी स्टेशन पर रुकी जो उसके नक्शे में नहीं था।" },
      { en: "Thick silver mist rolled across the empty concrete platform, and every single streetlamp flickered weakly.", hi: "खाली प्लेटफॉर्म पर घनी चाँदी जैसी धुंध फैली थी, और हर स्ट्रीटलाइट हल्की-हल्की टिमटिमा रही थी।" },
      { en: "Thinking it was his stop, Vikram stepped down with his suitcase, only to hear the train whistle and vanish into the dark.", hi: "अपना स्टॉप समझकर विक्रम सूटकेस लेकर उतरा, तभी ट्रेन सीटी बजाकर अंधेरे में गायब हो गई।" },
      { en: "The station master's wooden cabin stood locked with rusted chains, and the wall clock had frozen at midnight.", hi: "स्टेशन मास्टर का लकड़ी का केबिन जंग लगी ज़ंजीरों से बंद था, और दीवार की घड़ी बारह पर जमी हुई थी।" },
      { en: "Suddenly, footsteps echoed slowly behind him on the wet stones, even though no other passenger had gotten off.", hi: "अचानक गीले पत्थरों पर उसके पीछे धीमे कदमों की गूँज सुनाई दी, जबकि कोई और यात्री उतरा ही नहीं था।" },
      { en: "Vikram held his breath and turned his flashlight toward the bench, where an old leather diary lay open.", hi: "विक्रम ने साँस रोकी और बेंच की तरफ टॉर्च घुमाई, जहाँ चमड़े की एक पुरानी डायरी खुली पड़ी थी।" },
      { en: "Before he could touch it, a cold breeze slammed the cabin shutter shut and whispered, 'Wrong platform, traveler.'", hi: "इससे पहले कि वह उसे छू पाता, एक ठंडी हवा ने केबिन का शटर बंद कर दिया और फुसफुसाहट आई, 'गलत प्लेटफॉर्म, यात्री।'" },
      { en: "Heart pounding, he sprinted toward the glowing highway lights just beyond the iron gate.", hi: "तेज़ धड़कते दिल के साथ वह लोहे के गेट के ठीक बाहर चमकती हाईवे की रोशनी की ओर दौड़ पड़ा।" },
      { en: "When he looked back from the safe road, the entire station had disappeared behind a wall of trees.", hi: "जब उसने सुरक्षित सड़क से पीछे मुड़कर देखा, तो पूरा स्टेशन पेड़ों की दीवार के पीछे गायब हो चुका था।" },
    ],
    quiz: [
      {
        id: "q-hm-1",
        question: "What did Vikram find lying open on the station bench?",
        options: ["A train ticket", "An old leather diary", "A silver pocket watch"],
        correctIndex: 1,
        explanationHi: "कहानी में बताया गया: 'where an old leather diary lay open.'",
      },
    ],
  },
  {
    id: "listen-novel-lighthouse",
    category: "stories-novels",
    level: "advanced",
    title: "Novel Excerpt: The Watchmaker's Daughter",
    hindiTitle: "उपन्यास अंश: घड़ीसाज़ की बेटी (Classic Fiction)",
    durationLabel: "3:20 min",
    speaker: "Audiobook Narrator (UK Accent)",
    accent: "en-GB",
    summaryEn: "A literary novel excerpt filled with rich descriptive English, complex sentences, and audiobook-style narration.",
    summaryHi: "साहित्यिक अंग्रेज़ी और उपन्यास शैली (Audiobook) सुनने का लंबा अभ्यास।",
    videoTopicQuery: "classic english novel audiobook listening with text",
    relatedLinks: [
      { label: "YouTube: Classic English Audiobooks", url: "https://www.youtube.com/results?search_query=english+novel+audiobook+with+subtitles" },
      { label: "Free Public Domain Novels (LibriVox)", url: "https://librivox.org/search?primary_key=0&search_category=title&search_page=1&search_form=get_results" },
    ],
    lines: [
      { en: "For forty winters, the brass clock above Haven Street had never lost a single second, thanks to Master Julian's careful hands.", hi: "चालीस सर्दियों से हेवन स्ट्रीट के ऊपर लगी पीतल की घड़ी ने एक भी सेकंड नहीं खोया था, मास्टर जूलियन के सधे हाथों की बदौलत।" },
      { en: "His daughter, Clara, grew up listening to the rhythmic ticking of pendulums instead of city traffic.", hi: "उनकी बेटी क्लारा शहर के शोर के बजाय पेंडुलम की लयबद्ध टिक-टिक सुनते हुए बड़ी हुई।" },
      { en: "Every evening, Julian told her that patience was the rarest gear inside any human heart.", hi: "हर शाम जूलियन उससे कहते थे कि धैर्य किसी भी इंसान के दिल के अंदर का सबसे दुर्लभ पुर्ज़ा है।" },
      { en: "When a fierce winter storm knocked out the harbor lighthouse, the town feared ships would lose their way.", hi: "जब एक भीषण सर्द तूफ़ान ने बंदरगाह का लाइटहाउस बंद कर दिया, तो शहर को डर लगा कि जहाज़ रास्ता भटक जाएंगे।" },
      { en: "Clara climbed the spiral stone staircase with her father's toolkit and repaired the rotating brass mechanism before dawn.", hi: "क्लारा अपने पिता का टूलकिट लेकर घुमावदार पत्थर की सीढ़ियाँ चढ़ी और भोर से पहले घूमने वाला पीतल का यंत्र ठीक कर दिया।" },
      { en: "As the golden beam swept across the dark waves once more, the fishermen cheered from the harbor below.", hi: "जैसे ही सुनहरी किरण फिर से काली लहरों पर फैली, नीचे बंदरगाह से मछुआरों ने खुशी से तालियाँ बजाईं।" },
      { en: "That morning, Clara understood that knowledge becomes meaningful only when it serves others in times of need.", hi: "उस सुबह क्लारा समझ गई कि ज्ञान तभी सार्थक होता है जब वह ज़रूरत के समय दूसरों के काम आए।" },
    ],
    quiz: [
      {
        id: "q-nv-1",
        question: "What did Clara repair during the winter storm?",
        options: [
          "The town bridge",
          "The rotating brass mechanism of the harbor lighthouse",
          "A fishing boat engine",
        ],
        correctIndex: 1,
        explanationHi: "क्लारा ने लाइटहाउस का 'rotating brass mechanism' ठीक किया।",
      },
    ],
  },
  {
    id: "listen-morning-routine",
    category: "daily-routine",
    level: "beginner",
    title: "My Productive Morning Routine (Extended)",
    hindiTitle: "मेरी सुबह की दिनचर्या (विस्तृत अभ्यास)",
    durationLabel: "2:30 min",
    speaker: "Aarav (Clear Indian English)",
    accent: "en-IN",
    summaryEn: "Listen to simple present tense sentences describing waking up, exercise, breakfast, and starting work.",
    summaryHi: "सुबह उठने से लेकर नाश्ते और काम शुरू करने तक के आसान अंग्रेज़ी वाक्य सुनें और समझें।",
    videoTopicQuery: "daily morning routine english listening practice slow",
    lines: [
      { en: "I usually wake up at six o'clock every morning without hitting snooze.", hi: "मैं आमतौर पर हर सुबह छह बजे बिना अलार्म बंद किए उठ जाता हूँ।" },
      { en: "First, I drink a glass of warm water and stretch for ten minutes.", hi: "सबसे पहले मैं एक गिलास गुनगुना पानी पीता हूँ और दस मिनट स्ट्रेचिंग करता हूँ।" },
      { en: "Then I step out onto the balcony for fresh air and sunlight.", hi: "फिर मैं ताज़ी हवा और धूप के लिए बालकनी में जाता हूँ।" },
      { en: "After taking a quick shower, I get dressed and eat a healthy breakfast.", hi: "जल्दी नहाने के बाद, मैं तैयार होता हूँ और स्वस्थ नाश्ता करता हूँ।" },
      { en: "While having tea, I listen to five minutes of English audio to warm up my mind.", hi: "चाय पीते समय मैं अपने दिमाग को तैयार करने के लिए पाँच मिनट अंग्रेज़ी ऑडियो सुनता हूँ।" },
      { en: "Before leaving home, I check my top three tasks for the day.", hi: "घर से निकलने से पहले मैं दिन के तीन मुख्य काम देख लेता हूँ।" },
      { en: "This simple routine keeps my mind calm and focused all day.", hi: "यह आसान दिनचर्या पूरे दिन मेरे दिमाग को शांत और एकाग्र रखती है।" },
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
        explanationHi: "उसने 'top three tasks for the day' बताया।",
      },
    ],
  },
  {
    id: "listen-evening-winddown",
    category: "daily-routine",
    level: "beginner",
    title: "Evening & Night Routine at Home",
    hindiTitle: "शाम और रात की दिनचर्या (Evening & Dinner)",
    durationLabel: "2:00 min",
    speaker: "Meera (US Accent)",
    accent: "en-US",
    summaryEn: "Practice listening to everyday home phrases: coming back from work, dinner with family, and reading.",
    summaryHi: "शाम को घर लौटने, परिवार के साथ खाना खाने और सोने से पहले की अंग्रेज़ी बातचीत सुनें।",
    videoTopicQuery: "evening daily routine english listening conversation",
    lines: [
      { en: "I get back home around six thirty in the evening after a busy day.", hi: "व्यस्त दिन के बाद मैं शाम करीब साढ़े छह बजे घर लौटती हूँ।" },
      { en: "I wash my face, change into comfortable clothes, and make a cup of tea.", hi: "मैं मुँह धोती हूँ, आरामदायक कपड़े पहनती हूँ और एक कप चाय बनाती हूँ।" },
      { en: "For half an hour, I talk with my parents and share how my day went.", hi: "आधे घंटे तक मैं अपने माता-पिता से बात करती हूँ और बताती हूँ कि मेरा दिन कैसा रहा।" },
      { en: "At eight o'clock, my whole family sits together for dinner without phones.", hi: "आठ बजे पूरा परिवार बिना फोन के एक साथ रात के खाने के लिए बैठता है।" },
      { en: "After dinner, we take a short fifteen-minute walk outside.", hi: "खाने के बाद हम बाहर पंद्रह मिनट की छोटी सैर करते हैं।" },
      { en: "Before going to sleep, I read ten pages of a book and practice five English sentences.", hi: "सोने से पहले मैं किताब के दस पन्ने पढ़ती हूँ और पाँच अंग्रेज़ी वाक्यों का अभ्यास करती हूँ।" },
    ],
    quiz: [
      {
        id: "q-er-1",
        question: "What rule does the family follow during dinner at 8 o'clock?",
        options: ["They watch TV together", "They eat without phones", "They eat in separate rooms"],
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
    durationLabel: "2:20 min",
    speaker: "Keynote Speaker (US Accent)",
    accent: "en-US",
    summaryEn: "Listen to a motivating short speech with clear pauses, emphasis, and inspiring vocabulary.",
    summaryHi: "स्पष्ट विराम और प्रभावशाली शब्दों वाला मोटिवेशनल भाषण सुनें।",
    videoTopicQuery: "motivational speech english listening practice subtitles",
    lines: [
      { en: "Most people wait for a magical day when they will suddenly feel confident.", hi: "ज़्यादातर लोग किसी जादुई दिन का इंतज़ार करते हैं जब उन्हें अचानक आत्मविश्वास महसूस होगा।" },
      { en: "The truth is that confidence does not come before action; it comes after action.", hi: "सच्चाई यह है कि आत्मविश्वास काम करने से पहले नहीं, काम करने के बाद आता है।" },
      { en: "If you speak English for just fifteen minutes every single day, your brain adapts.", hi: "अगर आप हर दिन सिर्फ़ पंद्रह मिनट अंग्रेज़ी बोलते हैं, तो आपका दिमाग ढलने लगता है।" },
      { en: "Do not be afraid of making small mistakes, because every mistake teaches your tongue a new rhythm.", hi: "छोटी गलतियों से मत डरें, क्योंकि हर गलती आपकी ज़ुबान को एक नई लय सिखाती है।" },
      { en: "Start small today, stay consistent for thirty days, and watch your hesitation disappear.", hi: "आज छोटी शुरुआत करें, तीस दिन लगातार टिके रहें और अपनी झिझक गायब होते देखें।" },
    ],
    quiz: [
      {
        id: "q-sp-1",
        question: "According to the speaker, when does confidence arrive?",
        options: ["Before you start practicing", "After taking consistent action", "Only after memorizing a dictionary"],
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
      { en: "When we feel nervous in an interview or meeting, our instinct is to speak faster.", hi: "जब हम इंटरव्यू या मीटिंग में घबराते हैं, तो हमारी आदत तेज़ बोलने की हो जाती है।" },
      { en: "However, rushing your words makes your message harder to follow and increases anxiety.", hi: "हालाँकि, शब्दों को जल्दी-जल्दी बोलने से आपकी बात समझना मुश्किल होता है और घबराहट बढ़ती है।" },
      { en: "Instead, take one steady breath, lower your shoulders, and pause for one full second.", hi: "इसके बजाय, एक गहरी साँस लें, कंधे ढीले छोड़ें और एक पूरा सेकंड रुकें।" },
      { en: "A deliberate pause signals authority and gives your listener time to absorb your key point.", hi: "सोच-समझकर लिया गया विराम आत्मविश्वास दिखाता है और सुनने वाले को आपकी मुख्य बात समझने का समय देता है।" },
    ],
    quiz: [
      {
        id: "q-sf-1",
        question: "What does a deliberate pause signal to your listener?",
        options: ["That you forgot your lines", "Authority and clarity", "Lack of preparation"],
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
    durationLabel: "1:50 min",
    speaker: "Customer & Barista (US Accent)",
    accent: "en-US",
    summaryEn: "Natural everyday polite requests using 'Could I have...', 'Would you like...', and 'Here you go'.",
    summaryHi: "बाहर कॉफ़ी या खाना ऑर्डर करते समय विनम्र अंग्रेज़ी वाक्य सुनें और दोहराएं।",
    videoTopicQuery: "ordering food restaurant english listening conversation",
    lines: [
      { en: "Barista: Good afternoon! Welcome to Green Leaf Cafe. What can I get for you today?", hi: "बरिस्ता: नमस्ते! ग्रीन लीफ कैफ़े में आपका स्वागत है। आज आपके लिए क्या लाऊँ?" },
      { en: "Customer: Hi! Could I please have a medium cappuccino with less sugar?", hi: "ग्राहक: नमस्ते! क्या मुझे कम चीनी वाली एक मीडियम कैपुचीनो मिल सकती है?" },
      { en: "Barista: Sure! Would you like to have it here or take it to go?", hi: "बरिस्ता: ज़रूर! आप इसे यहीं पिएंगे या पैक कराएंगे?" },
      { en: "Customer: To go, please. Also, could I add one blueberry muffin?", hi: "ग्राहक: पैक कर दीजिए। और क्या मैं एक ब्लूबेरी मफ़िन भी जोड़ सकता हूँ?" },
      { en: "Barista: Certainly! That comes to two hundred forty rupees. Your order will be ready in three minutes.", hi: "बरिस्ता: बिल्कुल! कुल दो सौ चालीस रुपये हुए। आपका ऑर्डर तीन मिनट में तैयार हो जाएगा।" },
    ],
    quiz: [
      {
        id: "q-cf-1",
        question: "How did the customer ask for the coffee?",
        options: ["To drink inside the cafe", "To take it to go", "With extra sugar"],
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
      { en: "Recruiter: Hello, am I speaking with Riya? I am calling from Horizon Tech regarding your application.", hi: "एचआर: नमस्ते, क्या मेरी बात रिया से हो रही है? मैं होराइज़न टेक से आपके आवेदन के संबंध में कॉल कर रही हूँ।" },
      { en: "Riya: Yes, speaking! Thank you so much for reaching out. Is this a good time to talk?", hi: "रिया: जी, मैं ही बोल रही हूँ! संपर्क करने के लिए धन्यवाद। क्या अभी बात करना सही रहेगा?" },
      { en: "Recruiter: Yes, it will just take two minutes. Are you available for a video interview this Thursday at eleven AM?", hi: "एचआर: हाँ, बस दो मिनट लगेंगे। क्या आप इस गुरुवार सुबह 11 बजे वीडियो इंटरव्यू के लिए उपलब्ध हैं?" },
      { en: "Riya: Thursday at eleven AM works perfectly for me. Could you please share the meeting link on my email?", hi: "रिया: गुरुवार सुबह 11 बजे मेरे लिए बिल्कुल ठीक है। क्या आप कृपया मीटिंग लिंक मेरे ईमेल पर भेज देंगी?" },
    ],
    quiz: [
      {
        id: "q-iv-1",
        question: "When is the video interview scheduled?",
        options: ["Friday at 10 AM", "Thursday at 11 AM", "Monday at 4 PM"],
        correctIndex: 1,
        explanationHi: "रिक्रूटर ने पूछा: 'this Thursday at eleven AM?' और रिया ने हाँ कहा।",
      },
    ],
  },
];
