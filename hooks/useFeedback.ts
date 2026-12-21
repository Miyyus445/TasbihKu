import { useCallback, useRef } from "react";
import type { AlarmTone, TasbihState } from "@/types/tasbih";

const ALARM_URLS: Record<AlarmTone, string> = {
  genta: "/sounds/alarm-genta.mp3",
  lonceng: "/sounds/alarm-lonceng.mp3",
  embun: "/sounds/alarm-embun.mp3",
};

export default function useFeedback(settings: TasbihState["settings"]) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // hentikan nada yang sedang bunyi, lalu putar url baru
  const playUrl = useCallback((url: string) => {
    try {
      const prev = audioRef.current;
      if (prev) {
        prev.pause();
        prev.currentTime = 0;
      }
      const audio = new Audio(url);
      audioRef.current = audio;
      void audio.play().catch(() => {});
    } catch {
      // audio tidak bisa dibuat → abaikan
    }
  }, []);

  const tap = useCallback(() => {
    if (!settings.vibrate) return;
    if ("vibrate" in navigator) navigator.vibrate(10);
  }, [settings.vibrate]);

  // getar pola panjang; tanpa alarm (dipakai dzikir harian yang selesai satu per satu)
  const vibrateLong = useCallback(() => {
    if (settings.vibrate && "vibrate" in navigator) {
      navigator.vibrate([0, 300, 150, 300, 150, 700]);
    }
  }, [settings.vibrate]);

  // dipanggil dari handler tap user supaya audio boleh diputar browser
  const complete = useCallback(() => {
    vibrateLong();
    if (!settings.sound) return;
    playUrl(ALARM_URLS[settings.alarmTone]);
  }, [vibrateLong, settings.sound, settings.alarmTone, playUrl]);

  // pratinjau nada dari tombol play di SettingsPanel (dipicu tap user)
  const preview = useCallback(
    (tone: AlarmTone) => {
      playUrl(ALARM_URLS[tone]);
    },
    [playUrl],
  );

  return { tap, complete, vibrateLong, preview };
}
