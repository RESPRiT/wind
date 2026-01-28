function MeterPrecip({
  currentPrecip,
  ghostPrecip,
}: {
  currentPrecip?: number;
  ghostPrecip?: number;
}) {
  return (
    <div
      className="flex flex-col items-center gap-1 rounded-lg bg-sky-800 p-2
        pt-0"
    >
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
              className="dotted relative z-10 col-start-1 row-start-1 h-full
                w-full origin-bottom bg-blue-300 transition-transform
                duration-500"
              style={{
                transform: `scaleY(${ghostPrecip}%)`,
              }}
            >
              <div
                className="absolute right-1/3 clamp-[h,0,1,xs,sm] w-full
                  clamp-[border-b,3px,4px,xs,sm] border-blue-900"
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
