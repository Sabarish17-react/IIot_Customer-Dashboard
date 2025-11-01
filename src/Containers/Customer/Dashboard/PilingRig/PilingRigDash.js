import Grid from "@mui/material/Grid";

import React, { useEffect, useRef, useState } from "react";

import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";

import AssetInfo from "../../../../Components/Customer/AssetInfo";

import { useDispatch, useSelector } from "react-redux";

import axios from "axios";

import Paper from "@mui/material/Paper";

import { getStyle } from "../../../../Utilities/DynamicTheme";

import Footer from "../../../../Components/Footer";

import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import { Icon } from "@iconify/react";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import ReactECharts from "echarts-for-react";

import pilingrigimage from "../../../../Images/Piling Rig_Machine.png";

import groundImage from "../../../../Images/Piling Rig_Soil.png";

import pilingrod from "../../../../Images/Piling Rig_Rod.png";

import pilingHollowImg from "../../../../Images/Piling Rig_Hole.png";

import chargeGray from "../../../../Images/Charging_Gray.png";
import chargeRed from "../../../../Images/Charging_Red.png";
import box from "../../../../Images/Box.png";
import box1 from "../../../../Images/Box_1.png";
import HistoryIcon from "@mui/icons-material/History";
import PilingRigAnime from "./PilingRigAnime";
import { useLocation } from "react-router-dom";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../../../App/Features/setDefaultAsset";

const PilingRigDash = () => {
  const make = useSelector((state) => state.defaultAsset.make);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const who = useSelector((state) => state.defaultAsset.who);

  const selectedTheme = getStyle(make);

  const [drillingDetails, setDrillingDetails] = useState("");
  const [webliveupdate, setWebliveUpdate] = useState("");
  const initialValue = 0;

  const endingPoint = drillingDetails.hole_depth * 9.5;

  const endingRigPoint = drillingDetails.curr_drill_depth * 9.5;

  const [playbackOpen, setPlaybackOpen] = useState(false);

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const handlePlaybackButton = () => {
    setPlaybackOpen(true);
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
  };

  const url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_weblive`;

  const getdrillingDetails = () => {
    const machCode = item.mac_code.toUpperCase();

    const params = {
      prod: assignedCode,
      mac: machCode,
    };
    axios
      .post(url, JSON.stringify(params), {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      })
      .then((res) => {
        const JsonData = JSON.parse(res.data);
        setWebliveUpdate(JSON.parse(res.data).l_time);
        setDrillingDetails(JsonData);
        console.log(JsonData);
      });
  };

  useEffect(() => {
    getdrillingDetails();
  }, [assignedCode, item]);

  useEffect(() => {
    const interval = setInterval(() => {
      getdrillingDetails();
    }, 20000);
    return () => clearInterval(interval);
  }, [assignedCode, item]);

  useEffect(() => {
    return () => {
      dispatch(resetAssignedCode());
    };
  }, [dispatch]);

  const hydTempOptions = {
    series: [
      {
        name: "Hyd Pressure",
        type: "gauge",
        min: 0,
        max: 100,
        splitNumber: 5,
        axisLine: {
          lineStyle: {
            color: [
              [0.8, "#003E88"],
              [1, "#FF0000"],
            ],
          },
        },
        pointer: {
          itemStyle: {
            color: "auto",
          },
        },
        axisTick: {
          distance: -30,
          length: 8,
          lineStyle: {
            color: "#fff",
            width: 2,
          },
        },
        splitLine: {
          distance: -30,
          length: 30,
          lineStyle: {
            color: "#fff",
            width: 4,
          },
        },
        axisLabel: {
          color: "auto",
          distance: 20,
          fontSize: 15,
        },
        detail: {
          valueAnimation: true,
          formatter: "{value} °C",
          color: "auto",
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: Number(drillingDetails.hyd_oil_temp).toFixed(2),
            title: {
              offsetCenter: ["0%", "40%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            name: "°C",
          },
        ],
      },
    ],
  };
  const engPressOptions = {
    tooltip: {
      formatter: "{a} <br/>{b} : {c}",
    },
    series: [
      {
        name: "Pressure",
        type: "gauge",
        axisLine: {
          lineStyle: {
            color: [
              [0.75, "#003E88"],

              [1, "#FF0000"],
            ],
          },
        },
        min: 0,
        max: 600,
        splitNumber: 5,
        progress: {
          show: false,
          itemStyle: {
            color: "red",
          },
        },
        pointer: {
          itemStyle: {
            color: "auto",
          },
        },
        detail: {
          valueAnimation: true,
          formatter: "{value} Kpa",
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: Number(drillingDetails.eng_oil_pre),
            title: {
              offsetCenter: ["0%", "40%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            name: "Kpa",
          },
        ],
      },
    ],
  };
  const rotationAngleOptions = {
    tooltip: {
      formatter: "{a} <br/> {c} {b}",
    },
    series: [
      {
        name: "Rotation Angle",
        type: "gauge",
        axisLine: {
          lineStyle: {
            color: [
              [0.65, "#003E88"],

              [0.75, "#EDBD10"],

              [1, "#FF0000"],
            ],
          },
        },
        min: 0,
        max: drillingDetails.rotation_angle
          ? drillingDetails.rotation_angle >= initialValue
            ? 360
            : -360
          : 360,
        splitNumber: 4,
        progress: {
          show: false,
          itemStyle: {
            color: "red",
          },
        },
        pointer: {
          itemStyle: {
            color: "auto",
          },
        },
        detail: {
          valueAnimation: true,
          formatter: "{value} °",
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: drillingDetails.rotation_angle,
            title: {
              offsetCenter: ["0%", "30%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            name: "Angle",
          },
        ],
      },
    ],
  };
  const rpmOptions = {
    tooltip: {
      formatter: "{a} <br/> {c}",
    },
    series: [
      {
        name: "RPM",
        type: "gauge",
        min: 0,
        max: 3,
        splitNumber: 5,
        axisLine: {
          lineStyle: {
            color: [
              [0.8, "#003E88"],

              [1, "#FF0000"],
            ],
          },
        },
        pointer: {
          itemStyle: {
            color: "auto",
          },
        },
        progress: {
          show: true,
          itemStyle: {
            color: "auto",
          },
        },
        detail: {
          valueAnimation: true,
          formatter: drillingDetails.eng_rpm,
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: Number(drillingDetails.eng_rpm / 1000).toFixed(0),
            title: {
              offsetCenter: ["0%", "40%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            name: "x 1000",
          },
        ],
      },
    ],
  };
  const fuelLevelOptions = {
    tooltip: {
      formatter: "{a} <br/> {c} {b}",
    },

    series: [
      {
        name: "Fuel Level",
        type: "gauge",
        axisLine: {
          lineStyle: {
            color: [
              [0.65, "#003E88"],
              [0.75, "#EDBD10"],
              [1, "#FF0000"],
            ],
          },
        },
        min: 100,
        max: 0,
        splitNumber: 5,
        progress: {
          show: false,
          itemStyle: {
            color: "red",
          },
        },
        pointer: {
          itemStyle: {
            color: "auto",
          },
        },
        detail: {
          valueAnimation: true,
          formatter: "{value} %",
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: drillingDetails.fuel_p,
            title: {
              offsetCenter: ["0%", "40%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            name: "%",
          },
        ],
      },
    ],
  };
  const batVoltOptions = {
    tooltip: {
      formatter: "{a} <br/> {c} {b}",
    },
    series: [
      {
        name: "Battery Voltage",
        type: "gauge",
        axisLine: {
          lineStyle: {
            color: [
              [0.75, "#003E88"],
              [1, "#FF0000"],
            ],
          },
        },
        min: 0,
        max: 40,
        splitNumber: 5,
        progress: {
          show: false,
          itemStyle: {
            color: "red",
          },
        },
        pointer: {
          itemStyle: {
            color: "auto",
          },
        },
        detail: {
          valueAnimation: true,
          formatter: "{value} V",
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: drillingDetails.bat_volt,
            title: {
              offsetCenter: ["0%", "40%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            name: "Volts",
          },
        ],
      },
    ],
  };
  let componentToRender;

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

  switch (item && item.live_table) {
    case "E001":
      componentToRender = (
        <React.Fragment>
          <Grid
            item
            container
            xs={12}
            style={{ minHeight: 950, backgroundColor: "#f2f2f2" }}
            spacing={2}
            pl={1.5}
          >
            <Grid item xs={12} md={2} style={{ minHeight: 950 }}>
              <Grid container item xs={12} spacing={3}>
                <Grid item xs={12} md={12}>
                  <Paper
                    elevation={3}
                    style={{ minHeight: 950, borderRadius: "0.5rem" }}
                  >
                    <Grid>
                      <ReactECharts
                        option={rpmOptions}
                        style={{ width: "100%", height: "241px" }}
                      />
                      <hr
                        style={{
                          border: `1px solid ${selectedTheme.main}`,

                          width: "15rem",
                        }}
                      />
                      <Typography
                        variant="h4"
                        component="h4"
                        sx={{
                          fontFamily: "Times New Roman",
                          color: "#000",
                          textAlign: "center",
                        }}
                      >
                        Engine RPM
                      </Typography>
                    </Grid>
                    <Grid>
                      <ReactECharts
                        option={hydTempOptions}
                        style={{ width: "100%", height: "241px" }}
                      />
                      <hr
                        style={{
                          border: `1px solid ${selectedTheme.main}`,
                          width: "15rem",
                        }}
                      />
                      <Typography
                        variant="h4"
                        component="h4"
                        style={{
                          fontFamily: "Times New Roman",
                          color: "#000",
                          textAlign: "center",
                        }}
                      >
                        Hydraulic Temp.
                      </Typography>
                    </Grid>
                    <Grid>
                      <ReactECharts
                        option={engPressOptions}
                        style={{ width: "100%", height: "241px" }}
                      />

                      <hr
                        style={{
                          border: `1px solid ${selectedTheme.main}`,
                          width: "15rem",
                        }}
                      />
                      <Typography
                        variant="h4"
                        component="h4"
                        style={{
                          fontFamily: "Times New Roman",
                          color: "#000",
                          textAlign: "center",
                        }}
                      >
                        Engine Press.
                      </Typography>
                    </Grid>
                  </Paper>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} md={8} style={{ minHeight: 950 }}>
              <Paper
                elevation={3}
                style={{
                  minHeight: 950,
                  paddingTop: 3,
                  borderRadius: "0.5rem",
                }}
              >
                <Grid item container xs={12} spacing={3}>
                  <Grid
                    item
                    xs={12}
                    md={7}
                    style={{ height: "100%", minHeight: 950 }}
                  >
                    <Grid
                      xs={12}
                      style={{
                        display: "flex",
                        justifyContent: "start",
                      }}
                    >
                      <img
                        src={groundImage}
                        alt="image"
                        style={{
                          width: "100%", // Updated
                          maxWidth: 820,
                          height: 535,
                          paddingLeft: "20px",
                          paddingRight: "20px",
                          position: "relative",
                          marginTop: "400px",
                        }}
                      />
                      <div
                        style={{
                          marginLeft: "208px",
                          position: "absolute",
                          marginTop: "35px",
                          height: `${endingRigPoint}px`,
                          border: "1px solid black",
                        }}
                      ></div>
                      {endingPoint ? (
                        <img
                          src={pilingHollowImg}
                          style={{
                            marginLeft: "185px",
                            position: "absolute",
                            marginTop: "400px",
                            height: `${endingPoint}px`,
                            width: 50,
                            backgroundColor: "#745644",
                            borderBottomRightRadius: 20,
                            borderBottomLeftRadius: 20,
                          }}
                        />
                      ) : (
                        ""
                      )}
                      <img
                        src={pilingrod}
                        alt="image"
                        style={{
                          marginLeft: "190px",
                          position: "absolute",
                          marginTop: `${endingRigPoint}px`,
                          height: 400,
                          width: "100%",
                          maxWidth: 40,
                        }}
                      />
                      <img
                        src={pilingrigimage}
                        alt="image"
                        style={{
                          width: "100%",
                          maxWidth: 200,
                          height: 400,
                          marginLeft: "20px",
                          position: "absolute",
                        }}
                      />
                      {drillingDetails.ignition === "0" ? (
                        <PowerSettingsNewIcon
                          style={{
                            marginLeft: "28px",
                            position: "absolute",
                            color: "red",
                            width: 35,
                            height: 35,
                            marginTop: 28,
                          }}
                        />
                      ) : (
                        <PowerSettingsNewIcon
                          style={{
                            marginLeft: "28px",
                            position: "absolute",
                            color: "#33cc33",
                            width: 35,
                            height: 35,
                            marginTop: 28,
                          }}
                        />
                      )}

                      {drillingDetails.ignition === "1" ? (
                        <img
                          src={chargeRed}
                          style={{
                            marginLeft: "20px",
                            marginTop: "90px",
                            position: "absolute",
                            width: 50,
                            height: 50,
                          }}
                        />
                      ) : (
                        <img
                          src={chargeGray}
                          style={{
                            marginLeft: "20px",
                            marginTop: "90px",
                            position: "absolute",
                            width: 50,
                            height: 50,
                          }}
                        />
                      )}

                      <img
                        src={box}
                        style={{
                          marginLeft: "20px",
                          position: "absolute",
                          color: "red",
                          width: 50,
                          height: 50,
                          marginTop: 20,
                        }}
                      />

                      <img
                        src={box1}
                        style={{
                          marginLeft: "20px",
                          position: "absolute",
                          color: "red",
                          width: 50,
                          height: 50,
                          marginTop: 90,
                        }}
                      />

                      <img
                        src={box1}
                        style={{
                          marginLeft: "20px",
                          position: "absolute",
                          color: "red",
                          width: 50,
                          height: 50,
                          marginTop: 20,
                        }}
                      />

                      <img
                        src={box1}
                        style={{
                          marginLeft: "20px",
                          position: "absolute",
                          color: "red",
                          width: 50,
                          height: 50,
                          marginTop: 162,
                        }}
                      />

                      <HistoryIcon
                        onClick={() => {
                          handlePlaybackButton();
                        }}
                        style={{
                          marginLeft: "28px",
                          position: "absolute",
                          color: "green",
                          width: 35,
                          height: 35,
                          marginTop: 170,
                        }}
                      />

                      <Grid
                        xs={12}
                        style={{
                          width: "100%",
                          maxWidth: "430px",
                          height: 100,
                          position: "relative",
                          marginLeft: -450,
                          marginTop: 0,
                        }}
                      >
                        <TableContainer>
                          <Table>
                            <TableHead>
                              <TableRow>
                                <TableCell
                                  colSpan={2}
                                  style={{
                                    textAlign: "center",
                                    borderBottom: "3px solid #EDBD10",
                                    fontSize: "1.8rem",
                                    fontFamily: "Times New Roman",
                                    fontWeight: "bold",
                                  }}
                                >
                                  Machine Parameters
                                </TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              <TableRow>
                                <TableCell
                                  sx={{
                                    fontSize: "1.5rem",
                                    fontFamily: "Times New Roman",
                                    lineHeight: 1,
                                  }}
                                >
                                  Head Mode
                                </TableCell>
                                <TableCell
                                  align="right"
                                  sx={{
                                    fontSize: "1.6rem",
                                    fontFamily: "Times New Roman",
                                    fontWeight: "bold",
                                    lineHeight: 1,
                                  }}
                                >
                                  {drillingDetails.head_mode
                                    ? drillingDetails.head_mode
                                    : "Loading..."}
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell
                                  sx={{
                                    fontSize: "1.5rem",
                                    fontFamily: "Times New Roman",
                                    lineHeight: 1,
                                  }}
                                >
                                  Head Torque
                                </TableCell>
                                <TableCell
                                  align="right"
                                  sx={{
                                    fontSize: "1.6rem",
                                    fontFamily: "Times New Roman",
                                    fontWeight: "bold",
                                    lineHeight: 1,
                                  }}
                                >
                                  {drillingDetails.pow_head_tor
                                    ? drillingDetails.pow_head_tor
                                    : "Loading..."}
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell
                                  sx={{
                                    fontSize: "1.5rem",
                                    fontFamily: "Times New Roman",
                                    lineHeight: 1,
                                  }}
                                >
                                  Head Speed
                                </TableCell>
                                <TableCell
                                  align="right"
                                  sx={{
                                    fontSize: "1.6rem",
                                    fontFamily: "Times New Roman",
                                    fontWeight: "bold",
                                    lineHeight: 1,
                                  }}
                                >
                                  {drillingDetails.pow_head_speed
                                    ? drillingDetails.pow_head_speed
                                    : "Loading..."}
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell
                                  sx={{
                                    fontSize: "1.5rem",
                                    fontFamily: "Times New Roman",
                                    lineHeight: 1,
                                  }}
                                >
                                  Shaft X
                                </TableCell>
                                <TableCell
                                  align="right"
                                  sx={{
                                    fontSize: "1.6rem",
                                    fontFamily: "Times New Roman",
                                    fontWeight: "bold",
                                    lineHeight: 1,
                                  }}
                                >
                                  {drillingDetails.x_angle
                                    ? drillingDetails.x_angle + " °"
                                    : "Loading..."}
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell
                                  sx={{
                                    fontSize: "1.5rem",
                                    fontFamily: "Times New Roman",
                                    lineHeight: 1,
                                  }}
                                >
                                  Shaft Y
                                </TableCell>
                                <TableCell
                                  align="right"
                                  sx={{
                                    fontSize: "1.6rem",
                                    fontFamily: "Times New Roman",
                                    fontWeight: "bold",
                                    lineHeight: 1,
                                  }}
                                >
                                  {drillingDetails.y_angle
                                    ? drillingDetails.y_angle + " °"
                                    : "Loading..."}
                                </TableCell>
                              </TableRow>
                            </TableBody>
                          </Table>
                        </TableContainer>
                      </Grid>
                      <Grid
                        xs={12}
                        style={{
                          width: "100%",

                          maxWidth: "300px",

                          height: 100,

                          position: "relative",

                          padding: 5,

                          marginLeft: -335,

                          marginTop: 430,
                          backgroundColor: "rgb(255, 255, 255, 0.4)",
                          borderRadius: 10,
                        }}
                      >
                        {/* <Paper
                          style={{
                            borderRadius: 10,
                          }}
                        > */}
                        <Grid
                          style={{
                            // borderBottom: `3px solid ${selectedTheme.main}`,

                            width: "100%",

                            maxWidth: "300px",
                          }}
                        >
                          <Typography
                            style={{
                              textAlign: "center",

                              fontSize: "1.5rem",

                              // fontWeight: 600,

                              fontFamily: "Times New Roman",
                            }}
                          >
                            Hole Depth
                          </Typography>
                        </Grid>

                        <Grid
                          style={{
                            width: "100%",

                            maxWidth: "280px",

                            height: 59,

                            display: "flex",

                            justifyContent: "center",

                            alignItems: "center",
                          }}
                        >
                          <Typography
                            style={{
                              fontSize: "2rem",

                              fontWeight: 600,
                              "&.MuiTypography-root ": {
                                fontfamily: "Times New Roman !important",
                              },
                            }}
                          >
                            {drillingDetails.hole_depth
                              ? drillingDetails.hole_depth + " m"
                              : "Loading..."}
                          </Typography>
                        </Grid>
                        {/* </Paper> */}
                      </Grid>

                      <Grid
                        xs={12}
                        style={{
                          width: "100%",

                          maxWidth: "300px",

                          height: 100,

                          position: "relative",

                          padding: 5,

                          marginLeft: -300,

                          marginTop: 560,
                          backgroundColor: "rgb(255, 255, 255, 0.4)",
                          borderRadius: 10,
                        }}
                      >
                        {/* <Paper
                          elevation={8}
                          style={{
                            borderRadius: 10,
                          }}
                        > */}
                        <Grid
                          style={{
                            width: "100%",

                            maxWidth: "300px",
                          }}
                        >
                          <Typography
                            style={{
                              textAlign: "center",

                              fontSize: "1.5rem",

                              fontFamily: "Times New Roman",
                            }}
                          >
                            Current Drilling Depth
                          </Typography>
                        </Grid>

                        <Grid
                          style={{
                            width: "100%",

                            maxWidth: "280px",

                            height: 59,

                            display: "flex",

                            justifyContent: "center",

                            alignItems: "center",
                          }}
                        >
                          <Typography
                            style={{
                              fontSize: "2rem",

                              fontWeight: 600,
                              "&.MuiTypography-root ": {
                                fontfamily: "Times New Roman !important",
                              },
                            }}
                          >
                            {drillingDetails.curr_drill_depth
                              ? drillingDetails.curr_drill_depth + " m"
                              : "Loading..."}
                          </Typography>
                        </Grid>
                        {/* </Paper> */}
                      </Grid>

                      <Grid
                        xs={12}
                        style={{
                          width: "100%",

                          maxWidth: "300px",

                          height: 100,

                          position: "relative",

                          padding: 5,

                          marginLeft: -300,

                          marginTop: 690,
                          backgroundColor: "rgb(255, 255, 255, 0.4)",
                          borderRadius: 10,
                        }}
                      >
                        {/* <Paper
                          elevation={8}
                          style={{
                            borderRadius: 10,
                          }}
                        > */}
                        <Grid
                          style={{
                            width: "100%",

                            maxWidth: "300px",
                          }}
                        >
                          <Typography
                            style={{
                              textAlign: "center",

                              fontSize: "1.5rem",

                              fontFamily: "Times New Roman",
                            }}
                          >
                            Single Drilling Depth
                          </Typography>
                        </Grid>

                        <Grid
                          style={{
                            width: "100%",

                            maxWidth: "280px",

                            height: 59,

                            display: "flex",

                            justifyContent: "center",

                            alignItems: "center",
                          }}
                        >
                          <Typography
                            style={{
                              fontSize: "2rem",

                              fontWeight: 600,
                              "&.MuiTypography-root ": {
                                fontfamily: "Times New Roman !important",
                              },
                            }}
                          >
                            {drillingDetails.single_depth
                              ? drillingDetails.single_depth + " m"
                              : "Loading..."}
                          </Typography>
                        </Grid>
                        {/* </Paper> */}
                      </Grid>
                    </Grid>
                  </Grid>

                  <Grid
                    item
                    xs={12}
                    md={5}
                    style={{ height: "100%", minHeight: 950 }}
                  >
                    <TableContainer sx={{ pr: 5 }}>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell
                              colSpan={2}
                              style={{
                                textAlign: "center",

                                borderBottom: "3px solid #EDBD10",

                                fontSize: "1.8rem",

                                fontFamily: "Times New Roman",

                                fontWeight: "bold",
                              }}
                            >
                              Engine Parameters
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontSize: "1.5rem",

                                fontFamily: "Times New Roman",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              Total Mac Hours
                            </TableCell>

                            <TableCell
                              align="right"
                              sx={{
                                fontSize: "1.6rem",

                                fontFamily: "Times New Roman",

                                fontWeight: "bold",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              {drillingDetails.hmr
                                ? drillingDetails.hmr
                                : "Loading..."}
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell
                              sx={{
                                fontSize: "1.5rem",

                                fontFamily: "Times New Roman",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              Today Mac Hours
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontSize: "1.6rem",

                                fontFamily: "Times New Roman",

                                fontWeight: "bold",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              {drillingDetails.hmr_today
                                ? drillingDetails.hmr_today
                                : "Loading..."}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontSize: "1.5rem",

                                fontFamily: "Times New Roman",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              Fuel Cons. Rate (L/Hrs)
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontSize: "1.6rem",

                                fontFamily: "Times New Roman",

                                fontWeight: "bold",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              {drillingDetails.rate
                                ? drillingDetails.rate
                                : "Loading..."}
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell
                              sx={{
                                fontSize: "1.5rem",

                                fontFamily: "Times New Roman",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              Engine Coolant Temp.
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontSize: "1.6rem",

                                fontFamily: "Times New Roman",

                                fontWeight: "bold",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              {drillingDetails.eng_wtr_temp
                                ? drillingDetails.eng_wtr_temp + " °C"
                                : "Loading..."}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontSize: "1.5rem",

                                fontFamily: "Times New Roman",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              Hyd. Oil Level
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontSize: "1.6rem",

                                fontFamily: "Times New Roman",

                                fontWeight: "bold",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              {drillingDetails.hyd_level
                                ? drillingDetails.hyd_level + " %"
                                : "Loading..."}
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </TableContainer>
                    <TableContainer sx={{ pr: 5, mt: 4 }}>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell
                              colSpan={2}
                              style={{
                                textAlign: "center",

                                borderBottom: "3px solid #EDBD10",

                                fontSize: "1.8rem",

                                fontFamily: "Times New Roman",

                                fontWeight: "bold",
                              }}
                            >
                              Machine Parameters
                            </TableCell>
                          </TableRow>
                        </TableHead>

                        <TableBody>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontSize: "1.5rem",
                                fontFamily: "Times New Roman",
                                lineHeight: 1,
                              }}
                            >
                              Joystick Mode
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontSize: "1.6rem",
                                fontFamily: "Times New Roman",
                                fontWeight: "bold",
                                width: "100%",
                              }}
                            >
                              {drillingDetails.joystick
                                ? drillingDetails.joystick
                                : "Loading..."}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontSize: "1.5rem",
                                fontFamily: "Times New Roman",
                                lineHeight: 1,
                              }}
                            >
                              Mast Mode
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontSize: "1.6rem",
                                fontFamily: "Times New Roman",
                                fontWeight: "bold",
                                lineHeight: 1,
                                whiteSpace: "nowrap",
                              }}
                            >
                              {drillingDetails.mode
                                ? drillingDetails.mode
                                : "Loading..."}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontSize: "1.5rem",

                                fontFamily: "Times New Roman",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              Main Pump 1 Pressure
                            </TableCell>

                            <TableCell
                              align="right"
                              sx={{
                                fontSize: "1.6rem",

                                fontFamily: "Times New Roman",

                                fontWeight: "bold",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              {drillingDetails.main_pump1_pre
                                ? drillingDetails.main_pump1_pre + " bar"
                                : "Loading..."}
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell
                              sx={{
                                fontSize: "1.5rem",

                                fontFamily: "Times New Roman",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              Main Pump 2 Pressure
                            </TableCell>

                            <TableCell
                              align="right"
                              sx={{
                                fontSize: "1.6rem",

                                fontFamily: "Times New Roman",

                                fontWeight: "bold",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              {drillingDetails.main_pump2_pre
                                ? drillingDetails.main_pump2_pre + " bar"
                                : "Loading..."}
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell
                              sx={{
                                fontSize: "1.5rem",

                                fontFamily: "Times New Roman",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              Auxilary Pump Pressure
                            </TableCell>

                            <TableCell
                              align="right"
                              sx={{
                                fontSize: "1.6rem",

                                fontFamily: "Times New Roman",

                                fontWeight: "bold",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              {drillingDetails.aux_pump_pre
                                ? drillingDetails.aux_pump_pre + " bar"
                                : "Loading..."}
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell
                              sx={{
                                fontSize: "1.5rem",

                                fontFamily: "Times New Roman",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              Angular Displacement
                            </TableCell>

                            <TableCell
                              align="right"
                              sx={{
                                fontSize: "1.6rem",

                                fontFamily: "Times New Roman",

                                fontWeight: "bold",

                                lineHeight: 1,

                                whiteSpace: "nowrap",
                              }}
                            >
                              {drillingDetails.main_pump1_pre
                                ? drillingDetails.main_pump1_pre + " °"
                                : "Loading..."}
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            <Grid item xs={12} md={2} style={{ minHeight: 950 }}>
              <Grid container item xs={12} spacing={3}>
                <Grid item xs={12} md={12} pr={1.5}>
                  <Paper
                    elevation={3}
                    style={{
                      height: "100%",

                      minHeight: 950,

                      borderRadius: "0.5rem",
                    }}
                  >
                    <Grid>
                      <ReactECharts
                        option={rotationAngleOptions}
                        style={{ width: "100%", height: "241px" }}
                      />
                      <hr
                        style={{
                          border: `1px solid ${selectedTheme.main}`,

                          width: "15rem",
                        }}
                      />
                      <Typography
                        variant="h4"
                        component="h4"
                        style={{
                          fontFamily: "Times New Roman",

                          color: "#000",

                          textAlign: "center",
                        }}
                      >
                        Rotation Angle
                      </Typography>{" "}
                    </Grid>

                    <Grid>
                      <ReactECharts
                        option={fuelLevelOptions}
                        style={{ width: "100%", height: "241px" }}
                      />

                      <hr
                        style={{
                          border: `1px solid ${selectedTheme.main}`,

                          width: "15rem",
                        }}
                      />

                      <Typography
                        variant="h4"
                        component="h4"
                        style={{
                          fontFamily: "Times New Roman",

                          color: "#000",

                          textAlign: "center",
                        }}
                      >
                        Fuel Level
                      </Typography>
                    </Grid>

                    <Grid>
                      <ReactECharts
                        option={batVoltOptions}
                        style={{ width: "100%", height: "241px" }}
                      />

                      <hr
                        style={{
                          border: `1px solid ${selectedTheme.main}`,

                          width: "15rem",
                        }}
                      />

                      <Typography
                        variant="h4"
                        component="h4"
                        style={{
                          fontFamily: "Times New Roman",

                          color: "#000",

                          textAlign: "center",
                        }}
                      >
                        Batt. Voltage
                      </Typography>
                    </Grid>
                  </Paper>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </React.Fragment>
      );

      break;

    default:
      componentToRender = (
        <React.Fragment>
          <Grid sx={{ ml: "30%", backgroundColor: "#f2f2f2" }}>
            <Paper
              elevation={3}
              sx={{
                mt: 3,

                p: 1,

                mb: "44%",

                backgroundColor: "#ff6666",

                color: "white",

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
    <React.Fragment>
      {playbackOpen === true ? (
        <PilingRigAnime item={item} />
      ) : (
        <Grid style={{ backgroundColor: "#f2f2f2" }}>
          {(who === "customer" || who === "Customer") && (
            <Customer_NavBar notification={true} whoNav={who} item={item} />
          )}

          {(who === "Oem" || who === "OEM" || who === "oem") && (
            <Oem_Navbar notification={true} whoNav={who} item={item} />
          )}

          <Grid container item xs={12} style={{ backgroundColor: "#f2f2f2" }}>
            <Grid item xs={12} sx={{ p: 2 }}>
              <AssetInfo
                webliveupdate={webliveupdate}
                itemDetils={item}
                navList={"Dashboard"}
              />
            </Grid>

            <Grid item xs={12} sx={{ p: 0.5 }}>
              {componentToRender}
            </Grid>
          </Grid>

          <Grid item xs={12} sx={{ p: 2 }}>
            <Footer />
          </Grid>
        </Grid>
      )}
    </React.Fragment>
  );
};

export default PilingRigDash;
