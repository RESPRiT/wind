function MeterHumid({ humid = 0 }: { humid: number }) {
  // Humidity is already in percentage (0-100)
  const clampedHumid = Math.max(0, Math.min(100, humid));

  return (
    <div className="flex flex-col items-center bg-stone-700 p-2 pt-0">
      {/* label */}
      <div className="text-center">
        <span className="text-xs font-bold">HUMIDITY </span>
        <span className="text-xs">(%)</span>
      </div>
      {/* meter container */}
      <div className="flex aspect-square h-full">
        <div
          className="grid w-full grow overflow-hidden rounded-2xl border-2
            bg-white"
        >
          <div
            className="col-start-1 row-start-1 h-full w-full origin-bottom
              bg-teal-500 transition-transform duration-500"
            style={{
              transform: `scaleY(${clampedHumid}%)`,
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default MeterHumid;
