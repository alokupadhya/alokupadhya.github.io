import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 py-12">
      <div
        className="absolute left-0 right-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, oklch(0.72 0.22 250 / 0.6), oklch(0.68 0.25 305 / 0.6), transparent)" }}
      />
      <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-primary font-display text-sm font-bold text-primary-foreground">
            A
          </span>
          <div>
            <div className="font-display font-bold">Alok Kumar Upadhya</div>
            <div className="text-xs text-muted-foreground">© {new Date().getFullYear()} — Crafted with precision.</div>
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <a href="mailto:alokupadhya0@gmail.com" className="hover:text-foreground">Email</a>
          <a href="https://linkedin.com/in/alok-upadhya-29b84a123" target="_blank" rel="noopener" className="hover:text-foreground">LinkedIn</a>
          <a href="https://github.com/alokupadhya" target="_blank" rel="noopener" className="hover:text-foreground">GitHub</a>
        </div>

        <a
          href="#home"
          className="glass group inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all hover:bg-white/10"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
