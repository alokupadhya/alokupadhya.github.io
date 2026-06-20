import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { useStepPlayer } from "../useStepPlayer";
import { SimControls } from "./SimControls";

export type FlowNode = { id: string; label: string; icon: LucideIcon; color: string; x: number; y: number };
export type FlowEdge = { id: string; from: string; to: string };
export type FlowStep = { note: string; nodes?: string[]; edges?: string[] };

/**
 * Reusable node/edge/step diagram. All nodes are always on screen; each step
 * highlights a subset of nodes and "flows" a subset of edges (marching dashes
 * in the source node's colour). Drives a shared step player + controls.
 */
export function FlowDiagram({
  nodes,
  edges,
  steps,
  height = 240,
  minWidth = 580,
  speed = 1200,
}: {
  nodes: FlowNode[];
  edges: FlowEdge[];
  steps: FlowStep[];
  height?: number;
  minWidth?: number;
  speed?: number;
}) {
  const reduce = useReducedMotion();
  const memoSteps = useMemo(() => steps, [steps]);
  const player = useStepPlayer(memoSteps, speed);
  const cur = player.current;

  const activeNodes = new Set(cur.nodes ?? []);
  const activeEdges = new Set(cur.edges ?? []);
  const anyActive = activeNodes.size > 0;
  const byId = (id: string) => nodes.find((n) => n.id === id)!;

  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <div className="overflow-x-auto">
        <div className="relative mx-auto" style={{ height, minWidth }}>
          <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
            {edges.map((e) => {
              const a = byId(e.from);
              const b = byId(e.to);
              const on = activeEdges.has(e.id);
              return (
                <motion.line
                  key={e.id}
                  x1={`${a.x}%`}
                  y1={`${a.y}%`}
                  x2={`${b.x}%`}
                  y2={`${b.y}%`}
                  stroke={on ? a.color : "rgba(255,255,255,0.13)"}
                  strokeWidth={on ? 2.5 : 1.5}
                  strokeLinecap="round"
                  strokeDasharray="5 7"
                  animate={{ strokeDashoffset: reduce || !on ? 0 : [0, -24] }}
                  transition={
                    reduce || !on ? { duration: 0 } : { repeat: Infinity, ease: "linear", duration: 0.5 }
                  }
                />
              );
            })}
          </svg>

          {nodes.map((n) => {
            const Icon = n.icon;
            const on = activeNodes.has(n.id);
            return (
              <motion.div
                key={n.id}
                className="absolute flex w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
                animate={{ scale: reduce ? 1 : on ? 1.1 : 1, opacity: !anyActive || on ? 1 : 0.5 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
              >
                <div
                  className="grid h-12 w-12 place-items-center rounded-xl border backdrop-blur"
                  style={{
                    background: `${n.color}1f`,
                    borderColor: `${n.color}66`,
                    color: n.color,
                    boxShadow: on ? `0 0 22px ${n.color}66` : "none",
                  }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-center text-[11px] font-medium leading-tight text-foreground/90">
                  {n.label}
                </span>
              </motion.div>
            );
          })}
        </div>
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
