function MeterTemp({ temp = 0 }: { temp: number }) {
  return (
    <div className="flex flex-col items-center gap-1">
      {/* meter container */}
      <div className="flex w-full grow items-center justify-center">
        <div className="grid h-full w-1/3 overflow-hidden rounded-md bg-white">
          <div
            className="col-start-1 row-start-1 h-full w-full origin-bottom
              bg-red-500"
            style={{
              transform: `scaleY(${temp}%)`,
            }}
          ></div>
        </div>
      </div>
      {/* label */}
      <div className="h-11 text-center">
        <div className="-mb-1 text-lg font-bold">Temperature</div>
        <div className="text-sm">(Fahrenheit)</div>
      </div>
    </div>
  );
}

export default MeterTemp;
