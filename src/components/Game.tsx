import MapContainer from "./MapContainer";
import MeterContainer from "./Meters";

function Game() {
  return (
    <div className="flex h-full w-full flex-col">
      <div className="mb-1 flex justify-between">
        <div className="font-bold">Today's Location: Abu Dhabi</div>
        <div>Sunday, January 18th, 2026</div>
      </div>
      <MapContainer />
      <MeterContainer />
    </div>
  );
}

export default Game;
