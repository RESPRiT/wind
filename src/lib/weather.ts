/**
 * Calculate wind speed and angle from x and y components
 * @param wind_x - Wind speed in x direction (mph)
 * @param wind_y - Wind speed in y direction (mph)
 * @returns Object with speed (mph) and angle (degrees, meteorological convention: 0° = North, 90° = East)
 */
export function calculateWind(
  wind_x: number,
  wind_y: number,
): { speed: number; angle: number } {
  const speed = Math.sqrt(wind_x * wind_x + wind_y * wind_y);

  // Calculate angle in degrees (atan2 returns radians)
  // atan2(y, x) gives angle from positive x-axis
  let angle = (Math.atan2(wind_y, wind_x) * 180) / Math.PI;

  // Convert to meteorological convention (0° = North, clockwise)
  // Math angle: 0° = East, counterclockwise
  // Meteorological: 0° = North, clockwise
  angle = 90 - angle;

  // Normalize to 0-360 range
  if (angle < 0) {
    angle += 360;
  }

  return { speed, angle };
}

/**
 * Calculate relative humidity from temperature and dewpoint
 * Uses the Magnus formula
 * @param temperature - Temperature in Fahrenheit
 * @param dewpoint - Dewpoint in Fahrenheit
 * @returns Relative humidity as a percentage (0-100)
 */
export function calculateRelativeHumidity(
  temperature: number,
  dewpoint: number,
): number {
  // Convert Fahrenheit to Celsius
  const tempC = ((temperature - 32) * 5) / 9;
  const dewpointC = ((dewpoint - 32) * 5) / 9;

  // Magnus formula constants
  const a = 17.625;
  const b = 243.04;

  // Calculate saturation vapor pressure at dewpoint and temperature
  const numerator = Math.exp((a * dewpointC) / (b + dewpointC));
  const denominator = Math.exp((a * tempC) / (b + tempC));

  const relativeHumidity = 100 * (numerator / denominator);

  // Clamp to 0-100 range
  return Math.max(0, Math.min(100, relativeHumidity));
}
