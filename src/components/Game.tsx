import { Map, TileLayer, View } from "react-openlayers";
import MeterHumid from "./MeterHumid";
import MeterPrecip from "./MeterPrecip";
import MeterTemp from "./MeterTemp";
import MeterWind from "./MeterWind";
import { useGeographic } from "ol/proj";
import OSM from "ol/source/OSM";
import { useGameState } from "../contexts/GameContext";
import { useEffect, useRef } from "react";
import type { Map as OlMap } from "ol";

function Game() {
  const { score, locations, nextLocation, choices, isLoading } = useGameState();
  useGeographic();
  const mapRef = useRef<OlMap>(null);

  const location = isLoading ? null : (locations[choices.index] ?? null);

  useEffect(() => {
    if (!mapRef.current || location === null) return;

    mapRef.current.getView().setCenter([location.long, location.lat]);
  }, [location]);

  const dateRangeText = location
    ? `Data from ${location.startDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })} to ${location.endDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })}`
    : "Data from ... to ...";

  return (
    <div className="flex h-full w-full flex-col">
      <div className="mb-2 flex justify-between">
        <div className="flex grow flex-col">
          <div className="flex justify-between">
            <div>Score: {score}</div>
            <div className="font-bold">
              Location: {location?.name || "Loading..."}
            </div>
          </div>
          <div className="font-mono clamp-[text,xs,sm,xs,sm]">
            {dateRangeText}
          </div>
        </div>
        <div
          className="ml-2 flex clamp-[w,7,8,xs,sm] items-center justify-center
            rounded-xl border active:bg-white/10"
        >
          ?
        </div>
      </div>
      {/* map container */}
      <div
        className="relative mb-2 flex h-4/9 flex-col justify-center
          overflow-hidden rounded-md outline-8 -outline-offset-4
          outline-green-500"
      >
        <div
          className={`absolute right-1 bottom-1 z-20
            ${isLoading || Object.values(choices.current).some((v) => v === undefined) ? "translate-y-12" : "translate-y-0"}
            rounded-2xl rounded-br-none border-2 border-black bg-green-600 p-2
            text-sm font-medium transition-transform duration-300`}
          onClick={nextLocation}
        >
          SUBMIT
        </div>
        <div
          className={`absolute top-1 left-1 z-20 rounded-sm border-2
            border-black bg-white p-1 font-mono text-xs text-black
            transition-transform duration-500
            ${isLoading ? "-translate-y-10" : "translate-y-0"}`}
        >
          [{location?.lat.toFixed(2)},{location?.long.toFixed(2)}]
        </div>
        <div
          className={`absolute z-10 grid h-full w-full bg-sky-500
            transition-transform duration-500
            ${location === null ? "translate-y-0" : "-translate-y-full"}`}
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
        {location && (
          <Map
            ref={mapRef}
            style={{
              height: "100%",
              width: "100%",
            }}
            controls={[]}
            interactions={[]}
          >
            <TileLayer source={new OSM({})} />
            <View
              center={location ? [location.long, location.lat] : [0, 0]}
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
        <MeterTemp currTemp={location?.temp} ghostTemp={90} />
        <MeterWind
          currWind={location?.wind}
          ghostWind={{ speed: 5, angle: 50 }}
        />
        <MeterHumid currHumid={location?.humid} ghostHumid={30} />
        <MeterPrecip currPrecip={location?.precip} ghostPrecip={20} />
      </div>
    </div>
  );
}

export default Game;
