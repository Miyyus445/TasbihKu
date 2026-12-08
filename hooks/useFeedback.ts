import { useCallback, useRef } from "react";

type FeedbackSettings = { vibrate: boolean; sound: boolean };

const ALARM_URL = "/sounds/alarm.mp3";

export default function useFeedback(settings: FeedbackSettings) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const tap = useCallback(() => {
    if (!settings.vibrate) return;
    if ("vibrate" in navigator) navigator.vibrate(10);
  }, [settings.vibrate]);

  // dipanggil dari handler tap user supaya audio boleh diputar browser
  const complete = useCallback(() => {
    if (settings.vibrate && "vibrate" in navigator) {
      navigator.vibrate([0, 300, 150, 300, 150, 700]); // pola panjang
    }
    if (!settings.sound) return;
    try {
      const audio = audioRef.current ?? new Audio(ALARM_URL);
      audioRef.current = audio;
      audio.currentTime = 0;
      void audio.play().catch(() => {});
    } catch {
      // audio tidak bisa dibuat → abaikan
    }
  }, [settings.vibrate, settings.sound]);

  return { tap, complete };
}
