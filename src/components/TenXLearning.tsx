import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, GraduationCap, Lock } from "lucide-react";
import { categories } from "@/data/learning";
import { cn } from "@/lib/utils";

export function TenXLearning() {
  return (
    <section id="learning" className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-grid opacity-[0.15]" />
      <div
        className="absolute left-0 top-1/3 h-[420px] w-[420px] rounded-full opacity-20 blur-3xl"
        style={{ background: "oklch(0.72 0.22 250 / 0.4)" }}
      />

      <div className="container relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-wrap items-end justify-between gap-6"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-mono text-xs">
              <span className="h-1 w-1 rounded-full bg-primary" /> 06 — 10x Learning
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              A place I <span className="text-gradient-primary">think out loud</span>
            </h2>
            <p className="mt-5 max-w-xl text-muted-foreground">
              An interactive library of CS topics — each with a clear summary, Python &amp; JavaScript
              code, and a live visual simulation you can step through.
            </p>
          </div>

          <Link
            to="/learn"
            className="magnetic-btn group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            <GraduationCap className="h-4 w-4" />
            Explore the hub
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => {
            const Icon = c.icon;
            const available = c.status === "available";
            const topicCount = c.subcategories.reduce((n, s) => n + s.topics.length, 0);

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
                  <h3 className="font-display text-xl font-bold">{c.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm text-muted-foreground">{c.description}</p>
                  <div className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {available ? `${topicCount} topic${topicCount === 1 ? "" : "s"}` : "Coming soon"}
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
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -6 }}
              >
                <Link
                  to="/learn/$category"
                  params={{ category: c.slug }}
                  className={cn(className, "block")}
                >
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
    </section>
  );
}
