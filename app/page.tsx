import Link from "next/link";
import { ArrowUp, MessageSquare, ExternalLink, ArrowUpRight, Sparkles } from "lucide-react";
import { getTopStories } from "@/lib/api";
import { authorGradient, initials, relativeTime, domain } from "@/lib/colors";
import { SiteHeader } from "@/components/site-header";
import { StorySearch } from "@/components/post-search";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const revalidate = 300; // refresh top-stories list every 5 min

export default async function HomePage() {
  const stories = await getTopStories(30);
  const featured = stories[0];

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:py-16">
        {/* Hero */}
        <section className="mb-12 sm:mb-16">
          <Badge variant="secondary" className="mb-5">
            minimal / blog · powered by Hacker News
          </Badge>
          <h1 className="font-serif text-balance text-4xl font-normal leading-[1.05] tracking-tight sm:text-5xl md:text-[3.75rem]">
            What the internet is reading right now.
          </h1>
          <p className="mt-5 max-w-prose text-balance text-base text-muted-foreground sm:text-lg">
            <span className="font-mono tabular-nums">{stories.length}</span> stories streamed
            live from the Hacker News public API. Search, click in, read. Nothing else.
          </p>
        </section>

        {/* Featured story */}
        {featured && (
          <section className="mb-12 sm:mb-16">
            <div className="rounded-2xl border border-border/60 bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border hover:shadow-md sm:p-10">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold text-white ${authorGradient(featured.by)}`}
                  >
                    {initials(featured.by)}
                  </span>
                  <span className="truncate">@{featured.by}</span>
                  <span aria-hidden>·</span>
                  <span className="font-mono tabular-nums">{relativeTime(featured.time)}</span>
                </div>
                <div className="hidden items-center gap-4 text-xs text-muted-foreground sm:flex">
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                    <ArrowUp className="h-3 w-3" strokeWidth={2.25} />
                    {featured.score}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                    <MessageSquare className="h-3 w-3" strokeWidth={2.25} />
                    {featured.descendants ?? 0}
                  </span>
                </div>
              </div>

              <Badge variant="secondary" className="mb-4 gap-1.5 font-mono">
                <Sparkles className="h-3 w-3" strokeWidth={2.25} />
                Featured
              </Badge>

              <h2 className="font-serif text-balance text-[1.75rem] font-normal leading-[1.1] tracking-tight sm:text-4xl">
                {featured.title}
              </h2>
              {domain(featured.url) && (
                <p className="mt-2 text-sm text-muted-foreground">{domain(featured.url)}</p>
              )}

              <div className="mt-7 flex items-center justify-between gap-3 border-t border-border/40 pt-5">
                <div className="flex items-center gap-4 text-xs text-muted-foreground sm:hidden">
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                    <ArrowUp className="h-3 w-3" strokeWidth={2.25} />
                    {featured.score}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                    <MessageSquare className="h-3 w-3" strokeWidth={2.25} />
                    {featured.descendants ?? 0}
                  </span>
                </div>
                <div className="ml-auto flex flex-wrap items-center gap-2">
                  <Button asChild variant="ghost" size="sm" className="text-foreground">
                    <Link href={`/posts/${featured.id}`}>
                      Read discussion <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.25} />
                    </Link>
                  </Button>
                  {featured.url && (
                    <Button asChild variant="outline" size="sm">
                      <a href={featured.url} target="_blank" rel="noreferrer">
                        Visit source <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.25} />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Search + grid */}
        <section>
          <h2 className="mb-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            All stories
          </h2>
          <StorySearch stories={stories} />
        </section>
      </main>

      <footer className="border-t border-border/40 py-10 text-center text-xs text-muted-foreground">
        Built with Next.js + shadcn/ui · Stories from{" "}
        <a
          href="https://news.ycombinator.com"
          target="_blank"
          rel="noreferrer"
          className="underline-offset-4 hover:underline"
        >
          Hacker News
        </a>
      </footer>
    </>
  );
}
