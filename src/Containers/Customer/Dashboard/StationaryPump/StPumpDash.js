import Grid from "@mui/material/Grid";
import React, { useEffect, useState } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import DashboardMap from "../../../../Components/Customer/Dashboard/DashboardMap";
import SP1807GaugeCard from "../../../../Components/Customer/Dashboard/StPump/SP1807GaugeCard";
import SP1807AssetCard from "../../../../Components/Customer/Dashboard/StPump/SP1807AssetCard";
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

const StPumpDash = () => {
  const dispatch = useDispatch();
  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const who = useSelector((state) => state.defaultAsset.who);

  const [errMessage, setErrorMessage] = useState("");
  const [dataLoading, setDataLoading] = useState(false);
  const [data, setData] = useState({});
  const [rpmVal, setRpmVal] = useState(0);
  const [hydTempVal, setHydTempVal] = useState(0);
  const [engTempVal, setEngTempVal] = useState(0);
  const [hydPressVal, setHydPressVal] = useState(0);
  const [lubePressVal, setLubePressVal] = useState(0);
  const [agiPressVal, setAgiPressVal] = useState(0);
  const [latVal, setLatVal] = useState(20.5937);
  const [longVal, setLongVal] = useState(78.9629);
  const [utilValx, setUtilValX] = useState([]);
  const [utilValy, setUtilVal1Y] = useState([]);
  const [utilValZ, setUtilValZ] = useState([]);
  const [webliveupdate, setWebliveUpdate] = useState("");
  const selectedTheme = getStyle(make);
  const location = useLocation();
  const { item } = location.state || {};
  console.log(JSON.stringify(item));

  const fetchData = async (
    assignedCode,
    machCode,
    setDataLoading,
    setData,
    setLatVal,
    setLongVal,
    setWebliveUpdate,
    setRpmVal,
    setEngTempVal,
    setHydTempVal,
    setHydPressVal,
    setLubePressVal,
    setAgiPressVal,
    setErrorMessage
  ) => {
    try {
      setDataLoading(true);
      const response = await axios.post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_weblive`,
        JSON.stringify({ prod: assignedCode, mac: machCode }),
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
      );
      const responseData = JSON.parse(response.data);
      setData(responseData);
      setRpmVal(responseData.eng_rpm);
      setEngTempVal(responseData.eng_temp);
      setHydTempVal(responseData.hyd_temp);
      setHydPressVal(responseData.hyd_press);
      setLubePressVal(responseData.lube);
      setAgiPressVal(responseData.aggit_press);
      setLatVal(responseData.lat);
      setLongVal(responseData.lon);
      setWebliveUpdate(responseData.l_time);
    } catch (error) {
      handleError(error, setErrorMessage);
    } finally {
      setDataLoading(false);
    }
  };

  const fetchUtilizationData = async (
    assignedCode,
    machCode,
    setUtilValX,
    setUtilVal1Y,
    setUtilValZ,
    setDataLoading,
    setErrorMessage
  ) => {
    try {
      const response = await axios.post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_utilization`,
        JSON.stringify({ prod: assignedCode, mac: machCode }),
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
      );
      const responseData = JSON.parse(response.data).data;
      const date = responseData.map((item) => item.date);
      const run_uti = responseData.map((item) => item.run_uti);
      const idle_uti = responseData.map((item) => item.idle_uti);

      setUtilValX(date);
      setUtilVal1Y(run_uti);
      setUtilValZ(idle_uti);
    } catch (error) {
      handleError(error, setErrorMessage);
    } finally {
      setDataLoading(false);
    }
  };

  const handleError = (error, setErrorMessage) => {
    if (
      error.response &&
      (error.response.status === 400 || error.response.status === 401)
    ) {
      setErrorMessage(error.response.data.message);
    } else {
      setErrorMessage("Something went wrong!!!");
    }
  };

  useEffect(() => {
    if (item && item.live_table === "E001") {
      const machCode = item.mac_code.toUpperCase();

      fetchData(
        assignedCode,
        machCode,
        setDataLoading,
        setData,
        setLatVal,
        setLongVal,
        setWebliveUpdate,
        setRpmVal,
        setEngTempVal,
        setHydTempVal,
        setHydPressVal,
        setLubePressVal,
        setAgiPressVal,
        setErrorMessage
      );

      fetchUtilizationData(
        assignedCode,
        machCode,
        setUtilValX,
        setUtilVal1Y,
        setUtilValZ,
        setDataLoading,
        setErrorMessage
      );

      const interval = setInterval(() => {
        fetchData(
          assignedCode,
          machCode,
          setDataLoading,
          setData,
          setLatVal,
          setLongVal,
          setWebliveUpdate,
          setRpmVal,
          setEngTempVal,
          setHydTempVal,
          setHydPressVal,
          setLubePressVal,
          setAgiPressVal,
          setErrorMessage
        );
      }, 20000);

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

  if (dataLoading) {
    componentToRender = (
      <Grid
        container
        justifyContent="start"
        alignItems="start"
        style={{ height: "50vh" }}
      >
        <CircularProgress />
      </Grid>
    );
  } else {
    switch (item && item.live_table) {
      case "E001":
        componentToRender = (
          <React.Fragment>
            <SP1807GaugeCard
              rpm={rpmVal}
              hydTemp={hydTempVal}
              engTemp={engTempVal}
              hydPress={hydPressVal}
              lubePress={lubePressVal}
              agiPress={agiPressVal}
            />
            <Grid container>
              <Grid
                item
                xs={12}
                sx={{ padding: "5px", display: "flex", gap: 2 }}
              >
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
                      color: selectedTheme.fontColor,
                      borderRadius: "0.5rem",
                      backgroundColor: "#fff",
                      height: 720,
                    }}
                    elevation={3}
                  >
                    <DashboardMap />
                  </Paper>
                </Grid>
                <SP1807AssetCard
                  ignition={data.ignition}
                  hourMeter={data.hmr}
                  pumpHours={data.pump_hrs}
                  bateryStatus={data.bat_sts}
                  totalConc={data.tot_conc}
                  noOfStrokes={data.no_of_strokes}
                  fuelP={data.fuel_p}
                  fuelL={data.fuel_l}
                  fuelLife={data.life_fuel}
                  fuelEmpty={data.fuel_empty}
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
  }

  return (
    <Grid>
      {(who === "customer" || who === "Customer") && (
        <Customer_NavBar notification={true} item={item} whoNav={who} />
      )}
      {(who === "Oem" || who === "OEM" || who === "oem") && <Oem_Navbar />}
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

export default StPumpDash;
