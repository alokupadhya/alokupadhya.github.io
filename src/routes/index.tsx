import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Services } from "@/components/Services";
import { TenXLearning } from "@/components/TenXLearning";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { CursorGlow } from "@/components/CursorGlow";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alok Kumar Upadhya — Full Stack Engineer & AI Architect" },
      {
        name: "description",
        content:
          "Senior full-stack developer, AI automation engineer and SaaS architect. 7+ years building scalable Laravel, React, and AI-powered products.",
      },
      { property: "og:title", content: "Alok Kumar Upadhya — Full Stack & AI Engineer" },
      { property: "og:description", content: "Building scalable digital products & AI-powered systems." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <a href="#main-content" className="skip-link glass-strong rounded-full px-4 py-2 text-sm font-semibold">
        Skip to content
      </a>
      <CursorGlow />
      <Nav />
      <div id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <TenXLearning />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
