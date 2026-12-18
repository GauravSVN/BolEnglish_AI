let activeUtterance: SpeechSynthesisUtterance | null = null;
let speakTimer: ReturnType<typeof setTimeout> | null = null;

export function pickVoiceForLang(
  lang: "en-US" | "en-GB" | "en-IN"
): SpeechSynthesisVoice | undefined {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return undefined;
  const voices = window.speechSynthesis.getVoices();
  const target = lang.toLowerCase();
  return (
    voices.find((v) => v.lang.toLowerCase() === target) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(target.slice(0, 2)))
  );
}

export function speakEnglish(
  text: string,
  rate = 1.0,
  lang: "en-US" | "en-GB" | "en-IN" = "en-US"
): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return false;
  }
  if (speakTimer) clearTimeout(speakTimer);
  window.speechSynthesis.cancel();
  if (window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
  }
  speakTimer = setTimeout(() => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    const voice = pickVoiceForLang(lang);
    if (voice) utterance.voice = voice;
    activeUtterance = utterance;
    utterance.onend = () => {
      if (activeUtterance === utterance) activeUtterance = null;
    };
    utterance.onerror = () => {
      if (activeUtterance === utterance) activeUtterance = null;
    };
    window.speechSynthesis.speak(utterance);
  }, 40);
  return true;
}

export function speakHindi(text: string, rate = 0.98): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return false;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "hi-IN";
  utterance.rate = rate;
  const voices = window.speechSynthesis.getVoices();
  const hiVoice = voices.find((v) => v.lang.toLowerCase().startsWith("hi"));
  if (hiVoice) {
    utterance.voice = hiVoice;
  }
  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}
