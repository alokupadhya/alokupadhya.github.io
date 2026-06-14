import { motion } from "framer-motion";
import { Code2, Cpu, Database, Sparkles } from "lucide-react";

const highlights = [
  "Laravel", "React", "MERN Stack", "AI Integration",
  "Email Marketing Tech", "Lead Generation", "Financial Tech",
  "SaaS Development", "Automation Systems",
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-dots opacity-30" />
      <div className="absolute left-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "oklch(0.72 0.22 250 / 0.5)" }} />

      <div className="container relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-mono">
            <span className="h-1 w-1 rounded-full bg-primary" /> 01 — About
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Engineering at the intersection of <span className="text-gradient-primary">scale & intelligence</span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6 text-lg leading-relaxed text-muted-foreground"
          >
            <p>
              I'm <span className="text-foreground font-medium">Alok Kumar Upadhya</span> — a senior
              full-stack engineer with 7+ years architecting SaaS platforms, AI automation systems,
              and high-throughput web applications used by global teams.
            </p>
            <p>
              Currently leading engineering at <span className="text-foreground font-medium">Wepro Solutions</span>,
              I bridge product strategy and deep technical execution — from real-time video
              conferencing systems to large-scale email infrastructure and AI-powered SaaS.
            </p>
            <p>
              Masters in Computer Application from <span className="text-foreground font-medium">Thapar Institute</span>.
              Equally at home in Laravel monoliths, MERN microservices, and edge-deployed AI pipelines.
            </p>

            <div className="flex flex-wrap gap-2 pt-4">
              {highlights.map((h, i) => (
                <motion.span
                  key={h}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="glass rounded-full px-3 py-1 text-xs font-medium text-foreground"
                >
                  {h}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: Code2, n: "7+", l: "Years Building" },
              { icon: Sparkles, n: "100+", l: "Projects Shipped" },
              { icon: Database, n: "50+", l: "Global Clients" },
              { icon: Cpu, n: "10+", l: "Domains Covered" },
            ].map((c, i) => (
              <motion.div
                key={c.l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass group relative overflow-hidden rounded-2xl p-6"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-50"
                  style={{ background: "var(--gradient-primary)" }} />
                <c.icon className="mb-3 h-6 w-6 text-primary" />
                <div className="font-display text-3xl font-bold text-gradient-primary">{c.n}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{c.l}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
