function MeterPrecip({ precip = 0 }: { precip: number }) {
  return (
    <div className="flex flex-col items-center gap-1">
      {/* meter container */}
      <div className="flex w-3/4 grow items-center justify-center">
        <div
          className="grid h-full w-full overflow-hidden rounded-b-lg bg-white"
        >
          <div
            className="col-start-1 row-start-1 h-full w-full origin-bottom
              bg-blue-500"
            style={{
              transform: `scaleY(${precip}%)`,
            }}
          ></div>
        </div>
      </div>
      {/* label */}
      <div className="h-11 text-center">
        <div className="-mb-1 text-lg font-bold">Precipitation</div>
        <div className="text-sm">(inches last hour)</div>
      </div>
    </div>
  );
}

export default MeterPrecip;
