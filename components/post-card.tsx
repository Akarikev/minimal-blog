import Link from "next/link";
import { Story } from "@/lib/api";
import { authorGradient, initials, relativeTime, domain } from "@/lib/colors";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, MessageSquare, ArrowUp } from "lucide-react";

export function StoryCard({ story, rank }: { story: Story; rank: number }) {
  const host = domain(story.url);
  return (
    <Link href={`/posts/${story.id}`} className="group block h-full">
      <Card className="flex h-full flex-col border-border/60 transition-all duration-200 hover:-translate-y-0.5 hover:border-border hover:shadow-md">
        <CardHeader className="flex-1 space-y-3 pb-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white ${authorGradient(story.by)}`}
              >
                {initials(story.by)}
              </span>
              <span className="truncate text-xs text-muted-foreground">@{story.by}</span>
            </div>
            <Badge
              variant="secondary"
              className="shrink-0 font-mono text-[10px] tabular-nums"
            >
              #{rank}
            </Badge>
          </div>
          <h3 className="text-balance text-[0.95rem] font-medium leading-snug tracking-tight">
            {story.title}
          </h3>
          {host && (
            <p className="truncate text-xs text-muted-foreground/70">{host}</p>
          )}
        </CardHeader>
        <CardFooter className="mt-auto flex items-center justify-between gap-3 border-t border-border/40 pt-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-3 font-mono tabular-nums">
            <span className="inline-flex items-center gap-1">
              <ArrowUp className="h-3 w-3" strokeWidth={2.25} />
              {story.score}
            </span>
            <span className="inline-flex items-center gap-1">
              <MessageSquare className="h-3 w-3" strokeWidth={2.25} />
              {story.descendants ?? 0}
            </span>
            <span className="hidden sm:inline">{relativeTime(story.time)}</span>
          </div>
          <span className="inline-flex items-center gap-1 transition-colors group-hover:text-foreground">
            Discussion
            <ArrowUpRight className="h-3 w-3" strokeWidth={2.25} />
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}
