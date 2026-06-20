import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { getCategory } from "@/data/learning";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/learn/$category")({
  loader: ({ params }) => {
    const category = getCategory(params.category);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ params }) => {
    const category = getCategory(params.category);
    return {
      meta: [
        { title: category ? `${category.title} — 10x Learning` : "Not found — 10x Learning" },
        ...(category ? [{ name: "description", content: category.description }] : []),
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 font-mono text-xs text-muted-foreground">
        <Link to="/learn" className="transition-colors hover:text-foreground">
          Learn
        </Link>
        <span>/</span>
        <span className="text-foreground">{category.title}</span>
      </nav>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {category.title}
      </motion.h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{category.description}</p>

      <div className="mt-10 space-y-10">
        {category.subcategories.map((sub) => (
          <section key={sub.slug}>
            <h2 className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <span className="h-1 w-1 rounded-full bg-primary" />
              {sub.title}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {sub.topics.map((t, i) => {
                const available = t.status === "available";
                const hasDiagram =
                  !!t.Simulation ||
                  (t.content?.some((sec) => sec.blocks.some((b) => b.kind === "diagram")) ?? false);

                const body = (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-bold">{t.title}</h3>
                      {available ? (
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                      ) : (
                        <Lock className="mt-1 h-4 w-4 shrink-0 text-muted-foreground/50" />
                      )}
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{t.summary}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {t.complexity && (
                        <Badge variant="secondary" className="font-mono text-[10px]">
                          {t.complexity.time}
                        </Badge>
                      )}
                      {available && hasDiagram && (
                        <Badge variant="outline" className="font-mono text-[10px] text-primary">
                          Live sim
                        </Badge>
                      )}
                      {!available && (
                        <Badge variant="outline" className="font-mono text-[10px] text-muted-foreground">
                          Coming soon
                        </Badge>
                      )}
                    </div>
                  </>
                );

                return available ? (
                  <motion.div
                    key={t.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -4 }}
                  >
                    <Link
                      to="/learn/$category/$topic"
                      params={{ category: category.slug, topic: t.slug }}
                      className="group glass relative block overflow-hidden rounded-2xl p-5"
                    >
                      {body}
                    </Link>
                  </motion.div>
                ) : (
                  <div
                    key={t.slug}
                    className="glass relative overflow-hidden rounded-2xl p-5 opacity-55"
                    aria-disabled="true"
                  >
                    {body}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
