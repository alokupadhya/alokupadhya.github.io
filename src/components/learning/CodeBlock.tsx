import { useEffect, useState } from "react";
import { Copy, Check } from "lucide-react";
import type { HighlighterCore } from "shiki/core";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Lang = "python" | "javascript";

const THEME = "github-dark-default";

// Single shared highlighter across every CodeBlock on the page. The grammars,
// theme and JS regex engine (no WASM) are dynamically imported, so Vite
// code-splits Shiki out of the main bundle — zero cost to the homepage.
let highlighterPromise: Promise<HighlighterCore> | null = null;

function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = (async () => {
      const [{ createHighlighterCore }, { createJavaScriptRegexEngine }, js, py, theme] =
        await Promise.all([
          import("shiki/core"),
          import("shiki/engine/javascript"),
          import("@shikijs/langs/javascript"),
          import("@shikijs/langs/python"),
          import("@shikijs/themes/github-dark-default"),
        ]);
      return createHighlighterCore({
        themes: [theme.default],
        langs: [js.default, py.default],
        engine: createJavaScriptRegexEngine(),
      });
    })();
  }
  return highlighterPromise;
}

export function CodeBlock({ python, javascript }: { python: string; javascript: string }) {
  const [lang, setLang] = useState<Lang>("python");
  const [html, setHtml] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const code = lang === "python" ? python : javascript;

  useEffect(() => {
    let cancelled = false;
    setHtml(null);
    getHighlighter()
      .then((hl) => {
        if (cancelled) return;
        // Strip Shiki's inline background so our glass surface shows through.
        const out = hl
          .codeToHtml(code, { lang, theme: THEME })
          .replace(/background-color:[^;"]+;?/g, "");
        setHtml(out);
      })
      .catch(() => {
        // Highlighter failed to load — the <pre> fallback below stays.
        if (!cancelled) setHtml(null);
      });
    return () => {
      cancelled = true;
    };
  }, [code, lang]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="glass overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between gap-3 border-b border-border/60 px-3 py-2">
        <Tabs value={lang} onValueChange={(v) => setLang(v as Lang)}>
          <TabsList className="bg-white/5">
            <TabsTrigger value="python" className="font-mono text-xs">
              Python
            </TabsTrigger>
            <TabsTrigger value="javascript" className="font-mono text-xs">
              JavaScript
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <button
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <div className="max-h-[460px] overflow-auto">
        {html ? (
          <div
            className="[&_code]:font-mono [&_code]:text-sm [&_pre]:!m-0 [&_pre]:!bg-transparent [&_pre]:p-4"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <pre className="whitespace-pre p-4 font-mono text-sm text-muted-foreground">{code}</pre>
        )}
      </div>
    </div>
  );
}
