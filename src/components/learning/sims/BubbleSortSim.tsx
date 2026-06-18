import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useStepPlayer } from "../useStepPlayer";
import { SimControls } from "./SimControls";

const INPUT = [5, 2, 8, 1, 9, 3, 7, 4];
const MAX = Math.max(...INPUT);

type Item = { id: number; value: number };
type Step = {
  items: Item[];
  a: number; // index being compared / swapped
  b: number;
  swapped: boolean;
  sortedFrom: number; // indices >= sortedFrom are locked in place
  note: string;
};

function buildSteps(input: number[]): Step[] {
  const items: Item[] = input.map((value, id) => ({ id, value }));
  const n = items.length;
  const steps: Step[] = [
    { items: [...items], a: -1, b: -1, swapped: false, sortedFrom: n, note: "Unsorted array. Bubble the largest value to the end each pass." },
  ];

  for (let i = 0; i < n - 1; i++) {
    let swappedThisPass = false;
    for (let j = 0; j < n - 1 - i; j++) {
      const willSwap = items[j].value > items[j + 1].value;
      steps.push({
        items: [...items],
        a: j,
        b: j + 1,
        swapped: false,
        sortedFrom: n - i,
        note: `Compare ${items[j].value} and ${items[j + 1].value}.`,
      });
      if (willSwap) {
        [items[j], items[j + 1]] = [items[j + 1], items[j]];
        swappedThisPass = true;
        steps.push({
          items: [...items],
          a: j,
          b: j + 1,
          swapped: true,
          sortedFrom: n - i,
          note: `${items[j + 1].value} < ${items[j].value} → swap.`,
        });
      }
    }
    if (!swappedThisPass) break;
  }

  steps.push({ items: [...items], a: -1, b: -1, swapped: false, sortedFrom: 0, note: "No swaps left — array is sorted. ✅" });
  return steps;
}

export function BubbleSortSim() {
  const reduce = useReducedMotion();
  const steps = useMemo(() => buildSteps(INPUT), []);
  const player = useStepPlayer(steps, 600);
  const { items, a, b, swapped, sortedFrom } = player.current;

  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <div className="flex h-48 items-end justify-center gap-2 sm:gap-3">
        {items.map((item, idx) => {
          const isActive = idx === a || idx === b;
          const isSorted = idx >= sortedFrom;
          return (
            <motion.div
              key={item.id}
              layout={!reduce}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="flex w-9 flex-col items-center gap-2 sm:w-11"
            >
              <div
                className={cn(
                  "flex w-full items-end justify-center rounded-t-md pb-1 font-mono text-[11px] font-semibold transition-colors duration-300",
                  isActive && swapped
                    ? "bg-gradient-primary text-primary-foreground"
                    : isActive
                      ? "bg-neon-purple/40 text-foreground"
                      : isSorted
                        ? "bg-emerald-400/25 text-emerald-200"
                        : "bg-white/10 text-muted-foreground",
                )}
                style={{ height: `${(item.value / MAX) * 100}%` }}
              >
                {item.value}
              </div>
            </motion.div>
          );
        })}
      </div>

      <SimControls
        isPlaying={player.isPlaying}
        atStart={player.atStart}
        atEnd={player.atEnd}
        index={player.index}
        total={player.total}
        speed={player.speed}
        note={player.current.note}
        onToggle={player.toggle}
        onStepBack={player.stepBack}
        onStepForward={player.stepForward}
        onReset={player.reset}
        onSpeed={player.setSpeed}
      />
    </div>
  );
}
