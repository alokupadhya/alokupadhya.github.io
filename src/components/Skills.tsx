import { motion } from "framer-motion";
import { Globe, Server, Brain, Cloud, Database, Mail } from "lucide-react";

const categories = [
  {
    icon: Globe, title: "Frontend",
    items: ["React", "Redux", "TailwindCSS", "Material UI", "Bootstrap", "React Native"],
  },
  {
    icon: Server, title: "Backend",
    items: ["Laravel", "Node.js", "Express.js", "REST APIs", "WebSockets", "JWT / OAuth"],
  },
  {
    icon: Brain, title: "AI & Automation",
    items: ["AI APIs", "Automation Systems", "Workflow Engines", "Queue Systems", "Webhooks", "Schedulers"],
  },
  {
    icon: Cloud, title: "Cloud & DevOps",
    items: ["AWS (EC2, S3)", "Docker", "DigitalOcean", "Heroku", "CI/CD", "WHM/cPanel"],
  },
  {
    icon: Database, title: "Databases",
    items: ["MySQL", "MongoDB", "Redis", "Query Tuning", "Optimization", "Schema Design"],
  },
  {
    icon: Mail, title: "Marketing Tech",
    items: ["Email Infrastructure", "SendGrid", "Mailgun", "Lead Gen Systems", "CRM Integration", "Campaign Engines"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="container relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-3xl"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-mono">
            <span className="h-1 w-1 rounded-full bg-primary" /> 02 — Skills
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            A full-spectrum <span className="text-gradient-primary">tech stack</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From pixel-perfect interfaces to distributed backends — every layer, battle-tested.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="glass group relative overflow-hidden rounded-3xl p-7"
            >
              <div
                className="absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: "linear-gradient(135deg, oklch(0.72 0.22 250 / 0.3), oklch(0.68 0.25 305 / 0.3))",
                  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  WebkitMaskComposite: "xor",
                  padding: 1,
                }}
              />
              <div
                className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30"
                style={{ background: "var(--gradient-primary)" }}
              />
              <div className="relative">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground">
                  <cat.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold">{cat.title}</h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cat.items.map((it) => (
                    <span key={it} className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
