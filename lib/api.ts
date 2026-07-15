// JSONPlaceholder types — free, no auth, returns 100 posts.
export type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

export type Author = {
  id: number;
  name: string;
  username: string;
  email: string;
};

const BASE = "https://jsonplaceholder.typicode.com";

// Always hit the network live — this is a blog demo, not a build-time snapshot.
async function jget<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export async function getAllPosts(): Promise<Post[]> {
  return jget<Post[]>("/posts");
}

export async function getPost(id: number): Promise<Post> {
  return jget<Post>(`/posts/${id}`);
}

export async function getAuthor(id: number): Promise<Author> {
  return jget<Author>(`/users/${id}`);
}

export async function getAuthorMany(ids: number[]): Promise<Record<number, Author>> {
  // JSONPlaceholder supports `users?ids=` for batched user lookup.
  const qs = ids.join(",");
  const list = await jget<Author[]>(`/users?ids=${qs}`);
  return Object.fromEntries(list.map((a) => [a.id, a]));
}
