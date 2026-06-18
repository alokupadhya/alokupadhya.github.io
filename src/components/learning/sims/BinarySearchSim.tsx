import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useStepPlayer } from "../useStepPlayer";
import { SimControls } from "./SimControls";

const ARRAY = [3, 9, 14, 21, 28, 33, 42, 55, 67, 71];
const TARGET = 33;

type Step = {
  lo: number;
  hi: number;
  mid: number;
  status: "start" | "left" | "right" | "found" | "not-found";
  note: string;
};

function buildSteps(arr: number[], target: number): Step[] {
  const steps: Step[] = [];
  let lo = 0;
  let hi = arr.length - 1;
  steps.push({ lo, hi, mid: -1, status: "start", note: `Searching for ${target} across the whole sorted array.` });

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (arr[mid] === target) {
      steps.push({ lo, hi, mid, status: "found", note: `a[${mid}] = ${arr[mid]} = target → found at index ${mid}.` });
      return steps;
    }
    if (arr[mid] < target) {
      steps.push({ lo, hi, mid, status: "right", note: `a[${mid}] = ${arr[mid]} < ${target} → discard the left half.` });
      lo = mid + 1;
    } else {
      steps.push({ lo, hi, mid, status: "left", note: `a[${mid}] = ${arr[mid]} > ${target} → discard the right half.` });
      hi = mid - 1;
    }
  }
  steps.push({ lo, hi, mid: -1, status: "not-found", note: `Range is empty — ${target} is not in the array.` });
  return steps;
}

export function BinarySearchSim() {
  const reduce = useReducedMotion();
  const steps = useMemo(() => buildSteps(ARRAY, TARGET), []);
  const player = useStepPlayer(steps);
  const { lo, hi, mid, status } = player.current;

  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-2 font-mono text-xs text-muted-foreground">
        target ={" "}
        <span className="rounded-md bg-gradient-primary px-2 py-0.5 font-semibold text-primary-foreground">
          {TARGET}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {ARRAY.map((value, i) => {
          const inWindow = i >= lo && i <= hi && status !== "not-found";
          const isMid = i === mid;
          const isFound = isMid && status === "found";
          return (
            <motion.div
              key={i}
              animate={
                reduce
                  ? {}
                  : { scale: isMid ? 1.12 : 1, y: isMid ? -6 : 0 }
              }
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className={cn(
                "relative grid h-12 w-12 place-items-center rounded-xl border font-mono text-sm font-semibold transition-colors duration-300 sm:h-14 sm:w-14",
                isFound
                  ? "border-emerald-400/60 bg-emerald-400/20 text-emerald-300"
                  : isMid
                    ? "border-transparent bg-gradient-primary text-primary-foreground"
                    : inWindow
                      ? "border-border bg-white/5 text-foreground"
                      : "border-transparent bg-white/[0.02] text-muted-foreground/40",
              )}
            >
              {value}
              <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 font-mono text-[10px] text-muted-foreground/60">
                {i}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* lo / hi / mid markers */}
      <div className="mt-8 flex gap-4 font-mono text-xs">
        <span className="text-muted-foreground">
          lo=<span className="text-foreground">{lo}</span>
        </span>
        <span className="text-muted-foreground">
          hi=<span className="text-foreground">{hi}</span>
        </span>
        <span className="text-muted-foreground">
          mid=<span className="text-foreground">{mid < 0 ? "—" : mid}</span>
        </span>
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
