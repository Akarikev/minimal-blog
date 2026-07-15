import Link from "next/link";
import { getAllPosts, getAuthorMany } from "@/lib/api";
import { authorGradient, initials } from "@/lib/colors";
import { SiteHeader } from "@/components/site-header";
import { PostSearch } from "@/components/post-search";
import { Badge } from "@/components/ui/badge";

export default async function HomePage() {
  const [posts, authors] = await Promise.all([
    getAllPosts(),
    getAuthorMany(Array.from({ length: 10 }, (_, i) => i + 1)),
  ]);

  const featured = posts[0];
  const featuredAuthor = authors[featured.userId];

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:py-16">
        {/* Hero */}
        <section className="mb-12 sm:mb-16">
          <Badge variant="secondary" className="mb-4">
            minimal / blog
          </Badge>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            A quiet corner of the internet.
          </h1>
          <p className="mt-4 max-w-prose text-balance text-base text-muted-foreground sm:text-lg">
            {posts.length} posts streamed live from a free public API. Search, click in,
            read. Nothing else.
          </p>
        </section>

        {/* Featured post */}
        <section className="mb-12 sm:mb-16">
          <Link href={`/posts/${featured.id}`} className="group block">
            <article className="grid gap-6 rounded-2xl border border-border/60 bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border hover:shadow-md sm:p-10">
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white ${authorGradient(featured.userId)}`}
                >
                  {initials(featuredAuthor?.name ?? "")}
                </span>
                <span>{featuredAuthor?.name ?? `Author #${featured.userId}`}</span>
                <span aria-hidden>·</span>
                <span className="font-mono">Featured</span>
              </div>
              <h2 className="text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                {capitalize(featured.title)}
              </h2>
              <p className="text-balance text-muted-foreground">{capitalize(featured.body)}</p>
              <span className="inline-flex w-fit items-center gap-1 text-sm font-medium text-foreground underline-offset-4 group-hover:underline">
                Read the post →
              </span>
            </article>
          </Link>
        </section>

        {/* Search + grid */}
        <section>
          <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            All posts
          </h2>
          <PostSearch posts={posts} authors={authors} />
        </section>
      </main>

      <footer className="border-t border-border/40 py-10 text-center text-xs text-muted-foreground">
        Built with Next.js + shadcn/ui · Data from jsonplaceholder.typicode.com
      </footer>
    </>
  );
}

function capitalize(s: string): string {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}
