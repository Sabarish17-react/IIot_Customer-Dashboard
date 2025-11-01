import React from "react";
import { TileLayer, Marker, Popup, MapContainer } from "react-leaflet";
import "../../../subStyles.css";

const CrawlerCraneMap = (props) => {
  const india = [20.5937, 78.9629];
  const position = [props.latVal, props.longVal];

  return (
    <div>
      <MapContainer
        center={position || india}
        zoom={11}
        scrollWheelZoom={true}
        style={{ height: "85.3%" }}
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

export default CrawlerCraneMap;
