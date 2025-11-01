import React, { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

import india from "../../topojsons/india.json";

import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import { styled } from "@mui/material/styles";
import { useSelector } from "react-redux";
import { getStyle } from "../../Utilities/DynamicTheme";
import { useNavigate } from "react-router-dom";

const LightTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.arrow}`]: {
    color: theme.palette.common.black,
  },
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.black,
    color: "#ffffff",
    boxShadow: theme.shadows[1],
    fontSize: 14,
  },
}));

const MapChart = ({
  setTooltipContent,
  setStateName,
  stateName,
  setShowState,
  getDealersPerState,
  markers,
  setSelectedOem,
  getStatePins,
}) => {
  const [selected, setSelected] = useState("");

  const make = useSelector((state) => state.defaultAsset.make);

  const navigate = useNavigate();

  const selectedTheme = getStyle(make);

  const markerOffset = [
    "3",
    "3",
    "3",
    "3",
    "3",
    "-1", // Bengaluru
    "3",
    "3",
    "-2", // Bhopal,Indore
    "3",
    "-1", // Udaipur,Jaipur
    "-1", // Coimbatore
    "-1", // Madhurai
    "3",
    "3",
    "3",
    "3",
    "3",
    "3",
    "3",
    "3",
    "3",
    "3",
    "3",
    "3",
  ];

  return (
    <>
      <ComposableMap
        data-tip=""
        projection="geoMercator"
        width={129}
        height={130}
        projectionConfig={{ scale: 220, center: [82, 23] }}
      >
        <Geographies geography={india}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <LightTooltip key={geo.rsmKey} title={geo.properties.ST_NM} arrow>
                <Geography
                  stroke="#8c8c8c"
                  strokeWidth={0.1}
                  geography={geo}
                  onMouseEnter={() => {
                    const { ST_NM } = geo.properties;

                    setTooltipContent(`${ST_NM}`);
                  }}
                  onMouseLeave={() => {
                    setTooltipContent("");
                  }}
                  onClick={() => {
                    const { ST_NM } = geo.properties;
                    setStateName(`${ST_NM}`);
                    setSelectedOem("");
                    getDealersPerState(`${ST_NM}`);
                    // getStatePins(ST_NM);
                    setShowState(true);
                    const val = markers.find((item) => item.state === ST_NM);
                    // console.log(val);
                    // navigate("/DealerDash", {
                    //   state: {
                    //     custCode: (val && val.cust_code) || null,
                    //     stName: ST_NM,
                    //   },
                    // });
                  }}
                  style={{
                    default: {
                      fill:
                        geo.properties.ST_NM === stateName
                          ? selectedTheme.main
                          : selectedTheme.extraLight,
                      outline: "none",
                      cursor: "pointer",
                    },
                    hover: {
                      fill:
                        geo.properties.ST_NM === stateName
                          ? selectedTheme.tableHead
                          : selectedTheme.light,
                      outline: "none",
                      cursor: "pointer",
                    },
                    pressed: {
                      fill: selectedTheme.hover,
                      outline: "none",
                    },
                  }}
                />
              </LightTooltip>
            ))
          }
        </Geographies>
        {markers &&
          markers.map((marker, index) => (
            <Marker
              style={{ cursor: "pointer" }}
              key={index}
              coordinates={[marker.lng, marker.lat]}
              onClick={() => {
                setStateName(marker.state);
                getDealersPerState(marker.state);
                setShowState(true);
                const val = markers.find(
                  (item) => item.address === marker.address
                );
                // navigate("/DealerDash", {
                //   state: {
                //     custCode: (val && val.cust_code) || null,
                //     stName: marker.state,
                //   },
                // });
              }}
            >
              <circle r={0.8} strokeWidth={0.2} className="marker-icon2" />
              <text
                textAnchor="middle"
                y={markerOffset[index]}
                style={{
                  fontFamily: "Times New Roman",
                  fill: "#000000",
                  letterSpacing: 0.1,
                  fontSize: 2.5,
                  cursor: "default",
                  textTransform: "capitalize",
                }}
              >
                {marker.address}
              </text>
            </Marker>
          ))}
      </ComposableMap>
    </>
  );
};

export default MapChart;
