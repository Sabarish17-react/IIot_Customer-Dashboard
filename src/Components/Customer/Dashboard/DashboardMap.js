import React from "react";
import { TileLayer, Marker, Popup, MapContainer } from "react-leaflet";
import "../../../subStyles.css";

const DashboardMap = (props) => {
  const india = [20.5937, 78.9629];
  const position = [props.latVal, props.longVal];

  return (
    <div className="container">
      <section className="mx-auto my-5">
        <div className="card map-card">
          <div
            id="map-container-google-1"
            className="z-depth-1-half map-container"
            style={{
              height: "500px",
              border: props.border ? props.border : "",
            }}
          >
            <iframe
              title="Chennai Map"
              src={`https://maps.google.com/maps?q=${props.latVal},${props.longVal}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
              frameBorder={0}
              style={{
                borderRadius: props.border ? props.border : "",
                height: props.height ? props.height : 710,
                width: props.width ? props.width : "100%",
                // width: "100%",
              }}
              zoom={11}
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardMap;
