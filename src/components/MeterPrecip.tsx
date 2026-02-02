import { useGameState } from "../contexts/GameContext";

function MeterPrecip({
  currPrecip: currPrecip = 0,
  ghostPrecip,
}: {
  currPrecip?: number;
  ghostPrecip?: number;
}) {
  const { toggleChoice } = useGameState();
  return (
    <div
      className="relative flex cursor-pointer flex-col items-center gap-1
        rounded-lg bg-sky-800 p-2 pt-0 active:opacity-80"
      onClick={() => toggleChoice("precip")}
    >
      {/* value badge */}
      <div
        className="absolute bottom-1 left-1 rounded-md border-2 border-sky-950
          bg-white clamp-[p,0.5,1,xs,sm] text-xs font-bold text-sky-950"
      >
        {currPrecip.toFixed(0)}"/hr
      </div>
      {/* label */}
      <div className="text-center">
        <span className="text-xs font-bold">PRECIPITATION </span>
        <span className="text-xs">("/hr)</span>
      </div>
      {/* meter container */}
      <div
        className="flex aspect-square h-full flex-col items-center
          justify-center"
      >
        <div
          className="col-start-1 row-start-1 h-1/12 w-7/12 border-2 border-b-0
            bg-white/90"
        ></div>
        <div
          className="grid h-full w-1/2 overflow-hidden
            clamp-[rounded-b,lg,2xl,xs,sm] border-2 bg-white/90"
        >
          <div
            className="relative z-20 col-start-1 row-start-1 h-full w-full
              origin-bottom bg-blue-500 transition-transform duration-500"
            style={{
              transform: `scaleY(${currPrecip}%)`,
            }}
          ></div>
          <div
            className={`dotted relative z-10 col-start-1 row-start-1 h-full
              w-full origin-bottom bg-blue-300 transition-all duration-500
              ${ghostPrecip !== undefined ? "opacity-100" : "opacity-0"}`}
            style={{
              transform: `scaleY(${ghostPrecip ?? 0}%)`,
            }}
          >
            <div
              className="absolute right-1/3 clamp-[h,0,1,xs,sm] w-full
                clamp-[border-b,3px,4px,xs,sm] border-blue-900"
              style={{
                transform: `scaleY(${ghostPrecip && ghostPrecip > 0 ? (100 * 100) / ghostPrecip : 0}%)`,
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MeterPrecip;
