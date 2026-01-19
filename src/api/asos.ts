import {
  WeatherDataResponseSchema,
  WeatherStationsResponseSchema,
  type WeatherDataResponse,
  type WeatherStationsResponse,
} from "../schemas/api";

export async function fetchStations(): Promise<WeatherStationsResponse> {
  const url = "https://sfc.windbornesystems.com/stations";

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch stations list: ${res.statusText}`);
  }

  const stations = await res.json();
  // TODO: Handle for corrupted data, instead of letting Zod error
  //  I think that I can just let react query re-attempt as needed?
  return WeatherStationsResponseSchema.parse(stations);
}

export async function fetchWeatherData(
  id: string,
): Promise<WeatherDataResponse> {
  const url = `https://sfc.windbornesystems.com/historical_weather?station=${id}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(
      `Failed to fetch weather data for station ${id}: ${res.statusText}`,
    );
  }

  const data = await res.json();
  return WeatherDataResponseSchema.parse(data);
}
