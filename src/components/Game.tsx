import { useQuery } from "@tanstack/react-query";
import { Map, TileLayer, View } from "react-openlayers";
import { fetchStations, fetchWeatherData } from "../api/asos";
import { calculateRelativeHumidity, calculateWind } from "../lib/weather";
import MeterHumid from "./MeterHumid";
import MeterPrecip from "./MeterPrecip";
import MeterTemp from "./MeterTemp";
import MeterWind from "./MeterWind";
import { useGeographic } from "ol/proj";
import OSM from "ol/source/OSM";

function Game() {
  useGeographic();
  // Fetch all weather stations
  const { data: stations } = useQuery({
    queryKey: ["stations"],
    queryFn: fetchStations,
  });

  // TODO: Determine today's location dynamically
  // For now, using a hard-coded station ID
  const todayStationId = "OMAA"; // Abu Dhabi International Airport

  // Fetch weather data for today's location
  const { data: weatherData } = useQuery({
    queryKey: ["weather", todayStationId],
    queryFn: () => fetchWeatherData(todayStationId),
    enabled: !!todayStationId,
  });

  // Find today's station from the stations list
  const todayStation = stations?.find(
    (station) => station.station_id === todayStationId,
  );

  // Calculate averages from all weather points
  const currentWeather = weatherData?.points.length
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

  // Calculate wind speed and angle from average components
  const wind = currentWeather
    ? calculateWind(currentWeather.wind_x, currentWeather.wind_y)
    : { speed: 0, angle: 0 };

  // Calculate relative humidity from average temperature and dewpoint
  const relativeHumidity = currentWeather
    ? calculateRelativeHumidity(
        currentWeather.temperature,
        currentWeather.dewpoint,
      )
    : 0;

  // Get today's date
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex h-full w-full flex-col">
      <div className="mb-1 flex flex-[0_1_auto] justify-between">
        <div className="font-bold">
          Today's Location: {todayStation?.station_name || "Loading..."}
        </div>
        <div>{formattedDate}</div>
      </div>
      <div
        className="mb-2 flex min-h-[40vh] flex-[0_1_auto] justify-center
          overflow-hidden rounded-md border-blue-500 focus:border-2"
      >
        {todayStation !== undefined ? (
          <Map
            style={{
              height: "100%",
              width: "100%",
            }}
          >
            <TileLayer source={new OSM({})} />
            <View
              center={
                todayStation
                  ? [todayStation.longitude, todayStation.latitude]
                  : [0, 0]
              }
              zoom={8}
            ></View>
          </Map>
        ) : (
          <div
            className="flex h-full w-full items-center justify-center
              bg-white/10"
          >
            Loading...
          </div>
        )}
      </div>
      <div className="grid min-h-0 shrink grow grid-cols-2 grid-rows-2 gap-2">
        <MeterTemp currTemp={currentWeather?.temperature} ghostTemp={90} />
        <MeterWind currWind={wind} ghostWind={{ speed: 5, angle: 0 }} />
        <MeterHumid currentHumid={relativeHumidity} ghostHumid={20} />
        <MeterPrecip
          currentPrecip={currentWeather?.precip ?? 0}
          ghostPrecip={50}
        />
      </div>
    </div>
  );
}

export default Game;
