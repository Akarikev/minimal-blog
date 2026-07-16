import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUp, MessageSquare, ExternalLink, CornerDownRight } from "lucide-react";
import { getStory, getComments } from "@/lib/api";
import { authorGradient, initials, relativeTime, domain } from "@/lib/colors";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const revalidate = 600; // re-fetch a story every 10 min

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const story = await getStory(Number(id));
  if (!story) return { title: "Story not found — minimal/blog" };
  return { title: `${story.title} — minimal/blog` };
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: idStr } = await params;
  const id = Number(idStr);
  if (!Number.isFinite(id)) notFound();

  const story = await getStory(id);
  if (!story) notFound();

  const comments = await getComments(story.kids, 8);
  const host = domain(story.url);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10 sm:py-16">
        <Button asChild variant="ghost" size="sm" className="mb-8 -ml-2 gap-1.5 text-muted-foreground">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" strokeWidth={2.25} /> All stories
          </Link>
        </Button>

        <article className="space-y-8">
          <header className="space-y-5">
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="font-mono tabular-nums">
                #{story.id}
              </Badge>
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {relativeTime(story.time)}
              </span>
            </div>
            <h1 className="font-serif text-balance text-3xl font-normal leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
              {story.title}
            </h1>
            {host && (
              <a
                href={story.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {host} <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.25} />
              </a>
            )}
          </header>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border/60 bg-card/60 px-4 py-3">
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-white ${authorGradient(story.by)}`}
              >
                {initials(story.by)}
              </span>
              <div className="text-sm">
                <p className="font-medium leading-none">@{story.by}</p>
                <p className="mt-1 text-muted-foreground">
                  submitted{" "}
                  <span className="font-mono tabular-nums">{relativeTime(story.time)}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                <ArrowUp className="h-3 w-3" strokeWidth={2.25} /> {story.score} points
              </span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                <MessageSquare className="h-3 w-3" strokeWidth={2.25} /> {story.descendants ?? 0} comments
              </span>
            </div>
          </div>

          {story.url && (
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <a href={story.url} target="_blank" rel="noreferrer">
                Open original article <ExternalLink className="h-4 w-4" strokeWidth={2.25} />
              </a>
            </Button>
          )}

          <Separator />

          {/* Top comments preview */}
          <section className="space-y-5">
            <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Top comments
            </h2>
            {comments.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border/60 p-8 text-center text-sm text-muted-foreground">
                No discussion yet — be the first to chime in on Hacker News.
              </div>
            ) : (
              <ul className="space-y-4">
                {comments.map((c) => (
                  <li
                    key={c.id}
                    className="space-y-2 rounded-xl border border-border/60 bg-card/40 p-4"
                  >
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CornerDownRight className="h-3 w-3" strokeWidth={2.25} />
                      <span
                        className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-semibold text-white ${authorGradient(c.by ?? "anon")}`}
                      >
                        {initials(c.by ?? "??")}
                      </span>
                      <span>@{c.by ?? "anonymous"}</span>
                      <span aria-hidden>·</span>
                      <span className="font-mono tabular-nums">{relativeTime(c.time)}</span>
                    </div>
                    <p
                      className="text-sm leading-relaxed text-foreground/90"
                      dangerouslySetInnerHTML={{ __html: sanitize(c.text ?? "") }}
                    />
                  </li>
                ))}
              </ul>
            )}
            <Button asChild variant="ghost" size="sm" className="text-muted-foreground">
              <a
                href={`https://news.ycombinator.com/item?id=${story.id}`}
                target="_blank"
                rel="noreferrer"
              >
                See all <span className="font-mono tabular-nums">{story.descendants ?? 0}</span>{" "}
                comments on HN →
              </a>
            </Button>
          </section>

          <Separator />

          <div className="flex items-center justify-between">
            <Button asChild variant="outline" size="sm">
              <Link href="/">← Back home</Link>
            </Button>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              story #{story.id}
            </span>
          </div>
        </article>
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

// HN comments are HTML. Strip script/style and the most dangerous tags/attrs.
function sanitize(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/ on\w+="[^"]*"/gi, "")
    .replace(/ on\w+='[^']*'/gi, "")
    .replace(/javascript:/gi, "");
}
