import { NextRequest, NextResponse } from "next/server";
import { DICTIONARY_ENTRIES } from "@/data/pdf-dictionary-idioms";

interface DictionaryRequest {
  query?: string;
  bilingual?: boolean;
}

interface FreeApiPhonetic {
  text?: string;
  audio?: string;
}

interface FreeApiDefinition {
  definition?: string;
  example?: string;
  synonyms?: string[];
  antonyms?: string[];
}

interface FreeApiMeaning {
  partOfSpeech?: string;
  definitions?: FreeApiDefinition[];
  synonyms?: string[];
  antonyms?: string[];
}

interface FreeApiEntry {
  word?: string;
  phonetic?: string;
  phonetics?: FreeApiPhonetic[];
  meanings?: FreeApiMeaning[];
}

const HINGLISH_HINDI_MAP: Record<
  string,
  { en: string; hi: string; posHint: string; howEn: string; howHi: string }
> = {
  koshish: {
    en: "attempt",
    hi: "कोशिश / प्रयास",
    posHint: "Noun / Verb",
    howEn: "Use as Verb ('I will attempt this question') or Noun ('Make an honest attempt').",
    howHi: "Verb के रूप में ('I attempted') या Noun के रूप में ('Make an attempt') इस्तेमाल करें।",
  },
  "कोशिश": {
    en: "attempt",
    hi: "कोशिश / प्रयास",
    posHint: "Noun / Verb",
    howEn: "Use as Verb ('I will attempt this question') or Noun ('Make an honest attempt').",
    howHi: "Verb के रूप में ('I attempted') या Noun के रूप में ('Make an attempt') इस्तेमाल करें।",
  },
  bharosa: {
    en: "trust",
    hi: "भरोसा / विश्वास",
    posHint: "Noun / Verb",
    howEn: "Say 'I trust my mentor' (Verb) or 'Build lasting trust' (Noun).",
    howHi: "'I trust you' (Verb) या 'Keep trust' (Noun) की तरह बोलचाल में प्रयोग करें।",
  },
  "भरोसा": {
    en: "trust",
    hi: "भरोसा / विश्वास",
    posHint: "Noun / Verb",
    howEn: "Say 'I trust my mentor' (Verb) or 'Build lasting trust' (Noun).",
    howHi: "'I trust you' (Verb) या 'Keep trust' (Noun) की तरह प्रयोग करें।",
  },
  samajhna: {
    en: "understand",
    hi: "समझना",
    posHint: "Verb (Transitive)",
    howEn: "Follow directly with an object or clause: 'I understand your concern cleanly.'",
    howHi: "हमेशा सीधा विषय जोड़ें: 'I understand your point.' ('am understanding' न बोलें)।",
  },
  "समझना": {
    en: "understand",
    hi: "समझना",
    posHint: "Verb",
    howEn: "Follow with an object: 'Do you understand this rule?'",
    howHi: "'Do you understand this?' — Simple Present में प्रयोग करें।",
  },
  tareef: {
    en: "compliment",
    hi: "तारीफ़ / प्रशंसा",
    posHint: "Noun / Verb",
    howEn: "Notice spelling: Compliment with 'i' = praise ('Thank you for the compliment!').",
    howHi: "तारीफ़ करने के लिए 'compliment someone on something' बोलें।",
  },
  imandar: {
    en: "honest",
    hi: "ईमानदार",
    posHint: "Adjective",
    howEn: "Starts with vowel sound /o/, so always pair with 'an': 'an honest worker'.",
    howHi: "चूँकि उच्चारण स्वर (/o/) से शुरू होता है, हमेशा 'an honest person' बोलें।",
  },
  "ईमानदार": {
    en: "honest",
    hi: "ईमानदार",
    posHint: "Adjective",
    howEn: "Pair with 'an' because 'h' is silent: 'an honest answer'.",
    howHi: "इसमें 'h' साइलेंट है, इसलिए पहले 'an' लगाएं: 'an honest effort'।",
  },
  abhyas: {
    en: "practice",
    hi: "अभ्यास",
    posHint: "Noun / Verb",
    howEn: "Pair as 'daily practice' (Noun) or 'practice speaking aloud' (+ V-ing).",
    howHi: "अभ्यास के लिए 'practice speaking' (+ V-ing) का प्रयोग करें।",
  },
  "अभ्यास": {
    en: "practice",
    hi: "अभ्यास",
    posHint: "Noun / Verb",
    howEn: "Use with V-ing: 'Practice speaking for 15 minutes daily.'",
    howHi: "'Practice' के बाद आने वाली क्रिया में '-ing' लगाएं: 'Practice speaking'।",
  },
  mausam: {
    en: "weather",
    hi: "मौसम",
    posHint: "Noun (Uncountable)",
    howEn: "Open weather talk with 'It': 'It feels like pleasant weather today.' Never say 'a weather'.",
    howHi: "यह Uncountable Noun है, इसलिए 'a weather' न बोलकर 'pleasant weather' बोलें।",
  },
  "मौसम": {
    en: "weather",
    hi: "मौसम",
    posHint: "Noun",
    howEn: "Describe weather cleanly using adjectives: 'chilly weather', 'humid weather'.",
    howHi: "'The weather is pleasant today' की तरह उपयोग करें।",
  },
  shikayat: {
    en: "complain",
    hi: "शिकायत करना",
    posHint: "Verb / Noun (complaint)",
    howEn: "Verb is 'complain about' ('Don't complain'); Noun is 'complaint' ('File a complaint').",
    howHi: "क्रिया के लिए 'complain' (शिकायत करना) और संज्ञा के लिए 'complaint' (शिकायत) बोलें।",
  },
  madad: {
    en: "assist",
    hi: "मदद करना / सहायता",
    posHint: "Verb / Noun",
    howEn: "More polite than 'help' at work: 'How may I assist you today?'",
    howHi: "ऑफिस या कॉल में 'help' से ज़्यादा पेशेवर शब्द है 'assist': 'How may I assist you?'",
  },
  jankari: {
    en: "information",
    hi: "जानकारी",
    posHint: "Noun (Uncountable)",
    howEn: "Always singular! Never say 'informations' — say 'a piece of information' or 'useful information'.",
    howHi: "कभी भी 'informations' न बोलें — हमेशा 'useful information' या 'details' कहें।",
  },
  mushkil: {
    en: "challenging",
    hi: "कठिन / चुनौतीपूर्ण",
    posHint: "Adjective",
    howEn: "Positive interview upgrade for 'hard/difficult': 'That project was challenging yet rewarding.'",
    howHi: "इंटरव्यू में 'very difficult' की जगह 'challenging' बोलना ज़्यादा प्रभावी लगता है।",
  },
  jaldi: {
    en: "prompt",
    hi: "तुरंत / फुर्तीला",
    posHint: "Adjective / Verb",
    howEn: "Say 'Thank you for your prompt reply' in emails or calls.",
    howHi: "ईमेल या कॉल पर 'जल्दी जवाब' के लिए 'prompt reply' बोलें।",
  },
  hichkichana: {
    en: "hesitate",
    hi: "हिचकिचाना / झिझकना",
    posHint: "Verb (Intransitive)",
    howEn: "Often used with 'to + V1': 'Please do not hesitate to ask questions.'",
    howHi: "अक्सर 'Don't hesitate to ask...' (पूछने में झिझकें नहीं) के रूप में बोला जाता है।",
  },
  "हिचकिचाना": {
    en: "hesitate",
    hi: "हिचकिचाना / झिझकना",
    posHint: "Verb (Intransitive)",
    howEn: "Use before 'to + Verb': 'Never hesitate to speak up in class.'",
    howHi: "'Don't hesitate to speak' की तरह बातचीत में लगाएं।",
  },
  "face to face": {
    en: "face to face",
    hi: "आमने-सामने / साक्षात् / प्रत्यक्ष रूप से",
    posHint: "Adverb / Adjective",
    howEn: "Use after verbs like 'meet, talk, discuss' ('We met face to face') or hyphenated before a noun ('a face-to-face interview').",
    howHi: "जब दो लोग सीधे सामने बैठकर या खड़े होकर बात करें तब प्रयोग करें ('We talked face to face' या 'face-to-face meeting')।",
  },
  "face-to-face": {
    en: "face-to-face",
    hi: "आमने-सामने का / प्रत्यक्ष",
    posHint: "Adjective / Adverb",
    howEn: "Place directly before a noun ('a face-to-face conversation') or after a verb ('meet face to face').",
    howHi: "Noun से पहले ('face-to-face interview') या क्रिया के बाद ('talk face to face') लगाएं।",
  },
  mehanati: {
    en: "hardworking",
    hi: "मेहनती / परिश्रमी",
    posHint: "Adjective",
    howEn: "Describe someone's dedication: 'She is a hardworking and punctual learner.'",
    howHi: "किसी की मेहनत बताने के लिए 'hardworking' या 'diligent' का प्रयोग करें।",
  },
  mihanaati: {
    en: "hardworking",
    hi: "मेहनती / परिश्रमी",
    posHint: "Adjective",
    howEn: "Describe someone's dedication: 'She is a hardworking and punctual learner.'",
    howHi: "किसी की मेहनत बताने के लिए 'hardworking' या 'diligent' का प्रयोग करें।",
  },
  mehanti: {
    en: "hardworking",
    hi: "मेहनती / परिश्रमी",
    posHint: "Adjective",
    howEn: "Describe someone's dedication: 'She is a hardworking and punctual learner.'",
    howHi: "किसी की मेहनत बताने के लिए 'hardworking' या 'diligent' का प्रयोग करें।",
  },
  airoplane: {
    en: "airplane",
    hi: "हवाई जहाज़ / विमान",
    posHint: "Noun",
    howEn: "Use 'by airplane' or 'board an airplane' when talking about air travel.",
    howHi: "हवाई यात्रा के लिए 'airplane' (US) या 'aeroplane' (UK) बोलें।",
  },
};

interface GoogleTranslationEntry {
  hindi: string;
  englishWords: string[];
}

interface GoogleTranslationGroup {
  partOfSpeech: string;
  entries: GoogleTranslationEntry[];
}

async function fetchGoogleBilingualBundle(text: string): Promise<{
  primaryHi: string;
  translit: string;
  translations: GoogleTranslationGroup[];
}> {
  const clean = text.trim();
  if (!clean) return { primaryHi: "", translit: "", translations: [] };

  try {
    const gRes = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&dt=bd&dt=rm&dj=1&q=${encodeURIComponent(
        clean
      )}`,
      { signal: AbortSignal.timeout(5000) }
    );
    if (gRes.ok) {
      const gJson = (await gRes.json()) as {
        sentences?: { trans?: string; translit?: string }[];
        dict?: {
          pos?: string;
          entry?: { word?: string; reverse_translation?: string[] }[];
        }[];
      };
      const sentences = Array.isArray(gJson?.sentences) ? gJson.sentences : [];
      const primaryHi = sentences
        .map((s) => (typeof s?.trans === "string" ? s.trans : ""))
        .join("")
        .trim();
      const translit =
        sentences.find((s) => typeof s?.translit === "string" && s.translit.trim())
          ?.translit?.trim() || "";

      const rawDict = Array.isArray(gJson?.dict) ? gJson.dict : [];
      const translations: GoogleTranslationGroup[] = [];
      for (const group of rawDict) {
        const pos = typeof group?.pos === "string" ? group.pos : "other";
        const rawEntries = Array.isArray(group?.entry) ? group.entry : [];
        const entries = rawEntries
          .filter((e) => typeof e?.word === "string" && e.word.trim())
          .slice(0, 6)
          .map((e) => ({
            hindi: String(e.word).trim(),
            englishWords: Array.isArray(e.reverse_translation)
              ? e.reverse_translation.slice(0, 6)
              : [],
          }));
        if (entries.length > 0) {
          translations.push({ partOfSpeech: pos, entries });
        }
      }

      return {
        primaryHi:
          primaryHi && primaryHi.toLowerCase() !== clean.toLowerCase() ? primaryHi : "",
        translit,
        translations,
      };
    }
  } catch {
    // ignore
  }

  return { primaryHi: "", translit: "", translations: [] };
}

function buildWordForms(word: string): string[] {
  const clean = word.trim().toLowerCase();
  if (!clean || clean.includes(" ")) return clean ? [clean] : [];
  if (clean.endsWith("e")) {
    return [clean, `${clean}s`, `${clean}d`, `${clean.slice(0, -1)}ing`];
  }
  if (clean.endsWith("y") && !/[aeiou]y$/.test(clean)) {
    return [clean, `${clean.slice(0, -1)}ies`, `${clean.slice(0, -1)}ied`, `${clean}ing`];
  }
  return [clean, `${clean}s`, `${clean}ed`, `${clean}ing`];
}

async function fetchFreeEnToHi(text: string): Promise<string> {
  const clean = text.trim();
  if (!clean) return "";

  try {
    const gRes = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&q=${encodeURIComponent(
        clean
      )}`,
      { signal: AbortSignal.timeout(4500) }
    );
    if (gRes.ok) {
      const gJson = (await gRes.json()) as unknown[];
      const sentences = Array.isArray(gJson?.[0]) ? (gJson[0] as unknown[][]) : [];
      const translated = sentences
        .map((chunk) => (typeof chunk?.[0] === "string" ? chunk[0] : ""))
        .join("")
        .trim();
      if (translated && translated.toLowerCase() !== clean.toLowerCase()) {
        return translated;
      }
    }
  } catch {
    // fall through to MyMemory
  }

  try {
    const mRes = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        clean
      )}&langpair=en|hi`,
      { signal: AbortSignal.timeout(4500) }
    );
    if (mRes.ok) {
      const mJson = (await mRes.json()) as {
        responseData?: { translatedText?: string };
      };
      const t = (mJson?.responseData?.translatedText || "").trim();
      if (t && t.toLowerCase() !== clean.toLowerCase()) {
        return t;
      }
    }
  } catch {
    // ignore
  }

  return "";
}

async function fetchFreeToEn(text: string): Promise<string> {
  const clean = text.trim();
  if (!clean) return "";
  try {
    const gRes = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q=${encodeURIComponent(
        clean
      )}`,
      { signal: AbortSignal.timeout(4500) }
    );
    if (gRes.ok) {
      const gJson = (await gRes.json()) as unknown[];
      const sentences = Array.isArray(gJson?.[0]) ? (gJson[0] as unknown[][]) : [];
      const translated = sentences
        .map((chunk) => (typeof chunk?.[0] === "string" ? chunk[0] : ""))
        .join("")
        .trim();
      if (translated) return translated;
    }
  } catch {
    // ignore
  }
  return "";
}

const US_UK_EXACT_PAIRS: Record<string, [string, string]> = {
  color: ["color", "colour"],
  colour: ["color", "colour"],
  favor: ["favor", "favour"],
  favour: ["favor", "favour"],
  honor: ["honor", "honour"],
  honour: ["honor", "honour"],
  humor: ["humor", "humour"],
  humour: ["humor", "humour"],
  labor: ["labor", "labour"],
  labour: ["labor", "labour"],
  neighbor: ["neighbor", "neighbour"],
  neighbour: ["neighbor", "neighbour"],
  behavior: ["behavior", "behaviour"],
  behaviour: ["behavior", "behaviour"],
  center: ["center", "centre"],
  centre: ["center", "centre"],
  meter: ["meter", "metre"],
  metre: ["meter", "metre"],
  theater: ["theater", "theatre"],
  theatre: ["theater", "theatre"],
  program: ["program", "programme"],
  programme: ["program", "programme"],
  dialog: ["dialog", "dialogue"],
  dialogue: ["dialog", "dialogue"],
  catalog: ["catalog", "catalogue"],
  catalogue: ["catalog", "catalogue"],
  check: ["check", "cheque (bank)"],
  cheque: ["check", "cheque"],
  gray: ["gray", "grey"],
  grey: ["gray", "grey"],
  tire: ["tire", "tyre (car wheel)"],
  tyre: ["tire", "tyre"],
  aluminum: ["aluminum", "aluminium"],
  aluminium: ["aluminum", "aluminium"],
  jewelry: ["jewelry", "jewellery"],
  jewellery: ["jewelry", "jewellery"],
  canceled: ["canceled", "cancelled"],
  cancelled: ["canceled", "cancelled"],
  traveling: ["traveling", "travelling"],
  travelling: ["traveling", "travelling"],
  traveled: ["traveled", "travelled"],
  travelled: ["traveled", "travelled"],
  defense: ["defense", "defence"],
  defence: ["defense", "defence"],
  offense: ["offense", "offence"],
  offence: ["offense", "offence"],
  license: ["license", "licence (noun)"],
  licence: ["license", "licence"],
  practice: ["practice", "practice (noun) / practise (verb)"],
  practise: ["practice", "practise (verb)"],
  organize: ["organize", "organise"],
  organise: ["organize", "organise"],
  realize: ["realize", "realise"],
  realise: ["realize", "realise"],
  analyze: ["analyze", "analyse"],
  analyse: ["analyze", "analyse"],
  apologize: ["apologize", "apologise"],
  apologise: ["apologize", "apologise"],
};

function computeUsUkSpelling(word: string): { us: string; uk: string } {
  const lower = word.trim().toLowerCase();
  if (US_UK_EXACT_PAIRS[lower]) {
    return { us: US_UK_EXACT_PAIRS[lower][0], uk: US_UK_EXACT_PAIRS[lower][1] };
  }
  if (/^[a-z]+ize$/.test(lower)) {
    return { us: lower, uk: lower.replace(/ize$/, "ise") };
  }
  if (/^[a-z]+ise$/.test(lower) && lower.length > 5) {
    return { us: lower.replace(/ise$/, "ize"), uk: lower };
  }
  if (/^[a-z]+or$/.test(lower) && /(col|fav|hon|hum|lab|flav|rum|vap)or$/.test(lower)) {
    return { us: lower, uk: lower.replace(/or$/, "our") };
  }
  if (/^[a-z]+our$/.test(lower)) {
    return { us: lower.replace(/our$/, "or"), uk: lower };
  }
  return { us: word, uk: word };
}

function detectInputType(text: string): "hindi" | "hinglish" | "english" {
  if (/[\u0900-\u097F]/.test(text)) return "hindi";
  const lower = text.toLowerCase().trim();
  if (HINGLISH_HINDI_MAP[lower]) return "hinglish";
  return "english";
}

interface AiMeaningSense {
  definition: string;
  hindiDefinition?: string;
  example?: string;
}

interface AiMeaningGroup {
  partOfSpeech: string;
  senses: AiMeaningSense[];
}

async function resolveWithAi(
  query: string,
  bilingual: boolean
): Promise<{
  englishWord: string;
  correctedQuery?: string;
  detectedInputType: "hindi" | "hinglish" | "english";
  hindiMeaning: string;
  howToUseEn: string;
  howToUseHi: string;
  fallbackPos: string;
  fallbackDef: string;
  fallbackExample: string;
  synonyms?: string[];
  antonyms?: string[];
  usSpelling?: string;
  ukSpelling?: string;
  usPhonetic?: string;
  ukPhonetic?: string;
  usPronounceHi?: string;
  ukPronounceHi?: string;
  allMeanings?: AiMeaningGroup[];
} | null> {
  const prompt = `A learner typed this search query into a Google-style English-Hindi Spoken Dictionary: "${query}".
It could be a single English word, a multi-word English phrase/idiom (like "face to face", "give up"), Devanagari Hindi, or Romanized Hinglish (like "koshish", "bharosa", "mehanati").
IMPORTANT TYPO AUTO-CORRECTION: Learners often misspell Hinglish or English words slightly (e.g., "mihanaati" -> intended Hinglish "mehanati" meaning "hardworking/diligent"; "bhrosha" -> "bharosa"; "airoplane" -> "airplane"). If "${query}" has a slight spelling typo, silently understand the intended word, set "correctedQuery" to the clean intended spelling (e.g., "mehanati" or "airplane"), and resolve its full English & Hindi meanings! If no typo, set "correctedQuery" to "".
Keep multi-word English phrases intact! Do NOT truncate "face to face" to "face".
Provide ALL distinct everyday meanings grouped by Part of Speech (just like Google Dictionary — e.g. Noun, Verb, Adjective), with BOTH clear English definition AND Hindi meaning for every sense, realistic spoken examples, up to 5 real Synonyms, up to 5 real Antonyms, exact American vs British spelling & pronunciation (both IPA and Hindi-script pronunciation guide!), and How-To-Use guidance.
IMPORTANT: If "${query}" is commonly confused in pronunciation with another word (for example, "root" = जड़/मूल कारण vs "route" = रास्ता/मार्ग), ALSO add a clear "Homophone Note" sense inside allMeanings showing the sound-alike word's meaning ("route — रास्ता / मार्ग") so the learner gets complete clarity!
Never leave "synonyms", "antonyms", or "hindiMeaning" empty.
Return ONLY valid JSON:
{
  "correctedQuery": "clean corrected Hinglish/English spelling if user had a typo, or empty string",
  "englishWord": "exact English word or full English phrase (never cut a phrase to 1 word)",
  "detectedInputType": "hindi" | "hinglish" | "english",
  "hindiMeaning": "all major Hindi meanings separated cleanly by commas",
  "usSpelling": "American English spelling (same if identical, e.g., color / schedule)",
  "ukSpelling": "British English spelling (same if identical, e.g., colour / schedule)",
  "usPhonetic": "American IPA pronunciation (e.g., /ˈskedʒ.uːl/ or /ˈkʌl.ɚ/)",
  "ukPhonetic": "British IPA pronunciation (e.g., /ˈʃedʒ.uːl/ or /ˈkʌl.ə/)",
  "usPronounceHi": "How Americans pronounce it written in Hindi (e.g., स्केजुअल / कलर)",
  "ukPronounceHi": "How Britishers pronounce it written in Hindi (e.g., शेड्यूल / कलअ)",
  "synonyms": ["synonym 1", "synonym 2", "synonym 3", "synonym 4"],
  "antonyms": ["antonym 1", "antonym 2", "antonym 3", "antonym 4"],
  "allMeanings": [
    {
      "partOfSpeech": "Noun | Verb | Adjective | Adverb | Phrase | Idiom",
      "senses": [
        {
          "definition": "Clear English meaning #1",
          "hindiDefinition": "सटीक हिंदी अर्थ #1",
          "example": "Realistic everyday English sentence using the word/phrase"
        }
      ]
    }
  ],
  "fallbackPos": "Noun | Verb | Adjective | Adverb | Phrase",
  "fallbackDef": "primary English definition",
  "fallbackExample": "1 realistic spoken English sentence",
  "howToUseEn": "1-2 clear sentences telling the learner exactly how and where to use this word/phrase in conversation",
  "howToUseHi": "${bilingual ? "1-2 simple Hinglish/Hindi sentences telling how to place this word/phrase naturally in a sentence" : "concise English usage tip"}"
}`;

  const groqKey = process.env.GROQ_API_KEY;
  if (groqKey) {
    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqKey}`,
        },
        signal: AbortSignal.timeout(9000),
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          response_format: { type: "json_object" },
          messages: [{ role: "user", content: prompt }],
        }),
      });
      if (res.ok) {
        const json = await res.json();
        const raw = json?.choices?.[0]?.message?.content;
        if (raw) return JSON.parse(raw);
      }
    } catch {
      // fall through
    }
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(9000),
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json" },
          }),
        }
      );
      if (res.ok) {
        const json = await res.json();
        const raw = json?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (raw) return JSON.parse(raw);
      }
    } catch {
      // fall through
    }
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as DictionaryRequest;
    const rawQuery = (body.query || "").trim();
    const bilingual = Boolean(body.bilingual);

    if (!rawQuery) {
      return NextResponse.json(
        { error: "Please enter a word in English, Hindi, or Hinglish." },
        { status: 400 }
      );
    }

    const lowerKey = rawQuery.toLowerCase();
    const localMapHit = HINGLISH_HINDI_MAP[lowerKey] || HINGLISH_HINDI_MAP[rawQuery];
    let englishWord = localMapHit ? localMapHit.en : rawQuery;
    let detectedInputType = detectInputType(rawQuery);
    let hindiMeaning = localMapHit?.hi || "";
    let howToUseEn = localMapHit?.howEn || "";
    let howToUseHi = localMapHit?.howHi || "";
    let fallbackPos = localMapHit?.posHint || "Vocabulary";
    let fallbackDef = "";
    let fallbackExample = "";
    let aiSynonyms: string[] = [];
    let aiAntonyms: string[] = [];
    let aiAllMeanings: AiMeaningGroup[] = [];
    let aiUsSpelling = "";
    let aiUkSpelling = "";
    let aiUsPhonetic = "";
    let aiUkPhonetic = "";
    let aiUsPronounceHi = "";
    let aiUkPronounceHi = "";
    let correctedQuery =
      lowerKey === "mihanaati" || lowerKey === "mehanti"
        ? "mehanati"
        : lowerKey === "airoplane"
        ? "airplane"
        : "";

    // Use AI to translate Hindi/Hinglish inputs cleanly + auto-fix typos + generate ALL meanings
    const aiMeta = await resolveWithAi(rawQuery, bilingual);
    if (aiMeta) {
      if (!localMapHit && aiMeta.englishWord) {
        englishWord = aiMeta.englishWord.trim().replace(/[^\w\s'-]/g, "") || rawQuery;
      }
      if (aiMeta.correctedQuery && aiMeta.correctedQuery.toLowerCase() !== lowerKey) {
        correctedQuery = aiMeta.correctedQuery.trim();
      }
      detectedInputType = aiMeta.detectedInputType || detectedInputType;
      hindiMeaning = aiMeta.hindiMeaning || hindiMeaning;
      howToUseEn = aiMeta.howToUseEn || howToUseEn;
      howToUseHi = aiMeta.howToUseHi || howToUseHi;
      fallbackPos = aiMeta.fallbackPos || fallbackPos;
      fallbackDef = aiMeta.fallbackDef || "";
      fallbackExample = aiMeta.fallbackExample || "";
      aiUsSpelling = aiMeta.usSpelling || "";
      aiUkSpelling = aiMeta.ukSpelling || "";
      aiUsPhonetic = aiMeta.usPhonetic || "";
      aiUkPhonetic = aiMeta.ukPhonetic || "";
      aiUsPronounceHi = aiMeta.usPronounceHi || "";
      aiUkPronounceHi = aiMeta.ukPronounceHi || "";
      if (Array.isArray(aiMeta.synonyms)) aiSynonyms = aiMeta.synonyms.filter(Boolean);
      if (Array.isArray(aiMeta.antonyms)) aiAntonyms = aiMeta.antonyms.filter(Boolean);
      if (Array.isArray(aiMeta.allMeanings)) aiAllMeanings = aiMeta.allMeanings;
    }

    // Fallback reverse translation if user entered Devanagari Hindi without AI response
    if (detectedInputType === "hindi" && /[\u0900-\u097F]/.test(englishWord)) {
      const translatedEn = await fetchFreeToEn(rawQuery);
      if (translatedEn) {
        englishWord = translatedEn.replace(/[^\w\s'-]/g, "").trim() || englishWord;
        if (!hindiMeaning) hindiMeaning = rawQuery;
      }
    }

    // Guarantee real Hindi meaning via Free Google Translate / MyMemory APIs for ANY A-Z word!
    if (!hindiMeaning || hindiMeaning.toLowerCase().includes("spoken vocabulary")) {
      const freeHi = await fetchFreeEnToHi(englishWord);
      if (freeHi) hindiMeaning = freeHi;
    }

    // Query Free Open-Source Dictionary API (https://api.dictionaryapi.dev) for single words / hyphenated entries
    let apiData: FreeApiEntry | null = null;
    try {
      const freeRes = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(
          englishWord.toLowerCase()
        )}`,
        { signal: AbortSignal.timeout(6000) }
      );
      if (freeRes.ok) {
        const json = await freeRes.json();
        if (Array.isArray(json) && json[0]) {
          apiData = json[0] as FreeApiEntry;
        }
      }
    } catch {
      // network unavailable or lookup timeout — fall through gracefully
    }

    const phonetic =
      apiData?.phonetic ||
      apiData?.phonetics?.find((p) => p.text)?.text ||
      `/${englishWord.toLowerCase()}/`;
    const usEntry = apiData?.phonetics?.find((p) => p.audio?.includes("-us"));
    const ukEntry = apiData?.phonetics?.find(
      (p) => p.audio?.includes("-uk") || p.audio?.includes("-gb")
    );
    const audioUrl = apiData?.phonetics?.find((p) => p.audio)?.audio || "";
    const spellingPair = computeUsUkSpelling(apiData?.word || englishWord);
    const usSpelling = aiUsSpelling || spellingPair.us;
    const ukSpelling = aiUkSpelling || spellingPair.uk;
    const usPhonetic = aiUsPhonetic || usEntry?.text || phonetic;
    const ukPhonetic = aiUkPhonetic || ukEntry?.text || phonetic;
    const usAudioUrl = usEntry?.audio || audioUrl;
    const ukAudioUrl = ukEntry?.audio || audioUrl;

    const rawMeanings = Array.isArray(apiData?.meanings) ? apiData.meanings : [];
    const apiSynonyms = new Set<string>(aiSynonyms);
    const apiAntonyms = new Set<string>(aiAntonyms);
    for (const m of rawMeanings) {
      (m.synonyms || []).forEach((s) => apiSynonyms.add(s));
      (m.antonyms || []).forEach((a) => apiAntonyms.add(a));
      for (const d of m.definitions || []) {
        (d.synonyms || []).forEach((s) => apiSynonyms.add(s));
        (d.antonyms || []).forEach((a) => apiAntonyms.add(a));
      }
    }

    // Supplement synonyms/antonyms from Free Open-Source Datamuse API if still sparse
    if (!englishWord.includes(" ") && (apiSynonyms.size < 2 || apiAntonyms.size < 2)) {
      try {
        const [synRes, antRes] = await Promise.all([
          apiSynonyms.size < 2
            ? fetch(`https://api.datamuse.com/words?rel_syn=${encodeURIComponent(englishWord.toLowerCase())}&max=5`, {
                signal: AbortSignal.timeout(4000),
              })
            : Promise.resolve(null),
          apiAntonyms.size < 2
            ? fetch(`https://api.datamuse.com/words?rel_ant=${encodeURIComponent(englishWord.toLowerCase())}&max=5`, {
                signal: AbortSignal.timeout(4000),
              })
            : Promise.resolve(null),
        ]);
        if (synRes?.ok) {
          const synJson = (await synRes.json()) as { word?: string }[];
          synJson.forEach((item) => item.word && apiSynonyms.add(item.word));
        }
        if (antRes?.ok) {
          const antJson = (await antRes.json()) as { word?: string }[];
          antJson.forEach((item) => item.word && apiAntonyms.add(item.word));
        }
      } catch {
        // ignore Datamuse timeout
      }
    }

    const meanings =
      aiAllMeanings.length > 0
        ? aiAllMeanings.slice(0, 4).map((m) => ({
            partOfSpeech: m.partOfSpeech || fallbackPos,
            definitions: (m.senses || []).slice(0, 3).map((s) => ({
              definition: s.definition || fallbackDef || "Everyday spoken English meaning.",
              hindiDefinition: s.hindiDefinition || "",
              example:
                s.example ||
                fallbackExample ||
                `I used "${englishWord}" naturally in conversation today.`,
            })),
          }))
        : rawMeanings.length > 0
        ? rawMeanings.slice(0, 4).map((m) => ({
            partOfSpeech: m.partOfSpeech
              ? m.partOfSpeech.charAt(0).toUpperCase() + m.partOfSpeech.slice(1)
              : fallbackPos,
            definitions: (m.definitions || []).slice(0, 3).map((d) => ({
              definition: d.definition || fallbackDef || "Everyday spoken English word.",
              hindiDefinition: "",
              example:
                d.example ||
                fallbackExample ||
                `I used "${englishWord}" in a clear English sentence today.`,
            })),
          }))
        : [
            {
              partOfSpeech: fallbackPos,
              definitions: [
                {
                  definition:
                    fallbackDef ||
                    `Common English expression meaning "${hindiMeaning || englishWord}".`,
                  hindiDefinition: hindiMeaning || "",
                  example:
                    fallbackExample ||
                    `Please try using "${englishWord}" smoothly inside a short sentence today.`,
                },
              ],
            },
          ];

    const synonyms = Array.from(apiSynonyms).slice(0, 6);
    const antonyms = Array.from(apiAntonyms).slice(0, 6);

    const allPartsOfSpeech = Array.from(
      new Set(meanings.map((m) => m.partOfSpeech).filter(Boolean))
    );

    if (!howToUseEn) {
      const mainPos = allPartsOfSpeech[0] || "word";
      howToUseEn = `Use "${englishWord}" as a ${mainPos} inside natural Subject + Verb + Object sentences. Say the example sentence aloud twice to lock in rhythm.`;
    }
    if (!howToUseHi) {
      howToUseHi = `"${englishWord}" (${allPartsOfSpeech.join(" / ")}) को छोटे दैनिक वाक्यों में बोलकर अभ्यास करें और नीचे दिए गए उदाहरण को दोहराएं।`;
    }

    const cleanWord = apiData?.word || englishWord;
    const googleBundle = await fetchGoogleBilingualBundle(cleanWord);
    const resolvedHindi =
      hindiMeaning ||
      googleBundle.primaryHi ||
      (await fetchFreeEnToHi(cleanWord)) ||
      cleanWord;
    const wordForms = buildWordForms(cleanWord);

    return NextResponse.json({
      source: apiData
        ? "Free Open-Source Dictionary API (dictionaryapi.dev)"
        : "Built-in + AI Spoken Dictionary",
      detectedInputType,
      originalQuery: rawQuery,
      correctedQuery,
      entry: {
        word: cleanWord,
        phonetic,
        audioUrl,
        usSpelling,
        ukSpelling,
        usPhonetic,
        ukPhonetic,
        usPronounceHi: aiUsPronounceHi,
        ukPronounceHi: aiUkPronounceHi,
        usAudioUrl,
        ukAudioUrl,
        allPartsOfSpeech,
        hindiMeaning: resolvedHindi,
        hindiTranslit: googleBundle.translit,
        wordForms,
        translations: googleBundle.translations,
        synonyms,
        antonyms,
        howToUseEn,
        howToUseHi,
        meanings,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Dictionary lookup failed. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const suggest = (searchParams.get("suggest") || "").trim().toLowerCase();
  const browse = (searchParams.get("browse") || "").trim().toLowerCase();

  const localWords = [
    ...DICTIONARY_ENTRIES.map((d) => d.word),
    ...Object.keys(HINGLISH_HINDI_MAP).filter((k) => /^[a-z-]+$/i.test(k)),
    "apple",
    "airplane",
    "almost",
    "ability",
    "achieve",
    "active",
    "advice",
    "answer",
  ];

  if (suggest) {
    const localHits = Array.from(
      new Set(localWords.filter((w) => w.toLowerCase().startsWith(suggest)))
    ).slice(0, 6);
    try {
      const res = await fetch(
        `https://api.datamuse.com/sug?s=${encodeURIComponent(suggest)}&max=10`,
        { signal: AbortSignal.timeout(3500) }
      );
      if (res.ok) {
        const json = (await res.json()) as { word?: string }[];
        const remote = json.map((i) => i.word || "").filter(Boolean);
        const merged = Array.from(new Set([...localHits, ...remote])).slice(0, 12);
        return NextResponse.json({ words: merged });
      }
    } catch {
      // fall back to localHits
    }
    return NextResponse.json({ words: localHits });
  }

  const prefix = browse || "a";
  const localBrowse = Array.from(
    new Set(localWords.filter((w) => w.toLowerCase().startsWith(prefix)))
  );
  try {
    const res = await fetch(
      `https://api.datamuse.com/words?sp=${encodeURIComponent(prefix)}*&max=1000`,
      { signal: AbortSignal.timeout(5500) }
    );
    if (res.ok) {
      const json = (await res.json()) as { word?: string }[];
      const remote = json
        .map((i) => (i.word || "").toLowerCase())
        .filter((w) => /^[a-z][a-z-]*$/i.test(w));
      const merged = Array.from(
        new Set([...localBrowse.map((w) => w.toLowerCase()), ...remote])
      ).sort((a, b) => a.localeCompare(b));
      return NextResponse.json({ words: merged });
    }
  } catch {
    // fall back to localBrowse
  }
  return NextResponse.json({
    words: localBrowse.map((w) => w.toLowerCase()).sort((a, b) => a.localeCompare(b)),
  });
}
