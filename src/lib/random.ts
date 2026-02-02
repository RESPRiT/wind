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

export function createSeededRandom(seed: number) {
  return function () {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateNormalRandom(
  min: number,
  max: number,
  random: () => number,
): number {
  // Box-Muller transform to generate normal distribution
  const u1 = random();
  const u2 = random();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);

  // Calculate mean and std dev to cover the range well
  const mean = (min + max) / 2;
  const stdDev = (max - min) / 6; // ~99.7% of values within range (3 sigma)

  // Scale to desired distribution
  const value = mean + z * stdDev;

  // Clamp to [min, max]
  return Math.max(min, Math.min(max, value));
}

export type FakeWeatherData = {
  fakeTemp?: number;
  fakeWind?: { speed: number; angle: number };
  fakeHumid?: number;
  fakePrecip?: number;
};

export function generateFakeWeatherData(
  stationId: string,
  date: Date,
): FakeWeatherData {
  // Generate date hash
  const dateHash = hashDate(date);

  // Create base seed from station ID and date
  let stationSeed = 0;
  for (let i = 0; i < stationId.length; i++) {
    stationSeed += stationId.charCodeAt(i) * (i + 1);
  }
  const baseSeed = stationSeed + dateHash;

  // Create random generators for each parameter
  const tempDecisionRandom = createSeededRandom(baseSeed);
  const tempRandom = createSeededRandom(baseSeed + 100);

  const precipDecisionRandom = createSeededRandom(baseSeed + 1000);
  const precipRandom = createSeededRandom(baseSeed + 1100);

  const windSpeedDecisionRandom = createSeededRandom(baseSeed + 2000);
  const windSpeedRandom = createSeededRandom(baseSeed + 2100);

  const windAngleDecisionRandom = createSeededRandom(baseSeed + 3000);
  const windAngleRandom = createSeededRandom(baseSeed + 3100);

  const humidDecisionRandom = createSeededRandom(baseSeed + 4000);
  const humidRandom = createSeededRandom(baseSeed + 4100);

  // Generate fake values with 50/50 chance of being undefined
  const fakeTemp = tempDecisionRandom() > 0.5
    ? generateNormalRandom(-20, 120, tempRandom)
    : undefined;

  const fakePrecip = precipDecisionRandom() > 0.5
    ? generateNormalRandom(0, 2.0, precipRandom)
    : undefined;

  const fakeWindSpeed = windSpeedDecisionRandom() > 0.5
    ? generateNormalRandom(0, 30, windSpeedRandom)
    : undefined;

  const fakeWindAngle = windAngleDecisionRandom() > 0.5
    ? windAngleRandom() * 360
    : undefined;

  const fakeWind = fakeWindSpeed !== undefined && fakeWindAngle !== undefined
    ? { speed: fakeWindSpeed, angle: fakeWindAngle }
    : undefined;

  const fakeHumid = humidDecisionRandom() > 0.5
    ? generateNormalRandom(0, 100, humidRandom)
    : undefined;

  return {
    fakeTemp,
    fakeWind,
    fakeHumid,
    fakePrecip,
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
