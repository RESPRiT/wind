import { useGameState } from "../contexts/GameContext";

function MeterTemp({
  currTemp,
  ghostTemp,
}: {
  currTemp?: number;
  ghostTemp?: number;
}) {
  const { choices, toggleChoice, showResults, correctness } = useGameState();
  const isGrayscale = !choices.current.temp;

  // scale temperature from [-20, 120]
  const tempToPercentage = (temp: number) => ((temp - -20) / (120 - -20)) * 100;
  const currPercentage =
    currTemp !== undefined ? tempToPercentage(currTemp) : undefined;
  const ghostPercentage =
    ghostTemp !== undefined ? tempToPercentage(ghostTemp) : undefined;

  const badgeValue =
    currTemp !== undefined
      ? `${currTemp.toFixed(0)}°F`
      : ghostTemp !== undefined
        ? `${ghostTemp.toFixed(0)}°F?`
        : "";

  const isDisabled = showResults || (currTemp === undefined && ghostTemp === undefined);

  return (
    <div
      className={`relative flex flex-col items-center gap-1 rounded-lg p-2 pt-0
        outline-white transition-transform duration-25 select-none ${
          isDisabled
            ? "cursor-default"
            : `cursor-pointer hover:outline-2 active:translate-y-0.5
              active:opacity-80`
        } ${isGrayscale ? "bg-gray-700" : "bg-rose-800"}`}
      onClick={() => !isDisabled && toggleChoice("temp")}
    >
      {/* value badge */}
      {(currTemp !== undefined || ghostTemp !== undefined) && (
        <div
          className={`absolute bottom-1 left-1 rounded-md border-2
            clamp-[p,0.5,1,xs,sm] text-xs font-bold ${
              showResults && correctness
                ? correctness.temp
                  ? "border-green-950 bg-green-500 text-white"
                  : "border-red-950 bg-red-500 text-white"
                : isGrayscale
                  ? "border-gray-950 bg-white text-gray-950"
                  : "border-rose-950 bg-white text-rose-950"
            }`}
        >
          {badgeValue}
        </div>
      )}
      <div
        className={`absolute right-2 bottom-1 text-center text-lg
          ${showResults ? "opacity-50" : ""}`}
      >
        {isGrayscale ? "×" : "✓"}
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
              ${(currPercentage ?? 0) > (ghostPercentage ?? 0) ? "z-10" : "z-20"}
              col-start-1 row-start-1 h-full w-full origin-bottom transition-all
              duration-500
              ${currTemp !== undefined ? "opacity-100" : "opacity-0"}
              ${isGrayscale ? "bg-gray-500" : "bg-red-500"}`}
            style={{
              transform: `scaleY(${20 + ((currPercentage ?? 0) / 100) * 80}%)`,
            }}
          ></div>
          <div
            className={`relative
              ${(currTemp ?? 0) > (ghostTemp ?? 0) ? "z-0" : "z-10"} col-start-1
              row-start-1 aspect-square w-2/1 translate-y-1.5 self-end
              justify-self-center rounded-full border-2 border-white
              ${currTemp !== undefined ? "opacity-100" : "opacity-0"}
              ${isGrayscale ? "bg-gray-500" : "bg-red-500"}`}
          ></div>
          <div
            className={`dotted relative z-10 col-start-1 row-start-1 h-full
              w-full origin-bottom transition-transform duration-500
              ${ghostTemp !== undefined ? "opacity-100" : "opacity-0"}
              ${isGrayscale ? "bg-gray-400" : "bg-red-400"}`}
            style={{
              transform: `scaleY(${20 + ((ghostPercentage ?? 0) / 100) * 80}%)`,
            }}
          >
            <div
              className={`absolute w-5/3 clamp-[border-b,3px,4px,xs,sm]
                ${isGrayscale ? "border-gray-950" : "border-red-950"}`}
              style={{
                transform: `scaleY(${(100 * 100) / (20 + ((ghostPercentage ?? 0) / 100) * 80)}%)`,
              }}
            ></div>
          </div>
          <div
            className={`dotted relative z-0 col-start-1 row-start-1
              aspect-square w-2/1 translate-y-1.5 self-end justify-self-center
              rounded-full border-2 transition-opacity
              ${ghostTemp !== undefined ? "opacity-100" : "opacity-0"}
              ${isGrayscale ? "bg-gray-400" : "bg-red-400"}`}
          ></div>
          <div className="relative z-30 col-start-1 row-start-1"></div>
        </div>
      </div>
    </div>
  );
}

export default MeterTemp;
