import { PdfTopicEntry } from "@/types/learning";

export const PDF_TOPICS_PART1: PdfTopicEntry[] = [
  {
    "id": "topic-1",
    "lessonNumber": 1,
    "module": "foundations",
    "level": "beginner",
    "title": "Before we start",
    "hindiTitle": "शुरुआत से पहले (अक्षर, अभिवादन, शिष्टाचार, समय, संख्याएँ, दिन-महीने)",
    "coreRuleEn": "Master English & Hindi alphabet sounds, daily greetings, polite manners (Please, Excuse me, Sorry), telling time ('quarter past', 'half past', 'ten to'), numerals, punctuation marks, 7 days & 12 months.",
    "coreRuleHi": "अंग्रेज़ी व हिंदी वर्णमाला, अभिवादन, शिष्टाचार वाले शब्द, घड़ी का समय बताना, गिनती (1st/2nd/One-third), विराम चिह्न, सप्ताह के दिन और साल के 12 महीने सीखें।",
    "formula": "It is + [minutes + past/to] + [hour]  |  e.g., It is quarter past eight (8:15)",
    "widgetType": "clock",
    "examples": [
      {
        "en": "Good morning! Could you please tell me the time?",
        "hi": "सुप्रभात! क्या आप कृपया मुझे समय बता सकते हैं?",
        "note": "Use 'Good morning' until 12:00 PM."
      },
      {
        "en": "It is quarter past seven in the morning.",
        "hi": "सुबह के सवा सात बजे हैं।",
        "note": "15 minutes past = quarter past"
      },
      {
        "en": "Excuse me, it is ten to five. I must leave now.",
        "hi": "माफ़ कीजिए, पाँच बजने में दस मिनट बाकी हैं। मुझे अब निकलना होगा।",
        "note": "Remaining minutes = minutes + to + next hour"
      }
    ],
    "quickCheck": {
      "question": "How do you naturally say '7:45' in spoken English?",
      "options": [
        "It is forty-five to seven.",
        "It is quarter to eight.",
        "It is quarter past eight."
      ],
      "correctIndex": 1,
      "explanation": "7:45 means 15 minutes remaining to 8:00 -> 'It is quarter to eight.'"
    }
  },
  {
    "id": "topic-2",
    "lessonNumber": 2,
    "module": "foundations",
    "level": "beginner",
    "title": "Few Basics of English",
    "hindiTitle": "अंग्रेज़ी के कुछ मूल नियम (वाक्य, कर्ता, 1st/2nd/3rd Person, This/That, 's)",
    "coreRuleEn": "Understand sentence types (Assertive, Interrogative, Imperative, Exclamatory), parts of a sentence, subject types, 1st/2nd/3rd Person Singular-Plural, This/That/These/Those, Living vs Non-Living, and Apostrophe 's.",
    "coreRuleHi": "वाक्य के प्रकार, कर्ता-क्रिया-कर्म, 1st/2nd/3rd Person एकवचन-बहुवचन, This/That/These/Those, सजीव-निर्जीव का अंतर और Apostrophe 's (का/की/के) का सही उपयोग सीखें।",
    "formula": "Subject (1st/2nd/3rd Person) + Verb + Object | Apostrophe 's = possession (Rahul's pen)",
    "widgetType": "none",
    "examples": [
      {
        "en": "These books on the table belong to Rahul's sister.",
        "hi": "मेज़ पर रखी ये किताबें राहुल की बहन की हैं।",
        "note": "These = plural near objects; Rahul's = possession."
      },
      {
        "en": "Does she speak English fluently? (Interrogative)",
        "hi": "क्या वह धाराप्रवाह अंग्रेज़ी बोलती है?"
      },
      {
        "en": "What a wonderful idea! (Exclamatory)",
        "hi": "कितना शानदार विचार है!"
      }
    ],
    "quickCheck": {
      "question": "Pick the sentence with correct Apostrophe ('s) usage for living possession:",
      "options": [
        "The table's leg is broken.",
        "Rohan's laptop is on the desk.",
        "The house's roof is red."
      ],
      "correctIndex": 1,
      "explanation": "Apostrophe 's is standard for living beings ('Rohan's laptop'); use 'of' for non-living things ('the leg of the table')."
    }
  },
  {
    "id": "topic-3",
    "lessonNumber": 3,
    "module": "foundations",
    "level": "beginner",
    "title": "Pronunciation",
    "hindiTitle": "उच्चारण के नियम (A, E, I, O, U और स/श, ज/ज़, TH, -tion, C, G)",
    "coreRuleEn": "Master vowel sounds (A, E, I, O, U) and key consonant rules: स (/s/) vs श (/ʃ/), ज vs ज़, words starting with 'S', hard/soft TH ('da' vs 'tha'), -tion (/shun/), C (/s/ vs /k/), and G (/g/ vs /dʒ/).",
    "coreRuleHi": "स्वरों (A, E, I, O, U) का उच्चारण तथा स/श ('seat' vs 'sheet'), ज/ज़, TH ('द'/'थ'), -tion ('शन'), C ('स'/'क') और G ('ग'/'ज') के सभी उच्चारण नियम सीखें।",
    "formula": "C + e/i/y -> /s/ (center) | C + a/o/u -> /k/ (call) | -tion -> /shun/ (nation)",
    "widgetType": "soundboard",
    "examples": [
      {
        "en": "Please share your seat number at the station.",
        "hi": "कृपया स्टेशन पर अपना सीट नंबर साझा करें।",
        "note": "Practice 'sh' in share (/ʃ/) vs 's' in seat (/s/)."
      },
      {
        "en": "This gentle giant enjoys orange juice.",
        "hi": "यह शांत दैत्य संतरे का जूस पसंद करता है।",
        "note": "G + e/i/y -> soft /dʒ/ sound."
      },
      {
        "en": "What a pity! Wait a bit and let it go.",
        "hi": "कितने दुख की बात है! थोड़ा रुकिए और जाने दीजिए।"
      }
    ],
    "quickCheck": {
      "question": "Why does 'C' sound like /s/ in 'Cinema' but /k/ in 'Camera'?",
      "options": [
        "C followed by e, i, or y takes the soft /s/ sound.",
        "It depends on the length of the word.",
        "Every C at the start sounds like /s/."
      ],
      "correctIndex": 0,
      "explanation": "Rule of C: C + e/i/y sounds like /s/ (cell, city, cycle), whereas C + a/o/u sounds like /k/."
    }
  },
  {
    "id": "topic-4",
    "lessonNumber": 4,
    "module": "foundations",
    "level": "beginner",
    "title": "Vocabulary & Pronunciation Exercises",
    "hindiTitle": "शब्दावली और उच्चारण अभ्यास (Silent Letters & Daily Words)",
    "coreRuleEn": "Build your daily vocabulary while practicing tricky silent letters (k in know, h in honest, b in doubt, l in walk) and vowel-consonant pronunciation drills.",
    "coreRuleHi": "रोज़मर्रा के उपयोगी शब्द याद करें और साइलेंट अक्षरों (know, honest, doubt, walk) तथा सही उच्चारण का अभ्यास करें।",
    "formula": "Silent K: kn- (know, knife) | Silent H: honest, hour | Silent B: -mb/-bt (comb, doubt)",
    "widgetType": "none",
    "examples": [
      {
        "en": "To be honest, I knew the answer an hour ago.",
        "hi": "सच कहूँ तो मुझे एक घंटे पहले ही जवाब पता था।",
        "note": "'h' in honest/hour and 'k' in knew are silent."
      },
      {
        "en": "Please write your signature on the receipt.",
        "hi": "कृपया रसीद पर अपने हस्ताक्षर लिखें।",
        "note": "'w' in write and 'p' in receipt are silent."
      },
      {
        "en": "We should walk calmly and listen carefully.",
        "hi": "हमें शांति से चलना और ध्यान से सुनना चाहिए।",
        "note": "'l' in walk/calmly and 't' in listen are silent."
      }
    ],
    "quickCheck": {
      "question": "Which word has a silent 'h' at the beginning?",
      "options": [
        "Hotel",
        "Honest",
        "Happy"
      ],
      "correctIndex": 1,
      "explanation": "In 'honest' and 'hour', the initial 'h' is silent, so they take 'an' (an honest person)."
    }
  },
  {
    "id": "topic-5",
    "lessonNumber": 5,
    "module": "foundations",
    "level": "beginner",
    "title": "WH Family",
    "hindiTitle": "WH Family (सभी प्रश्नवाचक शब्द: What, Why, Since when, How often...)",
    "coreRuleEn": "Ask razor-sharp questions by combining basic WH words (What, Where, When, Why, Who, How) with prepositions and nouns (Since when, How often, Whom, Whose, At what time).",
    "coreRuleHi": "Since when (कब से), How long (कितनी देर), How often (कितनी बार), Whom (किसे), और Whose (किसका) जैसे 75 WH शब्दों से सटीक सवाल पूछना सीखें।",
    "formula": "WH Phrase + Helping Verb + Subject + Main Verb?",
    "widgetType": "wh-finder",
    "examples": [
      {
        "en": "Since when have you been learning spoken English?",
        "hi": "आप कब से स्पोकन इंग्लिश सीख रहे हैं?"
      },
      {
        "en": "How often do you practice speaking in a week?",
        "hi": "आप हफ्ते में कितनी बार बोलने का अभ्यास करते हैं?"
      },
      {
        "en": "With whom are you going to the interview?",
        "hi": "आप किसके साथ इंटरव्यू के लिए जा रहे हैं?"
      }
    ],
    "quickCheck": {
      "question": "Which WH phrase asks about frequency ('कितनी बार')?",
      "options": [
        "How far",
        "How long",
        "How often"
      ],
      "correctIndex": 2,
      "explanation": "'How often' asks frequency (daily, twice a week); 'How long' asks duration."
    }
  },
  {
    "id": "topic-6",
    "lessonNumber": 6,
    "module": "parts-of-speech",
    "level": "beginner",
    "title": "Parts of Speech",
    "hindiTitle": "शब्द भेद (8 Parts of Speech: Noun, Pronoun, Verb, Adjective...)",
    "coreRuleEn": "Every English word plays one of 8 roles in a sentence: Noun (name), Pronoun (replaces noun), Adjective (describes noun), Verb (action/state), Adverb (modifies verb/adj), Preposition (relation), Conjunction (joins), Interjection (emotion).",
    "coreRuleHi": "अंग्रेज़ी का हर शब्द वाक्य में 8 भूमिकाओं में से एक निभाता है: संज्ञा, सर्वनाम, विशेषण, क्रिया, क्रियाविशेषण, संबंधसूचक, संयोजक और विस्मयादिबोधक।",
    "formula": "8 Parts = Noun • Pronoun • Adjective • Verb • Adverb • Preposition • Conjunction • Interjection",
    "widgetType": "none",
    "examples": [
      {
        "en": "Wow! Rahul (Noun) quickly (Adverb) wrote (Verb) a clear (Adjective) note.",
        "hi": "वाह! राहुल ने जल्दी से एक स्पष्ट नोट लिखा।"
      },
      {
        "en": "She (Pronoun) placed the book on (Preposition) the table.",
        "hi": "उसने किताब मेज़ पर रखी।"
      },
      {
        "en": "I wanted to come, but (Conjunction) it was raining.",
        "hi": "मैं आना चाहता था, लेकिन बारिश हो रही थी।"
      }
    ],
    "quickCheck": {
      "question": "In 'She speaks English fluently', what part of speech is 'fluently'?",
      "options": [
        "Adjective",
        "Adverb",
        "Preposition"
      ],
      "correctIndex": 1,
      "explanation": "'Fluently' describes how she speaks (modifies the verb 'speaks'), so it is an Adverb."
    }
  },
  {
    "id": "topic-7",
    "lessonNumber": 7,
    "module": "parts-of-speech",
    "level": "beginner",
    "title": "Noun",
    "hindiTitle": "संज्ञा (Noun: Proper, Common, Collective, Material, Abstract, Gerund, Gender, Number)",
    "coreRuleEn": "Identify all 8 parts of speech (Noun, Pronoun, Verb, Adjective, Adverb, Preposition, Conjunction, Interjection) and distinguish Proper, Common, Collective, Material, Abstract & Gerund nouns.",
    "coreRuleHi": "सभी 8 Parts of Speech तथा Proper, Common, Collective, Material, Abstract व Gerund (V-ing as noun) संज्ञाओं को पहचानना और सही एकवचन/बहुवचन लगाना सीखें।",
    "formula": "V1 + ing acting as Subject/Object = Gerund Noun (e.g., Swimming is healthy)",
    "widgetType": "none",
    "examples": [
      {
        "en": "Honesty (Abstract) is the best policy for every team (Collective).",
        "hi": "हर टीम के लिए ईमानदारी सबसे अच्छी नीति है।"
      },
      {
        "en": "Reading aloud every morning improves pronunciation. (Gerund)",
        "hi": "हर सुबह ज़ोर से पढ़ना उच्चारण को बेहतर बनाता है।"
      },
      {
        "en": "These scissors are sharp; please handle them carefully.",
        "hi": "यह कैंची तेज़ है; कृपया इसे ध्यान से पकड़ें।",
        "note": "Words like scissors, trousers, spectacles always take plural verbs."
      }
    ],
    "quickCheck": {
      "question": "In 'Swimming keeps me energetic', what part of speech is 'Swimming'?",
      "options": [
        "Adverb",
        "Gerund (Noun)",
        "Preposition"
      ],
      "correctIndex": 1,
      "explanation": "'Swimming' acts as the subject of the verb 'keeps', making it a Gerund Noun."
    }
  },
  {
    "id": "topic-8",
    "lessonNumber": 8,
    "module": "parts-of-speech",
    "level": "beginner",
    "title": "Pronoun",
    "hindiTitle": "सर्वनाम (Pronoun: Subjective, Objective, Possessive और Reflexive)",
    "coreRuleEn": "Master Subject (I/He), Object (Me/Him), Possessive Adjective + Noun ('my car'), standalone Possessive Pronoun ('mine'), and Reflexive ('myself' never as subject opener!).",
    "coreRuleHi": "My/Your/Their के बाद Noun आता है, जबकि Mine/Yours/Theirs अकेले आते हैं। Myself को कभी भी परिचय के शुरू में Subject न बनाएं ('I am...', न कि 'Myself...')।",
    "formula": "My + Noun ('my phone')  |  No Noun -> Mine ('This phone is mine')",
    "widgetType": "none",
    "examples": [
      {
        "en": "That green notebook on the chair is mine, not yours.",
        "hi": "कुर्सी पर रखी वह हरी नोटबुक मेरी है, आपकी नहीं।"
      },
      {
        "en": "She prepared the entire presentation by herself.",
        "hi": "उसने पूरी प्रेजेंटेशन खुद से तैयार की।"
      }
    ],
    "quickCheck": {
      "question": "Choose the correct sentence:",
      "options": [
        "This seat is my.",
        "This seat is mine.",
        "Myself am taking this seat."
      ],
      "correctIndex": 1,
      "explanation": "Standalone possessive pronoun without a following noun must be 'mine'."
    }
  },
  {
    "id": "topic-9",
    "lessonNumber": 9,
    "module": "parts-of-speech",
    "level": "beginner",
    "title": "Adjective",
    "hindiTitle": "विशेषण (Adjective और तुलना की 3 अवस्थाएँ: Degrees of Comparison)",
    "coreRuleEn": "Describe nouns vividly and compare using Positive (tall), Comparative (-er / more + than), and Superlative (the + -est / most), including irregulars (good-better-best, little-less-least).",
    "coreRuleHi": "विशेषण की तीनों अवस्थाएँ: Positive, Comparative ('than' के साथ) और Superlative ('the' के साथ), तथा Good-Better-Best जैसे अनियमित रूप सीखें।",
    "formula": "A is [adj-er / more adj] than B  |  X is the [adj-est / most adj] of all",
    "widgetType": "none",
    "examples": [
      {
        "en": "Morning practice is far more effective than late-night cramming.",
        "hi": "सुबह का अभ्यास देर रात रटने से कहीं ज़्यादा असरदार होता है।"
      },
      {
        "en": "This is the clearest explanation I have ever heard.",
        "hi": "यह अब तक की सबसे स्पष्ट व्याख्या है जो मैंने सुनी है।"
      }
    ],
    "quickCheck": {
      "question": "Pick the grammatically accurate comparison:",
      "options": [
        "She is more smarter than her brother.",
        "She is smarter than her brother.",
        "She is smartest than her brother."
      ],
      "correctIndex": 1,
      "explanation": "Never use double comparatives ('more smarter'). Use 'smarter than'."
    }
  },
  {
    "id": "topic-10",
    "lessonNumber": 10,
    "module": "parts-of-speech",
    "level": "beginner",
    "title": "Verbs",
    "hindiTitle": "क्रिया (Verbs: Main & Auxiliary Verbs, Three Forms V1-V2-V3)",
    "coreRuleEn": "Separate Main Action Verbs from Helping Verbs, master irregular V1-V2-V3 forms, and avoid classic traps like 'Lie-Lay-Lain' (recline) vs 'Lay-Laid-Laid' (place an object).",
    "coreRuleHi": "Main और Helping Verb का अंतर, V1-V2-V3 के 200+ ज़रूरी रूप, और 'Lie' (लेटना) बनाम 'Lay' (रखना) जैसे कन्फ्यूज़िंग वर्ब्स को ठीक से इस्तेमाल करें।",
    "formula": "Lie -> Lay -> Lain (No object)  |  Lay -> Laid -> Laid (Takes an object)",
    "widgetType": "verbs",
    "examples": [
      {
        "en": "Please lay the documents on the desk and lie down to rest.",
        "hi": "कृपया कागज़ात मेज़ पर रख दें और आराम करने के लिए लेट जाएं।"
      },
      {
        "en": "Have you already spoken to the HR manager? (Speak-Spoke-Spoken)",
        "hi": "क्या आपने पहले ही एचआर मैनेजर से बात कर ली है?"
      }
    ],
    "quickCheck": {
      "question": "Which V3 (Past Participle) fits: 'I have ____ my keys on the shelf'?",
      "options": [
        "lain",
        "laid",
        "lay"
      ],
      "correctIndex": 1,
      "explanation": "'Lay' (place something) becomes 'laid' in V2 and V3."
    }
  },
  {
    "id": "topic-11",
    "lessonNumber": 11,
    "module": "parts-of-speech",
    "level": "intermediate",
    "title": "Adverbs",
    "hindiTitle": "क्रियाविशेषण (Adverbs: Three Degrees और रोज़मर्रा के उदाहरण)",
    "coreRuleEn": "Modify verbs, adjectives, or whole sentences with Adverbs of Manner (-ly), Time, Place, and Frequency (often, seldom), plus expressive Interjections (Wow!, Alas!, Bravo!).",
    "coreRuleHi": "काम करने का तरीका (slowly, clearly), समय व बारंबारता (seldom, always) बताने वाले Adverbs और भावना व्यक्त करने वाले Interjections सीखें।",
    "formula": "Sub + Adverb of Frequency + Main Verb  (e.g., He always speaks politely)",
    "widgetType": "none",
    "examples": [
      {
        "en": "She answered every technical question calmly and confidently.",
        "hi": "उसने हर तकनीकी सवाल का जवाब शांति और आत्मविश्वास से दिया।"
      },
      {
        "en": "Bravo! You handled that client objection effortlessly.",
        "hi": "शाबाश! आपने उस क्लाइंट की आपत्ति को बड़ी आसानी से संभाला।"
      }
    ],
    "quickCheck": {
      "question": "Where does 'usually' sound most natural?",
      "options": [
        "I wake usually up at 6.",
        "I usually wake up at 6.",
        "Usually I am wake up at 6."
      ],
      "correctIndex": 1,
      "explanation": "Adverbs of frequency normally sit right before the main action verb ('usually wake up')."
    }
  },
  {
    "id": "topic-12",
    "lessonNumber": 12,
    "module": "parts-of-speech",
    "level": "beginner",
    "title": "Interjection",
    "hindiTitle": "विस्मयादिबोधक (Interjection: खुशी, दुख, आश्चर्य और प्रशंसा के शब्द)",
    "coreRuleEn": "Interjections express sudden feelings of joy (Hurrah!, Bravo!), surprise (Wow!, Oh my God!), sorrow (Alas!, Oh no!), or appreciation (Well done!, Marvelous!), always followed by an exclamation mark (!).",
    "coreRuleHi": "अचानक मन के भाव — खुशी, दुख, आश्चर्य या शाबाशी — व्यक्त करने के लिए Interjections (Wow!, Alas!, Bravo!, Oh no!) का प्रयोग होता है और इनके बाद '!' चिह्न लगता है।",
    "formula": "Interjection + ! + Main Sentence  (e.g., Bravo! You spoke so well.)",
    "widgetType": "none",
    "examples": [
      {
        "en": "Hurrah! We won the inter-college debate.",
        "hi": "हुर्रे! हमने इंटर-कॉलेज डिबेट जीत ली।"
      },
      {
        "en": "Alas! He missed his morning flight by five minutes.",
        "hi": "अफ़सोस! पाँच मिनट से उसकी सुबह की फ्लाइट छूट गई।"
      },
      {
        "en": "Bravo! That was a very confident presentation.",
        "hi": "शाबाश! वह बहुत आत्मविश्वास से भरी प्रस्तुति थी।"
      }
    ],
    "quickCheck": {
      "question": "Which interjection expresses appreciation for someone's achievement?",
      "options": [
        "Alas!",
        "Bravo!",
        "Ouch!"
      ],
      "correctIndex": 1,
      "explanation": "'Bravo!' or 'Well done!' expresses praise/appreciation, whereas 'Alas!' shows sorrow."
    }
  },
  {
    "id": "topic-13",
    "lessonNumber": 13,
    "module": "parts-of-speech",
    "level": "beginner",
    "title": "Articles (A, An, The)",
    "hindiTitle": "Articles (A, An, The: उच्चारण 'द' vs 'दी', कब लगाएँ और कब नहीं)",
    "coreRuleEn": "Choose 'A' before consonant sounds (a university) and 'An' before vowel sounds (an honest man, an MBA). Say 'thee' before vowel sounds and 'd' before consonants; omit articles before meals, languages, and general plural nouns.",
    "coreRuleHi": "A/An का चुनाव अक्षर नहीं ध्वनि (sound) देखकर करें ('an hour', 'a university')। Vowel sound से पहले The को 'दी' और Consonant से पहले 'द' बोलें। भाषाओं व भोजन के नाम से पहले Article न लगाएं।",
    "formula": "Consonant Sound -> A / 'd'  |  Vowel Sound (अ/आ/इ/उ/ए/ओ) -> An / 'thee'",
    "widgetType": "soundboard",
    "examples": [
      {
        "en": "He is an honest advisor working at a European university.",
        "hi": "वह एक यूरोपीय विश्वविद्यालय में काम करने वाले ईमानदार सलाहकार हैं।",
        "note": "honest -> vowel sound (/o/) = 'an'; European -> consonant /y/ = 'a'."
      },
      {
        "en": "Breakfast is ready. I don't speak French yet.",
        "hi": "नाश्ता तैयार है। मैं अभी फ्रेंच नहीं बोलता।",
        "note": "No 'the' before general meals or languages."
      }
    ],
    "quickCheck": {
      "question": "Choose the correct phrase:",
      "options": [
        "a honest decision",
        "an unique idea",
        "an M.B.A. graduate"
      ],
      "correctIndex": 2,
      "explanation": "'M' starts with a vowel sound (/em/), so 'an M.B.A. graduate' is right; 'unique' starts with /y/ sound so it takes 'a'."
    }
  },
  {
    "id": "topic-14",
    "lessonNumber": 14,
    "module": "parts-of-speech",
    "level": "intermediate",
    "title": "Prepositions",
    "hindiTitle": "संबंधसूचक अव्यय (Prepositions: In, On, At, By, Since, For, From...)",
    "coreRuleEn": "Stop translating prepositions word-for-word from Hindi. Use 'At' for exact clock time/points, 'On' for days/dates/surfaces, 'In' for months/years/enclosed spaces, 'Since' for point of time, and 'For' for duration.",
    "coreRuleHi": "At (निश्चित समय/छोटी जगह), On (दिन/तारीख/सतह), In (महीना/साल/बंद जगह), Since (निश्चित शुरुआती समय), For (अवधि), Between (2 के बीच), Among (2 से ज़्यादा) का सटीक अंतर सीखें।",
    "formula": "At (6 PM) | On (Monday, May 5) | In (June, 2026) | Since (2020) | For (3 years)",
    "widgetType": "none",
    "examples": [
      {
        "en": "The webinar starts at 7 PM on Saturday in May.",
        "hi": "वेबिनार मई में शनिवार को शाम 7 बजे शुरू होगा।"
      },
      {
        "en": "We have been waiting at the metro station since 9 o'clock.",
        "hi": "हम 9 बजे से मेट्रो स्टेशन पर इंतज़ार कर रहे हैं।"
      },
      {
        "en": "Divide the notes equally between Rahul and Priya (or among all four friends).",
        "hi": "नोट्स को राहुल और प्रिया के बीच (या चारों दोस्तों में) बराबर बाँट दें।"
      }
    ],
    "quickCheck": {
      "question": "Fill in the right prepositions: 'Our meeting is ___ Friday ___ 10 AM.'",
      "options": [
        "in / at",
        "on / at",
        "at / on"
      ],
      "correctIndex": 1,
      "explanation": "Days use 'on' (on Friday), exact clock times use 'at' (at 10 AM)."
    }
  },
  {
    "id": "topic-15",
    "lessonNumber": 15,
    "module": "parts-of-speech",
    "level": "intermediate",
    "title": "Determiners",
    "hindiTitle": "निश्चयवाचक शब्द (Determiners: Articles, Demonstratives, Possessives, Quantifiers)",
    "coreRuleEn": "Pair Countable plurals with Many / A few, and Uncountable nouns with Much / A little. Remember: 'few/little' means hardly any (negative), while 'a few/a little' means a small positive amount.",
    "coreRuleHi": "गिनती योग्य के साथ Many / A few, और बिना गिनती वाले के साथ Much / A little लगाएं। 'Few/Little' का अर्थ 'न के बराबर' जबकि 'A few/A little' का अर्थ 'थोड़ा-सा (सकारात्मक)' होता है।",
    "formula": "Countable -> few, a few, many | Uncountable -> little, a little, much",
    "widgetType": "none",
    "examples": [
      {
        "en": "I still have a little time before the train leaves.",
        "hi": "ट्रेन छूटने से पहले मेरे पास अभी थोड़ा समय बाकी है।"
      },
      {
        "en": "Only a few seats are left for tomorrow's workshop.",
        "hi": "कल की वर्कशॉप के लिए बस कुछ ही सीटें बची हैं।"
      }
    ],
    "quickCheck": {
      "question": "Pick the natural sentence meaning 'there is some hope left':",
      "options": [
        "There is little hope left, don't worry.",
        "There is a little hope left; let us try again.",
        "There is a few hope left."
      ],
      "correctIndex": 1,
      "explanation": "'Hope' is uncountable and a positive small amount requires 'a little'."
    }
  },
  {
    "id": "topic-16",
    "lessonNumber": 16,
    "module": "tenses-modals",
    "level": "beginner",
    "title": "Simple Sentences",
    "hindiTitle": "साधारण वाक्य (Simple Present/Past/Future: Is/Am/Are, Has/Have, Was/Had, Will be)",
    "coreRuleEn": "Describe state, identity, location, or possession when the subject performs no action: Category 1 uses Is/Am/Are, Was/Were, Will be; Category 2 (Possession/Relations) uses Has/Have, Had, Will have.",
    "coreRuleHi": "जब वाक्य में Subject कोई काम न करे: पहचान/अवस्था के लिए Is/Am/Are, Was/Were, Will be और अधिकार/रिश्ते ('पास है/था') के लिए Has/Have, Had, Will have (Negative में Don't have / Didn't have) का उपयोग करें।",
    "formula": "State: Sub + is/was/will be + Adj/Noun  |  Possession: Sub + has/have/had + Noun",
    "widgetType": "none",
    "examples": [
      {
        "en": "My sister has two laptops, whereas I didn't have one last year.",
        "hi": "मेरी बहन के पास दो लैपटॉप हैं, जबकि पिछले साल मेरे पास एक भी नहीं था।"
      },
      {
        "en": "By next month, our team will be ready for the audit.",
        "hi": "अगले महीने तक हमारी टीम ऑडिट के लिए तैयार होगी।"
      }
    ],
    "quickCheck": {
      "question": "How do you say 'मेरे पास कल समय नहीं था' naturally?",
      "options": [
        "I had no did time yesterday.",
        "I didn't have time yesterday.",
        "I wasn't have time yesterday."
      ],
      "correctIndex": 1,
      "explanation": "Past possession negative uses 'didn't have' + object."
    }
  },
  {
    "id": "topic-17",
    "lessonNumber": 17,
    "module": "tenses-modals",
    "level": "beginner",
    "title": "There",
    "hindiTitle": "'There' का प्रयोग (Concept 1 & 2, Practice & Test Papers)",
    "coreRuleEn": "Start with 'There' whenever an English sentence expresses existence or location and lacks a clear opening subject (e.g., 'There is a book on the desk' — never 'A book is' alone when introducing something new).",
    "coreRuleHi": "जब हिंदी वाक्य में 'एक राजा था', 'मेज़ पर किताब है' या 'क्लास में 40 छात्र हैं' जैसा अस्तित्व दिखाया जाए, तो वाक्य की शुरुआत 'There' से करें। Verb आगे आने वाले Noun के अनुसार लगेगा।",
    "formula": "There + is/are/was/were/will be + Noun + Location",
    "widgetType": "none",
    "examples": [
      {
        "en": "There are plenty of opportunities if you speak clearly.",
        "hi": "यदि आप स्पष्ट बोलते हैं तो अवसरों की कोई कमी नहीं है।"
      },
      {
        "en": "Was there any electricity issue in your area last night?",
        "hi": "क्या कल रात आपके इलाके में बिजली की कोई समस्या थी?"
      }
    ],
    "quickCheck": {
      "question": "Complete correctly: '____ three important files inside that folder.'",
      "options": [
        "There is",
        "There are",
        "It has"
      ],
      "correctIndex": 1,
      "explanation": "'Three important files' is plural, so 'There are' agrees with it."
    }
  },
  {
    "id": "topic-18",
    "lessonNumber": 18,
    "module": "tenses-modals",
    "level": "beginner",
    "title": "Position Sense",
    "hindiTitle": "Position Sense (Ahead of, Behind, Adjacent, Beside & Rows)",
    "coreRuleEn": "Describe exact seating, queues, and spatial positions in real life using: just/immediately before or behind, to the immediate left/right, adjacent to, two rows ahead of, and between.",
    "coreRuleHi": "क्लासरूम, थिएटर या कतार में कौन किसके आगे (ahead of), ठीक पीछे (just behind), दाएं/बाएं (to the right/left) या बगल में (adjacent to) बैठा है — इसे दृश्य रूप में बोलना सीखें।",
    "formula": "A is sitting [to the immediate left of / two seats ahead of / right behind] B.",
    "widgetType": "position-grid",
    "examples": [
      {
        "en": "Riya is sitting directly behind Aman and to the left of Kabir.",
        "hi": "रिया ठीक अमन के पीछे और कबीर के बाईं ओर बैठी है।"
      },
      {
        "en": "Neha is two rows ahead of the last bench, adjacent to the window.",
        "hi": "नेहा आखिरी बेंच से दो पंक्ति आगे, खिड़की के ठीक बगल में है।"
      }
    ],
    "quickCheck": {
      "question": "If Desk A1 is Front-Left and Desk B1 is Row 2-Left (facing front), where is Desk B1?",
      "options": [
        "Directly ahead of A1",
        "Directly behind A1",
        "Opposite A1 across the room"
      ],
      "correctIndex": 1,
      "explanation": "Facing forward, Row 2 is right behind Row 1 ('directly behind A1')."
    }
  },
  {
    "id": "topic-19",
    "lessonNumber": 19,
    "module": "tenses-modals",
    "level": "intermediate",
    "title": "Tense",
    "hindiTitle": "काल (Tense: Present, Past, Future के सभी 12 रूप और अभ्यास)",
    "coreRuleEn": "Control Present, Past, and Future across all 4 aspects: Habit/Fact (Indefinite), Action in progress (Continuous), Completed action with effect (Perfect: Has/Have/Had + V3), and Duration + action (Perfect Continuous + Since/For).",
    "coreRuleHi": "12 Tenses का पूरा नक्शा: ता है (Indefinite), रहा है (Continuous), चुका है/लिया है (Perfect), और समय से रहा है (Perfect Continuous + Since/For) — सही Helping Verb के साथ।",
    "formula": "Simple (V1/V2/will V1) | Cont (be+V-ing) | Perf (have/had/will have + V3) | Perf Cont (+ been + V-ing + since/for)",
    "widgetType": "tense-matrix",
    "examples": [
      {
        "en": "She goes to work by metro, and she has worked here since 2022.",
        "hi": "वह मेट्रो से काम पर जाती है, और 2022 से यहाँ काम कर रही है।"
      },
      {
        "en": "By the time I reached the station, the train had already departed.",
        "hi": "जब तक मैं स्टेशन पहुँचा, ट्रेन पहले ही जा चुकी थी।"
      },
      {
        "en": "I will be presenting our quarterly plan tomorrow at 11 AM.",
        "hi": "मैं कल सुबह 11 बजे हमारी तिमाही योजना पेश कर रहा होऊँगा।"
      }
    ],
    "quickCheck": {
      "question": "Which sentence correctly uses Present Perfect Continuous?",
      "options": [
        "I am practicing English since two hours.",
        "I have been practicing English for two hours.",
        "I have practicing English from two hours."
      ],
      "correctIndex": 1,
      "explanation": "With duration ('for two hours') and an ongoing action, always use 'have/has been + V-ing'."
    }
  },
  {
    "id": "topic-20",
    "lessonNumber": 20,
    "module": "tenses-modals",
    "level": "intermediate",
    "title": "It",
    "hindiTitle": "'It' का प्रयोग (Concepts 1–4: समय/मौसम, 'हुए', 'लगता है')",
    "coreRuleEn": "Use 'It' for: (1) non-living/distance intro vs 'This' near intro, (2) Day, Date, Weather & Seasons ('It is raining'), (3) Elapsed time ('It has been 2 days since... / I have been waiting for 2 hours'), and (4) Effort/Duration ('It takes 20 minutes to reach').",
    "coreRuleHi": "'It' के चारों अनूठे उपयोग: (1) निर्जीव परिचय, (2) दिन/मौसम/बारिश, (3) बीते समय ('मुझे सीखते हुए 3 महीने हो गए हैं'), और (4) समय लगना ('स्टेशन पहुँचने में 15 मिनट लगते हैं')।",
    "formula": "It takes + [someone] + [time] + to [V1]  |  It has been + [time] + having [V3] / since...",
    "widgetType": "none",
    "examples": [
      {
        "en": "It takes me thirty minutes to commute to the office.",
        "hi": "मुझे ऑफिस आने-जाने में तीस मिनट लगते हैं।"
      },
      {
        "en": "It has been two years since we last met in Delhi.",
        "hi": "हमें दिल्ली में आखिरी बार मिले हुए दो साल हो गए हैं।"
      }
    ],
    "quickCheck": {
      "question": "Translate naturally: 'इंटरव्यू की तैयारी करने में दो घंटे लगे।'",
      "options": [
        "It took two hours to prepare for the interview.",
        "Two hours was happened to prepare interview.",
        "It taking two hours in interview preparation."
      ],
      "correctIndex": 0,
      "explanation": "'It takes/took + time + to + V1' is the cleanest English structure for duration spent."
    }
  },
  {
    "id": "topic-21",
    "lessonNumber": 21,
    "module": "tenses-modals",
    "level": "intermediate",
    "title": "Modals",
    "hindiTitle": "Modals (Can, Could, May, Might, Must, Should, Would, Used to...)",
    "coreRuleEn": "Express ability (Can/Could), advice (Should/Ought to), compulsion (Must/Have to), past habit (Used to), polite request (Would/Could), and probability scale (Will = 100%, Must = ~90%, May = ~60%, Might = ~30%). Also 'Modal + have + V3' for past regret/possibility.",
    "coreRuleHi": "Can/Could (सकना), Should (चाहिए), Must (ज़्यादा ज़रूरी), Used to (पुराना आदतन काम), और संभावना की डिग्री (Will -> Must -> May -> Might)। भूतकाल की सलाह के लिए 'Should have + V3' सीखें।",
    "formula": "Present/Future: Sub + Modal + V1  |  Past Missed Action: Sub + Modal + have + V3",
    "widgetType": "modals",
    "examples": [
      {
        "en": "You should have double-checked the attachment before sending the email.",
        "hi": "ईमेल भेजने से पहले आपको अटैचमेंट दो बार जाँच लेना चाहिए था।"
      },
      {
        "en": "She used to hesitate earlier, but now she might lead the workshop!",
        "hi": "वह पहले हिचकिचाती थी, लेकिन अब शायद वह वर्कशॉप का नेतृत्व कर सकती है!"
      }
    ],
    "quickCheck": {
      "question": "How do you express 'तुम्हें कल आना चाहिए था' in English?",
      "options": [
        "You should came yesterday.",
        "You should have come yesterday.",
        "You must coming yesterday."
      ],
      "correctIndex": 1,
      "explanation": "Past unfulfilled advice uses 'should have + V3 (come)'."
    }
  },
  {
    "id": "topic-22",
    "lessonNumber": 22,
    "module": "tenses-modals",
    "level": "intermediate",
    "title": "Conjunctions",
    "hindiTitle": "संयोजक शब्द (Conjunctions: Although..yet, Lest..should, If शर्तें)",
    "coreRuleEn": "Connect clauses effortlessly with pairs (Not only..but also, Either..or, Neither..nor, Although..yet, No sooner..than, Hardly..when, Lest..should) and master Type 1, 2 & 3 'If' conditionals.",
    "coreRuleHi": "दो वाक्यों को जोड़ना: As well as, Although..yet, Lest..should (कहीं ऐसा न हो कि), No sooner..than, WH as Conjunction (बीच में), और तीनों If Conditionals (काश/यदि)।",
    "formula": "Cond 1: If + Pres, will V1 | Cond 2: If + were/V2, would V1 | Cond 3: If + had V3, would have V3",
    "widgetType": "conjunctions",
    "examples": [
      {
        "en": "Practice every day lest you should lose your fluency.",
        "hi": "रोज़ अभ्यास करें कहीं ऐसा न हो कि आपकी धाराप्रवाहता कम हो जाए।",
        "note": "'Lest' is always followed by 'should' (never 'not')."
      },
      {
        "en": "If I had prepared better, I would have cleared the final round.",
        "hi": "अगर मैंने बेहतर तैयारी की होती, तो मैं अंतिम राउंड पास कर लेता।"
      }
    ],
    "quickCheck": {
      "question": "Pick the paired conjunction rule that is grammatically right:",
      "options": [
        "Although he tried hard, but he failed.",
        "Although he tried hard, yet he stayed calm.",
        "No sooner I arrived when it rained."
      ],
      "correctIndex": 1,
      "explanation": "'Although' pairs with 'yet' or a comma — never with 'but'. 'No sooner' pairs with 'than'."
    }
  },
  {
    "id": "topic-23",
    "lessonNumber": 23,
    "module": "voice-structures",
    "level": "beginner",
    "title": "Imperative Sentences",
    "hindiTitle": "आज्ञासूचक वाक्य (Imperative Sentences: ऑर्डर, सलाह, विनम्र निवेदन)",
    "coreRuleEn": "Start directly with V1 for commands/advice ('Speak clearly'), 'Don't + V1' or 'Never + V1' for negatives, 'Do + V1' for warm emphasis ('Do visit us!'), and 'Please / Kindly / Let's' for courteous requests.",
    "coreRuleHi": "सीधे V1 से शुरू होने वाले वाक्य ('ध्यान से सुनें'), मना करने के लिए Don't / Never + V1, ज़ोर देने के लिए 'Do + V1' ('ज़रूर आएं!'), और 'Let's' ('चलो शुरू करें') का प्रयोग।",
    "formula": "Positive: (Please) V1 + Obj | Negative: Don't / Never + V1 | Emphatic: Do + V1",
    "widgetType": "none",
    "examples": [
      {
        "en": "Do practice for ten minutes daily without fail.",
        "hi": "बिना नागा रोज़ दस मिनट ज़रूर अभ्यास करें।"
      },
      {
        "en": "Let's wrap up this discussion and start the roleplay.",
        "hi": "चलिए इस चर्चा को यहीं पूरा करें और रोलप्ले शुरू करें।"
      }
    ],
    "quickCheck": {
      "question": "Which imperative sounds warmly encouraging ('ज़रूर कॉल करना')?",
      "options": [
        "Must call me.",
        "Do call me tomorrow.",
        "You calling me."
      ],
      "correctIndex": 1,
      "explanation": "Adding 'Do' before V1 turns a command into a warm, emphatic invitation."
    }
  }
];
