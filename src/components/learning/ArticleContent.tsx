import { Lightbulb, Info, TriangleAlert, CircleX, MessageSquare, Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Block, Section } from "@/data/learning";
import { CodeBlock } from "./CodeBlock";
import { cn } from "@/lib/utils";

const CALLOUT: Record<string, { icon: LucideIcon; color: string; label: string }> = {
  tip: { icon: Lightbulb, color: "#34d399", label: "Tip" },
  note: { icon: Info, color: "#38bdf8", label: "Note" },
  warning: { icon: TriangleAlert, color: "#fb7185", label: "Watch out" },
  mistake: { icon: CircleX, color: "#fb7185", label: "Common mistake" },
  interview: { icon: MessageSquare, color: "#a78bfa", label: "Interview angle" },
};

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "p":
      return <p className="text-[15px] leading-relaxed text-foreground/90">{block.text}</p>;

    case "list": {
      if (block.ordered) {
        return (
          <ol className="list-decimal space-y-2 pl-5">
            {block.items.map((it, i) => (
              <li key={i} className="pl-1 text-sm leading-relaxed text-muted-foreground">
                {it}
              </li>
            ))}
          </ol>
        );
      }
      return (
        <ul className="space-y-2.5">
          {block.items.map((it, i) => (
            <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                <Check className="h-3 w-3" />
              </span>
              {it}
            </li>
          ))}
        </ul>
      );
    }

    case "callout": {
      const c = CALLOUT[block.tone];
      const Icon = c.icon;
      return (
        <div className="rounded-2xl border p-4" style={{ borderColor: `${c.color}55`, background: `${c.color}12` }}>
          <div className="mb-1.5 flex items-center gap-2 font-mono text-xs font-semibold" style={{ color: c.color }}>
            <Icon className="h-4 w-4" />
            {block.title ?? c.label}
          </div>
          <p className="text-sm leading-relaxed text-foreground/85">{block.text}</p>
        </div>
      );
    }

    case "table":
      return (
        <div className="glass overflow-x-auto rounded-2xl">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                {block.headers.map((h, i) => (
                  <th
                    key={i}
                    className="border-b border-border/60 px-4 py-2.5 text-left font-mono text-xs uppercase tracking-wider text-muted-foreground"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr key={ri} className="border-b border-border/40 last:border-0">
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={cn(
                        "px-4 py-2.5 align-top text-foreground/85",
                        ci === 0 && "font-medium text-foreground",
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "code":
      if (block.python !== undefined && block.javascript !== undefined) {
        return <CodeBlock python={block.python} javascript={block.javascript} />;
      }
      return (
        <pre className="glass overflow-auto whitespace-pre rounded-2xl p-4 font-mono text-sm text-foreground/90">
          {block.code ?? block.python ?? block.javascript}
        </pre>
      );

    case "diagram": {
      const C = block.Component;
      return <C />;
    }
  }
}

function SectionHeading({ index, label }: { index: string; label: string }) {
  return (
    <h2 className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
      <span className="text-primary">{index}</span>
      {label}
    </h2>
  );
}

export function ArticleContent({ sections }: { sections: Section[] }) {
  return (
    <div className="space-y-12">
      {sections.map((sec, i) => (
        <section key={sec.id}>
          <SectionHeading index={String(i + 1).padStart(2, "0")} label={sec.title} />
          <div className="space-y-4">
            {sec.blocks.map((b, bi) => (
              <BlockView key={bi} block={b} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
