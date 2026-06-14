import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, Download, Sparkles } from "lucide-react";
import profile from "@/assets/profile.png";

const titles = [
  "Full Stack Engineer",
  "AI Automation Expert",
  "SaaS Architect",
  "Laravel & React Specialist",
  "Scalable Systems Developer",
];

export function Hero() {
  const [idx, setIdx] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const i = setInterval(() => setIdx((p) => (p + 1) % titles.length), 2400);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center top, oklch(0.72 0.22 250 / 0.18), transparent 60%)" }} />
      <div className="noise absolute inset-0" />

      {/* Animated blobs */}
      <div
        className="absolute left-1/4 top-1/4 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl animate-blob"
        style={{ background: "oklch(0.72 0.22 250 / 0.6)" }}
      />
      <div
        className="absolute right-1/4 bottom-1/4 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl animate-blob"
        style={{ background: "oklch(0.68 0.25 305 / 0.6)", animationDelay: "4s" }}
      />

      <div className="container relative z-10 mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for Freelance & Collaboration
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl xl:text-[4.5rem]"
          >
            Building <span className="text-gradient-primary">Scalable</span>{" "}
            Digital Products & <span className="text-gradient-primary">AI-Powered</span> Systems
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg"
          >
            I help businesses build high-performance applications, automation systems,
            and scalable digital experiences. 7+ years of engineering excellence.
          </motion.p>

          {/* Rotating title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 flex h-9 items-center gap-3 font-mono text-sm"
          >
            <span className="text-muted-foreground">{">"} role:</span>
            <div className="relative h-7 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={idx}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="block text-gradient-primary font-semibold"
                >
                  {titles[idx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-10 flex flex-wrap gap-x-10 gap-y-4"
          >
            {[
              ["7+", "Years"],
              ["100+", "Projects"],
              ["50+", "Clients"],
              ["10+", "Domains"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-2xl font-bold text-gradient-primary">{n}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column: profile image with the actions stacked beneath it */}
        <div className="flex flex-col items-center gap-10">
        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ transform: `translate(${mouse.x}px, ${mouse.y}px)` }}
          className="relative w-full max-w-sm"
        >
          {/* Gradient border */}
          <div
            className="absolute -inset-1 rounded-3xl opacity-60 blur-xl animate-glow"
            style={{ background: "linear-gradient(135deg, oklch(0.72 0.22 250), oklch(0.68 0.25 305))" }}
          />
          <div className="glass-strong relative overflow-hidden rounded-3xl p-3">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={profile}
                alt="Alok Kumar Upadhya"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent" />
            </div>

            {/* Floating glass info card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="glass-strong absolute -bottom-3 -left-3 rounded-2xl p-4"
            >
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Currently</div>
              <div className="mt-0.5 text-sm font-semibold">Technical Lead</div>
              <div className="text-xs text-muted-foreground">Wepro Solutions</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="glass-strong absolute -right-3 top-8 rounded-2xl p-3"
            >
              <div className="font-mono text-[10px] text-emerald-400">● ONLINE</div>
              <div className="mt-1 text-xs font-semibold">India · IST</div>
            </motion.div>
          </div>
        </motion.div>

          {/* Actions — moved under the profile image */}
          <div className="w-full max-w-sm">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex justify-center gap-4"
            >
              <a
                href="#projects"
                className="magnetic-btn group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-xs font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                <Sparkles className="h-4 w-4" />
                View Projects
              </a>
              <a
                href="/Alok_Upadhya_CV.pdf"
                download
                className="glass group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold transition-all hover:bg-white/10"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                Download Resume
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.5 }, y: { duration: 2, repeat: Infinity } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
