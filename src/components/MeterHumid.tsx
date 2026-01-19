function MeterHumid({ humid = 0 }: { humid: number }) {
  return (
    <div className="flex flex-col items-center">
      <div className="grid w-full grow overflow-hidden rounded-2xl bg-white">
        <div
          className="col-start-1 row-start-1 h-full w-full bg-teal-500"
          style={{
            opacity: `${humid}%`,
          }}
        ></div>
        <div
          className="z-10 col-start-1 row-start-1 h-full w-full rounded-2xl
            border-8 border-gray-500"
        ></div>
      </div>
      <div className="text-center">
        <div className="-mb-1 text-lg font-bold">Relative Humidity</div>
        <div className="text-sm">(percentage)</div>
      </div>
    </div>
  );
}

export default MeterHumid;
