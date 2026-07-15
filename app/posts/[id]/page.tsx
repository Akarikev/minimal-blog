import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllPosts, getAuthor, getPost } from "@/lib/api";
import { authorGradient, initials } from "@/lib/colors";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getPost(Number(id));
  return { title: `${capitalize(post.title)} — minimal/blog` };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: idStr } = await params;
  const id = Number(idStr);
  if (!Number.isFinite(id)) notFound();

  const post = await getPost(id);
  if (!post) notFound();
  const author = await getAuthor(post.userId);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10 sm:py-16">
        <Button asChild variant="ghost" size="sm" className="mb-8 -ml-2 gap-1.5 text-muted-foreground">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" /> All posts
          </Link>
        </Button>

        <article className="space-y-8">
          <header className="space-y-5">
            <Badge variant="secondary" className="font-mono">
              Post #{post.id}
            </Badge>
            <h1 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              {capitalize(post.title)}
            </h1>
          </header>

          <Separator />

          <div className="flex items-center gap-3">
            <span
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-white ${authorGradient(post.userId)}`}
            >
              {initials(author.name)}
            </span>
            <div className="text-sm">
              <p className="font-medium leading-none">{author.name}</p>
              <p className="mt-1 text-muted-foreground">@{author.username}</p>
            </div>
          </div>

          <div className="prose prose-neutral max-w-none text-base leading-relaxed text-foreground/90 dark:prose-invert">
            <p className="text-balance first-letter:text-3xl first-letter:font-semibold first-letter:tracking-tight">
              {capitalize(post.body)}
            </p>
            <p className="text-muted-foreground">{capitalize(post.body)}</p>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <Button asChild variant="outline" size="sm">
              <Link href="/">← Back home</Link>
            </Button>
            <span className="text-xs text-muted-foreground">userId: {post.userId}</span>
          </div>
        </article>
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
