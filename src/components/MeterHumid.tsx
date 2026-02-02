import { useGameState } from "../contexts/GameContext";

function MeterHumid({
  currHumid,
  ghostHumid,
}: {
  currHumid?: number;
  ghostHumid?: number;
}) {
  const { choices, toggleChoice, showResults, correctness } = useGameState();
  const isGrayscale = !choices.current.humid;
  const clampedcurrHumid = Math.max(0, Math.min(100, currHumid ?? 0));
  const clampedGhostHumid = Math.max(0, Math.min(100, ghostHumid ?? 0));

  const badgeValue =
    currHumid !== undefined
      ? `${currHumid.toFixed(0)}%`
      : ghostHumid !== undefined
        ? `${ghostHumid.toFixed(0)}%?`
        : "";

  const isDisabled = showResults || (currHumid === undefined && ghostHumid === undefined);

  return (
    <div
      className={`relative flex flex-col items-center rounded-lg
        clamp-[p,3,4,xs,sm] pt-0 outline-white transition-transform duration-25
        select-none ${
          isDisabled
            ? "cursor-default"
            : `cursor-pointer hover:outline-2 active:translate-y-0.5
              active:opacity-80`
        } ${isGrayscale ? "bg-gray-700" : "bg-teal-800"}`}
      onClick={() => !isDisabled && toggleChoice("humid")}
    >
      {/* value badge */}
      {(currHumid !== undefined || ghostHumid !== undefined) && (
        <div
          className={`absolute bottom-1 left-1 z-40 rounded-md border-2
            clamp-[p,0.5,1,xs,sm] text-xs font-bold ${
              showResults && correctness
                ? correctness.humid
                  ? "border-green-950 bg-green-500 text-white"
                  : "border-red-950 bg-red-500 text-white"
                : isGrayscale
                  ? "border-gray-950 bg-white text-gray-950"
                  : "border-teal-950 bg-white text-teal-950"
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
        <span className="text-xs font-bold">REL. HUMIDITY </span>
        <span className="text-xs">(%)</span>
      </div>
      {/* meter container */}
      <div className="flex aspect-square h-full">
        <div
          className="grid w-full grow overflow-hidden
            clamp-[rounded,2xl,3xl,xs,sm] border-2 bg-white/90"
        >
          <div
            className={`relative
              ${clampedcurrHumid > clampedGhostHumid ? "z-10" : "z-20"}
              col-start-1 row-start-1 h-full w-full origin-bottom
              transition-transform duration-500
              ${isGrayscale ? "bg-gray-600" : "bg-teal-600"}`}
            style={{
              transform: `scaleY(${clampedcurrHumid}%)`,
            }}
          ></div>
          <div
            className={`dotted relative z-10 col-start-1 row-start-1 h-full
              w-full origin-bottom transition-transform duration-500
              ${ghostHumid !== undefined ? "opacity-100" : "opacity-0"}
              ${isGrayscale ? "bg-gray-400" : "bg-teal-400"}`}
            style={{
              transform: `scaleY(${clampedGhostHumid}%)`,
            }}
          >
            <div
              className={`absolute right-1/4 w-full
                clamp-[border-b,3px,4px,xs,sm]
                ${isGrayscale ? "border-gray-950" : "border-teal-950"}`}
              style={{
                transform: `scaleY(${clampedGhostHumid > 0 ? (100 * 100) / clampedGhostHumid : 0}%)`,
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MeterHumid;
