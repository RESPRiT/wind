import { useGameState } from "../contexts/GameContext";

function MeterWind({
  currWind,
  ghostWind,
}: {
  currWind?: {
    speed: number;
    angle: number;
  };
  ghostWind?: {
    speed: number;
    angle: number;
  };
}) {
  const { choices, toggleChoice, showResults, correctness } = useGameState();
  const isGrayscale = !choices.current.wind;

  // scale wind speed from [0, 30]
  const speedToPercentage = (speed: number) => (speed / 30) * 100;
  const percentageToDegrees = (percentage: number) =>
    (percentage / 100) * 270 - 135;

  const currPercentage =
    currWind?.speed !== undefined
      ? speedToPercentage(currWind.speed)
      : undefined;
  const ghostPercentage =
    ghostWind?.speed !== undefined
      ? speedToPercentage(ghostWind.speed)
      : undefined;

  const currAngle =
    currPercentage !== undefined ? percentageToDegrees(currPercentage) : -135;
  const ghostAngle =
    ghostPercentage !== undefined ? percentageToDegrees(ghostPercentage) : -135;

  const badgeValue =
    currWind?.speed !== undefined
      ? `${currWind.speed.toFixed(0)}mph`
      : ghostWind?.speed !== undefined
        ? `${ghostWind.speed.toFixed(0)}mph?`
        : "";

  const isDisabled = showResults || (currWind === undefined && ghostWind === undefined);

  return (
    <div
      className={`relative flex flex-col gap-1 rounded-lg p-2 pt-0
        transition-transform duration-30 select-none hover:outline-white ${
          isDisabled
            ? "cursor-default"
            : `cursor-pointer hover:outline-2 active:translate-y-0.5
              active:opacity-80`
        } ${isGrayscale ? "bg-gray-700" : "bg-yellow-800"}`}
      onClick={() => !isDisabled && toggleChoice("wind")}
    >
      {/* value badge */}
      {(currWind !== undefined || ghostWind !== undefined) && (
        <div
          className={`absolute bottom-1 left-1 z-20 rounded-md border-2
            clamp-[p,0.5,1,xs,sm] text-xs font-bold ${
              showResults && correctness
                ? correctness.wind
                  ? "border-green-950 bg-green-500 text-white"
                  : "border-red-950 bg-red-500 text-white"
                : isGrayscale
                  ? "border-gray-950 bg-white text-gray-950"
                  : "border-yellow-950 bg-white text-yellow-950"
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
        <span className="text-xs font-bold">WIND </span>
        <span className="text-xs">(mph)</span>
      </div>
      {/* meter container */}
      <div className="grid grow justify-center">
        <div
          className={`z-10 col-start-1 row-start-1 h-1/2 w-1/2
            origin-bottom-right translate-y-px rotate-225 rounded-tl-full
            border-r-2 border-b-2 border-white/50
            ${isGrayscale ? "bg-gray-700" : "bg-yellow-800"}`}
        ></div>
        <div
          className={`col-start-1 row-start-1 grid aspect-square h-full
            justify-center justify-items-center overflow-hidden rounded-full
            border-3 clamp-[p,0,1,xs,sm]
            ${isGrayscale ? "bg-gray-500" : "bg-yellow-500"}`}
        >
          {/* arrow container */}
          <div
            className={`relative z-20 col-start-1 row-start-1 grid h-full w-full
              justify-center justify-items-center transition-all duration-500
              ${currWind === undefined ? "opacity-0" : "opacity-100"}`}
            style={{
              transform: `rotate(${currAngle}deg)`,
            }}
          >
            <div
              className="col-start-1 row-start-1 h-1/2 clamp-[w,0.5,1,xs,sm]
                origin-bottom translate-y-1/4 scale-y-120 bg-white"
            ></div>
            {/* <div
              className="col-start-1 row-start-1 h-0 w-0 translate-y-1
                scale-y-150 justify-self-center clamp-[border,6px,10px,xs,sm]
                border-t-0 border-white border-r-transparent
                border-l-transparent"
            ></div> */}
            <div
              className="col-start-1 row-start-1 clamp-[h,2,4,xs,sm]
                clamp-[w,2,4,xs,sm] self-center rounded-full bg-white"
            ></div>
          </div>
          {/* ghost meter */}
          <div
            className={`relative z-10 col-start-1 row-start-1 grid h-full w-full
              justify-center justify-items-center transition-transform
              duration-500
              ${ghostWind !== undefined ? "opacity-100" : "opacity-0"}`}
            style={{
              transform: `rotate(${ghostAngle}deg)`,
            }}
          >
            <div
              className={`dotted col-start-1 row-start-1 h-1/2
                clamp-[w,0.5,1,xs,sm] origin-bottom
                ${isGrayscale ? "bg-gray-400" : "bg-yellow-300"}`}
            ></div>
            <div
              className={`dotted col-start-1 row-start-1 h-1/2
                clamp-[w,0.5,1,xs,sm] origin-bottom translate-y-1/4 scale-y-125
                ${isGrayscale ? "bg-gray-400" : "bg-yellow-300"}`}
            ></div>
            {/* <div
              className="col-start-1 row-start-1 h-0 w-0 translate-y-1
                scale-y-150 justify-self-center clamp-[border,6px,10px,xs,sm]
                border-t-0 border-yellow-400 border-r-transparent
                border-l-transparent"
            ></div> */}
            <div
              className={`dotted col-start-1 row-start-1 clamp-[h,2,4,xs,sm]
                clamp-[w,2,4,xs,sm] self-center rounded-full
                ${isGrayscale ? "bg-gray-400" : "bg-yellow-300"}`}
            ></div>
            <div
              className={`absolute -top-1/12 col-start-1 row-start-1
                clamp-[h,3,4,xs,sm] w-1 self-start
                ${isGrayscale ? "bg-gray-950" : "bg-yellow-950"}`}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MeterWind;
