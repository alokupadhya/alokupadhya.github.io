import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Monitor, Router, Server } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useStepPlayer } from "../useStepPlayer";
import { SimControls } from "./SimControls";

type Node = { id: string; label: string; icon: LucideIcon; color: string; x: number; y: number };

const NODES: Node[] = [
  { id: "browser", label: "Browser", icon: Monitor, color: "#38bdf8", x: 12, y: 55 },
  { id: "dns", label: "DNS Resolver", icon: Router, color: "#a78bfa", x: 50, y: 18 },
  { id: "server", label: "Web Server", icon: Server, color: "#34d399", x: 88, y: 55 },
];

type Step = { note: string; from?: string; to?: string; active: string[] };

const STEPS: Step[] = [
  { note: "You type a URL and press Enter. First, the browser needs the server's IP address.", active: ["browser"] },
  { note: "DNS lookup — the browser asks a DNS resolver to translate the domain name into an IP.", from: "browser", to: "dns", active: ["browser", "dns"] },
  { note: "The resolver replies with the IP address (e.g. 93.184.216.34).", from: "dns", to: "browser", active: ["browser", "dns"] },
  { note: "TCP + TLS handshake — the browser opens a secure connection to that IP.", from: "browser", to: "server", active: ["browser", "server"] },
  { note: "HTTP request — the browser sends `GET /page` over the open connection.", from: "browser", to: "server", active: ["server"] },
  { note: "The server runs your code, queries data, and builds a response.", active: ["server"] },
  { note: "HTTP response — HTML/CSS/JS travels back, and the browser renders the page.", from: "server", to: "browser", active: ["browser"] },
];

const byId = (id: string) => NODES.find((n) => n.id === id)!;

export function RequestLifecycleSim() {
  const reduce = useReducedMotion();
  const steps = useMemo(() => STEPS, []);
  const player = useStepPlayer(steps, 1300);
  const cur = player.current;
  const a = cur.from ? byId(cur.from) : null;
  const b = cur.to ? byId(cur.to) : null;

  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <div className="overflow-x-auto">
        <div className="relative mx-auto h-[220px] min-w-[560px]">
          <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
            {a && b && (
              <motion.line
                key={player.index}
                x1={`${a.x}%`}
                y1={`${a.y}%`}
                x2={`${b.x}%`}
                y2={`${b.y}%`}
                stroke={a.color}
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeDasharray="5 7"
                animate={{ strokeDashoffset: reduce ? 0 : [0, -24] }}
                transition={reduce ? { duration: 0 } : { repeat: Infinity, ease: "linear", duration: 0.5 }}
              />
            )}
          </svg>

          {NODES.map((n) => {
            const Icon = n.icon;
            const active = cur.active.includes(n.id);
            return (
              <motion.div
                key={n.id}
                className="absolute flex w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
                animate={{ scale: reduce ? 1 : active ? 1.1 : 1, opacity: active ? 1 : 0.55 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
              >
                <div
                  className="grid h-12 w-12 place-items-center rounded-xl border backdrop-blur"
                  style={{
                    background: `${n.color}1f`,
                    borderColor: `${n.color}66`,
                    color: n.color,
                    boxShadow: active ? `0 0 22px ${n.color}66` : "none",
                  }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-center text-[11px] font-medium text-foreground/90">{n.label}</span>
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
