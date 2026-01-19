function MeterWind({ speed = 0, angle = 0 }: { speed: number; angle: number }) {
  return (
    <div className="grid h-full grid-rows-[1fr_auto] gap-1">
      {/* meter container */}
      <div className="aspect-square h-full w-full">
        <div
          className="grid h-full justify-center overflow-hidden rounded-full
            bg-white"
        >
          <div
            className="col-start-1 row-start-1 h-1/2 w-4 origin-bottom
              bg-green-500"
            style={{
              transform: `rotate(${angle}deg) scaleY(${speed}%)`,
            }}
          ></div>
        </div>
      </div>
      {/* label */}
      <div className="h-11 text-center">
        <div className="-mb-1 text-lg font-bold">Wind Speed</div>
        <div className="text-sm">(miles per hour)</div>
      </div>
    </div>
  );
}

export default MeterWind;
