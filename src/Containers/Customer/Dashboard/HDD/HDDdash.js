import Grid from "@mui/material/Grid";
import React, { useEffect, useRef, useState } from "react";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import DashboardMap from "../../../../Components/Customer/Dashboard/DashboardMap";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import Paper from "@mui/material/Paper";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import Footer from "../../../../Components/Footer";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import XZ320DGaugeCard from "../../../../Components/Customer/Dashboard/HDD/XZ320DGaugeCard";
import XZ320DAssetCard from "../../../../Components/Customer/Dashboard/HDD/XZ320DAssetCard";
import { useLocation } from "react-router-dom";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../../../App/Features/setDefaultAsset";

const ReachStackerDash = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);

  const make = useSelector((state) => state.defaultAsset.make);
  const machType = useSelector((state) => state.defaultAsset.machType);

  const who = useSelector((state) => state.defaultAsset.who);

  const [errMessage, setErrorMessage] = useState("");
  const [dataLoading, setDataLoading] = useState(false);

  const [data, setData] = useState({});
  const [rpmVal, setRpmVal] = useState(0);
  const [engineOilPressureVal, setEngineOilPressureVal] = useState(0);
  const [batVoltVal, setBatVoltVal] = useState(0);
  const [hydTempVal, setHydTempVal] = useState(0);
  const [fuelLevelVal, setFuelLevelVal] = useState(0);

  const [coolantTemp, setCoolantTemp] = useState(0);
  const [utilVal1, setUtilVal1] = useState([]);
  const [utilVal2, setUtilVal2] = useState([]);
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

  useEffect(() => {
    const machCode = item.mac_code.toUpperCase();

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
        setLatVal(JSON.parse(response.data).lat);
        setLongVal(JSON.parse(response.data).lon);
        setData(JSON.parse(response.data));
        console.log(JSON.parse(response.data));
        setRpmVal(JSON.parse(response.data).eng_rpm);

        setEngineOilPressureVal(JSON.parse(response.data).Oil_press);
        setBatVoltVal(JSON.parse(response.data).bat_volt);
        setHydTempVal(JSON.parse(response.data).hyd_temp);
        setFuelLevelVal(JSON.parse(response.data).fuelP);
        setCoolantTemp(JSON.parse(response.data).coolant_temp);
        setWebliveUpdate(JSON.parse(response.data).l_time);

        setDataLoading(false);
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
        if (
          error.response &&
          (error.response.status === 400 || error.response.status === 401)
        ) {
          setErrorMessage(error.response.data.message);
        } else {
          setErrorMessage("Something went wrong!!!");
        }
      });
  }, [assignedCode, , item]);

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
    const interval = setInterval(() => {
      const machCode = item.mac_code.toUpperCase();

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
          setLatVal(JSON.parse(response.data).lat);
          setLongVal(JSON.parse(response.data).lon);
          setData(JSON.parse(response.data));
          console.log(JSON.parse(response.data));
          setRpmVal(JSON.parse(response.data).eng_rpm);
          setEngineOilPressureVal(JSON.parse(response.data).Oil_press);
          setBatVoltVal(JSON.parse(response.data).bat_volt);
          setHydTempVal(JSON.parse(response.data).hyd_temp);
          setFuelLevelVal(JSON.parse(response.data).fuelP);
          setCoolantTemp(JSON.parse(response.data).coolant_temp);
          setWebliveUpdate(JSON.parse(response.data).l_time);

          setDataLoading(false);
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
          if (
            error.response &&
            (error.response.status === 400 || error.response.status === 401)
          ) {
            setErrorMessage(error.response.data.message);
          } else {
            setErrorMessage("Something went wrong!!!");
          }
        });
    }, 60000);
    return () => clearInterval(interval);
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
          <XZ320DGaugeCard
            rpm={rpmVal}
            hydraulicTemp={hydTempVal}
            batVoltVol={batVoltVal}
            engineOilPressureVal={engineOilPressureVal}
            fuelLevelVal={fuelLevelVal}
            coolantTemp={coolantTemp}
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
                    height: 925,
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
              <XZ320DAssetCard
                ignition={data.ignition}
                updTime={data.upd_time}
                runHours={data.hmr}
                todayRunHours={data.today_hmr}
                fuelP={data.fuelP}
                fuelL={data.fuelL}
                btV={data.bat_volt}
                btS={data.bat_sts}
                engRPM={data.eng_rpm}
                coolantTemp={data.coolant_temp}
                // hydTemp={data.hyd_temp}
                engOilPress={data.Oil_press}
                utilVal1={utilValx}
                utilVal2={utilValy}
              />
            </Grid>
          </Grid>
        </React.Fragment>
      );

    default:
      componentToRender = (
        <React.Fragment>
          <XZ320DGaugeCard
            rpm={rpmVal}
            // hydraulicTemp={hydTempVal}
            batVoltVol={batVoltVal}
            engineOilPressureVal={engineOilPressureVal}
            fuelLevelVal={fuelLevelVal}
            coolantTemp={coolantTemp}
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
                    height: "auto",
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
              <XZ320DAssetCard
                ignition={data.ignition}
                updTime={data.upd_time}
                runHours={data.hmr}
                todayRunHours={data.today_hmr}
                fuelP={data.fuelP}
                fuelL={data.fuelL}
                btV={data.bat_volt}
                btS={data.bat_sts}
                engRPM={data.eng_rpm}
                coolantTemp={data.coolant_temp}
                // hydTemp={data.hyd_temp}
                engOilPress={data.Oil_press}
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

export default ReachStackerDash;
