import Grid from "@mui/material/Grid";
import React, { useEffect, useRef, useState } from "react";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import CrawlerCraneMap from "../../../../Components/Customer/Dashboard/CrawlerCraneMap";

import XGC150GaugeCard from "../../../../Components/Customer/Dashboard/CrawlerCrane/XGC150GaugeCard";
import XGC150AssetCard from "../../../../Components/Customer/Dashboard/CrawlerCrane/XGC150AssetCard";

import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import Paper from "@mui/material/Paper";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import Footer from "../../../../Components/Footer";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import DashboardMap from "../../../../Components/Customer/Dashboard/DashboardMap";
import { useLocation } from "react-router-dom";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../../../App/Features/setDefaultAsset";

const CrawlerCraneDash = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const make = useSelector((state) => state.defaultAsset.make);

  const who = useSelector((state) => state.defaultAsset.who);

  const [errMessage, setErrorMessage] = useState("");
  const [dataLoading, setDataLoading] = useState(false);

  const [data, setData] = useState({});
  const [rpmVal, setRpmVal] = useState(0);
  const [engTempVal, setEngTempVal] = useState(0);
  const [batVoltVal, setBatVoltVal] = useState(0);
  const [engPressVal, setEngPressVal] = useState(0);
  const [hydTempVal, setHydTempVal] = useState(0);
  const [fuelLevelVal, setFuelLevelVal] = useState(0);
  const [utilValx, setUtilValX] = useState([]);
  const [utilValy, setUtilVal1Y] = useState([]);
  const [utilValZ, setUtilValZ] = useState([]);

  const [latVal, setLatVal] = useState(20.5937);
  const [longVal, setLongVal] = useState(78.9629);
  const [webliveupdate, setWebliveUpdate] = useState("");

  const selectedTheme = getStyle(make);

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const handleWebLiveResponse = (response) => {
    const responseData = JSON.parse(response.data);
    setData(responseData);
    setRpmVal(responseData.eng_speed);
    setEngTempVal(responseData.eng_cool_temp);
    setBatVoltVal(responseData.bat_volt);
    setEngPressVal(responseData.eng_oil_pre);
    setHydTempVal(responseData.hyd_oil_temp);
    setFuelLevelVal(responseData.fuel_level);
    setLatVal(responseData.lat);
    setLongVal(responseData.lon);
    setWebliveUpdate(responseData.l_time);
  };

  const fetchWebLiveData = (machCode) => {
    setDataLoading(true);
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_weblive`,
        JSON.stringify({
          prod: assignedCode,
          mac: machCode,
        }),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        setDataLoading(false);
        handleWebLiveResponse(response);
      })
      .catch((error) => {
        setDataLoading(false);
        if (
          error.response &&
          (error.response.status === 400 || error.response.status === 401)
        ) {
          setErrorMessage(error.response.data.message);
        } else {
          setErrorMessage("Something went wrong!!!");
        }
      });
  };

  const fetchUtilizationData = (machCode) => {
    setDataLoading(true);
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_utilization`,
        JSON.stringify({
          prod: assignedCode,
          mac: machCode,
        }),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        setDataLoading(false);
        const responseData = JSON.parse(response.data).data;
        const date = responseData.map((item) => item.date);
        const run_uti = responseData.map((item) => item.run_uti);
        const idle_uti = responseData.map((item) => item.idle_uti);

        setUtilValX(date);
        setUtilVal1Y(run_uti);
        setUtilValZ(idle_uti);
      })
      .catch((error) => {
        setDataLoading(false);
        if (
          error.response &&
          (error.response.status === 400 || error.response.status === 401)
        ) {
          setErrorMessage(error.response.data.message);
        } else {
          setErrorMessage("Something went wrong!!!");
        }
      });
  };

  useEffect(() => {
    if (item && item.mac_code) {
      const machCode = item.mac_code.toUpperCase();
      fetchWebLiveData(machCode);
      fetchUtilizationData(machCode);
    }
  }, [item, assignedCode]);

  useEffect(() => {
    if (item && item.mac_code) {
      const machCode = item.mac_code.toUpperCase();
      const interval = setInterval(() => {
        fetchWebLiveData(machCode);
      }, 60000); // Fetch data every 60 seconds (1 minute)

      return () => clearInterval(interval);
    }
  }, [item, assignedCode]);

  useEffect(() => {
    if (item && who === "customer") {
      dispatch(
        setDefaultData({
          productCode: item.assign.toUpperCase(),
          assignedCode: item.prod_code.toUpperCase(),
          make: item.mac_make,
          updatedOn: item.upd_on,
          who: who,
        })
      );
    } else if (item && who === "OEM") {
      dispatch(
        setDefaultData({
          productCode: item.prodcode.toUpperCase(),
          assignedCode: item.assignedCode,
          make: item.mac_make,
          updatedOn: item.upd_on,
          who: who,
        })
      );
    }
  }, [item, who, dispatch]);

  useEffect(() => {
    if (item && who === "OEM") {
      dispatch(
        setDefaultData({
          productCode: item.prodcode.toUpperCase(),
          assignedCode: item.assignedCode,
          make: make,
          updatedOn: item.upd_on,
          who: who,
        })
      );
    }
  }, [item, who, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(resetAssignedCode());
    };
  }, [dispatch]);

  let componentToRender;

  switch (item && item.live_table) {
    case "E001":
      componentToRender = (
        <React.Fragment>
          <XGC150GaugeCard
            rpm={rpmVal}
            engineTemp={engTempVal}
            batVolt={batVoltVal}
            engPress={engPressVal}
            hydraulicTemp={hydTempVal}
            fuelLevel={fuelLevelVal}
          />
          <Grid container>
            <Grid item xs={12} sx={{ padding: "5px", display: "flex", gap: 2 }}>
              <Grid
                item
                xs={12}
                md={12}
                lg={6}
                spacing={3}
                sx={{ marginRight: "2px" }}
              >
                <Paper
                  sx={{
                    padding: 1,
                    height: 868,
                    textAlign: "center",
                    color: selectedTheme.fontColor,
                    borderRadius: "0.5rem",
                    backgroundColor: "#fff",
                  }}
                  elevation={3}
                >
                  <DashboardMap
                    latVal={latVal}
                    longVal={longVal}
                    height={"53rem"}
                  />
                </Paper>
              </Grid>
              <XGC150AssetCard
                ignition={data.ignition}
                bateryStatus={data.bat_sts}
                runHrs={data.hmr}
                windSpeed={data.wind_speed}
                boomLength={data.boom_length}
                boomAngle={data.boom_angle}
                workRadius={data.work_radius}
                boomHeight={data.boom_top_height}
                maxWeight={data.rate_weight}
                actWeight={data.act_weight}
                lmiPercentage={data.boom_load_per}
                fuelP={data.fuel_p}
                fuelL={data.fuel_l}
                fuelLife={data.life_fuel}
                updateTime={data.upd_time}
                utilVal1={utilValx}
                utilVal2={utilValy}
              />
            </Grid>
          </Grid>
        </React.Fragment>
      );
      break;
    case "E002":
      componentToRender = (
        <React.Fragment>
          <XGC150GaugeCard
            rpm={rpmVal}
            engineTemp={engTempVal}
            batVolt={batVoltVal}
            engPress={engPressVal}
            hydraulicTemp={hydTempVal}
            fuelLevel={fuelLevelVal}
          />
          <Grid container>
            <Grid item xs={12} sx={{ padding: "5px", display: "flex", gap: 2 }}>
              <Grid
                item
                xs={12}
                md={12}
                lg={6}
                spacing={3}
                sx={{ marginRight: "2px" }}
              >
                <Paper
                  sx={{
                    padding: 1,
                    height: 868,
                    textAlign: "center",
                    color: selectedTheme.fontColor,
                    borderRadius: "0.5rem",
                    backgroundColor: "#fff",
                  }}
                  elevation={3}
                >
                  <DashboardMap
                    latVal={latVal}
                    longVal={longVal}
                    height={"53rem"}
                  />
                </Paper>
              </Grid>
              <XGC150AssetCard
                ignition={data.ignition}
                bateryStatus={data.bat_sts}
                runHrs={data.hmr}
                windSpeed={data.wind_speed}
                boomLength={data.boom_length}
                boomAngle={data.boom_angle}
                workRadius={data.work_radius}
                boomHeight={data.boom_top_height}
                maxWeight={data.rate_weight}
                actWeight={data.act_weight}
                lmiPercentage={data.boom_load_per}
                fuelP={data.fuel_p}
                fuelL={data.fuel_l}
                fuelLife={data.life_fuel}
                updateTime={data.upd_time}
                utilVal1={utilValx}
                utilVal2={utilValy}
              />
            </Grid>
          </Grid>
        </React.Fragment>
      );
      break;

    default:
      componentToRender = (
        <React.Fragment>
          <Grid sx={{ ml: "30%" }}>
            <Paper
              elevation={3}
              sx={{
                mt: 3,
                p: 1,
                mb: "44%",
                backgroundColor: "#ff6666",
                color: selectedTheme.fontColor,
                width: "50%",
                textAlign: "center",
                fontSize: "1.3rem",
              }}
            >
              Error - Contact SCHWING Automation
            </Paper>
          </Grid>
        </React.Fragment>
      );
  }

  return (
    <Grid>
      {(who === "customer" || who === "Customer") && (
        <Customer_NavBar notification={true} whoNav={who} item={item} />
      )}
      {(who === "Oem" || who === "OEM" || who === "oem") && (
        <Oem_Navbar notification={true} item={item} whoNav={who} />
      )}
      <Grid container>
        <Grid item xs={12} sx={{ p: 1 }}>
          <AssetInfo
            webliveupdate={webliveupdate}
            itemDetils={item}
            navList={"Dashboard"}
          />
        </Grid>
        <Grid item xs={12} sx={{ p: 1 }}>
          {componentToRender}
        </Grid>
      </Grid>
      <Footer />
    </Grid>
  );
};

export default CrawlerCraneDash;
