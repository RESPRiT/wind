function MeterHumid({
  currentHumid,
  ghostHumid,
}: {
  currentHumid?: number;
  ghostHumid?: number;
}) {
  // Humidity is already in percentage (0-100)
  const clampedCurrentHumid = currentHumid
    ? Math.max(0, Math.min(100, currentHumid))
    : undefined;
  const clampedGhostHumid = ghostHumid
    ? Math.max(0, Math.min(100, ghostHumid))
    : undefined;

  return (
    <div className="flex flex-col items-center rounded-lg bg-teal-800 p-2 pt-0">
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
          {clampedCurrentHumid !== undefined && (
            <div
              className={`relative
              ${clampedCurrentHumid > (clampedGhostHumid ?? 0) ? "z-10" : "z-20"}
              col-start-1 row-start-1 h-full w-full origin-bottom bg-teal-600
              transition-transform duration-500`}
              style={{
                transform: `scaleY(${clampedCurrentHumid}%)`,
              }}
            ></div>
          )}
          {clampedGhostHumid !== undefined && (
            <div
              className="dotted relative z-10 col-start-1 row-start-1 h-full
                w-full origin-bottom bg-teal-400 transition-transform
                duration-500"
              style={{
                transform: `scaleY(${clampedGhostHumid}%)`,
              }}
            >
              <div
                className="absolute right-1/4 w-full
                  clamp-[border-b,3px,4px,xs,sm] border-teal-950"
                style={{
                  transform: `scaleY(${(100 * 100) / clampedGhostHumid}%)`,
                }}
              ></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MeterHumid;
