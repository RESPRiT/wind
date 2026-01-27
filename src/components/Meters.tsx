import MeterHumid from "./MeterHumid";
import MeterPrecip from "./MeterPrecip";
import MeterTemp from "./MeterTemp";
import MeterWind from "./MeterWind";

function Meters() {
  return (
    <div className="flex grow flex-col justify-between gap-3 md:max-h-full">
      <MeterTemp temp={10} />
      <MeterWind angle={30} speed={70} />
      <MeterHumid humid={40} />
      <MeterPrecip precip={50} />
    </div>
  );
}

export default Meters;
