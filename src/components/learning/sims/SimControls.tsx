import { Play, Pause, SkipBack, SkipForward, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const SPEEDS = [
  { label: "0.5×", ms: 1200 },
  { label: "1×", ms: 700 },
  { label: "2×", ms: 320 },
];

type Props = {
  isPlaying: boolean;
  atStart: boolean;
  atEnd: boolean;
  index: number;
  total: number;
  speed: number;
  note?: string;
  onToggle: () => void;
  onStepBack: () => void;
  onStepForward: () => void;
  onReset: () => void;
  onSpeed: (ms: number) => void;
};

const iconBtn =
  "grid h-9 w-9 place-items-center rounded-lg glass-strong text-foreground transition-colors hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent";

export function SimControls({
  isPlaying,
  atStart,
  atEnd,
  index,
  total,
  speed,
  note,
  onToggle,
  onStepBack,
  onStepForward,
  onReset,
  onSpeed,
}: Props) {
  return (
    <div className="mt-5">
      {note && (
        <div className="mb-3 min-h-[2.5rem] rounded-xl glass px-4 py-2.5 font-mono text-xs text-muted-foreground sm:text-sm">
          {note}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5">
          <button onClick={onStepBack} disabled={atStart} className={iconBtn} aria-label="Step back">
            <SkipBack className="h-4 w-4" />
          </button>
          <button
            onClick={onToggle}
            className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary text-primary-foreground transition-transform hover:scale-105"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
          </button>
          <button
            onClick={onStepForward}
            disabled={atEnd}
            className={iconBtn}
            aria-label="Step forward"
          >
            <SkipForward className="h-4 w-4" />
          </button>
          <button onClick={onReset} disabled={atStart} className={iconBtn} aria-label="Reset">
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        <div className="ml-auto flex items-center gap-1.5 rounded-full glass p-1">
          {SPEEDS.map((s) => (
            <button
              key={s.ms}
              onClick={() => onSpeed(s.ms)}
              className={cn(
                "rounded-full px-2.5 py-1 font-mono text-xs transition-colors",
                speed === s.ms
                  ? "bg-gradient-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="font-mono text-xs text-muted-foreground">
          {Math.min(index + 1, total)} / {total}
        </div>
      </div>
    </div>
  );
}
