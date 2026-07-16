// HackerNews API — public Firebase RTDB endpoint. No auth, no rate limits.
// https://github.com/HackerNews/API

export type Story = {
  id: number;
  by: string;
  title: string;
  url?: string;
  score: number;
  time: number; // unix seconds
  descendants: number; // total comment count
  kids?: number[]; // top-level comment ids
  type: "story" | "job" | "poll";
};

const HN = "https://hacker-news.firebaseio.com/v0";

// Always hit the network live — this is a blog demo, not a build-time snapshot.
async function jget<T>(path: string): Promise<T | null> {
  const res = await fetch(`${HN}${path}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`HN request failed: ${res.status}`);
  return res.json() as Promise<T>;
}

// Fetch a slice of the top-stories list and hydrate each id in parallel.
// We cap the slice so the index page stays snappy and we don't slam HN.
export async function getTopStories(limit = 30): Promise<Story[]> {
  const ids = await jget<number[]>("/topstories.json");
  if (!ids) return [];
  const slice = ids.slice(0, limit);
  const stories = await Promise.all(slice.map((id) => jget<Story>(`/item/${id}.json`)));
  // Filter nulls and anything that isn't a story (rare for topstories, but defensive).
  return stories.filter((s): s is Story => !!s && s.type === "story" && !!s.title);
}

export async function getStory(id: number): Promise<Story | null> {
  const s = await jget<Story>(`/item/${id}.json`);
  if (!s || s.type !== "story") return null;
  return s;
}

// For the detail page we also fetch the top-level comments (cap at 10 to stay light).
export type Comment = {
  id: number;
  by?: string;
  time: number;
  text?: string;
  kids?: number[];
  deleted?: boolean;
  dead?: boolean;
};

export async function getComments(ids: number[] | undefined, limit = 10): Promise<Comment[]> {
  if (!ids || ids.length === 0) return [];
  const slice = ids.slice(0, limit);
  const comments = await Promise.all(slice.map((id) => jget<Comment>(`/item/${id}.json`)));
  return comments.filter((c): c is Comment => !!c && !c.deleted && !c.dead && !!c.text);
}
