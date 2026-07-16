import Link from "next/link";
import { Story } from "@/lib/api";
import { authorGradient, initials, relativeTime, domain } from "@/lib/colors";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, MessageSquare, ArrowBigUp } from "lucide-react";

export function StoryCard({ story, rank }: { story: Story; rank: number }) {
  const host = domain(story.url);
  return (
    <Link href={`/posts/${story.id}`} className="group block">
      <Card className="h-full overflow-hidden border-border/60 transition-all duration-200 hover:-translate-y-0.5 hover:border-border hover:shadow-md">
        <CardHeader className="space-y-3 pb-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white ${authorGradient(story.by)}`}
              >
                {initials(story.by)}
              </span>
              <span className="text-xs text-muted-foreground truncate">@{story.by}</span>
            </div>
            <Badge variant="secondary" className="font-mono text-[10px] shrink-0">
              #{rank}
            </Badge>
          </div>
          <h3 className="line-clamp-3 text-base font-semibold leading-snug tracking-tight group-hover:text-foreground">
            {story.title}
          </h3>
          {host && (
            <p className="text-xs text-muted-foreground/80 truncate">{host}</p>
          )}
        </CardHeader>
        <CardContent className="pb-3">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <ArrowBigUp className="h-3.5 w-3.5" />
              {story.score}
            </span>
            <span className="inline-flex items-center gap-1">
              <MessageSquare className="h-3.5 w-3.5" />
              {story.descendants ?? 0}
            </span>
            <span>{relativeTime(story.time)}</span>
          </div>
        </CardContent>
        <CardFooter className="pt-0 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 transition-colors group-hover:text-foreground">
            Read discussion <ArrowUpRight className="h-3 w-3" />
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}
