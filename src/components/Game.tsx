import { Map, TileLayer, View } from "react-openlayers";
import MeterHumid from "./MeterHumid";
import MeterPrecip from "./MeterPrecip";
import MeterTemp from "./MeterTemp";
import MeterWind from "./MeterWind";
import { useGeographic } from "ol/proj";
import OSM from "ol/source/OSM";
import { useGameState } from "../contexts/GameContext";
import { useEffect, useRef, useState } from "react";
import type { Map as OlMap } from "ol";

function Game() {
  const [zoom, setZoom] = useState(4);
  const {
    score,
    locations,
    nextLocation,
    choices,
    submitChoices,
    correctness,
    showResults,
    isLoading,
  } = useGameState();
  useGeographic();
  const mapRef = useRef<OlMap>(null);

  const location = isLoading ? null : (locations[choices.index] ?? null);

  useEffect(() => {
    if (!mapRef.current || location === null) return;

    mapRef.current.getView().setCenter([location.long, location.lat]);
  }, [location]);

  const toggleZoom = () => {
    if (!mapRef.current || location === null) return;

    const next = zoom === 4 ? 2 : 4;
    setZoom(next);
    mapRef.current.getView().setZoom(next);
  };

  const gameOver = locations.length > 0 && choices.index >= locations.length;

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
    : gameOver
      ? "End of feed"
      : "Data from ... to ...";

  return (
    <div className="clamp-[mt,0,4,sm,md] flex h-full w-full flex-col">
      <div className="clamp-[mb,2,3,sm,md] flex justify-between">
        <div className="flex grow flex-col">
          <div className="flex justify-between">
            <div>Score: {score}</div>
            <div className="font-bold">
              {gameOver
                ? "Location: Finished!"
                : `Location: ${location?.name || "Loading..."}`}
            </div>
          </div>
          <div className="font-mono clamp-[text,xs,sm,xs,sm]">
            {dateRangeText}
          </div>
        </div>
        {/* <div
          className="mb-1 ml-2 flex clamp-[w,7,8,xs,sm] cursor-pointer
            items-center justify-center rounded-xl border hover:bg-white/5
            active:bg-white/15"
        >
          ?
        </div> */}
      </div>
      {/* map container */}
      <div
        className={`relative mb-2 flex flex-col justify-center overflow-hidden
          rounded-md outline-8 -outline-offset-4
          ${showResults ? "h-4/9" : "h-4/9"}
          ${zoom === 4 ? "outline-blue-500" : "outline-green-500"}`}
      >
        <div
          className={`absolute top-[calc(50%-2.75rem)] left-[calc(50%-1rem)]
            z-20 h-8 w-8 rotate-225 rounded-full rounded-tl-none bg-red-600
            outline-2 outline-red-950 transition-transform duration-300 ease-out
            ${isLoading ? "-translate-y-[40dvh]" : "translate-y-0"}`}
        ></div>
        <div
          className={`absolute right-1 bottom-1 z-40
            ${isLoading || Object.values(choices.current).every((v) => v === undefined) || showResults || gameOver ? "translate-y-12" : "translate-y-0"}
            cursor-pointer overflow-hidden rounded-2xl rounded-br-none border-2
            border-black bg-green-600 clamp-[px,1.5,2,xs,sm] py-2
            clamp-[text,xs,sm,xs,sm] font-semibold transition-transform
            duration-300 ease-out select-none hover:bg-green-700
            active:bg-green-500 active:pb-1`}
          onClick={submitChoices}
        >
          <div className="relative z-50 mb-1">SUBMIT</div>
          <div
            className="absolute top-0 left-0 h-[calc(100%-6px)] w-full
              clamp-[rounded,4xl,xl,xs,sm] rounded-br-none bg-green-500"
          ></div>
        </div>
        <div
          className={`absolute right-1 bottom-1 z-40
            ${!showResults ? "translate-y-12" : "translate-y-0"} cursor-pointer
            overflow-hidden rounded-2xl rounded-br-none border-2 border-black
            bg-green-600 clamp-[p,1.5,2,xs,sm] pt-2 clamp-[pb,2.5,3,xs,sm]
            clamp-[text,xs,sm,xs,sm] font-semibold transition-transform
            duration-300 ease-out select-none hover:bg-green-700
            active:bg-green-500 active:pb-1.5`}
          onClick={nextLocation}
        >
          <span className="relative z-50">NEXT</span>
          <div
            className="absolute top-0 left-0 h-[calc(100%-6px)] w-full
              rounded-xl rounded-br-none bg-green-500"
          ></div>
        </div>
        <div
          className={`absolute bottom-1 left-1 z-20 rounded-sm border-2
            border-black bg-black p-1 font-mono text-xs text-white
            transition-transform duration-500
            ${showResults ? "translate-y-10" : "translate-y-0"}`}
        >
          PICK THE REAL MEASUREMENTS:
        </div>
        <div
          className={`absolute top-1 left-1 z-20 rounded-sm border-2
            border-black bg-white p-1 font-mono text-xs text-black
            transition-transform duration-500
            ${isLoading ? "-translate-y-10" : "translate-y-0"}`}
        >
          [{location?.lat.toFixed(2)},{location?.long.toFixed(2)}]
        </div>
        {!showResults && (
          <div
            className={`absolute top-1 right-1 z-20 flex h-12 w-12
            cursor-pointer items-center justify-center rounded-full border-2
            ${zoom === 4 ? "bg-blue-400" : "bg-green-400"} p-1 text-center
            text-xl text-black transition-transform duration-500 select-none
            hover:opacity-80 active:opacity-50`}
            onClick={toggleZoom}
          >
            🔍
            <div className="absolute top-full text-sm font-bold">{zoom}x</div>
          </div>
        )}
        <div
          className={`absolute z-30 grid h-full w-full bg-sky-500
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
        <div
          className={`absolute z-30 grid h-full w-full bg-sky-500
            transition-transform duration-500
            ${showResults ? "translate-y-0" : "-translate-y-full"}`}
        >
          <div
            className="z-10 col-start-1 row-start-1 self-center
              justify-self-center text-6xl font-medium"
          >
            {correctness && Object.values(correctness).filter((v) => v).length}{" "}
            / 4
          </div>
        </div>
        <div
          className={`absolute z-30 grid h-full w-full bg-green-500
            transition-transform duration-500
            ${gameOver ? "translate-y-0" : "-translate-y-full"}`}
        >
          <div
            className="z-10 col-start-1 row-start-1 self-center
              justify-self-center text-center text-6xl font-medium"
          >
            <span>Done! :D</span>
            <br />
            <span className="text-xl">Final Score: {score}</span>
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
              zoom={zoom}
            />
          </Map>
        )}
      </div>
      {/* <div className="mb-1 text-center font-medium">
        Which measurement isn't real? 🔍
      </div> */}
      <div
        className="clamp-[mt,1,2,sm,md] grid min-h-0 grow grid-cols-2
          grid-rows-2 clamp-[gap,2,2.5,sm,md] sm:max-h-40 sm:grid-cols-4
          sm:grid-rows-1"
      >
        <MeterTemp
          ghostTemp={location?.fakeTemp ?? location?.temp}
          currTemp={showResults ? location?.temp : undefined}
        />
        <MeterWind
          ghostWind={location?.fakeWind ?? location?.wind}
          currWind={showResults ? location?.wind : undefined}
        />
        <MeterHumid
          ghostHumid={location?.fakeHumid ?? location?.humid}
          currHumid={showResults ? location?.humid : undefined}
        />
        <MeterPrecip
          ghostPrecip={location?.fakePrecip ?? location?.precip}
          currPrecip={showResults ? location?.precip : undefined}
        />
      </div>
    </div>
  );
}

export default Game;
