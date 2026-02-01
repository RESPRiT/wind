import { useMemo } from "react";
import { useQuery, useQueries } from "@tanstack/react-query";
import { fetchStations, fetchWeatherData } from "../api/asos";
import { calculateWind, calculateRelativeHumidity } from "../lib/weather";
import { selectRandomStations } from "../lib/random";
import type {
  WeatherStation,
  WeatherDataResponse,
  WeatherPoint,
} from "../schemas/api";

export type Location = {
  name: string;
  lat: number;
  long: number;
  temp: number;
  wind: { speed: number; angle: number };
  humid: number;
  precip: number;
  startDate: Date;
  endDate: Date;
};

type AverageWeather = {
  temperature: number;
  wind_x: number;
  wind_y: number;
  dewpoint: number;
  precip: number;
};

function calculateAverageWeather(
  points: WeatherPoint[],
): AverageWeather | null {
  if (points.length === 0) return null;

  const filteredPoints = points.filter((p) => Object.values(p).includes(null));

  return {
    temperature:
      filteredPoints.reduce((sum, p) => sum + p.temperature!, 0) /
      filteredPoints.length,
    wind_x:
      filteredPoints.reduce((sum, p) => sum + p.wind_x!, 0) /
      filteredPoints.length,
    wind_y:
      filteredPoints.reduce((sum, p) => sum + p.wind_y!, 0) /
      filteredPoints.length,
    dewpoint:
      filteredPoints.reduce((sum, p) => sum + p.dewpoint!, 0) /
      filteredPoints.length,
    precip:
      filteredPoints.reduce((sum, p) => sum + p.precip!, 0) /
      filteredPoints.length,
  };
}

function transformToLocation(
  station: WeatherStation,
  weatherData: WeatherDataResponse,
): Location | null {
  const avgWeather = calculateAverageWeather(weatherData.points);
  if (!avgWeather) return null;

  const wind = calculateWind(avgWeather.wind_x, avgWeather.wind_y);
  const humid = calculateRelativeHumidity(
    avgWeather.temperature,
    avgWeather.dewpoint,
  );

  return {
    name: station.station_name,
    lat: station.latitude,
    long: station.longitude,
    temp: avgWeather.temperature,
    wind,
    humid,
    precip: avgWeather.precip,
    startDate: weatherData.start_date,
    endDate: weatherData.end_date,
  };
}

export function useTodaysWeatherData() {
  const stationsQuery = useQuery({
    queryKey: ["stations"],
    queryFn: fetchStations,
  });

  const selectedStations = useMemo(() => {
    if (!stationsQuery.data) return [];
    return selectRandomStations(stationsQuery.data, 15, new Date());
  }, [stationsQuery.data]);

  const weatherQueries = useQueries({
    queries: selectedStations.map((station) => ({
      queryKey: ["weather", station.station_id],
      queryFn: () => fetchWeatherData(station.station_id),
      enabled: !!station.station_id,
    })),
  });

  const locations = useMemo(() => {
    return selectedStations
      .map((station, index) => {
        const weatherData = weatherQueries[index]?.data;

        if (
          !weatherData ||
          weatherQueries[index].isError ||
          weatherData.points.length === 0
        ) {
          if (weatherData?.points.length === 0) {
            console.warn(
              `Station ${station.station_id} has no weather data points`,
            );
          } else if (weatherQueries[index].isError) {
            console.log(weatherQueries[index]);
            console.warn(`Failed to load weather for ${station.station_id}`);
          }
          return null;
        }

        return transformToLocation(station, weatherData);
      })
      .filter((loc): loc is Location => loc !== null)
      .slice(0, 5);
  }, [selectedStations, weatherQueries]);

  const isLoading =
    stationsQuery.isLoading || weatherQueries.some((q) => q.isLoading);

  return { locations, isLoading };
}
