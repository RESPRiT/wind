import { createContext, use, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchStations, fetchWeatherData } from "../api/asos";
import { calculateWind, calculateRelativeHumidity } from "../lib/weather";
import type { WeatherStation } from "../schemas/api";

type Location = {
  name: string;
  lat: number;
  long: number;
  temp: number;
  wind: {
    speed: number;
    angle: number;
  };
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

type GameContextValue = {
  score: number;
  prevLocations: Location[];
  nextLocations: Location[];
  choices: {
    temp: boolean;
    wind: boolean;
    humid: boolean;
    precip: boolean;
  };
  todayStation: WeatherStation | undefined;
  averageWeather: AverageWeather | null;
  wind: { speed: number; angle: number };
  relativeHumidity: number;
  dateRangeText: string;
  isLoading: boolean;
};

const GameContext = createContext<GameContextValue | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const { data: stations } = useQuery({
    queryKey: ["stations"],
    queryFn: fetchStations,
  });

  // TODO: Determine today's location dynamically
  // For now, using a hard-coded station ID
  const todayStationId = "OMAA"; // Abu Dhabi International Airport

  const { data: weatherData } = useQuery({
    queryKey: ["weather", todayStationId],
    queryFn: () => fetchWeatherData(todayStationId),
    enabled: !!todayStationId,
  });

  const todayStation = stations?.find(
    (station) => station.station_id === todayStationId,
  );

  const averageWeather = weatherData?.points.length
    ? {
        temperature:
          weatherData.points.reduce(
            (sum, point) => sum + point.temperature,
            0,
          ) / weatherData.points.length,
        wind_x:
          weatherData.points.reduce(
            (sum, point) => sum + (point.wind_x ?? 0),
            0,
          ) / weatherData.points.length,
        wind_y:
          weatherData.points.reduce(
            (sum, point) => sum + (point.wind_y ?? 0),
            0,
          ) / weatherData.points.length,
        dewpoint:
          weatherData.points.reduce((sum, point) => sum + point.dewpoint, 0) /
          weatherData.points.length,
        precip:
          weatherData.points.reduce(
            (sum, point) => sum + (point.precip ?? 0),
            0,
          ) / weatherData.points.length,
      }
    : null;

  const wind = averageWeather
    ? calculateWind(averageWeather.wind_x, averageWeather.wind_y)
    : { speed: 0, angle: 0 };

  const relativeHumidity = averageWeather
    ? calculateRelativeHumidity(
        averageWeather.temperature,
        averageWeather.dewpoint,
      )
    : 0;

  const dateRangeText = weatherData
    ? `Data from ${weatherData.start_date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })} to ${weatherData.end_date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })}`
    : "Data from ... to ...";

  const value: GameContextValue = {
    score: 0,
    prevLocations: [],
    nextLocations: [],
    choices: {
      temp: false,
      wind: false,
      humid: false,
      precip: false,
    },
    todayStation,
    averageWeather,
    wind,
    relativeHumidity,
    dateRangeText,
    isLoading: !todayStation || !weatherData,
  };

  return <GameContext value={value}>{children}</GameContext>;
};

export const useGameState = () => {
  const context = use(GameContext);

  if (context === undefined)
    throw new Error("useGameState used outside of GameProvider");

  return context;
};
