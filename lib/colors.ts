// Selects a deterministic gradient pair per user id so each author feels
// visually distinct without needing an avatar image.
export function authorGradient(userId: number): string {
  const pairs = [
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
  const [from, to] = pairs[userId % pairs.length];
  return `bg-gradient-to-br ${from} ${to}`;
}

export function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .slice(0, 2)
    .join("");
}
