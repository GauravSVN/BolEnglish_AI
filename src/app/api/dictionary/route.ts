import { NextRequest, NextResponse } from "next/server";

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
}

interface FreeApiMeaning {
  partOfSpeech?: string;
  definitions?: FreeApiDefinition[];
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
};

function detectInputType(text: string): "hindi" | "hinglish" | "english" {
  if (/[\u0900-\u097F]/.test(text)) return "hindi";
  const lower = text.toLowerCase().trim();
  if (HINGLISH_HINDI_MAP[lower]) return "hinglish";
  return "english";
}

async function resolveWithAi(
  query: string,
  bilingual: boolean
): Promise<{
  englishWord: string;
  detectedInputType: "hindi" | "hinglish" | "english";
  hindiMeaning: string;
  howToUseEn: string;
  howToUseHi: string;
  fallbackPos: string;
  fallbackDef: string;
  fallbackExample: string;
} | null> {
  const prompt = `A learner typed this search query into a Spoken English Dictionary: "${query}".
It could be in pure English, Devanagari Hindi, or Romanized Hinglish (like "koshish", "bharosa", "tareef", "chinta", "udhaar").
Identify the SINGLE best clean English base word (1 word preferred so an English dictionary API can look it up cleanly), explain its Hindi meaning cleanly, identify its main Part of Speech, and explain clearly HOW TO USE it in everyday spoken English.
Return ONLY valid JSON:
{
  "englishWord": "single English base word",
  "detectedInputType": "hindi" | "hinglish" | "english",
  "hindiMeaning": "clear Hindi meaning",
  "fallbackPos": "Noun | Verb | Adjective | Adverb | Pronoun | Preposition | Conjunction",
  "fallbackDef": "clear 1-sentence English definition",
  "fallbackExample": "1 realistic spoken English sentence",
  "howToUseEn": "1-2 clear sentences telling the learner exactly how and where to use this word in conversation",
  "howToUseHi": "${bilingual ? "1-2 simple Hinglish/Hindi sentences telling how to place this word naturally in a sentence" : "concise English usage tip"}"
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
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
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

    // Use AI to translate Hindi/Hinglish inputs cleanly + generate rich Hindi meaning & How-To-Use guidance
    const aiMeta = await resolveWithAi(rawQuery, bilingual);
    if (aiMeta) {
      if (!localMapHit && aiMeta.englishWord) {
        englishWord = aiMeta.englishWord.trim().split(/\s+/)[0].replace(/[^\w-]/g, "") || rawQuery;
      }
      detectedInputType = aiMeta.detectedInputType || detectedInputType;
      hindiMeaning = aiMeta.hindiMeaning || hindiMeaning;
      howToUseEn = aiMeta.howToUseEn || howToUseEn;
      howToUseHi = aiMeta.howToUseHi || howToUseHi;
      fallbackPos = aiMeta.fallbackPos || fallbackPos;
      fallbackDef = aiMeta.fallbackDef || "";
      fallbackExample = aiMeta.fallbackExample || "";
    }

    // Query Free Open-Source Dictionary API (https://api.dictionaryapi.dev)
    let apiData: FreeApiEntry | null = null;
    try {
      const freeRes = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(
          englishWord.toLowerCase()
        )}`,
        { signal: AbortSignal.timeout(7000) }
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
    const audioUrl = apiData?.phonetics?.find((p) => p.audio)?.audio || "";

    const rawMeanings = Array.isArray(apiData?.meanings) ? apiData.meanings : [];
    const meanings =
      rawMeanings.length > 0
        ? rawMeanings.slice(0, 4).map((m) => ({
            partOfSpeech: m.partOfSpeech
              ? m.partOfSpeech.charAt(0).toUpperCase() + m.partOfSpeech.slice(1)
              : fallbackPos,
            definitions: (m.definitions || []).slice(0, 2).map((d) => ({
              definition: d.definition || fallbackDef || "Everyday spoken English word.",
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
                    `Common English word meaning "${hindiMeaning || englishWord}".`,
                  example:
                    fallbackExample ||
                    `Please try using "${englishWord}" smoothly inside a short sentence today.`,
                },
              ],
            },
          ];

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

    return NextResponse.json({
      source: apiData
        ? "Free Open-Source Dictionary API (dictionaryapi.dev)"
        : "Built-in + AI Spoken Dictionary",
      detectedInputType,
      originalQuery: rawQuery,
      entry: {
        word: apiData?.word || englishWord,
        phonetic,
        audioUrl,
        allPartsOfSpeech,
        hindiMeaning: hindiMeaning || `${englishWord} (Spoken Vocabulary)`,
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
