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
      <div className="flex justify-between">
        <div>Score: {0}</div>
        <div className="font-bold">
          Location: {todayStation?.station_name || "Loading..."}
        </div>
      </div>
      <div className="mb-2 font-mono text-sm">Data from ... to ...</div>
      <div
        className="relative mb-2 flex h-3/8 flex-col justify-center
          overflow-hidden rounded-md outline-8 -outline-offset-4
          outline-green-500"
      >
        <div
          className={`absolute z-10 grid h-full w-full bg-sky-500
            transition-transform duration-500
            ${todayStation === undefined || weatherData === undefined ? "translate-y-0" : "-translate-y-full"}`}
        >
          <div
            className="striped col-start-1 row-start-1 h-full w-full opacity-10"
          ></div>
          <div
            className="z-10 col-start-1 row-start-1 self-center
              justify-self-center text-xl font-medium"
          >
            Loading...
          </div>
        </div>
        {todayStation !== undefined && (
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
        )}
      </div>
      <div className="mb-1 text-center font-medium">
        Which measurement isn't real? 🔍
      </div>
      <div
        className="grid min-h-0 grow grid-cols-2 grid-rows-2 gap-2 sm:max-h-40
          sm:grid-cols-4 sm:grid-rows-1"
      >
        <MeterTemp
          currTemp={currentWeather?.temperature}
          ghostTemp={undefined}
        />
        <MeterWind currWind={wind} ghostWind={{ speed: 5, angle: 0 }} />
        <MeterHumid currentHumid={relativeHumidity} ghostHumid={undefined} />
        <MeterPrecip
          currentPrecip={currentWeather?.precip ?? 0}
          ghostPrecip={undefined}
        />
      </div>
    </div>
  );
}

export default Game;
