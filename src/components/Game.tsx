import { Map, TileLayer, View } from "react-openlayers";
import MeterHumid from "./MeterHumid";
import MeterPrecip from "./MeterPrecip";
import MeterTemp from "./MeterTemp";
import MeterWind from "./MeterWind";
import { useGeographic } from "ol/proj";
import OSM from "ol/source/OSM";
import { useGameState } from "../contexts/GameContext";

function Game() {
  const {
    score,
    prevLocations,
    nextLocations,
    choices,
    todayStation,
    averageWeather,
    wind,
    relativeHumidity,
    dateRangeText,
    isLoading,
  } = useGameState();
  useGeographic();

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex justify-between">
        <div>Score: {score}</div>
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
            ${isLoading ? "translate-y-0" : "-translate-y-full"}`}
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
              zoom={4}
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
        <MeterTemp currTemp={averageWeather?.temperature} ghostTemp={90} />
        <MeterWind currWind={wind} ghostWind={{ speed: 5, angle: 50 }} />
        <MeterHumid currentHumid={relativeHumidity} ghostHumid={30} />
        <MeterPrecip
          currentPrecip={averageWeather?.precip ?? 0}
          ghostPrecip={20}
        />
      </div>
    </div>
  );
}

export default Game;
