import { motion } from "framer-motion";
import { Code, Layers, Brain, Zap, Users, Plug, Cloud, Gauge } from "lucide-react";

const services = [
  { icon: Code, t: "Full Stack Development", d: "End-to-end web applications built on Laravel, React, MERN — production-ready, scalable, secure." },
  { icon: Layers, t: "SaaS Development", d: "Multi-tenant SaaS platforms with billing, role-based access, analytics and admin systems." },
  { icon: Brain, t: "AI Integration", d: "OpenAI, custom LLM pipelines, embeddings, agents and AI-powered product features." },
  { icon: Zap, t: "Automation Systems", d: "Workflow engines, queue-based processors, scheduled jobs and intelligent automations." },
  { icon: Users, t: "CRM & Lead Systems", d: "Custom CRMs, lead-scoring engines, sales pipelines and integrated marketing tooling." },
  { icon: Plug, t: "API Development", d: "REST, webhooks, third-party integrations, auth flows (OAuth/JWT) and developer platforms." },
  { icon: Cloud, t: "Cloud Deployment", d: "AWS, Docker, DigitalOcean, CI/CD pipelines and zero-downtime production deployments." },
  { icon: Gauge, t: "Performance Optimization", d: "Database tuning, caching strategies, server hardening and frontend perf audits." },
];

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="container relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-3xl"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-mono">
            <span className="h-1 w-1 rounded-full bg-primary" /> 05 — Services
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            What I <span className="text-gradient-primary">build</span> for you
          </h2>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="glass group relative overflow-hidden rounded-2xl p-6"
            >
              <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: "var(--gradient-primary)" }} />
              <div className="relative">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl glass-strong text-primary transition-all duration-500 group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
