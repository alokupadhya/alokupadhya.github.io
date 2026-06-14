import { motion } from "framer-motion";

const items = [
  {
    role: "Technical Lead", company: "Wepro Solutions", time: "Jun 2024 — Present",
    points: ["Leading engineering teams, sprint planning & deployments", "Architecting scalable infra and SaaS systems", "Driving technical strategy with global clients"],
  },
  {
    role: "Senior Full Stack Developer", company: "Wepro Solutions", time: "Jun 2023 — Jun 2024",
    points: ["Led enterprise app development using MERN + Laravel", "Owned architecture and deployment workflows", "Maintained engineering standards across teams"],
  },
  {
    role: "Full Stack Developer", company: "Wepro Solutions", time: "Jun 2020 — Jun 2022",
    points: ["Built scalable web apps using ReactJS, Laravel & Node.js", "Shipped UI/UX, backend systems and cloud deployments"],
  },
  {
    role: "Freelance Full Stack Developer", company: "Suezway", time: "Jun 2018 — Jun 2020",
    points: ["Developed startup-based SaaS and CRM platforms", "Owned end-to-end client delivery"],
  },
  {
    role: "R&D Intern", company: "Thapar Institute", time: "Jan 2018 — May 2018",
    points: ["Built Android app translating English text → Indian Sign Language", "Engineered scrapers and dataset pipelines"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-32">
      <div className="container relative z-10 mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-3xl"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-mono">
            <span className="h-1 w-1 rounded-full bg-primary" /> 04 — Journey
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            A timeline of <span className="text-gradient-primary">building</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Glowing line */}
          <div
            className="absolute left-4 top-0 h-full w-px md:left-1/2 md:-translate-x-px"
            style={{ background: "linear-gradient(180deg, transparent, oklch(0.72 0.22 250 / 0.5), oklch(0.68 0.25 305 / 0.5), transparent)" }}
          />

          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className={`relative mb-10 flex items-start gap-6 md:gap-0 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Node */}
              <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2">
                <div className="relative">
                  <div className="absolute -inset-2 rounded-full bg-gradient-primary opacity-60 blur-md animate-glow" />
                  <div className="relative h-3 w-3 rounded-full bg-gradient-primary" />
                </div>
              </div>

              <div className={`ml-12 w-full md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                <motion.div whileHover={{ y: -4 }} className="glass rounded-2xl p-6">
                  <div className="mb-2 font-mono text-xs text-primary">{it.time}</div>
                  <h3 className="font-display text-xl font-bold">{it.role}</h3>
                  <div className="text-sm text-muted-foreground">{it.company}</div>
                  <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                    {it.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="text-primary">→</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
