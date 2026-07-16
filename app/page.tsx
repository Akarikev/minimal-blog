import Link from "next/link";
import { ArrowBigUp, MessageSquare, ExternalLink, ArrowUpRight } from "lucide-react";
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
          <Badge variant="secondary" className="mb-4">
            minimal / blog · powered by Hacker News
          </Badge>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            What the internet is reading right now.
          </h1>
          <p className="mt-4 max-w-prose text-balance text-base text-muted-foreground sm:text-lg">
            {stories.length} stories streamed live from the Hacker News public API. Search,
            click in, read. Nothing else.
          </p>
        </section>

        {/* Featured story */}
        {featured && (
          <section className="mb-12 sm:mb-16">
            <div className="rounded-2xl border border-border/60 bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border hover:shadow-md sm:p-10">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white ${authorGradient(featured.by)}`}
                  >
                    {initials(featured.by)}
                  </span>
                  <span>@{featured.by}</span>
                  <span aria-hidden>·</span>
                  <span>{relativeTime(featured.time)}</span>
                  <span aria-hidden>·</span>
                  <span className="font-mono">Featured</span>
                </div>
                <div className="hidden sm:flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <ArrowBigUp className="h-3.5 w-3.5" />
                    {featured.score}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageSquare className="h-3.5 w-3.5" />
                    {featured.descendants ?? 0}
                  </span>
                </div>
              </div>
              <h2 className="text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                {featured.title}
              </h2>
              {domain(featured.url) && (
                <p className="mt-2 text-sm text-muted-foreground">{domain(featured.url)}</p>
              )}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button asChild size="sm">
                  <Link href={`/posts/${featured.id}`}>
                    Read discussion <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
                {featured.url && (
                  <Button asChild variant="outline" size="sm">
                    <a href={featured.url} target="_blank" rel="noreferrer">
                      Visit source <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Search + grid */}
        <section>
          <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">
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
