// helper functions from claude

function hashDate(date: Date): number {
  const dateString = date.toISOString().split("T")[0]; // "YYYY-MM-DD"
  let hash = 0;
  for (let i = 0; i < dateString.length; i++) {
    hash = (hash << 5) - hash + dateString.charCodeAt(i);
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

function createSeededRandom(seed: number) {
  return function () {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function selectRandomStations<T>(
  array: T[],
  count: number,
  date: Date,
): T[] {
  const seed = hashDate(date);
  const random = createSeededRandom(seed);
  const shuffled = [...array].sort(() => random() - 0.5);
  return shuffled.slice(0, count);
}
