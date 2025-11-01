import React, { useState } from "react";
import Grid from "@mui/material/Grid";
import MapChart from "./MapChart";
import StateChart from "./StateChart";

const AreaSelector = () => {
  const [content, setContent] = useState("");
  const [STName, setSTName] = useState("");
  const [show, setShow] = useState(false);
  const [contentD, setContentD] = useState("");
  const [DTName, setDTName] = useState("");

  const handleClose = () => setShow(false);

  return (
    <Grid container item sx={{ height: 920, mt: 1, p: 2 }}>
      <Grid xs={12} display={"flex"} sx={{ height: "100%" }}>
        <Grid xs={6} sx={{ height: "100%" }}>
          <MapChart
            setTooltipContent={setContent}
            setStateName={setSTName}
            setShowDistrict={setShow}
          />
        </Grid>
        <Grid xs={6} sx={{ height: "100%", border: "1px solid black" }}>
          {show && (
            <StateChart
              setTooltipContent={setContentD}
              setDistrictName={setDTName}
              selectedState={STName}
            />
          )}
          <h1 style={{ margin: 0, padding: 0 }}>{STName}</h1>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default AreaSelector;
