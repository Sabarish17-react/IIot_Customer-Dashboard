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
import XCS4531KGaugeCard from "../../../../Components/Customer/Dashboard/ReachStacker/XCS4531KGaugeCard";
import XCS4531KPictorialCard from "../../../../Components/Customer/Dashboard/ReachStacker/XCS4531KPictorialCard";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import { useLocation } from "react-router-dom";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../../../App/Features/setDefaultAsset";

const headings = [
  { label: "Container Handling" },
  { label: "Fuel Consumption(L)" },
  { label: "Engine Run Hrs" },
  { label: "Cons.Rate(L/Hrs)" },
  { label: "Container Handling per hour" },
  { label: "Litres per container(L/Count)" },
];

const ReachStackerDash = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const make = useSelector((state) => state.defaultAsset.make);

  const who = useSelector((state) => state.defaultAsset.who);

  const [errMessage, setErrorMessage] = useState("");
  const [dataLoading, setDataLoading] = useState(false);

  const [data, setData] = useState({});
  const [rpmVal, setRpmVal] = useState(0);
  const [engineOilPressureVal, setEngineOilPressureVal] = useState(0);
  const [batVoltVal, setBatVoltVal] = useState(0);
  const [hydTempVal, setHydTempVal] = useState(0);
  const [fuelLevelVal, setFuelLevelVal] = useState(0);
  const [ureaLvl, setUreaLvl] = useState(0);
  const [coolantTemp, setCoolantTemp] = useState(0);
  const [utilValx, setUtilValX] = useState([]);
  const [utilValy, setUtilVal1Y] = useState([]);
  const [utilValZ, setUtilValZ] = useState([]);
  const [countDetails, setCountDetails] = useState([]);
  const [latVal, setLatVal] = useState(20.5937);
  const [longVal, setLongVal] = useState(78.9629);
  const [webliveupdate, setWebliveUpdate] = useState("");

  const selectedTheme = getStyle(make);

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  useEffect(() => {
    const machCode = item.mac_code.toUpperCase();

    const fetchData = async () => {
      setDataLoading(true);
      try {
        const liveResponse = await axios.post(
          `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_weblive`,
          JSON.stringify({ prod: assignedCode, mac: machCode }),
          { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
        );

        const liveData = JSON.parse(liveResponse.data);
        setLatVal(liveData.lat);
        setLongVal(liveData.lon);
        setData(liveData);
        setRpmVal(liveData.eng_rpm);
        setEngineOilPressureVal(liveData.Oil_press);
        setBatVoltVal(liveData.bat_volt);
        setHydTempVal(liveData.hyd_temp);
        setFuelLevelVal(liveData.fuelP);
        setCoolantTemp(liveData.coolant_temp);
        setUreaLvl(liveData.Urea_level);
        setWebliveUpdate(liveData.l_time);

        const utilResponse = await axios.post(
          `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_utilization`,
          JSON.stringify({ prod: assignedCode, mac: machCode }),
          { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
        );

        const utilData = JSON.parse(utilResponse.data);
        const date = [];
        const runUti = [];
        const idleUti = [];

        utilData.data.forEach((item) => {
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

    fetchData();
  }, [assignedCode, item]);

  useEffect(() => {
    const interval = setInterval(() => {
      const machCode = item.mac_code.toUpperCase();

      const fetchData = async () => {
        setDataLoading(true);
        try {
          const liveResponse = await axios.post(
            `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_weblive`,
            JSON.stringify({ prod: assignedCode, mac: machCode }),
            { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
          );

          const liveData = JSON.parse(liveResponse.data);
          setLatVal(liveData.lat);
          setLongVal(liveData.lon);
          setData(liveData);
          setRpmVal(liveData.eng_rpm);
          setEngineOilPressureVal(liveData.Oil_press);
          setBatVoltVal(liveData.bat_volt);
          setHydTempVal(liveData.hyd_temp);
          setFuelLevelVal(liveData.fuelP);
          setCoolantTemp(liveData.coolant_temp);
          setUreaLvl(liveData.Urea_level);
          setWebliveUpdate(liveData.l_time);

          const utilResponse = await axios.post(
            `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_utilization`,
            JSON.stringify({ prod: assignedCode, mac: machCode }),
            { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
          );

          const utilData = JSON.parse(utilResponse.data);
          const date = [];
          const runUti = [];
          const idleUti = [];

          utilData.data.forEach((item) => {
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

      fetchData();
    }, 60000);

    return () => clearInterval(interval);
  }, [assignedCode, item]);

  const url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_count`;

  const getCountDetails = () => {
    const machCode = item.mac_code.toUpperCase();

    const params = {
      prod: assignedCode,
      json_type: "live_table",
      mac: machCode,
    };

    axios
      .post(url, params, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        const JsonData = JSON.parse(res.data).data;
        setCountDetails(JsonData);
        console.log(JsonData);
      })
      .catch((error) => {
        console.error("Error: ", error);
      });
  };

  useEffect(() => {
    getCountDetails();
  }, [assignedCode, item]);

  let componentToRender;

  switch (item && item.live_table) {
    case "E001":
      componentToRender = (
        <React.Fragment>
          <XCS4531KGaugeCard
            rpm={rpmVal}
            hydraulicTemp={hydTempVal}
            batVoltVol={batVoltVal}
            engineOilPressureVal={engineOilPressureVal}
            fuelLevelVal={fuelLevelVal}
            coolantTemp={coolantTemp}
            ureaLvl={ureaLvl}
          />
          <Grid
            mt={3}
            container
            item
            xs={12}
            sx={{
              height: "100%",
              width: "100%",
              maxHeight: 400,
            }}
          >
            <Grid
              item
              xs={12}
              md={9}
              sx={{ height: "100%", width: "100%", maxHeight: 400, pr: 1.5 }}
            >
              <Paper
                elevation={3}
                sx={{
                  height: "100%",
                  width: "100%",
                  maxHeight: 400,
                  p: 1,
                  borderRadius: "5px",
                }}
              >
                <TableContainer
                  sx={{ height: "100%", width: "100%", maxHeight: 400 }}
                >
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            borderRight: "1px solid white",
                            backgroundColor: selectedTheme.main,
                          }}
                          width="25%"
                        ></TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            borderRight: "1px solid white",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Today
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            borderRight: "1px solid white",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Month
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            borderRight: "1px solid white",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Year
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            borderRight: "1px solid white",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Total
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Container Handling
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[0].catch_cn
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[1].catch_cn
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[2].catch_cn
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[3].catch_cn
                            : "Loading...."}
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Fuel Consumption(L)
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[0].fuel_cons
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[1].fuel_cons
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[2].fuel_cons
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[3].fuel_cons
                            : "Loading...."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Engine Run Hrs
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[0].run_hrs
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[1].run_hrs
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[2].run_hrs
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[3].run_hrs
                            : "Loading...."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Cons.Rate(L/Hrs)
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[0].cons_rate
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[1].cons_rate
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[2].cons_rate
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[3].cons_rate
                            : "Loading...."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Container Handling Per Hour
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[0].con_hand
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[1].con_hand
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[2].con_hand
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[3].con_hand
                            : "Loading...."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Litres Per Container(L/Count)
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[0].litre_con
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[1].litre_con
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[2].litre_con
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[3].litre_con
                            : "Loading...."}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
            <Grid
              item
              xs={12}
              md={3}
              sx={{ height: 385, width: "100%", pl: 1.5 }}
            >
              <Paper elevation={3} sx={{ p: 1, borderRadius: "5px" }}>
                <TableContainer sx={{ height: 385, width: "100%" }}>
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          colSpan={2}
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            borderRight: "1px solid white",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Asset Information
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Ignition
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {/* {data.ignition === "OFF" ? (
                          <PowerSettingsNewIcon
                            style={{
                              padding: 0,
                              fontSize: "2rem",
                              color: "red",
                            }}
                          />
                        ) : (
                          <PowerSettingsNewIcon
                            style={{
                              padding: 0,
                              fontSize: "2rem",
                              color: "#008064",
                            }}
                          />
                        )} */}
                          {data.ignition ? data.ignition : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Battery Voltage
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.bat_volt ? data.bat_volt + " V" : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Battery Status
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.bat_sts ? data.bat_sts : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Arm Length
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Arm_length ? data.Arm_length : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Angle
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Angle ? data.Angle : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Reach
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Reach ? data.Reach : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          High
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.High ? data.High : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Rated Lifting Weight
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Rate_lift_weight
                            ? data.Rate_lift_weight
                            : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Actual Lifting Weight
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Actual_lift_weight
                            ? data.Actual_lift_weight
                            : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Moment Percentage
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Moment_Percentage
                            ? data.Moment_Percentage
                            : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Urea Liq Temp.
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Urea_liquid_temp
                            ? data.Urea_liquid_temp
                            : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Brake Oil Temp.
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Brake_oil_temp
                            ? data.Brake_oil_temp
                            : "Loading..."}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          </Grid>
          <Grid container>
            <Grid item xs={12} sx={{ padding: "5px", display: "flex", gap: 2 }}>
              <Grid
                item
                xs={12}
                md={12}
                lg={6}
                spacing={3}
                sx={{ marginRight: "2px", mt: 2 }}
              >
                <Paper
                  sx={{
                    padding: 1,
                    textAlign: "center",
                    height: 465,
                    color: selectedTheme.fontColor,
                    borderRadius: "0.5rem",
                    backgroundColor: "#fff",
                  }}
                  elevation={3}
                >
                  {dataLoading === false && (
                    <DashboardMap
                      latVal={latVal}
                      longVal={longVal}
                      height={450}
                    />
                  )}
                  {dataLoading && "Loading..."}
                </Paper>
              </Grid>
              <XCS4531KPictorialCard
                ignition={data.ignition}
                updTime={data.upd_time}
                runHours={data.hmr}
                todayRunHours={data.today_hmr}
                fuelCons={data.fuel_cons}
                fuelP={data.fuelP}
                fuelL={data.fuelL}
                btV={data.bat_volt}
                btS={data.bat_sts}
                engRPM={data.eng_rpm}
                coolantTemp={data.coolant_temp}
                hydTemp={data.hyd_temp}
                engOilPress={data.Oil_press}
                armLength={data.Arm_length}
                angle={data.Angle}
                reach={data.Reach}
                high={data.High}
                rLiftwgt={data.Rate_lift_weight}
                actLiftWgt={data.Actual_lift_weight}
                momPercentage={data.Moment_Percentage}
                ureaLvl={data.Urea_level}
                ureaLiqTemp={data.Urea_liquid_temp}
                brakeOilTemp={data.Brake_oil_temp}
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
          <XCS4531KGaugeCard
            rpm={rpmVal}
            hydraulicTemp={hydTempVal}
            batVoltVol={batVoltVal}
            engineOilPressureVal={engineOilPressureVal}
            fuelLevelVal={fuelLevelVal}
            coolantTemp={coolantTemp}
            ureaLvl={ureaLvl}
          />
          <Grid
            mt={3}
            container
            item
            xs={12}
            sx={{
              height: "100%",
              width: "100%",
              maxHeight: 400,
            }}
          >
            <Grid
              item
              xs={12}
              md={9}
              sx={{ height: "100%", width: "100%", maxHeight: 400, pr: 1.5 }}
            >
              <Paper
                elevation={3}
                sx={{
                  height: "100%",
                  width: "100%",
                  maxHeight: 400,
                  p: 1,
                  borderRadius: "5px",
                }}
              >
                <TableContainer
                  sx={{ height: "100%", width: "100%", maxHeight: 400 }}
                >
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            borderRight: "1px solid white",
                            backgroundColor: selectedTheme.main,
                          }}
                          width="25%"
                        ></TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            borderRight: "1px solid white",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Today
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            borderRight: "1px solid white",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Month
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            borderRight: "1px solid white",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Year
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            borderRight: "1px solid white",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Total
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Container Handling
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[0].catch_cn
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[1].catch_cn
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[2].catch_cn
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[3].catch_cn
                            : "Loading...."}
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Fuel Consumption(L)
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[0].fuel_cons
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[1].fuel_cons
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[2].fuel_cons
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[3].fuel_cons
                            : "Loading...."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Engine Run Hrs
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[0].run_hrs
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[1].run_hrs
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[2].run_hrs
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[3].run_hrs
                            : "Loading...."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Cons.Rate(L/Hrs)
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[0].cons_rate
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[1].cons_rate
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[2].cons_rate
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[3].cons_rate
                            : "Loading...."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Container Handling Per Hour
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[0].con_hand
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[1].con_hand
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[2].con_hand
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[3].con_hand
                            : "Loading...."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Litres Per Container(L/Count)
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[0].litre_con
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[1].litre_con
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[2].litre_con
                            : "Loading...."}
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {countDetails.length > 0
                            ? countDetails[3].litre_con
                            : "Loading...."}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
            <Grid
              item
              xs={12}
              md={3}
              sx={{ height: 385, width: "100%", pl: 1.5 }}
            >
              <Paper elevation={3} sx={{ p: 1, borderRadius: "5px" }}>
                <TableContainer sx={{ height: 385, width: "100%" }}>
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          colSpan={2}
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            borderRight: "1px solid white",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Asset Information
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Ignition
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {/* {data.ignition === "OFF" ? (
                            <PowerSettingsNewIcon
                              style={{
                                padding: 0,
                                fontSize: "2rem",
                                color: "red",
                              }}
                            />
                          ) : (
                            <PowerSettingsNewIcon
                              style={{
                                padding: 0,
                                fontSize: "2rem",
                                color: "#008064",
                              }}
                            />
                          )} */}
                          {data.ignition ? data.ignition : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Battery Voltage
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.bat_volt ? data.bat_volt + " V" : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Battery Status
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.bat_sts ? data.bat_sts : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Arm Length
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Arm_length ? data.Arm_length : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Angle
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Angle ? data.Angle : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Reach
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Reach ? data.Reach : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          High
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.High ? data.High : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Rated Lifting Weight
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Rate_lift_weight
                            ? data.Rate_lift_weight
                            : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Actual Lifting Weight
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Actual_lift_weight
                            ? data.Actual_lift_weight
                            : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Moment Percentage
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Moment_Percentage
                            ? data.Moment_Percentage
                            : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Urea Liq Temp.
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Urea_liquid_temp
                            ? data.Urea_liquid_temp
                            : "Loading..."}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          Brake Oil Temp.
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            fontSize: "1.5rem",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            fontFamily: "Times New Roman",
                            p: 1,
                          }}
                        >
                          {data.Brake_oil_temp
                            ? data.Brake_oil_temp
                            : "Loading..."}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          </Grid>
          <Grid container>
            <Grid item xs={12} sx={{ padding: "5px", display: "flex", gap: 2 }}>
              <Grid
                item
                xs={12}
                md={12}
                lg={6}
                spacing={3}
                sx={{ marginRight: "2px", mt: 2 }}
              >
                <Paper
                  sx={{
                    padding: 1,
                    textAlign: "center",
                    height: 465,
                    color: selectedTheme.fontColor,
                    borderRadius: "0.5rem",
                    backgroundColor: "#fff",
                  }}
                  elevation={3}
                >
                  {dataLoading === false && (
                    <DashboardMap
                      latVal={latVal}
                      longVal={longVal}
                      height={450}
                    />
                  )}
                  {dataLoading && "Loading..."}
                </Paper>
              </Grid>
              <XCS4531KPictorialCard
                ignition={data.ignition}
                updTime={data.upd_time}
                runHours={data.hmr}
                todayRunHours={data.today_hmr}
                fuelCons={data.fuel_cons}
                fuelP={data.fuelP}
                fuelL={data.fuelL}
                btV={data.bat_volt}
                btS={data.bat_sts}
                engRPM={data.eng_rpm}
                coolantTemp={data.coolant_temp}
                hydTemp={data.hyd_temp}
                engOilPress={data.Oil_press}
                armLength={data.Arm_length}
                angle={data.Angle}
                reach={data.Reach}
                high={data.High}
                rLiftwgt={data.Rate_lift_weight}
                actLiftWgt={data.Actual_lift_weight}
                momPercentage={data.Moment_Percentage}
                ureaLvl={data.Urea_level}
                ureaLiqTemp={data.Urea_liquid_temp}
                brakeOilTemp={data.Brake_oil_temp}
                utilVal1={utilValx}
                utilVal2={utilValy}
              />
            </Grid>
          </Grid>
        </React.Fragment>
      );
  }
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
      <Grid mt={2}>
        <Footer />
      </Grid>
    </Grid>
  );
};

export default ReachStackerDash;
