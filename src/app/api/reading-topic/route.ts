import { NextRequest, NextResponse } from "next/server";
import { LearningLevel } from "@/types/learning";

interface ReqBody {
  topic: string;
  level?: LearningLevel;
}

function buildFallbackReading(topic: string, level: LearningLevel) {
  const clean = topic.trim();
  const lower = clean.toLowerCase();
  const isHorror = /horror|ghost|scary|mystery|haunted/.test(lower);
  const isSpiritual = /spirit|gita|meditat|peace|karma|soul|mindful/.test(lower);

  const category = isHorror
    ? "Horror & Mystery"
    : isSpiritual
    ? "Spiritual"
    : "Novels & Fiction";

  const paragraphs = isHorror
    ? [
        {
          en: `On a quiet winter evening, Maya arrived at her grandmother's old stone mansion at the edge of the pine forest. The caretaker handed her a heavy brass key and warned her never to open the attic door after sunset.`,
          hi: `एक शांत सर्द शाम को, माया देवदार के जंगल के किनारे अपनी दादी के पुराने पत्थर के बंगले में पहुँची। केयरटेकर ने उसे एक भारी पीतल की चाबी दी और सूर्यास्त के बाद अटारी का दरवाज़ा न खोलने की चेतावनी दी।`,
        },
        {
          en: `Around eleven o'clock, soft footsteps echoed above the wooden ceiling, followed by the faint sound of an old music box. Gathering her courage, Maya climbed the stairs with a lantern and discovered a dusty trunk filled with family letters—and a window left slightly open to the howling wind.`,
          hi: `रात करीब ग्यारह बजे, लकड़ी की छत के ऊपर धीमे कदमों की आवाज़ गूँजी और एक पुराने म्यूज़िक बॉक्स की हल्की धुन सुनाई दी। हिम्मत जुटाकर माया लालटेन लेकर सीढ़ियाँ चढ़ी और उसे परिवार के पत्रों से भरा एक धूल भरा संदूक मिला—और तेज़ हवा में थोड़ी खुली हुई खिड़की।`,
        },
      ]
    : isSpiritual
    ? [
        {
          en: `In moments of confusion, spiritual wisdom invites us to pause and observe our thoughts without judgment. Just as clouds pass across an open sky, temporary worries come and go while our inner awareness remains calm and steady.`,
          hi: `भ्रम के क्षणों में, आध्यात्मिक ज्ञान हमें रुकने और बिना किसी निर्णय के अपने विचारों को देखने की प्रेरणा देता है। जैसे खुले आकाश में बादल आते-जाते हैं, वैसे ही अस्थायी चिंताएँ भी आती-जाती हैं जबकि हमारी भीतरी जागरूकता शांत और स्थिर रहती है।`,
        },
        {
          en: `Practicing gratitude every morning and doing our duty with sincerity frees the mind from unnecessary fear. When we focus on giving our best effort rather than stressing over outcomes, peace naturally follows.`,
          hi: `हर सुबह कृतज्ञता का अभ्यास करने और सच्ची निष्ठा से अपना कर्तव्य निभाने से मन अनावश्यक डर से मुक्त होता है। जब हम परिणाम की चिंता के बजाय अपना सर्वश्रेष्ठ प्रयास करने पर ध्यान देते हैं, तो शांति अपने आप आती है।`,
        },
      ]
    : [
        {
          en: `Reading deeply about ${clean} opens a window into new ideas, expressive vocabulary, and natural sentence rhythm. When you read two or three rich paragraphs aloud every day, your tongue and mind begin thinking directly in English.`,
          hi: `${clean} के बारे में गहराई से पढ़ना नए विचारों, प्रभावशाली शब्दावली और स्वाभाविक वाक्य लय का द्वार खोलता है। जब आप रोज़ दो-तीन पैराग्राफ ज़ोर से पढ़ते हैं, तो आपका दिमाग सीधे अंग्रेज़ी में सोचने लगता है।`,
        },
        {
          en: `Notice how strong writers connect ideas using clear transitions such as 'meanwhile', 'as a result', and 'most importantly'. Bookmark where you pause, review the key words below, and read the passage once more at steady speed.`,
          hi: `ध्यान दें कि अच्छे लेखक 'meanwhile', 'as a result' और 'most importantly' जैसे शब्दों से विचारों को कैसे जोड़ते हैं। जहाँ आप रुकें वहाँ बुकमार्क लगाएँ, मुख्य शब्द दोहराएं और एक बार फिर शांत गति से पढ़ें।`,
        },
      ];

  const q = encodeURIComponent(`${clean} english reading story`);
  return {
    id: `airead-${Date.now()}`,
    category,
    level,
    title: `AI Reading: ${clean}`,
    hindiTitle: `AI रीडिंग विषय: ${clean}`,
    readMinutes: 3,
    paragraphs,
    keyWords: [
      { word: "Courage", meaningHi: "साहस / हिम्मत", usage: "She gathered her courage and spoke clearly." },
      { word: "Perspective", meaningHi: "दृष्टिकोण / नज़रिया", usage: "Reading gives us a broader perspective." },
      { word: "Sincerity", meaningHi: "सच्ची निष्ठा / ईमानदारी", usage: "Work with sincerity and patience." },
    ],
    relatedLinks: [
      { label: `YouTube: ${clean} Stories`, url: `https://www.youtube.com/results?search_query=${q}` },
      { label: `Wikipedia: ${clean}`, url: `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(clean)}` },
    ],
    checkQuestion: {
      question: `What is the main habit recommended while reading about "${clean}"?`,
      options: [
        "Read aloud, learn key words, and bookmark where you pause",
        "Skip difficult words without checking meanings",
        "Read as fast as possible without understanding",
      ],
      correctIndex: 0,
      explanationHi: "ज़ोर से पढ़ना, मुख्य शब्द सीखना और बुकमार्क लगाना आपकी रीडिंग को तेज़ी से सुधारता है।",
    },
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ReqBody;
    const topic = (body.topic || "").trim();
    const level: LearningLevel = body.level || "intermediate";
    if (!topic) {
      return NextResponse.json({ error: "Topic is required." }, { status: 400 });
    }

    const fallback = buildFallbackReading(topic, level);
    const groqKey = process.env.GROQ_API_KEY;
    if (groqKey) {
      try {
        const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${groqKey}`,
          },
          signal: AbortSignal.timeout(12000),
          body: JSON.stringify({
            model: "openai/gpt-oss-20b",
            response_format: { type: "json_object" },
            messages: [
              {
                role: "system",
                content: `Create a multi-paragraph English reading passage (3 rich paragraphs) on the user's requested topic for a ${level} learner, with natural Hindi translations, 3 key vocabulary words, and 1 comprehension quiz.
Respond ONLY with valid JSON:
{
  "title": "Engaging title",
  "hindiTitle": "Hindi title",
  "paragraphs": [
    { "en": "Rich English paragraph (2-3 sentences)", "hi": "Natural Hindi translation" }
  ],
  "keyWords": [
    { "word": "Word", "meaningHi": "Hindi meaning", "usage": "Short example sentence" }
  ],
  "checkQuestion": {
    "question": "Question about the passage",
    "options": ["Option A", "Option B", "Option C"],
    "correctIndex": 0,
    "explanationHi": "Short Hindi explanation"
  }
}`,
              },
              { role: "user", content: `Topic: ${topic}` },
            ],
          }),
        });
        if (res.ok) {
          const data = await res.json();
          const parsed = JSON.parse(data.choices?.[0]?.message?.content || "{}");
          if (Array.isArray(parsed.paragraphs) && parsed.paragraphs.length >= 2) {
            return NextResponse.json({
              article: {
                ...fallback,
                title: parsed.title || fallback.title,
                hindiTitle: parsed.hindiTitle || fallback.hindiTitle,
                paragraphs: parsed.paragraphs,
                keyWords: Array.isArray(parsed.keyWords) && parsed.keyWords.length > 0 ? parsed.keyWords : fallback.keyWords,
                checkQuestion: parsed.checkQuestion || fallback.checkQuestion,
              },
            });
          }
        }
      } catch {
        // fall through to built-in
      }
    }
    return NextResponse.json({ article: fallback });
  } catch {
    return NextResponse.json({ error: "Failed to generate reading topic." }, { status: 500 });
  }
}
