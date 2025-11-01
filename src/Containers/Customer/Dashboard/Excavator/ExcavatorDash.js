import Grid from "@mui/material/Grid";
import React, { useEffect, useRef, useState } from "react";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import DashboardMap from "../../../../Components/Customer/Dashboard/DashboardMap";
import XE230GaugeCard from "../../../../Components/Customer/Dashboard/Excavator/XE230GaugeCard";
import XE230AssetCard from "../../../../Components/Customer/Dashboard/Excavator/XE230AssetCard";
import XE210GaugeCard from "../../../../Components/Customer/Dashboard/Excavator/XE210GaugeCard";
import XE210AssetCard from "../../../../Components/Customer/Dashboard/Excavator/XE210AssetCard";
import XE380CGaugeCard from "../../../../Components/Customer/Dashboard/Excavator/XE380CGaugeCard";
import XE380CAssetCard from "../../../../Components/Customer/Dashboard/Excavator/XE380CAssetCard";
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

const ExcavatorDash = () => {
  const dispatch = useDispatch();
  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);

  const make = useSelector((state) => state.defaultAsset.make);

  const who = useSelector((state) => state.defaultAsset.who);
  const [errMessage, setErrorMessage] = useState("");
  const [dataLoading, setDataLoading] = useState(false);
  const [data, setData] = useState({});
  const [rpmVal, setRpmVal] = useState(0);
  const [engTempVal, setEngTempVal] = useState(0);
  const [batVoltVal, setBatVoltVal] = useState(0);
  const [shiftStagelVal, setShiftStagelVal] = useState(0);
  const [hydTempVal, setHydTempVal] = useState(0);
  const [fuelLevelVal, setFuelLevelVal] = useState(0);
  const [utilValx, setUtilValX] = useState([]);
  const [utilValy, setUtilVal1Y] = useState([]);
  const [utilValZ, setUtilValZ] = useState([]);
  const [latVal, setLatVal] = useState(20.5937);
  const [longVal, setLongVal] = useState(78.9629);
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
    setBatVoltVal,
    setShiftStagelVal,
    setHydTempVal,
    setFuelLevelVal,
    setErrorMessage
  ) => {
    try {
      setDataLoading(true);
      const response = await axios.post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_weblive`,
        JSON.stringify({ prod: assignedCode, mac: machCode }),
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
      );
      const data = JSON.parse(response.data);
      setData(data);
      setLatVal(data.lat);
      setLongVal(data.lon);
      setWebliveUpdate(data.l_time);
      setRpmVal(data.eng_rpm);
      setEngTempVal(data.eng_temp);
      setBatVoltVal(data.bat_volt);
      setShiftStagelVal(data.shift);
      setHydTempVal(data.hyd_temp);
      setFuelLevelVal(data.fuel_p);
    } catch (error) {
      if (
        error.response &&
        (error.response.status === 400 || error.response.status === 401)
      ) {
        setErrorMessage(error.response.data.message);
      } else {
        setErrorMessage("Something went wrong!!!");
      }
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
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_utilization`,
        JSON.stringify({ prod: assignedCode, mac: machCode }),
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
      );
      const data = JSON.parse(response.data);
      const date = [];
      const runUti = [];
      const idleUti = [];
      data.data.forEach((item) => {
        date.push(item.date);
        runUti.push(item.run_uti);
        idleUti.push(item.idle_uti);
      });
      setUtilValX(date);
      setUtilVal1Y(runUti);
      setUtilValZ(idleUti);
    } catch (error) {
      if (
        error.response &&
        (error.response.status === 400 || error.response.status === 401)
      ) {
        setErrorMessage(error.response.data.message);
      } else {
        setErrorMessage("Something went wrong!!!");
      }
    } finally {
      setDataLoading(false);
    }
  };

  useEffect(() => {
    if (item) {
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
        setBatVoltVal,
        setShiftStagelVal,
        setHydTempVal,
        setFuelLevelVal,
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
    }
  }, [item, assignedCode]);

  useEffect(() => {
    if (item) {
      const machCode = item.mac_code.toUpperCase();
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
          setBatVoltVal,
          setShiftStagelVal,
          setHydTempVal,
          setFuelLevelVal,
          setErrorMessage
        );
      }, 60000);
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
          <XE230GaugeCard
            rpm={rpmVal}
            engineTemp={engTempVal}
            batVolt={batVoltVal}
            shiftPos={shiftStagelVal}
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
                    textAlign: "center",
                    height: 730,
                    color: selectedTheme.fontColor,
                    borderRadius: "0.5rem",
                    backgroundColor: "#fff",
                  }}
                  elevation={3}
                >
                  {dataLoading === false && (
                    <DashboardMap latVal={latVal} longVal={longVal} />
                  )}
                  {dataLoading && "Loading..."}
                </Paper>
              </Grid>
              <XE230AssetCard
                ignition={data.ignition}
                batVolt={batVoltVal}
                bateryStatus={data.bat_sts}
                operatingSpeed={data.speed_mode}
                operatingMode={data.mode_op}
                workMode={data.work_mode}
                walkMode={data.walk_mode}
                rpmControl={data.rpm_control}
                todayHmr={data.hmr_today}
                totalHmr={data.hmr}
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
    case "EX02":
      componentToRender = (
        <Grid>
          <XE210GaugeCard
            rpm={rpmVal}
            engineTemp={engTempVal}
            batVolt={batVoltVal}
            shiftPos={shiftStagelVal}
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
                  elevation={3}
                  sx={{
                    padding: 1,
                    height: 730,
                    textAlign: "center",
                    color: selectedTheme.fontColor,
                    borderRadius: "0.5rem",
                    backgroundColor: "#fff",
                  }}
                >
                  {dataLoading === false && (
                    <DashboardMap latVal={latVal} longVal={longVal} />
                  )}
                  {dataLoading && "Loading..."}
                </Paper>
              </Grid>
              <XE210AssetCard
                ignition={data.ignition}
                bateryStatus={data.bat_sts}
                operatingSpeed={data.speed_mode}
                workMode={data.work_mode}
                shifterPosition={data.shift}
                totalHmr={data.hmr}
                todayHmr={data.hmr_today}
                fuelP={data.fuel_p}
                fuelL={data.fuel_l}
                fuelLife={data.life_fuel}
                updateTime={data.upd_time}
                utilVal1={utilValx}
                utilVal2={utilValy}
              />
            </Grid>
          </Grid>
        </Grid>
      );
      break;

    case "E002":
      componentToRender = (
        <Grid>
          <XE210GaugeCard
            rpm={rpmVal}
            engineTemp={engTempVal}
            batVolt={batVoltVal}
            shiftPos={shiftStagelVal}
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
                  elevation={3}
                  sx={{
                    padding: 1,
                    height: 730,
                    textAlign: "center",
                    color: selectedTheme.fontColor,
                    borderRadius: "0.5rem",
                    backgroundColor: "#fff",
                  }}
                >
                  {dataLoading === false && (
                    <DashboardMap latVal={latVal} longVal={longVal} />
                  )}
                  {dataLoading && "Loading..."}
                </Paper>
              </Grid>
              <XE210AssetCard
                ignition={data.ignition}
                bateryStatus={data.bat_sts}
                operatingSpeed={data.speed_mode}
                workMode={data.work_mode}
                shifterPosition={data.shift}
                totalHmr={data.hmr}
                todayHmr={data.hmr_today}
                fuelP={data.fuel_p}
                fuelL={data.fuel_l}
                fuelLife={data.life_fuel}
                updateTime={data.upd_time}
                utilVal1={utilValx}
                utilVal2={utilValy}
              />
            </Grid>
          </Grid>
        </Grid>
      );
      break;

    case "E003":
      componentToRender = (
        <React.Fragment>
          <XE380CGaugeCard
            rpm={rpmVal}
            engineTemp={engTempVal}
            batVolt={batVoltVal}
            shiftPos={shiftStagelVal}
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
                    textAlign: "center",
                    height: 730,
                    color: selectedTheme.fontColor,
                    borderRadius: "0.5rem",
                    backgroundColor: "#fff",
                  }}
                  elevation={3}
                >
                  {dataLoading === false && (
                    <DashboardMap latVal={latVal} longVal={longVal} />
                  )}
                  {dataLoading && "Loading..."}
                </Paper>
              </Grid>
              <XE380CAssetCard
                ignition={data.ignition}
                batVolt={batVoltVal}
                bateryStatus={data.bat_sts}
                operatingSpeed={data.speed_mode}
                operatingMode={data.mode_op}
                workMode={data.work_mode}
                walkMode={data.walk_mode}
                rpmControl={data.rpm_control}
                todayHmr={data.hmr_today}
                totalHmr={data.hmr}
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

    case "E005":
      componentToRender = (
        <React.Fragment>
          <XE380CGaugeCard
            rpm={rpmVal}
            engineTemp={engTempVal}
            batVolt={batVoltVal}
            shiftPos={shiftStagelVal}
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
                    textAlign: "center",
                    height: 730,
                    color: selectedTheme.fontColor,
                    borderRadius: "0.5rem",
                    backgroundColor: "#fff",
                  }}
                  elevation={3}
                >
                  {dataLoading === false && (
                    <DashboardMap latVal={latVal} longVal={longVal} />
                  )}
                  {dataLoading && "Loading..."}
                </Paper>
              </Grid>
              <XE380CAssetCard
                ignition={data.ignition}
                batVolt={batVoltVal}
                bateryStatus={data.bat_sts}
                operatingSpeed={data.speed_mode}
                operatingMode={data.mode_op}
                workMode={data.work_mode}
                walkMode={data.walk_mode}
                rpmControl={data.rpm_control}
                todayHmr={data.hmr_today}
                totalHmr={data.hmr}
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
          <XE210GaugeCard
            rpm={rpmVal}
            engineTemp={engTempVal}
            batVolt={batVoltVal}
            shiftPos={shiftStagelVal}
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
                    textAlign: "center",
                    height: 730,
                    color: selectedTheme.fontColor,
                    borderRadius: "0.5rem",
                    backgroundColor: "#fff",
                  }}
                  elevation={3}
                >
                  {dataLoading === false && (
                    <DashboardMap latVal={latVal} longVal={longVal} />
                  )}
                  {dataLoading && "Loading..."}
                </Paper>
              </Grid>
              <XE210AssetCard
                ignition={data.ignition}
                bateryStatus={data.bat_sts}
                operatingSpeed={data.speed_mode}
                workMode={data.work_mode}
                shifterPosition={data.shift}
                hourMeter={data.hmr_today}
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
  }

  return (
    <Grid>
      {(who === "customer" || who === "Customer") && (
        <Customer_NavBar notification={true} item={item} whoNav={who} />
      )}
      {(who === "Oem" || who === "OEM" || who === "oem") && (
        <Oem_Navbar notification={true} item={item} whoNav={who} />
      )}
      {(who === "Dealer" || who === "DEALER" || who === "dealer") && (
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

export default ExcavatorDash;
