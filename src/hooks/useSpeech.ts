import { useCallback, useEffect, useRef, useState } from "react";

export interface SpeechVoice {
  name: string;
  lang: string;
  uri: string;
  default: boolean;
}

export interface UseSpeechOptions {
  rate?: number;
  pitch?: number;
  volume?: number;
  voiceUri?: string;
}

export const useSpeech = (options: UseSpeechOptions = {}) => {
  const [voices, setVoices] = useState<SpeechVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setIsSupported(false);
      return;
    }

    const synth = window.speechSynthesis;
    synthRef.current = synth;
    setIsSupported(true);

    const loadVoices = () => {
      const available = synth.getVoices();
      const mapped = available.map((v) => ({
        name: v.name,
        lang: v.lang,
        uri: v.voiceURI,
        default: v.default,
      }));
      setVoices(mapped);
    };

    loadVoices();
    synth.addEventListener("voiceschanged", loadVoices);
    return () => {
      synth.removeEventListener("voiceschanged", loadVoices);
    };
  }, []);

  const getVoiceByUri = useCallback(
    (uri?: string) => {
      const synth = synthRef.current;
      if (!synth) return undefined;
      const available = synth.getVoices();
      if (!uri) return available.find((v) => v.lang.startsWith("en")) || available[0];
      return available.find((v) => v.voiceURI === uri) || available.find((v) => v.lang.startsWith("en")) || available[0];
    },
    []
  );

  const speak = useCallback(
    (text: string) => {
      const synth = synthRef.current;
      if (!synth || !text.trim()) return;

      // Cancel any ongoing speech
      synth.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      const voice = getVoiceByUri(options.voiceUri);
      if (voice) utterance.voice = voice;
      utterance.rate = options.rate ?? 1;
      utterance.pitch = options.pitch ?? 1;
      utterance.volume = options.volume ?? 1;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      synth.speak(utterance);
    },
    [getVoiceByUri, options.pitch, options.rate, options.volume, options.voiceUri]
  );

  const stop = useCallback(() => {
    synthRef.current?.cancel();
    setIsSpeaking(false);
  }, []);

  const getVoicesForLocale = useCallback(
    (locale: string) => voices.filter((v) => v.lang.toLowerCase().startsWith(locale.toLowerCase())),
    [voices]
  );

  return {
    speak,
    stop,
    isSpeaking,
    isSupported,
    voices,
    getVoicesForLocale,
  };
};
