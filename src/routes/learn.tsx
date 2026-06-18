import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/learn")({
  component: LearnLayout,
});

function LearnLayout() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.18]" />
      <div
        className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full opacity-20 blur-3xl"
        style={{ background: "oklch(0.68 0.25 305 / 0.4)" }}
      />

      <header className="sticky top-0 z-40 border-b border-border/60 glass-strong">
        <div className="container mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <Link to="/learn" className="flex items-center gap-2 font-display text-sm font-bold">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-gradient-primary text-[10px] text-primary-foreground">
              10
            </span>
            <span className="hidden sm:inline">
              10x <span className="text-gradient-primary">Learning</span>
            </span>
          </Link>
        </div>
      </header>

      <main className="container relative z-10 mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <Outlet />
      </main>
    </div>
  );
}
