import { useGameState } from "../contexts/GameContext";

function MeterPrecip({
  currPrecip,
  ghostPrecip,
}: {
  currPrecip?: number;
  ghostPrecip?: number;
}) {
  const { choices, toggleChoice } = useGameState();
  const isGrayscale = !choices.current.precip;

  // scale precipitation from [0, 2.0]
  const precipToPercentage = (precip: number) => (precip / 2.0) * 100;
  const currPercentage =
    currPrecip !== undefined ? precipToPercentage(currPrecip) : undefined;
  const ghostPercentage =
    ghostPrecip !== undefined ? precipToPercentage(ghostPrecip) : undefined;

  const badgeValue =
    ghostPrecip !== undefined
      ? `${ghostPrecip.toFixed(2)}"/hr?`
      : currPrecip !== undefined
        ? `${currPrecip.toFixed(2)}"/hr`
        : "";

  return (
    <div
      className={`relative flex cursor-pointer flex-col items-center gap-1
        rounded-lg p-2 pt-0 outline-white transition-transform duration-25
        select-none hover:outline-2 active:translate-y-0.5 active:opacity-80
        ${isGrayscale ? "bg-gray-700" : "bg-sky-800"}`}
      onClick={() => toggleChoice("precip")}
    >
      {/* value badge */}
      <div
        className={`absolute bottom-1 left-1 rounded-md border-2 bg-white
          clamp-[p,0.5,1,xs,sm] text-xs font-bold
          ${isGrayscale ? "border-gray-950 text-gray-950" : "border-sky-950 text-sky-950"}`}
      >
        {badgeValue}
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
