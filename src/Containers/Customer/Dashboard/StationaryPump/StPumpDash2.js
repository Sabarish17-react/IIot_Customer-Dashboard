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
import SP from "../../../../Images/SP1800@300x.png";

import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import {
  Tab,
  Table,
  TableCell,
  TableContainer,
  TableRow,
  Tabs,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";

import CircularProgress from "@mui/material/CircularProgress";
import { useLocation } from "react-router-dom";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../../../App/Features/setDefaultAsset";

import SP1807GaugeCard2 from "../../../../Components/Customer/Dashboard/StPump/SP1807GaugeCard2";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "98%",
  height: "95%",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
  overflow: "auto",
};

const columnsHead = [
  { label: "     " },
  { label: "Today" },
  { label: "Month" },
  { label: "Year" },
  { label: "Total" },
];

const StPumpDash2 = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const who = useSelector((state) => state.defaultAsset.who);

  const [value, setValue] = React.useState("engine");
  const [alignment, setAlignment] = React.useState("total");

  const [webliveupdate, setWebliveUpdate] = useState("");

  const [ignition, setIgnition] = useState("");
  const [speed, setSpeed] = useState("");
  const [batteryvol, setBatVoltVal] = useState("");
  const [batterysts, setBatSts] = useState("");
  const [fillingratio, setFillingRatio] = useState("");
  const [enginerpm, setEngRpm] = useState("");
  const [enginetemp, setEngineTemp] = useState("");
  const [enginepre, setEnginePre] = useState("");
  const [fuellvl, setFuellvl] = useState("");
  const [latval, setLatVal] = useState("");
  const [longval, setLongVal] = useState("");
  const [hydTempVal, setHydTempVal] = useState("");
  const [hydPressVal, setHydPressVal] = useState("");
  const [lube, setLube] = useState("");
  const [totalStrokespermin, setTotalStrokespermin] = useState("");
  const [totalStrokes, setTotalStrokes] = useState("");
  const [totalOdo, setTotalOdo] = useState("");
  const [totalConcpumpHrs, setTotalConcPumpHrs] = useState("");
  const [totalEngineRunHrs, setTotalEngineRunHrs] = useState("");
  const [totalEngineIdleRunHrs, setTotalEngineIdleRunHrs] = useState("");
  const [totalConcPumped, setTotalConcPumped] = useState("");
  const [dayOdo, setDayOdo] = useState("");
  const [dayStrokes, setDayStrokes] = useState("");
  const [dayConcPumped, setDayConcPumped] = useState("");
  const [dayConcPumpHrs, setDayConcPumpHrs] = useState("");
  const [dayEngineRunHrs, setDayEngineRunHrs] = useState("");
  const [dayEngineIdleRunHrs, setDayEngineIdleRunHrs] = useState("");
  const [monthOdo, setMonthOdo] = useState("");
  const [monthStrokes, setMonthStrokes] = useState("");
  const [monthConcPumped, setMonthConcPumped] = useState("");
  const [monthConcPumpHrs, setMonthConcPumpHrs] = useState("");
  const [monthEngineRunHrs, setMonthEngineRunHrs] = useState("");
  const [monthEngineIdleRunHrs, setMonthEngineIdleRunHrs] = useState("");
  const [yearOdo, setYearOdo] = useState("");
  const [yearStrokes, setYearStrokes] = useState("");
  const [yearConcPumped, setYearConcPumped] = useState("");
  const [yearConcPumpHrs, setYearConcPumpHrs] = useState("");
  const [yearEngineRunHrs, setYearEngineRunHrs] = useState("");
  const [yearEngineIdleRunHrs, setYearEngineIdleRunHrs] = useState("");
  const [agitatorPressure, setAgitatorPressure] = useState("");
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const dispatch = useDispatch();

  const { item } = location.state || {};
  console.log(JSON.stringify(item));

  const handleChangeAlignment = (event, newAlignment) => {
    setAlignment(newAlignment);
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const selectedTheme = getStyle(make);

  useEffect(() => {
    const machCode = item.mac_code.toUpperCase();

    const fetchData = () => {
      const payload = {
        json_type: "live",
        mac_code: machCode,
        prod: assignedCode,
      };
      setLoading(true);
      axios
        .post(
          "https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/PCS__Weblive",
          JSON.stringify(payload),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }
        )
        .then((response) => {
          console.log(response.data);

          if (JSON.parse(response.data).json_sts === "1") {
            const responseData = JSON.parse(response.data).data[0];
            setIgnition(responseData.d1);
            setSpeed(responseData.speed);
            setBatVoltVal(responseData.volt);
            setBatSts(responseData.bat);
            setFuellvl(responseData.fuel);
            setFillingRatio(responseData.ratio);
            setEngRpm(responseData.eng_rpm);
            setEngineTemp(responseData.eng_temp);
            setEnginePre(responseData.eng_pre);
            setLatVal(responseData.lat);
            setLongVal(responseData.lng);
            setHydTempVal(responseData.hyd_oil_temp);
            setHydPressVal(responseData.hyd_oil_pre);
            setTotalStrokespermin(responseData.per_min);
            setLube(responseData.lube);
            setTotalOdo(responseData.t_odo);
            setTotalStrokes(responseData.t_nos);
            setTotalConcPumpHrs(responseData.t_cp);
            setTotalEngineRunHrs(responseData.t_eng);
            setTotalEngineIdleRunHrs(responseData.t_ieng);
            setTotalConcPumped(responseData.t_conc);
            setWebliveUpdate(responseData.time);
            setDayOdo(responseData.d_odo);
            setDayStrokes(responseData.d_nos);
            setDayConcPumped(responseData.d_conc);
            setDayConcPumpHrs(responseData.d_cp);
            setDayEngineRunHrs(responseData.d_eng);
            setDayEngineIdleRunHrs(responseData.d_ieng);
            setMonthOdo(responseData.m_odo);
            setMonthStrokes(responseData.m_nos);
            setMonthConcPumped(responseData.m_conc);
            setMonthConcPumpHrs(responseData.m_cp);
            setMonthEngineRunHrs(responseData.m_eng);
            setMonthEngineIdleRunHrs(responseData.m_ieng);
            setYearOdo(responseData.y_odo);
            setYearStrokes(responseData.y_nos);
            setYearConcPumped(responseData.y_conc);
            setYearConcPumpHrs(responseData.y_cp);
            setYearEngineRunHrs(responseData.y_eng);
            setYearEngineIdleRunHrs(responseData.y_ieng);
            setAgitatorPressure(responseData.agit_pre);
          }
        });
      setLoading(false);
    };

    // Fetch data initially
    fetchData();

    // Set interval to fetch data every 20 seconds
    const interval = setInterval(fetchData, 20000);

    // Clean up the interval on component unmount
    return () => clearInterval(interval);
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
      setWebliveUpdate(item.upd_on);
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
      setWebliveUpdate(item.upd_on);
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
      setWebliveUpdate(item.upd_on);
    }
  }, [item, who, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(resetAssignedCode());
    };
  }, [dispatch]);

  return (
    <React.Fragment>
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
          <Grid container spacing={2} sx={{ p: 1 }}>
            <Grid item xs={12} sm={6} md={6} lg={8}>
              <Paper elevation={4}>
                <Grid
                  container
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    justifyContent: "flex-start",
                  }}
                >
                  <Grid item xs={12} sm={3} lg={3}>
                    <SP1807GaugeCard2
                      engTemp={enginerpm}
                      hydPress={hydPressVal}
                    />
                  </Grid>
                  <Grid
                    container
                    item
                    xs={12}
                    sm={9}
                    lg={9}
                    spacing={1}
                    justifyContent="center"
                    alignItems="center"
                    alignContent="center"
                  >
                    <Grid item xs={12} style={{ position: "relative" }}>
                      <img
                        src={SP}
                        style={{
                          width: "90%",
                          height: "auto",
                          maxHeight: 350,
                          display: "block",
                          margin: "0 auto",
                        }}
                      />

                      {ignition === "OFF" ? (
                        <PowerSettingsNewIcon
                          style={{
                            position: "absolute",
                            color: "red",
                            width: 35,
                            height: 35,
                            top: -40,
                            right: 20,
                          }}
                        />
                      ) : (
                        <PowerSettingsNewIcon
                          style={{
                            position: "absolute",
                            color: "green",
                            width: 35,
                            height: 35,
                            top: -40,
                            right: 20,
                          }}
                        />
                      )}
                    </Grid>

                    <Grid
                      sx={{ mt: 10 }}
                      container
                      spacing={2}
                      justifyContent="center"
                      alignItems="flex-end"
                    >
                      <Grid item xs={12} md={3.8}>
                        <Typography
                          sx={{
                            fontSize: "1.6rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            textAlign: "center",
                          }}
                        >
                          Engine Run Hours
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "3rem",
                            fontFamily: "Times New Roman",
                            textAlign: "center",
                            mt: 1,
                          }}
                        >
                          {totalEngineRunHrs}{" "}
                          <span style={{ fontSize: "1.3rem" }}>Hrs</span>
                        </Typography>
                      </Grid>

                      <Grid item xs={12} md={3.8}>
                        <Typography
                          sx={{
                            fontSize: "1.6rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            textAlign: "center",
                          }}
                        >
                          Mac Idle Hours
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "3rem",
                            fontFamily: "Times New Roman",
                            textAlign: "center",
                            mt: 1,
                          }}
                        >
                          {totalEngineIdleRunHrs}{" "}
                          <span style={{ fontSize: "1.1rem" }}>Hrs</span>
                        </Typography>
                      </Grid>

                      <Grid item xs={12} md={3.8}>
                        <Typography
                          sx={{
                            fontSize: "1.6rem",
                            fontWeight: "bold",
                            fontFamily: "Times New Roman",
                            textAlign: "center",
                          }}
                        >
                          Conc. Pumped Hours
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "3rem",
                            fontFamily: "Times New Roman",
                            textAlign: "center",
                            mt: 1,
                          }}
                        >
                          {totalConcpumpHrs}{" "}
                          <span style={{ fontSize: "1.1rem" }}>Hrs</span>
                        </Typography>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={6} md={6} lg={4}>
              <Paper elevation={4} sx={{ height: 715 }}>
                <Tabs
                  sx={{
                    width: "100%",
                    "& .MuiTabs-indicator": {
                      backgroundColor: `${selectedTheme.main}`,
                    },
                  }}
                  value={value}
                  onChange={handleChange}
                  textColor="#000"
                  indicatorColor="secondary"
                  aria-label="secondary tabs example"
                >
                  <Tab
                    sx={{
                      width: "33.3%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.3rem",
                      borderBottom: "1px solid #cccccc",
                    }}
                    value="engine"
                    label="Engine"
                  />
                  <Tab
                    sx={{
                      width: "33.3%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.3rem",
                      borderBottom: "1px solid #cccccc",
                    }}
                    value="boom"
                    label="Pump"
                  />
                  <Tab
                    sx={{
                      width: "33.3%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.3rem",
                      borderBottom: "1px solid #cccccc",
                    }}
                    value="map"
                    label="Location"
                  />
                </Tabs>

                {value !== "map" && (
                  <Grid sx={{ paddingLeft: 1, paddingRight: 1, mt: 1 }}>
                    <ToggleButtonGroup
                      sx={{
                        height: 45,
                        "& .Mui-selected": {
                          backgroundColor: `${selectedTheme.main} !important`,
                          color: `white !important`,
                          fontFamily: "Times New Roman !important",
                          fontSize: "1.2rem !important",
                        },
                      }}
                      fullWidth
                      value={alignment}
                      exclusive
                      onChange={handleChangeAlignment}
                      aria-label="Platform"
                    >
                      {["Total", "Year", "Month", "Today"].map((label) => (
                        <ToggleButton
                          fullWidth
                          value={label.toLowerCase()}
                          key={label}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                            letterSpacing: 1,
                          }}
                        >
                          {label}
                        </ToggleButton>
                      ))}
                    </ToggleButtonGroup>
                  </Grid>
                )}

                {value === "engine" && (
                  <TableContainer
                    component={Paper}
                    sx={{ padding: 1, height: 612 }}
                  >
                    {loading ? (
                      <CircularProgress />
                    ) : (
                      <Table>
                        {[
                          {
                            label: "Engine Status",
                            value: ignition?.toString() || "N/A",
                          },
                          {
                            label: "Speed",
                            value: speed?.toString() + " " + "Kmph" || "N/A",
                          },
                          {
                            label: "Eng Rpm",
                            value: enginerpm?.toString() + " " + "RPM" || "N/A",
                          },
                          {
                            label: "Fuel Level",
                            value: fuellvl?.toString() || "N/A",
                          },
                          {
                            label: "Eng Temp.",
                            value: enginetemp?.toString() + " " + "°C" || "N/A",
                          },
                          {
                            label: "Eng Run Hrs",
                            value:
                              alignment === "total"
                                ? totalEngineRunHrs?.toString()
                                : alignment === "year"
                                ? yearEngineRunHrs?.toString()
                                : alignment === "month"
                                ? monthEngineRunHrs
                                : alignment === "today"
                                ? dayEngineRunHrs
                                : "N/A",
                          },
                          {
                            label: "Mac Idle Hrs",
                            value:
                              alignment === "total"
                                ? totalEngineIdleRunHrs?.toString()
                                : alignment === "year"
                                ? yearEngineIdleRunHrs?.toString()
                                : alignment === "month"
                                ? monthEngineIdleRunHrs
                                : alignment === "today"
                                ? dayEngineIdleRunHrs
                                : "N/A",
                          },
                          {
                            label: "Battery Voltage",
                            value: batteryvol?.toString() || "N/A",
                          },
                          {
                            label: "Battery Status",
                            value: batterysts?.toString() || "N/A",
                          },
                        ].map((row, index) => (
                          <TableRow key={index}>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                paddingLeft: "40px",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              {row.label}
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                borderBottom: "1px solid #068052",
                                fontWeight: "bold",
                              }}
                            >
                              {row.value}
                            </TableCell>
                          </TableRow>
                        ))}
                      </Table>
                    )}
                  </TableContainer>
                )}
                {value === "boom" && (
                  <TableContainer
                    component={Paper}
                    sx={{ padding: 1, height: 612 }}
                  >
                    {loading ? (
                      <CircularProgress />
                    ) : (
                      <Table>
                        {[
                          {
                            label: "Pump Run Hrs",
                            value:
                              alignment === "total"
                                ? totalConcpumpHrs?.toString()
                                : alignment === "year"
                                ? yearConcPumpHrs?.toString()
                                : alignment === "month"
                                ? monthConcPumpHrs
                                : alignment === "today"
                                ? dayConcPumpHrs
                                : "N/A",
                          },
                          {
                            label: "Conc. Pumped",
                            value:
                              alignment === "total"
                                ? totalConcPumped?.toString()
                                : alignment === "year"
                                ? yearConcPumped?.toString()
                                : alignment === "month"
                                ? monthConcPumped
                                : alignment === "today"
                                ? dayConcPumped
                                : "N/A",
                          },
                          {
                            label: "No. of Strokes",
                            value:
                              alignment === "total"
                                ? totalStrokes?.toString()
                                : alignment === "year"
                                ? yearStrokes?.toString()
                                : alignment === "month"
                                ? monthStrokes
                                : alignment === "today"
                                ? dayStrokes
                                : "N/A",
                          },
                          {
                            label: "Filing Ratio",
                            value: fillingratio?.toString() || "N/A",
                          },
                          {
                            label: "Hyd. Oil Pressure",
                            value:
                              hydPressVal?.toString() + " " + "bar" || "N/A",
                          },
                          {
                            label: "Hyd. Oil Temp.",
                            value: hydTempVal?.toString() + " " + "°C" || "N/A",
                          },
                          {
                            label: "Lube Oil Pressure",
                            value: lube?.toString() + " " + "bar" || "N/A",
                          },
                          {
                            label: "Agitator Pressure",
                            value:
                              agitatorPressure?.toString() + " " + "bar" ||
                              "N/A",
                          }, // Make sure `agitatorPressure` exists in your API response
                        ].map((row, index) => (
                          <TableRow key={index}>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                paddingLeft: "40px",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              {row.label}
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                borderBottom: "1px solid #068052",
                                fontWeight: "bold",
                              }}
                            >
                              {row.value}
                            </TableCell>
                          </TableRow>
                        ))}
                      </Table>
                    )}
                  </TableContainer>
                )}

                {value === "map" && (
                  <Grid sx={{ paddingLeft: 1, paddingRight: 1, mt: 1 }}>
                    <DashboardMap
                      height={610}
                      latVal={latval}
                      longVal={longval}
                    />
                  </Grid>
                )}
              </Paper>
            </Grid>
          </Grid>
        </Grid>
        <Footer />
      </Grid>
    </React.Fragment>
  );
};

export default StPumpDash2;
