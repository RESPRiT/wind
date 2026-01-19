import { Map } from "react-openlayers";

function MapContainer() {
  return (
    <div className="mb-4 flex h-96 justify-center overflow-hidden rounded-md">
      <Map
        style={{
          height: "100%",
          width: "100%",
        }}
      ></Map>
    </div>
  );
}

export default MapContainer;
