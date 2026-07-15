import Link from "next/link";
import { Post, Author } from "@/lib/api";
import { authorGradient, initials } from "@/lib/colors";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

export function PostCard({ post, author }: { post: Post; author?: Author }) {
  const authorName = author?.name ?? `Author #${post.userId}`;
  return (
    <Link href={`/posts/${post.id}`} className="group block">
      <Card className="h-full overflow-hidden border-border/60 transition-all duration-200 hover:-translate-y-0.5 hover:border-border hover:shadow-md">
        <CardHeader className="space-y-3 pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-semibold text-white ${authorGradient(post.userId)}`}
              >
                {initials(authorName)}
              </span>
              <span className="text-xs text-muted-foreground">{authorName}</span>
            </div>
            <Badge variant="secondary" className="font-mono text-[10px]">
              #{post.id}
            </Badge>
          </div>
          <h3 className="line-clamp-2 text-base font-semibold leading-snug tracking-tight group-hover:text-foreground">
            {capitalize(post.title)}
          </h3>
        </CardHeader>
        <CardContent className="pb-3">
          <p className="line-clamp-3 text-sm text-muted-foreground">{capitalize(post.body)}</p>
        </CardContent>
        <CardFooter className="pt-0 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 transition-colors group-hover:text-foreground">
            Read post <ArrowUpRight className="h-3 w-3" />
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}

function capitalize(s: string): string {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}
