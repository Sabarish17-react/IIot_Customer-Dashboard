import React from "react";
import { TileLayer, Marker, Popup, MapContainer } from "react-leaflet";
import "../../../subStyles.css";

const PilingRigMap = (props) => {
  const india = [20.5937, 78.9629];
  const position = [props.latVal, props.longVal];

  return (
    <div>
      <MapContainer
        center={position || india}
        zoom={11}
        scrollWheelZoom={true}
        style={{
          height: "100%",
          maxHeight: "475px",
          width: "100%",
          maxWidth: "475px",
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={position || india}></Marker>
      </MapContainer>
    </div>
  );
};

export default PilingRigMap;
