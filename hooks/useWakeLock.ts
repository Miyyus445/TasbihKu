import { useEffect } from "react";

export default function useWakeLock() {
  useEffect(() => {
    let sentinel: WakeLockSentinel | null = null;
    let stopped = false;

    const request = async () => {
      try {
        if (!("wakeLock" in navigator)) return;
        sentinel = await navigator.wakeLock.request("screen");
      } catch {
        // tidak didukung / ditolak browser → abaikan tanpa error
      }
    };

    const onVisibility = () => {
      if (!stopped && document.visibilityState === "visible") void request();
    };

    void request();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stopped = true;
      document.removeEventListener("visibilitychange", onVisibility);
      void sentinel?.release().catch(() => {});
    };
  }, []);
}
