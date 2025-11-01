import Grid from "@mui/material/Grid";
import React from "react";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { faExpandArrowsAlt } from "@fortawesome/free-solid-svg-icons";
import ReactECharts from "echarts-for-react";
import Button from "@mui/material/Button";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import FuelGauge from "../../../../Components/Customer/Dashboard/FuelGauge";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import Footer from "../../../../Components/Footer";

import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";
import { useLocation } from "react-router-dom";

const StpumpFuel = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const who = useSelector((state) => state.defaultAsset.who);

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  return (
    <Grid>
      {(who === "customer" || who === "Customer") && (
        <Customer_NavBar notification={true} item={item} whoNav={who} />
      )}
      {(who === "Oem" || who === "OEM" || who === "oem") && (
        <Oem_Navbar notification={true} item={item} whoNav={who} />
      )}
    </Grid>
  );
};

export default StpumpFuel;
