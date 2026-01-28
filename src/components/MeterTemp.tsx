function MeterTemp({
  currTemp,
  ghostTemp,
}: {
  currTemp?: number;
  ghostTemp?: number;
}) {
  return (
    <div
      className="flex flex-col items-center gap-1 rounded-lg bg-rose-800 p-2
        pt-0"
    >
      {/* label */}
      <div className="text-center">
        <span className="text-xs font-bold">TEMPERATURE </span>
        <span className="text-xs">(°F)</span>
      </div>
      {/* meter container */}
      <div className="flex aspect-square h-full items-center justify-center">
        <div
          className="grid h-full w-1/6 min-w-3 -translate-y-1 rounded-2xl
            border-2 bg-white/90"
        >
          {currTemp !== undefined && (
            <>
              <div
                className={`relative
                ${currTemp + 2 >= (ghostTemp ?? 0) ? "z-10" : "z-20"}
                col-start-1 row-start-1 h-full w-full origin-bottom bg-red-500
                transition-transform duration-500`}
                style={{
                  transform: `scaleY(${25 + (currTemp / 100) * 75}%)`,
                }}
              ></div>
              <div
                className={`relative
                ${currTemp + 2 >= (ghostTemp ?? 0) ? "z-0" : "z-10"} col-start-1
                row-start-1 aspect-square w-2/1 translate-y-1.5 self-end
                justify-self-center rounded-full border-2 border-white
                bg-red-500`}
              ></div>
            </>
          )}
          {ghostTemp !== undefined && (
            <>
              <div
                className="dotted relative z-10 col-start-1 row-start-1 h-full
                  w-full origin-bottom bg-red-400 transition-transform
                  duration-500"
                style={{
                  transform: `scaleY(${25 + (ghostTemp / 100) * 75}%)`,
                }}
              >
                <div
                  className="absolute w-5/3 clamp-[border-b,3px,4px,xs,sm]
                    border-red-950"
                  style={{
                    transform: `scaleY(${(100 * 100) / (25 + (ghostTemp / 100) * 75)}%)`,
                  }}
                ></div>
              </div>
              <div
                className="dotted relative z-0 col-start-1 row-start-1
                  aspect-square w-2/1 translate-y-1.5 self-end
                  justify-self-center rounded-full border-2 bg-red-400"
              ></div>
              <div className="relative z-30 col-start-1 row-start-1"></div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default MeterTemp;
