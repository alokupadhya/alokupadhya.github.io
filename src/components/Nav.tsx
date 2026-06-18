import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const items = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "learning", label: "10x Learning" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`flex items-center gap-1 rounded-full px-2 py-2 transition-all duration-500 ${
          scrolled ? "glass-strong glow-blue" : "glass"
        }`}
      >
        <a href="#home" className="flex items-center gap-2 px-4 py-1.5 font-display font-bold">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-primary text-xs text-primary-foreground">
            A
          </span>
          <span className="hidden text-sm sm:inline">Alok.dev</span>
        </a>
        <div className="mx-2 hidden h-5 w-px bg-border lg:block" />
        <div className="hidden items-center gap-1 lg:flex">
          {items.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
            >
              {it.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="ml-2 rounded-full bg-gradient-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition-transform hover:scale-105"
        >
          Hire Me
        </a>
        <button
          onClick={() => setOpen(!open)}
          className="ml-1 grid h-8 w-8 place-items-center rounded-full lg:hidden"
          aria-label="Menu"
        >
          <div className="space-y-1">
            <span className="block h-0.5 w-4 bg-foreground" />
            <span className="block h-0.5 w-4 bg-foreground" />
          </div>
        </button>
      </nav>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong absolute top-20 mx-4 flex w-[calc(100%-2rem)] flex-col gap-1 rounded-2xl p-3 lg:hidden"
        >
          {items.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-2.5 text-sm hover:bg-white/5"
            >
              {it.label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
}
