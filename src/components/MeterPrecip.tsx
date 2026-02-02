import { useGameState } from "../contexts/GameContext";

function MeterPrecip({
  currPrecip,
  ghostPrecip,
}: {
  currPrecip?: number;
  ghostPrecip?: number;
}) {
  const { choices, toggleChoice, showResults, correctness } = useGameState();
  const isGrayscale = !choices.current.precip;

  // scale precipitation from [0, 2.0]
  const precipToPercentage = (precip: number) => (precip / 2.0) * 100;
  const currPercentage =
    currPrecip !== undefined ? precipToPercentage(currPrecip) : undefined;
  const ghostPercentage =
    ghostPrecip !== undefined ? precipToPercentage(ghostPrecip) : undefined;

  const badgeValue =
    currPrecip !== undefined
      ? `${currPrecip.toFixed(2)}"/hr`
      : ghostPrecip !== undefined
        ? `${ghostPrecip.toFixed(2)}"/hr?`
        : "";

  const isDisabled = showResults || (currPrecip === undefined && ghostPrecip === undefined);

  return (
    <div
      className={`relative flex flex-col items-center gap-1
        rounded-lg p-2 pt-0 outline-white transition-transform duration-25
        select-none
        ${isDisabled ? "cursor-default" : "cursor-pointer hover:outline-2 active:translate-y-0.5 active:opacity-80"}
        ${isGrayscale ? "bg-gray-700" : "bg-sky-800"}`}
      onClick={() => !isDisabled && toggleChoice("precip")}
    >
      {/* value badge */}
      {(currPrecip !== undefined || ghostPrecip !== undefined) && (
        <div
          className={`absolute bottom-1 left-1 z-20 rounded-md border-2
            clamp-[p,0.5,1,xs,sm] text-xs font-bold
            ${
              showResults && correctness
                ? correctness.precip
                  ? "bg-green-500 border-green-950 text-white"
                  : "bg-red-500 border-red-950 text-white"
                : isGrayscale
                  ? "bg-white border-gray-950 text-gray-950"
                  : "bg-white border-sky-950 text-sky-950"
            }`}
        >
          {badgeValue}
        </div>
      )}
      <div className={`absolute right-2 bottom-1 text-center text-lg ${showResults ? "opacity-50" : ""}`}>
        {isGrayscale ? "×" : "✓"}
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
            className={`relative z-20 col-start-1 row-start-1 h-full w-full
              origin-bottom transition-transform duration-500
              ${isGrayscale ? "bg-gray-500" : "bg-blue-500"}`}
            style={{
              transform: `scaleY(${currPercentage ?? 0}%)`,
            }}
          ></div>
          <div
            className={`dotted relative z-10 col-start-1 row-start-1 h-full
              w-full origin-bottom transition-transform duration-500
              ${ghostPrecip !== undefined ? "opacity-100" : "opacity-0"}
              ${isGrayscale ? "bg-gray-300" : "bg-blue-300"}`}
            style={{
              transform: `scaleY(${ghostPercentage ?? 0}%)`,
            }}
          >
            <div
              className={`absolute right-1/3 clamp-[h,0,1,xs,sm] w-full
                clamp-[border-b,3px,4px,xs,sm]
                ${isGrayscale ? "border-gray-900" : "border-blue-900"}`}
              style={{
                transform: `scaleY(${ghostPercentage && ghostPercentage > 0 ? (100 * 100) / ghostPercentage : 0}%)`,
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MeterPrecip;
