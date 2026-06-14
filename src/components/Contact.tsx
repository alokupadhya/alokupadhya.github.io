import { motion } from "framer-motion";
import { Mail, Linkedin, Github, MessageCircle, Phone, ArrowUpRight } from "lucide-react";

const channels = [
  { icon: Mail, label: "Email", value: "alokupadhya0@gmail.com", href: "mailto:alokupadhya0@gmail.com" },
  { icon: Linkedin, label: "LinkedIn", value: "alok-upadhya-29b84a123", href: "https://linkedin.com/in/alok-upadhya-29b84a123" },
  { icon: Github, label: "GitHub", value: "alokupadhya", href: "https://github.com/alokupadhya" },
  { icon: MessageCircle, label: "WhatsApp", value: "+91 987 707 9796", href: "https://wa.me/919877079796" },
  { icon: Phone, label: "Phone", value: "+91 987 707 9796", href: "tel:+919877079796" },
];

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-32">
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, oklch(0.72 0.22 250 / 0.15), transparent 70%)" }}
      />
      <div className="container relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for Freelance & Collaboration
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Let's build something <span className="text-gradient-primary">amazing</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Have a project in mind, or want to discuss an idea? Reach out through any channel below.
          </p>
          <a
            href="mailto:alokupadhya0@gmail.com"
            className="magnetic-btn mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-8 py-4 text-sm font-semibold text-primary-foreground"
          >
            Let's Build Something Amazing
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="glass group relative flex items-center gap-4 overflow-hidden rounded-2xl p-5"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: "var(--gradient-primary)" }} />
              <div className="relative grid h-12 w-12 place-items-center rounded-xl glass-strong text-primary transition-all duration-500 group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                <c.icon className="h-5 w-5" />
              </div>
              <div className="relative min-w-0 flex-1">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
                <div className="truncate text-sm font-semibold">{c.value}</div>
              </div>
              <ArrowUpRight className="relative h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
