import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useStepPlayer } from "../useStepPlayer";
import { SimControls } from "./SimControls";

const ARRAY = [42, 17, 9, 56, 23, 8, 31, 4, 19, 33];
const TARGET = 31;

type Step = {
  i: number;
  status: "scanning" | "found" | "not-found";
  note: string;
};

function buildSteps(arr: number[], target: number): Step[] {
  const steps: Step[] = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      steps.push({ i, status: "found", note: `a[${i}] = ${arr[i]} = target → found at index ${i}.` });
      return steps;
    }
    steps.push({ i, status: "scanning", note: `a[${i}] = ${arr[i]} ≠ ${target} → keep scanning.` });
  }
  steps.push({ i: arr.length - 1, status: "not-found", note: `Reached the end — ${target} is not in the array.` });
  return steps;
}

export function LinearSearchSim() {
  const reduce = useReducedMotion();
  const steps = useMemo(() => buildSteps(ARRAY, TARGET), []);
  const player = useStepPlayer(steps);
  const { i: cursor, status } = player.current;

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
          const isCursor = i === cursor;
          const isFound = isCursor && status === "found";
          const visited = i < cursor || (i === cursor && status !== "found");
          return (
            <motion.div
              key={i}
              animate={reduce ? {} : { y: isCursor ? -6 : 0, scale: isCursor ? 1.1 : 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className={cn(
                "relative grid h-12 w-12 place-items-center rounded-xl border font-mono text-sm font-semibold transition-colors duration-300 sm:h-14 sm:w-14",
                isFound
                  ? "border-emerald-400/60 bg-emerald-400/20 text-emerald-300"
                  : isCursor
                    ? "border-transparent bg-gradient-primary text-primary-foreground"
                    : visited
                      ? "border-border bg-white/[0.02] text-muted-foreground/40"
                      : "border-border bg-white/5 text-foreground",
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

      <div className="mt-8 font-mono text-xs text-muted-foreground">
        i=<span className="text-foreground">{cursor}</span>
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
