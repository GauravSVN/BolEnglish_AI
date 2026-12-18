import { NextRequest, NextResponse } from "next/server";
import { LearningLevel } from "@/types/learning";

interface ListeningTopicReq {
  topic: string;
  level?: LearningLevel;
}

function buildFallbackTrack(topic: string, level: LearningLevel) {
  const clean = topic.trim();
  const lower = clean.toLowerCase();
  const isHorror = /horror|ghost|bhoot|scary|mystery|haunted|dark/.test(lower);
  const isSpiritual = /spirit|gita|meditat|peace|karma|soul|mindful|zen|god/.test(lower);
  const isNovel = /novel|story|fiction|adventure|book|tale/.test(lower);

  const lines = isHorror
    ? [
        { en: `It was past midnight when Aarav stepped off the last train at the silent hillside station.`, hi: `आधी रात बीत चुकी थी जब आरव सुनसान पहाड़ी स्टेशन पर आखिरी ट्रेन से उतरा।` },
        { en: `A thick white fog covered the empty platform, and the old station clock had stopped at twelve.`, hi: `खाली प्लेटफॉर्म पर घना सफ़ेद कोहरा छाया था, और स्टेशन की पुरानी घड़ी बारह पर रुकी हुई थी।` },
        { en: `He pulled his coat tighter and walked toward the narrow forest path leading to his uncle's cottage.`, hi: `उसने अपना कोट कसकर पकड़ा और अपने चाचा के कॉटेज की ओर जाने वाले संकरे जंगल के रास्ते पर चल पड़ा।` },
        { en: `Suddenly, dry leaves crunched behind him, even though the wind had completely died down.`, hi: `अचानक उसके पीछे सूखे पत्तों के चरमराने की आवाज़ आई, जबकि हवा बिल्कुल थम चुकी थी।` },
        { en: `When he turned around with his flashlight, the beam revealed nothing except tall pine shadows.`, hi: `जब उसने टॉर्च जलाकर पीछे मुड़कर देखा, तो रोशनी में लंबे देवदार के पेड़ों की परछाइयों के सिवा कुछ नहीं दिखा।` },
        { en: `He quickened his pace, yet every few steps, a soft whisper seemed to call his name from the trees.`, hi: `उसने अपने कदम तेज़ किए, फिर भी हर कुछ कदम पर पेड़ों के बीच से कोई धीमी आवाज़ उसका नाम पुकारती लगी।` },
        { en: `At last, the warm yellow lantern of the cottage appeared through the mist like a lighthouse.`, hi: `आखिरकार धुंध के बीच कॉटेज की गर्म पीली लालटेन किसी प्रकाशस्तंभ की तरह दिखाई दी।` },
        { en: `His uncle opened the wooden door at once and looked relieved to see him safe inside.`, hi: `उसके चाचा ने तुरंत लकड़ी का दरवाज़ा खोला और उसे सुरक्षित अंदर देखकर राहत की साँस ली।` },
        { en: `They sat by the fireplace with hot tea while the strange wind tapped gently against the windowpane.`, hi: `वे गर्म चाय लेकर अंगीठी के पास बैठ गए, जबकि अजीब हवा धीरे-धीरे खिड़की के शीशे पर दस्तक दे रही थी।` },
        { en: `That night, Aarav learned that courage is not the absence of fear, but walking forward despite it.`, hi: `उस रात आरव ने सीखा कि साहस डर का न होना नहीं, बल्कि डर के बावजूद आगे बढ़ते रहना है।` },
      ]
    : isSpiritual
    ? [
        { en: `In our fast-moving digital world, the mind rarely gets five quiet minutes to simply breathe.`, hi: `हमारी तेज़ रफ़्तार डिजिटल दुनिया में मन को चैन से साँस लेने के लिए पाँच शांत मिनट भी मुश्किल से मिलते हैं।` },
        { en: `Spiritual wisdom reminds us that true peace is never found outside; it grows quietly within us.`, hi: `आध्यात्मिक ज्ञान हमें याद दिलाता है कि सच्ची शांति कभी बाहर नहीं मिलती; वह हमारे भीतर चुपचाप पनपती है।` },
        { en: `When we wake up with gratitude for small blessings, our entire perspective begins to shift.`, hi: `जब हम छोटी-छोटी नेमतों के लिए कृतज्ञता के साथ उठते हैं, तो हमारा पूरा नज़रिया बदलने लगता है।` },
        { en: `Instead of worrying about results we cannot control, we can focus wholeheartedly on our present action.`, hi: `जिन परिणामों पर हमारा बस नहीं है उनकी चिंता करने के बजाय, हम पूरे मन से अपने वर्तमान कर्म पर ध्यान दे सकते हैं।` },
        { en: `Just as muddy water becomes clear when left still, a restless mind settles through daily silence.`, hi: `जैसे शांत छोड़ देने पर गंदा पानी साफ़ हो जाता है, वैसे ही रोज़ के मौन से बेचैन मन शांत हो जाता है।` },
        { en: `Kindness toward others and patience with ourselves are the two wings of inner strength.`, hi: `दूसरों के प्रति दया और खुद के प्रति धैर्य — यही आंतरिक शक्ति के दो पंख हैं।` },
        { en: `When anger rises, pausing for three deep breaths turns a reaction into a wise response.`, hi: `जब क्रोध उठे, तो तीन गहरी साँसें लेने से आवेश एक समझदारी भरे जवाब में बदल जाता है।` },
        { en: `Every difficult situation carries a hidden lesson designed to make our character steadier.`, hi: `हर कठिन परिस्थिति में एक छिपा हुआ पाठ होता है जो हमारे चरित्र को और स्थिर बनाता है।` },
        { en: `Carry stillness inside your heart even while working energetically in the outside world.`, hi: `बाहरी दुनिया में पूरी ऊर्जा से काम करते हुए भी अपने हृदय में शांति बनाए रखें।` },
      ]
    : isNovel
    ? [
        { en: `Every great novel begins with an ordinary day that quietly changes a character's destiny forever.`, hi: `हर महान उपन्यास एक साधारण दिन से शुरू होता है जो चुपचाप किसी किरदार की किस्मत हमेशा के लिए बदल देता है।` },
        { en: `In the coastal town of Veridia, young Elena spent her afternoons repairing old clocks in her grandfather's shop.`, hi: `वेरीडिया के तटीय शहर में, युवा एलेना अपनी दोपहरें अपने दादा की दुकान में पुरानी घड़ियाँ ठीक करते हुए बिताती थी।` },
        { en: `One rainy Tuesday, a traveler left a brass pocket watch with a tiny map engraved inside its lid.`, hi: `एक बरसाती मंगलवार को, एक यात्री एक पीतल की जेब घड़ी छोड़ गया जिसके ढक्कन के अंदर एक छोटा नक्शा खुदा था।` },
        { en: `Elena realized that the watch ticked backward whenever she held it near the northern window.`, hi: `एलेना ने महसूस किया कि जब भी वह घड़ी को उत्तरी खिड़की के पास रखती थी, वह उल्टी चलने लगती थी।` },
        { en: `Driven by curiosity, she packed a small notebook, a lantern, and set out toward the old lighthouse.`, hi: `जिज्ञासा से प्रेरित होकर, उसने एक छोटी नोटबुक और लालटेन पैक की और पुराने लाइटहाउस की ओर निकल पड़ी।` },
        { en: `Along the rocky shore, she met a fisherman who remembered seeing that same emblem thirty years ago.`, hi: `पथरीले किनारे पर उसे एक मछुआरा मिला जिसे तीस साल पहले वही निशान देखने की याद थी।` },
        { en: `Step by step, every clue taught Elena to trust her observations and speak with quiet determination.`, hi: `कदम दर कदम, हर सुराग ने एलेना को अपने अवलोकन पर भरोसा करना और शांत दृढ़ता से बोलना सिखाया।` },
        { en: `By sunrise, she discovered that the real treasure was not gold, but the courage she found within herself.`, hi: `सूर्योदय तक उसने जाना कि असली खज़ाना सोना नहीं, बल्कि वह साहस था जो उसने अपने भीतर पाया।` },
      ]
    : [
        { en: `Welcome to today's extended listening session on ${clean}.`, hi: `${clean} पर आज के विस्तृत सुनने के अभ्यास सत्र में आपका स्वागत है।` },
        { en: `Listening to long, natural English passages trains your brain to understand full ideas instead of isolated words.`, hi: `लंबे और स्वाभाविक अंग्रेज़ी गद्यांश सुनने से आपका दिमाग अलग-अलग शब्दों के बजाय पूरे विचार को समझना सीखता है।` },
        { en: `When exploring ${clean}, notice how speakers connect thoughts smoothly using words like however, therefore, and for example.`, hi: `${clean} को समझते समय ध्यान दें कि वक्ता however, therefore और for example जैसे शब्दों से विचारों को कैसे जोड़ते हैं।` },
        { en: `At first, you do not need to catch every single syllable; focus on the main story and emotion.`, hi: `शुरुआत में हर एक अक्षर पकड़ना ज़रूरी नहीं है; मुख्य कहानी और भाव पर ध्यान दें।` },
        { en: `Listening once at normal speed and a second time at 0.75x speed strengthens your ear dramatically.`, hi: `एक बार सामान्य गति से और दूसरी बार 0.75x धीमी गति से सुनने से आपकी सुनने की क्षमता तेज़ी से बढ़ती है।` },
        { en: `Try pausing after every two sentences and repeating the key phrase aloud in your own voice.`, hi: `हर दो वाक्यों के बाद रुककर मुख्य वाक्यांश को अपनी आवाज़ में ज़ोर से दोहराने का प्रयास करें।` },
        { en: `Consistent daily listening to topics you genuinely enjoy—like ${clean}—keeps motivation effortless.`, hi: `अपने पसंदीदा विषयों—जैसे ${clean}—को रोज़ सुनने से सीखने का उत्साह अपने आप बना रहता है।` },
        { en: `Bookmark your place whenever you pause, and return tomorrow to build unstoppable English fluency.`, hi: `जब भी आप रुकें तो बुकमार्क लगाएँ और कल वहीं से आगे बढ़कर अजेय अंग्रेज़ी प्रवाह बनाएं।` },
      ];

  const q = encodeURIComponent(`${clean} english listening practice`);
  return {
    id: `ai-${Date.now()}`,
    category: isSpiritual ? "spiritual" : isHorror || isNovel ? "stories-novels" : "motivational",
    level,
    title: `AI Custom Listening: ${clean}`,
    hindiTitle: `AI कस्टम विषय: ${clean}`,
    durationLabel: "3:00 min",
    speaker: "AI Story & Speech Coach",
    accent: "en-US" as const,
    summaryEn: `Extended ${lines.length}-line listening session generated for "${clean}" with YouTube & reading links.`,
    summaryHi: `"${clean}" विषय पर लंबा स्पोकन इंग्लिश सत्र, हिंदी अर्थ और YouTube/ऑनलाइन लिंक्स के साथ।`,
    videoTopicQuery: `${clean} english audiobook or speech`,
    relatedLinks: [
      {
        label: `YouTube: ${clean} Videos`,
        url: `https://www.youtube.com/results?search_query=${q}`,
      },
      {
        label: `YouTube: ${clean} Audiobook / Story`,
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${clean} english audiobook with subtitles`)}`,
      },
      {
        label: `Read More Articles on ${clean}`,
        url: `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(clean)}`,
      },
    ],
    lines,
    quiz: [
      {
        id: `aiq-${Date.now()}-1`,
        question: `What is the best way to practice this "${clean}" listening track?`,
        options: [
          "Listen once, then repeat aloud and bookmark where you pause",
          "Skip listening and only memorize spellings",
          "Never use 0.75x slow speed",
        ],
        correctIndex: 0,
        explanationHi: "पहले ध्यान से सुनें, मुख्य वाक्य दोहराएं और जहाँ रुकें वहाँ बुकमार्क लगाएँ।",
      },
    ],
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ListeningTopicReq;
    const topic = (body.topic || "").trim();
    const level: LearningLevel = body.level || "intermediate";
    if (!topic) {
      return NextResponse.json({ error: "Topic is required." }, { status: 400 });
    }

    const fallback = buildFallbackTrack(topic, level);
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
                content: `Create a LONG-FORM English listening script (10 to 12 rich sentences) on the user's requested topic for a ${level} learner, with natural Hindi translations.
Respond ONLY with valid JSON:
{
  "title": "Engaging English title",
  "hindiTitle": "Hindi title",
  "summaryEn": "1 sentence English summary",
  "summaryHi": "1 sentence Hindi summary",
  "lines": [
    { "en": "Clear spoken English sentence", "hi": "Natural Hindi translation" }
  ],
  "quiz": [
    {
      "id": "q1",
      "question": "Comprehension question based on the script",
      "options": ["Option A", "Option B", "Option C"],
      "correctIndex": 0,
      "explanationHi": "Short Hindi explanation"
    }
  ]
}`,
              },
              { role: "user", content: `Topic: ${topic}` },
            ],
          }),
        });
        if (res.ok) {
          const data = await res.json();
          const parsed = JSON.parse(data.choices?.[0]?.message?.content || "{}");
          if (Array.isArray(parsed.lines) && parsed.lines.length >= 5) {
            return NextResponse.json({
              track: {
                ...fallback,
                title: parsed.title || fallback.title,
                hindiTitle: parsed.hindiTitle || fallback.hindiTitle,
                summaryEn: parsed.summaryEn || fallback.summaryEn,
                summaryHi: parsed.summaryHi || fallback.summaryHi,
                lines: parsed.lines,
                quiz: Array.isArray(parsed.quiz) && parsed.quiz.length > 0 ? parsed.quiz : fallback.quiz,
              },
            });
          }
        }
      } catch {
        // fall through to built-in long-form track
      }
    }

    return NextResponse.json({ track: fallback });
  } catch {
    return NextResponse.json(
      { error: "Unable to generate listening topic right now." },
      { status: 500 }
    );
  }
}
