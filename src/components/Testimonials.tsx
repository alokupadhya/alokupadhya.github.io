import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const items = [
  { q: "Alok delivered a complex SaaS platform from scratch — clean architecture, on-time, and rock-solid in production.", n: "Sarah M.", r: "Founder, ConstructionButton" },
  { q: "Best engineer we've worked with. Took our email infra from buckling to handling millions of sends daily.", n: "James R.", r: "CTO, WeAreAppointments" },
  { q: "Deep technical expertise paired with real product thinking. Alok is a partner, not a freelancer.", n: "Priya S.", r: "Product Lead, Gobbler.AI" },
  { q: "Shipped our entire video conferencing room with screen share and chat — flawlessly integrated EnableX.", n: "David K.", r: "PM, OneCourt" },
  { q: "Our automation throughput 10x'd after his redesign. The man knows queues, Redis and scale.", n: "Mia L.", r: "Engineering Director" },
  { q: "Architecturally brilliant. Code quality is among the cleanest I've seen in 15 years.", n: "Arjun T.", r: "Senior Architect" },
];

export function Testimonials() {
  const row = [...items, ...items];
  return (
    <section className="relative overflow-hidden py-32">
      <div className="container relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-3xl"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-mono">
            <span className="h-1 w-1 rounded-full bg-primary" /> 06 — Testimonials
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Trusted by teams <span className="text-gradient-primary">that ship</span>
          </h2>
        </motion.div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-background to-transparent" />
        <div className="flex gap-5 animate-marquee" style={{ width: "max-content" }}>
          {row.map((t, i) => (
            <div key={i} className="glass w-[380px] shrink-0 rounded-3xl p-7">
              <Quote className="h-6 w-6 text-primary opacity-60" />
              <p className="mt-4 text-sm leading-relaxed text-foreground/90">"{t.q}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary font-bold text-primary-foreground">
                  {t.n[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.n}</div>
                  <div className="text-xs text-muted-foreground">{t.r}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
