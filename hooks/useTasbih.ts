import { useState } from "react";
import type { Dzikir } from "@/types/tasbih";

const INITIAL_DZIKIR: Dzikir = {
  id: "subhanallah",
  name: "Subhanallah",
  isDefault: true,
  count: 0,
  target: 33,
  rounds: 1,
};

export default function useTasbih() {
  const [dzikir, setDzikir] = useState<Dzikir>(INITIAL_DZIKIR);

  const { count, target, rounds } = dzikir;
  // count >= target (bukan cuma ===) supaya target yang diturunkan di tengah jalan tetap menyelesaikan putaran
  const done = target !== null && count >= target;

  const tap = () =>
    setDzikir((d) =>
      d.target !== null && d.count >= d.target
        ? d
        : { ...d, count: d.count + 1 },
    );

  const minus = () =>
    setDzikir((d) => ({ ...d, count: Math.max(0, d.count - 1) }));

  const reset = () => setDzikir((d) => ({ ...d, count: 0 }));

  const nextRound = () =>
    setDzikir((d) => ({ ...d, count: 0, rounds: d.rounds + 1 }));

  const changeTarget = (newTarget: number | null) =>
    setDzikir((d) => ({ ...d, target: newTarget })); // count sengaja tidak direset

  return {
    name: dzikir.name,
    count,
    target,
    rounds,
    done,
    tap,
    minus,
    reset,
    nextRound,
    changeTarget,
  };
}
