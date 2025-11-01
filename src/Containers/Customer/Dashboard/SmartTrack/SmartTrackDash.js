import Grid from "@mui/material/Grid";
import React, { useEffect, useRef, useState } from "react";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import DashboardMap from "../../../../Components/Customer/Dashboard/DashboardMap";

import SmartTrackAssetCard from "../../../../Components/Customer/Dashboard/SmartTrack/SmartTrackAssetCard";
import SmartTrackGaugeCard from "../../../../Components/Customer/Dashboard/SmartTrack/SmartTrackGaugeCard";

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

const SmartTrackDash = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);

  const make = useSelector((state) => state.defaultAsset.make);

  const who = useSelector((state) => state.defaultAsset.who);

  const [errMessage, setErrorMessage] = useState("");
  const [dataLoading, setDataLoading] = useState(false);

  const [data, setData] = useState({});
  const [rpmVal, setRpmVal] = useState(0);
  const [engineTempVal, setEngineTempVal] = useState(0);
  const [batVoltVal, setBatVoltVal] = useState(0);
  const [hydOilPressVal, setHydOilPressVal] = useState(0);
  const [hydraulicTempVal, setHydraulicTempVal] = useState(0);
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

  const fetchData = async (
    assignedCode,
    machCode,
    setDataLoading,
    setData,
    setLatVal,
    setLongVal,
    setWebliveUpdate,
    setRpmVal,
    setEngineTempVal,
    setBatVoltVal,
    setHydOilPressVal,
    setHydraulicTempVal,
    setFuelLevelVal,
    setErrorMessage
  ) => {
    try {
      setDataLoading(true);
      const response = await axios.post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_weblive`,
        JSON.stringify({ prod: assignedCode, mac: machCode }),
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
      );
      const data = JSON.parse(response.data);
      setData(data);
      setLatVal(data.lat);
      setLongVal(data.lon);
      setWebliveUpdate(data.l_time);
      setRpmVal(data.eng_rpm);
      setEngineTempVal(data.eng_temp);
      setBatVoltVal(data.bat_volt);
      setHydOilPressVal(data.hyd_pre);
      setHydraulicTempVal(data.hyd_temp);
      setFuelLevelVal(data.fuel_lvl);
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
      const data = JSON.parse(response.data);
      if (data.json_sts === "1") {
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
      } else {
        alert(data.error_msg);
        setErrorMessage(data.error_msg);
      }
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
    if (item && (item.live_table === "E001" || item.live_table === "E002")) {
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
        setEngineTempVal,
        setBatVoltVal,
        setHydOilPressVal,
        setHydraulicTempVal,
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
  }, [assignedCode, item]);

  useEffect(() => {
    if (item && (item.live_table === "E001" || item.live_table === "E002")) {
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
          setEngineTempVal,
          setBatVoltVal,
          setHydOilPressVal,
          setHydraulicTempVal,
          setFuelLevelVal,
          setErrorMessage
        );
      }, 10000);

      return () => clearInterval(interval);
    }
  }, [assignedCode, item]);

  useEffect(() => {
    if (item && item.live_table == "E001") {
      const machCode = item.mac_code.toUpperCase();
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
          setData(JSON.parse(response.data));
          setRpmVal(JSON.parse(response.data).eng_rpm);
          setEngineTempVal(JSON.parse(response.data).eng_temp);
          setBatVoltVal(JSON.parse(response.data).bat_volt);
          setHydOilPressVal(JSON.parse(response.data).hyd_pre);
          setHydraulicTempVal(JSON.parse(response.data).hyd_temp);
          setFuelLevelVal(JSON.parse(response.data).fuel_lvl);
          setLatVal(JSON.parse(response.data).lat);
          setLongVal(JSON.parse(response.data).lat);
          setWebliveUpdate(JSON.parse(response.data).l_time);
        })
        .catch((error) => {
          setDataLoading(false);
          if (error.response.status === 400 || error.response.status === 401) {
            setErrorMessage(error.response.data.message);
          } else {
            setErrorMessage("Something went wrong!!!");
          }
        });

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
          let date = [];
          let run_uti = [];
          let idle_uti = [];

          for (let x in JSON.parse(response.data).data) {
            date.push(JSON.parse(response.data).data[x].date);
            run_uti.push(JSON.parse(response.data).data[x].run_uti);
            idle_uti.push(JSON.parse(response.data).data[x].idle_uti);
          }

          setUtilValX(date);
          setUtilVal1Y(run_uti);
          setUtilValZ(idle_uti);
        })
        .catch((error) => {
          setDataLoading(false);
          if (error.response.status === 400 || error.response.status === 401) {
            setErrorMessage(error.response.data.message);
          } else {
            setErrorMessage("Something went wrong!!!");
          }
        });
    } else if (item && item.live_table == "E002") {
      const machCode = item.mac_code.toUpperCase();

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
          setData(JSON.parse(response.data));
          setRpmVal(JSON.parse(response.data).eng_rpm);
          setEngineTempVal(JSON.parse(response.data).eng_temp);
          setBatVoltVal(JSON.parse(response.data).bat_volt);
          setHydOilPressVal(JSON.parse(response.data).hyd_pre);
          setHydraulicTempVal(JSON.parse(response.data).hyd_temp);
          setFuelLevelVal(JSON.parse(response.data).fuel_lvl);
          setLatVal(JSON.parse(response.data).lat);
          setLongVal(JSON.parse(response.data).lat);
          setWebliveUpdate(JSON.parse(response.data).l_time);
        })
        .catch((error) => {
          setDataLoading(false);
          if (error.response.status === 400 || error.response.status === 401) {
            setErrorMessage(error.response.data.message);
          } else {
            setErrorMessage("Something went wrong!!!");
          }
        });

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
          let date = [];
          let run_uti = [];
          let idle_uti = [];

          for (let x in JSON.parse(response.data).data) {
            date.push(JSON.parse(response.data).data[x].date);
            run_uti.push(JSON.parse(response.data).data[x].run_uti);
            idle_uti.push(JSON.parse(response.data).data[x].idle_uti);
          }

          setUtilValX(date);
          setUtilVal1Y(run_uti);
          setUtilValZ(idle_uti);
        })
        .catch((error) => {
          setDataLoading(false);
          if (error.response.status === 400 || error.response.status === 401) {
            setErrorMessage(error.response.data.message);
          } else {
            setErrorMessage("Something went wrong!!!");
          }
        });
    }
  }, [assignedCode, item]);

  useEffect(() => {
    if (item && item.live_table == "E001") {
      const machCode = item.mac_code.toUpperCase();

      const interval = setInterval(() => {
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
            setData(JSON.parse(response.data));
            setRpmVal(JSON.parse(response.data).eng_rpm);
            setEngineTempVal(JSON.parse(response.data).eng_temp);
            setBatVoltVal(JSON.parse(response.data).bat_volt);
            setHydOilPressVal(JSON.parse(response.data).hyd_pre);
            setHydraulicTempVal(JSON.parse(response.data).hyd_temp);
            setFuelLevelVal(JSON.parse(response.data).fuel_lvl);
            setLatVal(JSON.parse(response.data).lat);
            setLongVal(JSON.parse(response.data).lon);
            setWebliveUpdate(JSON.parse(response.data).l_time);
          })
          .catch((error) => {
            setDataLoading(false);
            if (
              error.response.status === 400 ||
              error.response.status === 401
            ) {
              setErrorMessage(error.response.data.message);
            } else {
              setErrorMessage("Something went wrong!!!");
            }
          });
      }, 10000);
      return () => clearInterval(interval);
    } else if (item && item.live_table == "E002") {
      const machCode = item.mac_code.toUpperCase();

      const interval = setInterval(() => {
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
            setData(JSON.parse(response.data));
            setRpmVal(JSON.parse(response.data).eng_rpm);
            setEngineTempVal(JSON.parse(response.data).eng_temp);
            setBatVoltVal(JSON.parse(response.data).bat_volt);
            setHydOilPressVal(JSON.parse(response.data).hyd_pre);
            setHydraulicTempVal(JSON.parse(response.data).hyd_temp);
            setFuelLevelVal(JSON.parse(response.data).fuel_lvl);
            setLatVal(JSON.parse(response.data).lat);
            setLongVal(JSON.parse(response.data).lon);
            setWebliveUpdate(JSON.parse(response.data).l_time);
          })
          .catch((error) => {
            setDataLoading(false);
            if (
              error.response.status === 400 ||
              error.response.status === 401
            ) {
              setErrorMessage(error.response.data.message);
            } else {
              setErrorMessage("Something went wrong!!!");
            }
          });
      }, 10000);
      return () => clearInterval(interval);
    }
  }, [assignedCode, item]);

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
          <SmartTrackGaugeCard
            rpm={rpmVal}
            engineTemp={engineTempVal}
            batVolt={batVoltVal}
            hydOilPress={hydOilPressVal}
            hydraulicTemp={hydraulicTempVal}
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
                    color: selectedTheme.fontColor,
                    borderRadius: "0.5rem",
                    backgroundColor: "#fff",
                  }}
                  elevation={3}
                >
                  <DashboardMap
                    latVal={latVal}
                    longVal={longVal}
                    height={"46rem"}
                  />
                </Paper>
              </Grid>
              <SmartTrackAssetCard
                ignition={data.ignition}
                bateryStatus={data.bat_sts}
                tripOdo={data.trip_odo}
                totalOdo={data.tot_odo}
                runHrsToday={data.today_mac_hrs}
                runHrsTotal={data.total_mac_hrs}
                fuelP={data.fuel_lvl}
                fuelL={data.fuel_ltr}
                updateTime={data.time_val}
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
          <SmartTrackGaugeCard
            rpm={rpmVal}
            engineTemp={engineTempVal}
            batVolt={batVoltVal}
            hydOilPress={hydOilPressVal}
            hydraulicTemp={hydraulicTempVal}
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
                    color: selectedTheme.fontColor,
                    borderRadius: "0.5rem",
                    backgroundColor: "#fff",
                  }}
                  elevation={3}
                >
                  <DashboardMap
                    latVal={latVal}
                    longVal={longVal}
                    height={"46rem"}
                  />
                </Paper>
              </Grid>
              <SmartTrackAssetCard
                ignition={data.ignition}
                bateryStatus={data.bat_sts}
                tripOdo={data.trip_odo}
                totalOdo={data.tot_odo}
                runHrsToday={data.today_mac_hrs}
                runHrsTotal={data.total_mac_hrs}
                fuelP={data.fuel_lvl}
                fuelL={data.fuel_ltr}
                updateTime={data.time_val}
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

export default SmartTrackDash;
