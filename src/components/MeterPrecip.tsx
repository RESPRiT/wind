function MeterPrecip({
  currentPrecip,
  ghostPrecip,
}: {
  currentPrecip?: number;
  ghostPrecip?: number;
}) {
  return (
    <div
      className="flex flex-col items-center gap-1 rounded-lg bg-stone-700 p-2
        pt-0"
    >
      {/* label */}
      <div className="text-center">
        <span className="text-xs font-bold">PRECIPITATION </span>
        <span className="text-xs">(in/hr)</span>
      </div>
      {/* meter container */}
      <div
        className="flex aspect-square h-full flex-col items-center
          justify-center"
      >
        <div className="col-start-1 row-start-1 h-1/12 w-7/12 bg-white"></div>
        <div
          className="grid h-full w-1/2 overflow-hidden rounded-b-lg border-2
            bg-white sm:rounded-b-2xl"
        >
          {currentPrecip !== undefined && (
            <div
              className="relative z-20 col-start-1 row-start-1 h-full w-full
                origin-bottom bg-blue-500 transition-transform duration-500"
              style={{
                transform: `scaleY(${currentPrecip}%)`,
              }}
            ></div>
          )}
          {ghostPrecip !== undefined && (
            <div
              className="relative z-10 col-start-1 row-start-1 h-full w-full
                origin-bottom bg-blue-400/80 transition-transform duration-500"
              style={{
                transform: `scaleY(${ghostPrecip}%)`,
              }}
            >
              <div
                className="absolute right-1/3 w-full border-b-3 border-blue-900
                  sm:h-1 sm:border-b-4"
                style={{
                  transform: `scaleY(${(100 * 100) / ghostPrecip}%)`,
                }}
              ></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MeterPrecip;
