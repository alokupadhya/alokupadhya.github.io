import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Users, Globe, Split, Server, Zap, Database } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useStepPlayer } from "../useStepPlayer";
import { SimControls } from "./SimControls";

type Node = {
  id: string;
  label: string;
  icon: LucideIcon;
  color: string;
  x: number; // % of container width
  y: number; // % of container height
  appearStep: number;
};

type Edge = { from: string; to: string; appearStep: number };

const NODES: Node[] = [
  { id: "client", label: "Client", icon: Users, color: "#38bdf8", x: 8, y: 50, appearStep: 0 },
  { id: "cdn", label: "CDN", icon: Globe, color: "#22d3ee", x: 31, y: 16, appearStep: 5 },
  { id: "lb", label: "Load Balancer", icon: Split, color: "#a78bfa", x: 31, y: 62, appearStep: 1 },
  { id: "server1", label: "App Server", icon: Server, color: "#34d399", x: 56, y: 36, appearStep: 2 },
  { id: "server2", label: "App Server", icon: Server, color: "#34d399", x: 56, y: 82, appearStep: 2 },
  { id: "cache", label: "Cache", icon: Zap, color: "#fbbf24", x: 82, y: 28, appearStep: 4 },
  { id: "db", label: "Database", icon: Database, color: "#fb7185", x: 82, y: 66, appearStep: 3 },
];

const EDGES: Edge[] = [
  // CDN delivers static assets back to the client (flow points to the user).
  { from: "cdn", to: "client", appearStep: 5 },
  { from: "client", to: "lb", appearStep: 1 },
  { from: "lb", to: "server1", appearStep: 2 },
  { from: "lb", to: "server2", appearStep: 2 },
  { from: "server1", to: "db", appearStep: 3 },
  { from: "server2", to: "db", appearStep: 3 },
  { from: "server1", to: "cache", appearStep: 4 },
  { from: "server2", to: "cache", appearStep: 4 },
  { from: "cache", to: "db", appearStep: 4 },
];

const STEPS = [
  { note: "Every system begins with clients — browsers and mobile apps sending requests." },
  { note: "A load balancer is the front door: it spreads incoming traffic so no single server is overwhelmed." },
  { note: "Stateless app servers run your business logic. Add more of them to scale horizontally." },
  { note: "A database persists data durably — the system's source of truth." },
  { note: "A cache keeps hot data in memory, cutting latency and load on the database." },
  { note: "A CDN serves static assets from edge locations physically close to users." },
  { note: "Altogether: clients → CDN / load balancer → app servers → cache → database — the backbone of most scalable systems." },
];

const byId = (id: string) => NODES.find((n) => n.id === id)!;

export function SystemArchitectureSim() {
  const reduce = useReducedMotion();
  const steps = useMemo(() => STEPS, []);
  const player = useStepPlayer(steps, 1100);
  const s = player.index;

  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <div className="overflow-x-auto">
        <div className="relative mx-auto h-[330px] min-w-[600px]">
          {/* Edges */}
          <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
            {EDGES.map((e, i) => {
              const a = byId(e.from);
              const b = byId(e.to);
              const visible = e.appearStep <= s;
              const fresh = e.appearStep === s;
              return (
                <motion.line
                  key={i}
                  x1={`${a.x}%`}
                  y1={`${a.y}%`}
                  x2={`${b.x}%`}
                  y2={`${b.y}%`}
                  stroke={fresh ? a.color : "rgba(255,255,255,0.22)"}
                  strokeWidth={fresh ? 2.5 : 1.5}
                  strokeLinecap="round"
                  strokeDasharray="5 7"
                  initial={false}
                  animate={{
                    opacity: visible ? 1 : 0,
                    // Negative offset marches the dashes from source → destination.
                    strokeDashoffset: reduce || !visible ? 0 : [0, -24],
                  }}
                  transition={{
                    opacity: { duration: reduce ? 0 : 0.4 },
                    strokeDashoffset:
                      reduce || !visible
                        ? { duration: 0 }
                        : { repeat: Infinity, ease: "linear", duration: fresh ? 0.5 : 1.1 },
                  }}
                />
              );
            })}
          </svg>

          {/* Nodes */}
          {NODES.map((n) => {
            const Icon = n.icon;
            const visible = n.appearStep <= s;
            const fresh = n.appearStep === s;
            return (
              <motion.div
                key={n.id}
                className="absolute flex w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
                initial={false}
                animate={{
                  opacity: visible ? 1 : 0.15,
                  scale: reduce ? 1 : fresh ? 1.12 : visible ? 1 : 0.85,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
              >
                <div
                  className="grid h-12 w-12 place-items-center rounded-xl border backdrop-blur"
                  style={{
                    background: `${n.color}1f`,
                    borderColor: `${n.color}66`,
                    color: n.color,
                    boxShadow: fresh ? `0 0 22px ${n.color}66` : "none",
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
