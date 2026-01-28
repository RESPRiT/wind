// helper functions from claude, looks accurate to me
export function calculateWind(
  wind_x: number,
  wind_y: number,
): { speed: number; angle: number } {
  const speed = Math.sqrt(wind_x * wind_x + wind_y * wind_y);

  let angle = (Math.atan2(wind_y, wind_x) * 180) / Math.PI;

  angle = 90 - angle;

  if (angle < 0) {
    angle += 360;
  }

  return { speed, angle };
}

export function calculateRelativeHumidity(
  temperature: number,
  dewpoint: number,
): number {
  const tempC = ((temperature - 32) * 5) / 9;
  const dewpointC = ((dewpoint - 32) * 5) / 9;

  const a = 17.625;
  const b = 243.04;

  const numerator = Math.exp((a * dewpointC) / (b + dewpointC));
  const denominator = Math.exp((a * tempC) / (b + tempC));

  const relativeHumidity = 100 * (numerator / denominator);

  return Math.max(0, Math.min(100, relativeHumidity));
}
