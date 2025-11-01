import Grid from "@mui/material/Grid";
import React, { useEffect, useRef, useState } from "react";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import DashboardMap from "../../../../Components/Customer/Dashboard/DashboardMap";

import S36GaugeCard from "../../../../Components/Customer/Dashboard/BoomPump/S36GaugeCard";
import S36AssetCard from "../../../../Components/Customer/Dashboard/BoomPump/S36AssetCard";

import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import Paper from "@mui/material/Paper";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import Footer from "../../../../Components/Footer";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import { useLocation } from "react-router-dom";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../../../App/Features/setDefaultAsset";
import CrawlerCraneMap from "../../../../Components/Customer/Dashboard/CrawlerCraneMap";

const BoomPumpDash = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);

  const make = useSelector((state) => state.defaultAsset.make);

  const who = useSelector((state) => state.defaultAsset.who);

  const [errMessage, setErrorMessage] = useState("");
  const [dataLoading, setDataLoading] = useState(false);

  const [engTempVal, setEngTempVal] = useState(0);
  const [ptoRpmVal, setPtoRpmVal] = useState(0);
  const [hydTempVal, setHydTempVal] = useState(0);
  const [hydPressVal, setHydPressVal] = useState(0);
  const [batVoltVal, setBatVoltVal] = useState(0);
  const [lubePressVal, setLubePressVal] = useState(0);

  const [ignition, setIgnition] = useState(0);
  const [batSts, setBatSts] = useState(0);
  const [ptoHrs, setPtoHrs] = useState(0);
  const [latVal, setLatVal] = useState(20.5937);
  const [longVal, setLongVal] = useState(78.9629);
  const [boomHrs, setBoomHrs] = useState(0);
  const [cpHrs, setCpHrs] = useState(0);
  const [agiHrs, setAgiHrs] = useState(0);
  const [wpHrs, setWpHrs] = useState(0);
  const [otHrs, setOtHrs] = useState(0);
  const [coolerHrs, setCoolerHrs] = useState(0);
  const [concPumpSite, setConcPumpSite] = useState(0);
  const [concPumpHrs, setConcPumpHrs] = useState(0);
  const [totConcPumped, setTotalConcPumped] = useState(0);

  const [utilValx, setUtilValX] = useState([]);
  const [utilValy, setUtilVal1Y] = useState([]);
  const [utilValZ, setUtilValZ] = useState([]);
  const [webliveupdate, setWebliveUpdate] = useState("");

  const selectedTheme = getStyle(make);

  const location = useLocation();
  const dispatch = useDispatch();

  const { item } = location.state || {};

  const handleWebLiveResponse = (response) => {
    const responseData = JSON.parse(response.data);
    setIgnition(responseData.ignition);
    setBatVoltVal(responseData.bat_volt);
    setBatSts(responseData.bat_sts);
    setPtoRpmVal(responseData.pto_rpm);
    setPtoHrs(responseData.pto_hrs);
    setLatVal(responseData.lat);
    setLongVal(responseData.lon);
    setBoomHrs(responseData.boom_hrs);
    setCpHrs(responseData.cp_hrs);
    setHydTempVal(responseData.hyd_temp);
    setHydPressVal(responseData.hyd_pre);
    setAgiHrs(responseData.agg_hrs);
    setWpHrs(responseData.wt_pump_hrs);
    setOtHrs(responseData.outtrig_hrs);
    setCoolerHrs(responseData.cooler_hrs);
    setConcPumpSite(responseData.conc_pump_site);
    setConcPumpHrs(responseData.conc_pump_hrs);
    setTotalConcPumped(responseData.tot_con_pumped);
    setWebliveUpdate(responseData.l_time);
  };

  const fetchWebLiveData = (machCode) => {
    setDataLoading(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_weblive`,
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
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_utilization`,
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
    if (
      (item && item.live_table === "E001") ||
      (item && item.live_table === "E002")
    ) {
      const machCode = item.mac_code.toUpperCase();
      fetchWebLiveData(machCode);
      fetchUtilizationData(machCode);
    }
  }, [item, assignedCode]);

  useEffect(() => {
    if (
      (item && item.live_table === "E001") ||
      (item && item.live_table === "E002")
    ) {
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
          {/* <S36GaugeCard
            engTemp={engTempVal}
            ptoRpm={ptoRpmVal}
            hydTemp={hydTempVal}
            hydPress={hydPressVal}
            batVolt={batVoltVal}
            lubePress={lubePressVal}
          /> */}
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
                    textAlign: "center",
                    height: 868,
                    color: selectedTheme.fontColor,
                    borderRadius: "0.5rem",
                    backgroundColor: "#fff",
                  }}
                  elevation={3}
                >
                  <DashboardMap
                    latVal={latVal}
                    longVal={longVal}
                    height={"53.5rem"}
                  />
                </Paper>
              </Grid>
              <S36AssetCard
                ignition={ignition}
                ptoHrs={ptoHrs}
                cpHrs={cpHrs}
                wpHrs={wpHrs}
                coolerHrs={coolerHrs}
                concPumpHrs={concPumpHrs}
                batSts={batSts}
                boomHrs={boomHrs}
                outHrs={otHrs}
                agiHrs={agiHrs}
                totConcPumped={totConcPumped}
                concPumpSite={concPumpSite}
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
          {/* <S36GaugeCard
              engTemp={engTempVal}
              ptoRpm={ptoRpmVal}
              hydTemp={hydTempVal}
              hydPress={hydPressVal}
              batVolt={batVoltVal}
              lubePress={lubePressVal}
            /> */}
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
                    textAlign: "center",
                    height: 868,
                    color: selectedTheme.fontColor,
                    borderRadius: "0.5rem",
                    backgroundColor: "#fff",
                  }}
                  elevation={3}
                >
                  <DashboardMap
                    latVal={latVal}
                    longVal={longVal}
                    height={"53.5rem"}
                  />
                </Paper>
              </Grid>
              <S36AssetCard
                ignition={ignition}
                ptoHrs={ptoHrs}
                cpHrs={cpHrs}
                wpHrs={wpHrs}
                coolerHrs={coolerHrs}
                concPumpHrs={concPumpHrs}
                batSts={batSts}
                boomHrs={boomHrs}
                outHrs={otHrs}
                agiHrs={agiHrs}
                totConcPumped={totConcPumped}
                concPumpSite={concPumpSite}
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
        <Customer_NavBar notification={true} item={item} whoNav={who} />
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

export default BoomPumpDash;
