import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Check, Clock, HardDrive } from "lucide-react";
import { getTopic } from "@/data/learning";
import { CodeBlock } from "@/components/learning/CodeBlock";
import { ArticleContent } from "@/components/learning/ArticleContent";

export const Route = createFileRoute("/learn/$category_/$topic")({
  loader: ({ params }) => {
    const found = getTopic(params.category, params.topic);
    if (!found) throw notFound();
    return found;
  },
  head: ({ params }) => {
    const found = getTopic(params.category, params.topic);
    return {
      meta: [
        { title: found ? `${found.topic.title} — 10x Learning` : "Not found — 10x Learning" },
        ...(found ? [{ name: "description", content: found.topic.summary }] : []),
      ],
    };
  },
  component: TopicPage,
});

function SectionHeading({ index, label }: { index: string; label: string }) {
  return (
    <h2 className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
      <span className="text-primary">{index}</span>
      {label}
    </h2>
  );
}

function TopicPage() {
  const { category, subcategory, topic } = Route.useLoaderData();
  const Simulation = topic.Simulation;

  return (
    <article className="mx-auto max-w-3xl">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
        <Link to="/learn" className="transition-colors hover:text-foreground">
          Learn
        </Link>
        <span>/</span>
        <Link
          to="/learn/$category"
          params={{ category: category.slug }}
          className="transition-colors hover:text-foreground"
        >
          {category.title}
        </Link>
        <span>/</span>
        <span className="text-muted-foreground/70">{subcategory.title}</span>
        <span>/</span>
        <span className="text-foreground">{topic.title}</span>
      </nav>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{topic.title}</h1>

        {topic.complexity && (
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full glass px-3 py-1 font-mono text-xs">
              <Clock className="h-3.5 w-3.5 text-primary" /> Time {topic.complexity.time}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full glass px-3 py-1 font-mono text-xs">
              <HardDrive className="h-3.5 w-3.5 text-primary" /> Space {topic.complexity.space}
            </span>
          </div>
        )}
      </motion.div>

      {topic.status === "coming-soon" ? (
        <div className="mt-8 rounded-2xl glass p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-wider text-primary">Coming soon</p>
          <p className="mt-3 text-muted-foreground">{topic.summary}</p>
          <p className="mt-4 text-sm text-muted-foreground/70">
            This lesson is being written — explore the available topics in the meantime.
          </p>
        </div>
      ) : topic.content && topic.content.length > 0 ? (
        <>
          {/* Lede */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg leading-relaxed text-muted-foreground"
          >
            {topic.summary}
          </motion.p>

          <div className="mt-12">
            <ArticleContent sections={topic.content} />
          </div>

          {/* Recap */}
          {topic.keyPoints && topic.keyPoints.length > 0 && (
            <section className="mt-12">
              <SectionHeading index={String(topic.content.length + 1).padStart(2, "0")} label="Recap" />
              <ul className="space-y-2.5">
                {topic.keyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                      <Check className="h-3 w-3" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      ) : (
        <>
          {/* Summary */}
          <section className="mt-10">
            <SectionHeading index="01" label="Summary" />
            <p className="text-base leading-relaxed text-foreground/90">{topic.summary}</p>
            {topic.keyPoints && topic.keyPoints.length > 0 && (
              <ul className="mt-5 space-y-2.5">
                {topic.keyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                      <Check className="h-3 w-3" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Simulation */}
          {Simulation && (
            <section className="mt-12">
              <SectionHeading index="02" label="Visual simulation" />
              <Simulation />
            </section>
          )}

          {/* Code */}
          {topic.code && (
            <section className="mt-12">
              <SectionHeading index={Simulation ? "03" : "02"} label="Implementation" />
              <CodeBlock python={topic.code.python} javascript={topic.code.javascript} />
            </section>
          )}
        </>
      )}

      {/* Footer nav */}
      <div className="mt-14 border-t border-border/60 pt-6">
        <Link
          to="/learn/$category"
          params={{ category: category.slug }}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          ← More {category.title}
        </Link>
      </div>
    </article>
  );
}
