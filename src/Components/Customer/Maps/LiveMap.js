// import React, { useEffect, useState } from "react";
// import {
//   TileLayer,
//   Marker,
//   Popup,
//   MapContainer,
//   Polyline,
//   useMap,
// } from "react-leaflet";
// import "../../../styles.css";
// import * as L from "leaflet";
// import startMarkerImage from "../../../Images/blue marker4.png";
// import endMarkerImage from "../../../Images/red marker.png";
// import { Grid } from "@mui/material";

// const LiveMap = (props) => {
//   const india = [20.5937, 78.9629];

//   const exampleLatVal = props.exampleLatVal;
//   // console.log(exampleLatVal);
//   const exampleLongVal = props.exampleLongVal;
//   // console.log(exampleLongVal);

//   const startingPoint = [
//     exampleLatVal[0]?.latitude || 0,
//     exampleLongVal[0]?.longitude || 0,
//   ];

//   const isDataAvailable =
//     Array.isArray(exampleLatVal) &&
//     Array.isArray(exampleLongVal) &&
//     exampleLatVal.length > 0 &&
//     exampleLatVal[0]?.latitude !== undefined &&
//     exampleLongVal.length > 0 &&
//     exampleLongVal[0]?.longitude !== undefined;

//   const lastPositionIndex = exampleLatVal.length - 1;
//   const endMarkerPosition = isDataAvailable
//     ? [
//         exampleLatVal[lastPositionIndex]?.latitude,
//         exampleLongVal[lastPositionIndex]?.longitude,
//       ]
//     : null;

//   const position = isDataAvailable
//     ? [exampleLatVal[0]?.latitude, exampleLongVal[0]?.longitude]
//     : india;

//   const polylinePositions = isDataAvailable
//     ? exampleLatVal.map((lat, index) => [
//         lat.latitude,
//         exampleLongVal[index]?.longitude,
//       ])
//     : [];

//   const [currentMarkerIndex, setCurrentMarkerIndex] = useState(0);
//   const [currentMarkerPosition, setCurrentMarkerPosition] = useState(position);

//   useEffect(() => {
//     if (currentMarkerIndex < polylinePositions.length) {
//       const animationInterval = setInterval(() => {
//         setCurrentMarkerPosition(polylinePositions[currentMarkerIndex]);
//         setCurrentMarkerIndex(currentMarkerIndex + 1);
//       }, 100 / props.animationSpeed); // Adjust the interval duration for speed control

//       return () => clearInterval(animationInterval);
//     }
//   }, [
//     currentMarkerIndex,
//     polylinePositions,
//     props.animationSpeed,
//     props.ispaused,
//   ]);

//   const intermediateMarkers = isDataAvailable
//     ? exampleLatVal.map((lat, index) => {
//         if (index > 0 && index < exampleLongVal.length) {
//           return (
//             <Marker
//               key={index}
//               position={[lat.latitude, exampleLongVal[index]?.longitude]}
//             >
//               <Popup>Intermediate Point {index}</Popup>
//             </Marker>
//           );
//         } else {
//           return null;
//         }
//       })
//     : null;

//   const isAnimationComplete = currentMarkerIndex === polylinePositions.length;

//   const startMarkerIcon = L.icon({
//     iconUrl: startMarkerImage,
//     iconSize: [35, 35],
//     iconAnchor: [16, 32],
//   });

//   const endMarkerIcon = L.icon({
//     iconUrl: endMarkerImage,
//     iconSize: [35, 35],
//     iconAnchor: [16, 32],
//   });

//   return (
//     <React.Fragment>
//       <Grid>
//         <MapContainer
//           center={position}
//           zoom={5}
//           scrollWheelZoom={false}
//           style={{ width: "65.8%", height: "97%" }}
//         >
//           <TileLayer
//             attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           />
//           {isDataAvailable ? (
//             <AnimatedPolyline
//               positions={polylinePositions}
//               currentMarkerIndex={currentMarkerIndex}
//             />
//           ) : null}

//           <Marker position={startingPoint} icon={startMarkerIcon}>
//             <Popup>Starting Point</Popup>
//           </Marker>

//           {isAnimationComplete && endMarkerPosition && (
//             <Marker position={endMarkerPosition} icon={endMarkerIcon}>
//               <Popup>End Point</Popup>
//             </Marker>
//           )}

//           {isDataAvailable ? (
//             <FitPolyline polylinePositions={polylinePositions} />
//           ) : null}

//           {currentMarkerIndex < polylinePositions.length && (
//             <Marker position={currentMarkerPosition}>
//               <Popup>Current Location</Popup>
//             </Marker>
//           )}
//         </MapContainer>
//       </Grid>
//     </React.Fragment>
//   );
// };

// const AnimatedPolyline = ({ positions, currentMarkerIndex }) => {
//   const animatedPositions = positions.slice(0, currentMarkerIndex);

//   return <Polyline positions={animatedPositions} color="red" />;
// };

// const FitPolyline = ({ polylinePositions }) => {
//   const map = useMap();

//   useEffect(() => {
//     if (polylinePositions.length > 0) {
//       map.fitBounds(polylinePositions);
//     }
//   }, [map, polylinePositions]);

//   return null;
// };

// export default LiveMap;

// // import React from "react";

// // const LiveMap = () => {
// //   return (
// //     <div style={{ marginTop: "8rem", marginLeft: "8rem" }}>
// //       LiveMap Under Development
// //     </div>
// //   );
// // };

// // export default LiveMap;
