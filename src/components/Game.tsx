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

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex justify-between">
        <div>Score: {0}</div>
        <div className="font-bold">
          Location: {todayStation?.station_name || "Loading..."}
        </div>
      </div>
      <div className="mb-2 font-mono clamp-[text,xs,sm,xs,sm]">
        {dateRangeText}
      </div>
      <div
        className="relative mb-2 flex h-4/9 flex-col justify-center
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
      {/* <div className="mb-1 text-center font-medium">
        Which measurement isn't real? 🔍
      </div> */}
      <div
        className="mt-1 grid min-h-0 grow grid-cols-2 grid-rows-2 gap-2
          sm:max-h-40 sm:grid-cols-4 sm:grid-rows-1"
      >
        <MeterTemp
          currTemp={averageWeather?.temperature}
          ghostTemp={undefined}
        />
        <MeterWind currWind={wind} ghostWind={{ speed: 5, angle: 50 }} />
        <MeterHumid currentHumid={relativeHumidity} ghostHumid={undefined} />
        <MeterPrecip
          currentPrecip={averageWeather?.precip ?? 0}
          ghostPrecip={undefined}
        />
      </div>
    </div>
  );
}

export default Game;
