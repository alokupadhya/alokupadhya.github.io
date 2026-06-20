import { useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Server, Split } from "lucide-react";
import { useStepPlayer } from "../useStepPlayer";
import { SimControls } from "./SimControls";

type Step =
  | { mode: "vertical"; big: boolean; note: string }
  | { mode: "horizontal"; servers: number; note: string };

const STEPS: Step[] = [
  { mode: "vertical", big: false, note: "Start: a single app server handles all the traffic." },
  {
    mode: "vertical",
    big: true,
    note: "Scale UP (vertical): give that one machine more CPU and RAM. Fast and simple — but there is a hard ceiling, and it is still a single point of failure.",
  },
  {
    mode: "horizontal",
    servers: 2,
    note: "Scale OUT (horizontal): put a load balancer in front and run several servers. Capacity grows by adding machines, not by buying a bigger one.",
  },
  { mode: "horizontal", servers: 3, note: "Add servers as traffic rises — throughput grows almost linearly." },
  {
    mode: "horizontal",
    servers: 4,
    note: "If one server dies, the load balancer routes around it — no downtime. The trade-off: servers must be stateless and coordinated.",
  },
];

const box = "grid place-items-center rounded-xl border border-emerald-400/50 bg-emerald-400/10 text-emerald-300";

export function ScalingSim() {
  const reduce = useReducedMotion();
  const steps = useMemo(() => STEPS, []);
  const player = useStepPlayer(steps, 1500);
  const cur = player.current;

  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <div className="flex min-h-[230px] items-center justify-center">
        {cur.mode === "vertical" ? (
          <div className="flex flex-col items-center gap-3">
            <div className="font-mono text-xs uppercase tracking-wider text-primary">Vertical · scale up</div>
            <motion.div
              layout={!reduce}
              className={box}
              animate={{ width: cur.big ? 150 : 92, height: cur.big ? 150 : 92 }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
            >
              <Server className={cur.big ? "h-9 w-9" : "h-7 w-7"} />
            </motion.div>
            <div className="font-mono text-xs text-muted-foreground">
              {cur.big ? "1 server · 32 vCPU · 128 GB" : "1 server · 4 vCPU · 16 GB"}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <div className="font-mono text-xs uppercase tracking-wider text-primary">Horizontal · scale out</div>
            <div className="grid h-12 w-12 place-items-center rounded-xl border border-violet-400/50 bg-violet-400/10 text-violet-300">
              <Split className="h-5 w-5" />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <AnimatePresence mode="popLayout">
                {Array.from({ length: cur.servers }).map((_, i) => (
                  <motion.div
                    key={i}
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, scale: 0.6, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className={`${box} h-12 w-12`}
                  >
                    <Server className="h-5 w-5" />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div className="font-mono text-xs text-muted-foreground">
              {cur.servers} servers behind 1 load balancer
            </div>
          </div>
        )}
      </div>

      <SimControls
        isPlaying={player.isPlaying}
        atStart={player.atStart}
        atEnd={player.atEnd}
        index={player.index}
        total={player.total}
        speed={player.speed}
        note={cur.note}
        onToggle={player.toggle}
        onStepBack={player.stepBack}
        onStepForward={player.stepForward}
        onReset={player.reset}
        onSpeed={player.setSpeed}
      />
    </div>
  );
}
