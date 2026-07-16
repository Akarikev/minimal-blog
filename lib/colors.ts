// Deterministic gradient pair derived from a username string so each HN author
// feels visually distinct without needing an avatar image.
const PAIRS = [
  ["from-rose-500", "to-orange-400"],
  ["from-amber-500", "to-pink-500"],
  ["from-emerald-500", "to-cyan-500"],
  ["from-sky-500", "to-indigo-500"],
  ["from-violet-500", "to-fuchsia-500"],
  ["from-fuchsia-500", "to-rose-500"],
  ["from-lime-500", "to-emerald-500"],
  ["from-teal-500", "to-blue-500"],
  ["from-indigo-500", "to-purple-500"],
  ["from-pink-500", "to-amber-400"],
] as const;

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function authorGradient(seed: string): string {
  const [from, to] = PAIRS[hash(seed) % PAIRS.length];
  return `bg-gradient-to-br ${from} ${to}`;
}

export function initials(name: string): string {
  const cleaned = name.replace(/^"|"$/g, "").trim();
  // HN "by" is a single username like "pg" or "dhouston", so just take the first 2 chars.
  return cleaned.slice(0, 2).toUpperCase();
}

export function relativeTime(unixSeconds: number): string {
  const diff = Date.now() / 1000 - unixSeconds;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 86400 * 30) return `${Math.floor(diff / 86400)}d ago`;
  if (diff < 86400 * 365) return `${Math.floor(diff / (86400 * 30))}mo ago`;
  return `${Math.floor(diff / (86400 * 365))}y ago`;
}

export function domain(url?: string): string | null {
  if (!url) return null;
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return host;
  } catch {
    return null;
  }
}
