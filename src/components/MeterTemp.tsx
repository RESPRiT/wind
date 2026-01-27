function MeterTemp({ temp = 0 }: { temp: number }) {
  return (
    <div className="flex flex-col items-center gap-1 bg-stone-700 p-2 pt-0">
      {/* label */}
      <div className="text-center">
        <span className="text-xs font-bold">TEMPERATURE </span>
        <span className="text-xs">(°F)</span>
      </div>
      {/* meter container */}
      <div className="flex aspect-square h-full items-center justify-center">
        <div
          className="grid h-full w-1/6 min-w-3 -translate-y-1 rounded-2xl
            border-2 bg-white"
        >
          <div
            className="relative z-10 col-start-1 row-start-1 h-full w-full
              origin-bottom bg-red-500 transition-transform duration-500"
            style={{
              transform: `scaleY(${25 + (temp / 100) * 75}%)`,
            }}
          ></div>
          <div
            className="relative z-0 col-start-1 row-start-1 aspect-square w-2/1
              translate-y-1.5 self-end justify-self-center rounded-full border-2
              border-white bg-red-500"
          ></div>
        </div>
      </div>
    </div>
  );
}

export default MeterTemp;
