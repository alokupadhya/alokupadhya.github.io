import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { categories } from "@/data/learning";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/learn/")({
  head: () => ({
    meta: [
      { title: "10x Learning — Alok Kumar Upadhya" },
      {
        name: "description",
        content:
          "An interactive library of computer-science topics — summaries, Python/JS code, and live visual simulations.",
      },
    ],
  }),
  component: LearnIndex,
});

function topicCount(catIndex: number) {
  return categories[catIndex].subcategories.reduce((n, s) => n + s.topics.length, 0);
}

function LearnIndex() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 max-w-3xl"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-mono text-xs">
          <span className="h-1 w-1 rounded-full bg-primary" /> 10x Learning
        </div>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Learn by <span className="text-gradient-primary">seeing it run</span>
        </h1>
        <p className="mt-4 text-muted-foreground">
          Pick a category to explore topics with concise summaries, Python &amp; JavaScript code, and
          interactive visual simulations.
        </p>
      </motion.div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => {
          const Icon = c.icon;
          const count = topicCount(i);
          const available = c.status === "available";

          const inner = (
            <>
              <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: "var(--gradient-primary)" }} />
              <div className="relative flex h-full flex-col">
                <div className="mb-4 flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl glass-strong text-primary transition-all duration-500 group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  {available ? (
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  ) : (
                    <Lock className="h-4 w-4 text-muted-foreground/50" />
                  )}
                </div>
                <h2 className="font-display text-xl font-bold">{c.title}</h2>
                <p className="mt-1.5 flex-1 text-sm text-muted-foreground">{c.description}</p>
                <div className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {available ? `${count} topic${count === 1 ? "" : "s"}` : "Coming soon"}
                </div>
              </div>
            </>
          );

          const className = cn(
            "group glass relative overflow-hidden rounded-3xl p-6",
            available ? "hover:border-white/20" : "opacity-55",
          );

          return available ? (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -6 }}
            >
              <Link to="/learn/$category" params={{ category: c.slug }} className={cn(className, "block")}>
                {inner}
              </Link>
            </motion.div>
          ) : (
            <div key={c.slug} className={className} aria-disabled="true">
              {inner}
            </div>
          );
        })}
      </div>
    </div>
  );
}
