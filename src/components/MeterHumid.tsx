import { useGameState } from "../contexts/GameContext";

function MeterHumid({
  currHumid = 0,
  ghostHumid,
}: {
  currHumid?: number;
  ghostHumid?: number;
}) {
  const { choices, toggleChoice } = useGameState();
  const isGrayscale = !choices.current.humid;
  // Humidity is already in percentage (0-100)
  const clampedcurrHumid = Math.max(0, Math.min(100, currHumid));
  const clampedGhostHumid = Math.max(0, Math.min(100, ghostHumid ?? 0));

  return (
    <div
      className={`relative flex cursor-pointer flex-col items-center rounded-lg
        p-2 pt-0 outline-white transition-transform duration-25 select-none
        hover:outline-2 active:translate-y-0.5 active:opacity-80
        ${isGrayscale ? "bg-gray-700" : "bg-teal-800"}`}
      onClick={() => toggleChoice("humid")}
    >
      {/* value badge */}
      <div
        className={`absolute bottom-1 left-1 z-20 rounded-md border-2 bg-white
          clamp-[p,0.5,1,xs,sm] text-xs font-bold
          ${isGrayscale ? "border-gray-950 text-gray-950" : "border-teal-950 text-teal-950"}`}
      >
        {currHumid.toFixed(0)}%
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
