function MeterWind({
  currWind,
  ghostWind,
}: {
  currWind?: {
    speed: number;
    angle: number;
  };
  ghostWind?: {
    speed: number;
    angle: number;
  };
}) {
  return (
    <div className="flex flex-col gap-1 rounded-lg bg-yellow-800 p-2 pt-0">
      {/* label */}
      <div className="text-center">
        <span className="text-xs font-bold">WIND </span>
        <span className="text-xs">(mph)</span>
      </div>
      {/* meter container */}
      <div className="flex grow justify-center">
        <div
          className="grid aspect-square h-full justify-center
            justify-items-center overflow-hidden rounded-full border-3
            bg-yellow-500 clamp-[p,0,1,xs,sm]"
        >
          {currWind !== undefined && (
            <div
              className="relative z-20 col-start-1 row-start-1 grid h-full
                w-full justify-center justify-items-center transition-transform
                duration-500"
              style={{
                transform: `rotate(${currWind.angle}deg)`,
              }}
            >
              <div
                className="col-start-1 row-start-1 h-1/2 clamp-[w,1,2,xs,sm]
                  origin-bottom scale-y-85 bg-white"
              ></div>
              <div
                className="col-start-1 row-start-1 h-0 w-0 translate-y-1
                  scale-y-150 justify-self-center clamp-[border,6px,10px,xs,sm]
                  border-t-0 border-white border-r-transparent
                  border-l-transparent"
              ></div>
              <div
                className="col-start-1 row-start-1 clamp-[h,2,4,xs,sm]
                  clamp-[w,2,4,xs,sm] self-center rounded-full bg-white"
              ></div>
            </div>
          )}
          {ghostWind !== undefined && (
            <div
              className="relative z-10 col-start-1 row-start-1 grid h-full
                w-full justify-center justify-items-center transition-transform
                duration-500"
              style={{
                transform: `rotate(${ghostWind.angle}deg)`,
              }}
            >
              <div
                className="dotted col-start-1 row-start-1 h-1/2
                  clamp-[w,1,2,xs,sm] origin-bottom scale-y-85 bg-yellow-400"
              ></div>
              <div
                className="col-start-1 row-start-1 h-0 w-0 translate-y-1
                  scale-y-150 justify-self-center clamp-[border,6px,10px,xs,sm]
                  border-t-0 border-yellow-400 border-r-transparent
                  border-l-transparent"
              ></div>
              <div
                className="dotted col-start-1 row-start-1 clamp-[h,2,4,xs,sm]
                  clamp-[w,2,4,xs,sm] self-center rounded-full bg-yellow-400"
              ></div>
              <div
                className="absolute -top-1/12 col-start-1 row-start-1
                  clamp-[h,2,4,xs,sm] w-1 self-start bg-yellow-950"
              ></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MeterWind;
