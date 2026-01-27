function MeterWind({ speed = 0, angle = 0 }: { speed: number; angle: number }) {
  // Define bounds for wind speed in mph
  const MIN_SPEED = 0;
  const MAX_SPEED = 25;

  // Map wind speed to percentage (0-100)
  const percentage = ((speed - MIN_SPEED) / (MAX_SPEED - MIN_SPEED)) * 100;
  const clampedPercentage = Math.max(0, Math.min(100, percentage));

  return (
    <div className="flex flex-col gap-1 bg-stone-700 p-2 pt-0">
      {/* label */}
      <div className="text-center">
        <span className="text-xs font-bold">WIND </span>
        <span className="text-xs">(mph)</span>
      </div>
      {/* meter container */}
      <div className="flex grow justify-center">
        <div
          className="aspect-square justify-center justify-items-center
            overflow-hidden rounded-full border-2 bg-white"
        >
          <div
            className="grid h-full w-full justify-center justify-items-center
              transition-transform duration-500"
            style={{
              transform: `rotate(${angle}deg)`,
            }}
          >
            <div
              className="col-start-1 row-start-1 h-1/2 w-1 origin-bottom
                scale-y-85 bg-yellow-500 sm:w-2"
            ></div>
            <div
              className="col-start-1 row-start-1 h-0 w-0 translate-y-1
                scale-y-150 justify-self-center border-8 border-t-0
                border-yellow-500 border-r-transparent border-l-transparent
                sm:border-10 sm:border-t-0"
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MeterWind;
