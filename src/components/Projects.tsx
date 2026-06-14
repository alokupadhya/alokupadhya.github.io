import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import construction from "@/assets/project-construction.png";
import appointments from "@/assets/project-appointments.png";
import gobbler from "@/assets/project-gobbler.png";
import email from "@/assets/project-email.png";
import timeline from "@/assets/project-timeline.jpg";
import sticker from "@/assets/project-sticker.jpg";
import cbMobile from "@/assets/project-cb-mobile.jpg";

type Cat = "All" | "SaaS" | "AI" | "Lead Generation" | "Financial Tech" | "Automation" | "Web Apps";

const projects = [
  {
    img: construction, title: "Construction Button",
    desc: "Full-featured SaaS platform for construction professionals — project management, jobsite monitoring, estimates and team operations.",
    stack: ["Laravel", "React", "AWS", "MySQL"],
    impact: "Used daily by construction crews across the US to manage 1000+ active jobsites.",
    cats: ["SaaS", "Web Apps"] as Cat[], large: true,
  },
  {
    img: appointments, title: "WeAreAppointments",
    desc: "Lead generation marketplace connecting financial professionals with pre-set exclusive consumer appointments.",
    stack: ["ReactJS", "Redux", "Laravel", "Stripe", "SendGrid"],
    impact: "Replaced cold-calling for 200+ financial agents — fully automated lead delivery.",
    cats: ["Lead Generation", "Financial Tech", "SaaS"] as Cat[],
  },
  {
    img: gobbler, title: "Gobbler.AI",
    desc: "AI-powered creative platform for generating social media, business, influencer & advertisement content.",
    stack: ["React", "Node.js", "AI APIs", "MongoDB"],
    impact: "AI-first content engine serving creators & SMBs at scale.",
    cats: ["AI", "SaaS"] as Cat[],
  },
  {
    img: email, title: "Large-Scale Mail Infrastructure",
    desc: "High-performance email infrastructure delivering millions of transactional, marketing & promotional emails daily.",
    stack: ["Node.js", "Redis", "Queue Systems", "SMTP", "Docker"],
    impact: "Delivers 1M+ emails/day with 99.9% deliverability across enterprise clients.",
    cats: ["Automation", "SaaS"] as Cat[], large: true,
  },
  {
    img: timeline, title: "ProntoCaseCash Mobile",
    desc: "Native mobile CRM for case-tracking with encrypted PII access, audit timelines and buy-out workflows.",
    stack: ["React Native", "Laravel", "MySQL"],
    impact: "Handles thousands of secure case events monthly with full audit trail.",
    cats: ["Financial Tech", "Web Apps"] as Cat[],
  },
  {
    img: sticker, title: "AI Sticker Maker",
    desc: "Mobile AI tool that converts photos and text prompts into clean, share-ready stickers.",
    stack: ["React Native", "AI Image APIs", "Node.js"],
    impact: "Consumer creative app combining upload-based and generative AI flows.",
    cats: ["AI", "Web Apps"] as Cat[],
  },
  {
    img: cbMobile, title: "Construction Button Mobile",
    desc: "Companion mobile app for jobsite task tracking — resume/complete workflows, real-time status sync, notifications.",
    stack: ["React Native", "Laravel API", "WebSockets"],
    impact: "Field-tested by construction teams to track 10k+ daily tasks.",
    cats: ["SaaS", "Automation"] as Cat[],
  },
];

const cats: Cat[] = ["All", "SaaS", "AI", "Lead Generation", "Financial Tech", "Automation", "Web Apps"];

export function Projects() {
  const [active, setActive] = useState<Cat>("All");
  const [open, setOpen] = useState<number | null>(null);

  const filtered = projects.filter((p) => active === "All" || p.cats.includes(active));

  return (
    <section id="projects" className="relative overflow-hidden py-32">
      <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full opacity-20 blur-3xl"
        style={{ background: "oklch(0.68 0.25 305 / 0.5)" }} />

      <div className="container relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 max-w-3xl"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-mono">
            <span className="h-1 w-1 rounded-full bg-primary" /> 03 — Selected Work
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Products shipped to the <span className="text-gradient-primary">real world</span>
          </h2>
        </motion.div>

        {/* Filters */}
        <div className="mb-10 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                active === c
                  ? "bg-gradient-primary text-primary-foreground"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Bento grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.button
                layout
                key={p.title}
                onClick={() => setOpen(projects.indexOf(p))}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -6 }}
                className={`group glass relative overflow-hidden rounded-3xl p-3 text-left ${
                  p.large ? "lg:col-span-2 lg:row-span-1" : ""
                }`}
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />
                  <div className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full glass-strong opacity-0 transition-opacity group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
                <div className="p-4">
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {p.cats.slice(0, 2).map((c) => (
                      <span key={c} className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-mono uppercase text-muted-foreground">
                        {c}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-xl font-bold">{p.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[200] grid place-items-center bg-background/80 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-3xl p-3"
            >
              <button
                onClick={() => setOpen(null)}
                className="absolute right-5 top-5 z-10 grid h-9 w-9 place-items-center rounded-full glass hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
              <img src={projects[open].img} alt="" className="aspect-video w-full rounded-2xl object-cover" />
              <div className="p-6">
                <h3 className="font-display text-3xl font-bold">{projects[open].title}</h3>
                <p className="mt-3 text-muted-foreground">{projects[open].desc}</p>
                <div className="mt-6">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Business Impact</div>
                  <p className="mt-2 text-foreground">{projects[open].impact}</p>
                </div>
                <div className="mt-6">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Tech Stack</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {projects[open].stack.map((s) => (
                      <span key={s} className="glass rounded-full px-3 py-1 text-xs">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
