import { useGameState } from "../contexts/GameContext";

function MeterTemp({
  currTemp = 0,
  ghostTemp,
}: {
  currTemp?: number;
  ghostTemp?: number;
}) {
  const { toggleChoice } = useGameState();
  return (
    <div
      className="relative flex cursor-pointer flex-col items-center gap-1
        rounded-lg bg-rose-800 p-2 pt-0 active:opacity-80"
      onClick={() => toggleChoice("temp")}
    >
      {/* value badge */}
      <div
        className="absolute bottom-1 left-1 rounded-md border-2 border-rose-950
          bg-white clamp-[p,0.5,1,xs,sm] text-xs font-bold text-rose-950"
      >
        {currTemp.toFixed(0)}°F
      </div>
      {/* label */}
      <div className="text-center">
        <span className="text-xs font-bold">TEMPERATURE </span>
        <span className="text-xs">(°F)</span>
      </div>
      {/* meter container */}
      <div className="flex aspect-square h-full items-center justify-center">
        <div
          className="grid h-full w-1/6 min-w-3 -translate-y-1 rounded-2xl
            border-2 bg-white/90"
        >
          <div
            className={`relative
              ${currTemp + 2 >= (ghostTemp ?? 0) ? "z-10" : "z-20"} col-start-1
              row-start-1 h-full w-full origin-bottom bg-red-500
              transition-transform duration-500`}
            style={{
              transform: `scaleY(${25 + (currTemp / 100) * 75}%)`,
            }}
          ></div>
          <div
            className={`relative
              ${currTemp + 2 >= (ghostTemp ?? 0) ? "z-0" : "z-10"} col-start-1
              row-start-1 aspect-square w-2/1 translate-y-1.5 self-end
              justify-self-center rounded-full border-2 border-white bg-red-500`}
          ></div>
          <div
            className={`dotted relative z-10 col-start-1 row-start-1 h-full
              w-full origin-bottom bg-red-400 transition-all duration-500
              ${ghostTemp !== undefined ? "opacity-100" : "opacity-0"}`}
            style={{
              transform: `scaleY(${25 + ((ghostTemp ?? 0) / 100) * 75}%)`,
            }}
          >
            <div
              className="absolute w-5/3 clamp-[border-b,3px,4px,xs,sm]
                border-red-950"
              style={{
                transform: `scaleY(${(100 * 100) / (25 + ((ghostTemp ?? 0) / 100) * 75)}%)`,
              }}
            ></div>
          </div>
          <div
            className={`dotted relative z-0 col-start-1 row-start-1
              aspect-square w-2/1 translate-y-1.5 self-end justify-self-center
              rounded-full border-2 bg-red-400 transition-opacity
              ${ghostTemp !== undefined ? "opacity-100" : "opacity-0"}`}
          ></div>
          <div className="relative z-30 col-start-1 row-start-1"></div>
        </div>
      </div>
    </div>
  );
}

export default MeterTemp;
