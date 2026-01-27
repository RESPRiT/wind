function MeterPrecip({ precip = 0 }: { precip: number }) {
  return (
    <div className="flex flex-col items-center gap-1 bg-stone-700 p-2 pt-0">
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
          className="grid h-full w-1/2 overflow-hidden rounded-b-2xl border-2
            bg-white"
        >
          <div
            className="col-start-1 row-start-1 h-full w-full origin-bottom
              bg-blue-500 transition-transform duration-500"
            style={{
              transform: `scaleY(${precip}%)`,
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default MeterPrecip;
