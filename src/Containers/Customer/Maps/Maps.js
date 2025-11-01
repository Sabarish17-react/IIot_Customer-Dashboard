import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import React, { useEffect, useState } from "react";
import Customer_NavBar from "../../../Components/NavBars/Customer_NavBar";
import { useDispatch, useSelector } from "react-redux";
import { useRef } from "react";
import axios from "axios";
import { getStyle } from "../../../Utilities/DynamicTheme";
import LiveMap from "../../../Components/Customer/Maps/LiveMap";
import AssetInfo from "../../../Components/Customer/AssetInfo";
import Footer from "../../../Components/Footer";
import Oem_Navbar from "../../../Components/NavBars/Oem_Navbar";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  FormControl,
  FormControlLabel,
  IconButton,
  MenuItem,
  Modal,
  Radio,
  RadioGroup,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { DateSelectBtn } from "../../../Styles/Styles";
import { Icon } from "@iconify/react";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import PauseCircleIcon from "@mui/icons-material/PauseCircle";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import {
  TileLayer,
  MapContainer,
  Polyline,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import * as L from "leaflet";
import Snackbar from "@mui/material/Snackbar";

import startMarkerImage from "../../../Images/blue marker4.png";
import endMarkerImage from "../../../Images/red marker.png";
import currentLocationMarkerImage from "../../../Images/Current Location.png";
import { useSpring, animated } from "react-spring";
import { useLocation } from "react-router-dom";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../../App/Features/setDefaultAsset";
import { update } from "lodash";
const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 650,
  height: 400,
  bgcolor: "background.paper",
  borderRadius: `10px`,
  boxShadow: 24,
};

const Maps = () => {
  const machDetailsRef = useRef();

  const make = useSelector((state) => state.defaultAsset.make);

  const who = useSelector((state) => state.defaultAsset.who);

  const selectedTheme = getStyle(make);

  const [errMessage, setErrorMessage] = useState("");
  const [dataLoading, setDataLoading] = useState(false);

  const [latVal, setLatVal] = useState(0.0);
  const [longVal, setLongVal] = useState(0.0);
  const [selected, setSelected] = useState("Custom");
  const [selectedValue, setSelectedValue] = React.useState("today");
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [toggled, setToggled] = useState(false);
  const [openDate, setOpenDate] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [loading, setLoading] = useState(false);
  const handleClose = () => setModalOpen(false);
  const [animationRunning, setAnimationRunning] = useState(false);
  const [animationPaused, setAnimationPaused] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [animationdetails, setAnimationDetails] = useState([]);
  const [currentDetailIndex, setCurrentDetailIndex] = useState([0]);
  const [dateTimeDetails, setDateTimeDetails] = useState([]);
  const [startdate, setStartDate] = useState([]);
  const [timewiseDetails, setTimeWiseDetails] = useState([]);
  const [webliveupdate, setWebliveUpdate] = useState("");

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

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

  const animationRef = useRef();
  const cancelTokenSourceRef = useRef(null);
  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };
  const showSnackbar = (message, duration = 2000) => {
    setSnackbarMessage(message);
    setSnackbarOpen(true);

    setTimeout(() => {
      setSnackbarOpen(false);
    }, duration);
  };

  const handleCalenderOpen = (id) => {
    setModalOpen(true);
  };
  var date = new Date();
  var thisMonth = "" + date.getMonth();
  var thisDate = "" + date.getDate();
  var thisDay = "" + date.getDay();
  var thisYear = "" + date.getFullYear();
  const maxDays = dayjs(fromDate).subtract(-7, "day");
  const selectFrom = (date) => {
    setFromDate(date);
  };
  const selectTo = (date) => {
    setToDate(date);
  };
  const handleToday = (event) => {
    setSelectedValue(event.target.value);
    setSelected("Today");
    setToggled(true);
    setOpenDate(false);
  };
  const handleCurrentWeek = (event) => {
    setSelectedValue(event.target.value);
    setSelected("CurrentWeek");
    setToggled(true);
    setOpenDate(false);
  };
  const handleCustom = (event) => {
    setSelectedValue(event.target.value);
    setSelected("Custom");
    setToggled(true);
    setOpenDate(true);
  };
  if (selected == "Today" && toggled == true) {
    selectFrom(new Date(thisYear, thisMonth, thisDate, "00", "00", "00", "00"));
    selectTo(new Date());
    setToggled(false);
  } else if (selected == "CurrentWeek" && toggled == true) {
    selectFrom(
      new Date(thisYear, thisMonth, thisDate - thisDay, "00", "00", "00", "00")
    );
    selectTo(new Date(thisYear, thisMonth, thisDate, "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected == "Custom" && toggled == true) {
    setToggled(false);
  }

  const handleSpeedToggle = () => {
    if (animationRunning) {
      const speeds = [1, 2, 3];
      const currentIndex = speeds.indexOf(speed);
      const nextIndex = (currentIndex + 1) % speeds.length;
      const newSpeed = speeds[nextIndex];
      setSpeed(
        newSpeed === 1 && currentIndex === speeds.length - 1 ? 1 : newSpeed
      );
    }
  };

  const startAnimation = () => {
    if (animationRunning) {
      setAnimationPaused(!animationPaused);
    } else {
      setAnimationRunning(true);
      setAnimationPaused(false);
      setDateTimeDetails(animationdetails);
      showSnackbar("Playback started", 2000);
    }
  };

  const handleReset = () => {
    setAnimationPaused(true);
    setAnimationRunning(false);
    setDateTimeDetails([]);
    setFromDate(dayjs(fromDate).format("YYYY-MM-DD"));
    setToDate(dayjs(toDate).format("YYYY-MM-DD"));
    setSpeed(1);
    setCurrentDetailIndex(0);

    // Cancel ongoing fetch request if any
    if (cancelTokenSourceRef.current) {
      cancelTokenSourceRef.current.cancel("Playback reset");
    }
  };

  const getDateWiseDetails = async (std, etd) => {
    setLoading(true);
    setSpeed(1);
    setAnimationPaused(false);
    setCurrentDetailIndex([0]);
    // Create a new CancelToken source for this request
    const cancelTokenSource = axios.CancelToken.source();
    cancelTokenSourceRef.current = cancelTokenSource;
    const machCode = item.mac_code.toUpperCase();
    const assignedCode =
      who === "customer"
        ? item.prod_code.toUpperCase()
        : item.prodcode.toUpperCase();

    const payload = {
      prod: assignedCode,
      mac: machCode,
      json_type: "playback",
      st_date: std,
      end_date: etd,
    };

    try {
      const response = await axios.post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_iot_map_screen`,
        JSON.stringify(payload),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          cancelToken: cancelTokenSource.token,
        }
      );

      const jsonData = JSON.parse(response.data).data;
      setAnimationDetails(jsonData);
      let latdetails = jsonData.map((item) => ({
        latitude: item.lat,
      }));
      let lngdetails = jsonData.map((item) => ({
        longitude: item.lng,
      }));
      let datedetails = jsonData.map((item) => ({
        date: item.datetime,
        lat: item.lat,
        lng: item.lng,
      }));

      setLatVal(latdetails);
      setLongVal(lngdetails);
      setStartDate(datedetails);
      setModalOpen(false);
      setLoading(false);
    } catch (error) {
      if (axios.isCancel(error)) {
        // Request canceled due to reset or pause
        console.log("Request canceled:", error.message);
      } else {
        // Handle other errors
        console.error("Error fetching data:", error.message);
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (animationdetails.length > 0) {
      startAnimation();
    }
  }, [animationdetails]);

  const animateNext = () => {
    console.log(animationPaused);
    if (!animationPaused) {
      // Clear the existing interval before setting a new one
      clearInterval(animationRef.current);

      const timerInterval = setInterval(() => {
        setCurrentDetailIndex((prevIndex) => {
          const nextIndex = prevIndex + 1;
          const lastIndex = animationdetails.length - 1;

          if (nextIndex > lastIndex) {
            // Perform finalization steps when reaching the last index
            clearInterval(timerInterval);
            setAnimationRunning(false);

            showSnackbar("Playback completed", 10000);
          }

          return Math.min(nextIndex, lastIndex);
        });
      }, 300 / speed);

      // Save the new interval reference
      animationRef.current = timerInterval;

      return () => clearInterval(timerInterval);
    }
  };

  useEffect(() => {
    console.log(animationPaused);
    console.log(animationRunning);

    if (animationPaused) {
      // If animation is paused, clear the interval and set animationRunning to false
      clearInterval(animationRef.current);
      setAnimationRunning(false);
      showSnackbar("Playback Paused", 2000);
    } else if (animationRunning) {
      // If animation is running, proceed with the next animation step
      animateNext(currentDetailIndex);
    }
  }, [animationPaused, animationRunning, animationdetails, speed]);

  const india = [20.5937, 78.9629];
  const desiredZoomLevel = 12; // Set your desired zoom level here
  const mapRef = useRef(null);

  const position =
    startdate[currentDetailIndex] &&
    startdate[currentDetailIndex].lat &&
    startdate[currentDetailIndex].lng
      ? [startdate[currentDetailIndex].lat, startdate[currentDetailIndex].lng]
      : india;

  const AnimatedPolyline = ({ positions, currentDetailIndex }) => {
    const animatedPositions = [];

    if (positions) {
      for (let i = 0; i <= currentDetailIndex; i++) {
        if (positions[i] && positions[i].lat && positions[i].lng) {
          animatedPositions.push([positions[i].lat, positions[i].lng]);
        }
      }
    }

    return animatedPositions.length > 0 ? (
      <Polyline
        positions={animatedPositions}
        color="#001a33"
        dashArray={currentDetailIndex < positions.length ? "10, 5" : null} // Set dashArray when animation is ongoing
        opacity={currentDetailIndex < positions.length ? 0.8 : 1} // Set opacity when animation is ongoing
      />
    ) : null;
  };

  const startingPoint = [startdate[0]?.lat || 0, startdate[0]?.lng || 0];

  const lastPositionIndex = startdate.length - 1;
  const isAnimationComplete = currentDetailIndex === lastPositionIndex;
  const endMarkerPosition =
    isAnimationComplete && lastPositionIndex >= 0
      ? [startdate[lastPositionIndex]?.lat, startdate[lastPositionIndex]?.lng]
      : null;
  const startMarkerIcon = L.icon({
    iconUrl: startMarkerImage,
    iconSize: [35, 35],
    iconAnchor: [16, 32],
  });

  const endMarkerIcon = L.icon({
    iconUrl: endMarkerImage,
    iconSize: [45, 45],
    iconAnchor: [16, 32],
  });
  const currentLocationMarker = L.icon({
    iconUrl: currentLocationMarkerImage,
    iconSize: [45, 45],
    iconAnchor: [16, 32],
  });
  const FitPolyline = ({ positions, desiredZoom }) => {
    const map = useMap();

    useEffect(() => {
      if (positions.length > 0) {
        const bounds = positions.map(({ lat, lng }) => [lat, lng]);
        map.fitBounds(bounds, { padding: [10, 10], maxZoom: desiredZoom });
      }
    }, [map, positions, desiredZoom]);

    return null;
  };

  const getTimeDetails = () => {
    const machCode = item.mac_code.toUpperCase();
    const assignedCode =
      who === "customer"
        ? item.prod_code.toUpperCase()
        : item.prodcode.toUpperCase();
    const params = {
      prod: assignedCode,
      mac: machCode,
      json_type: "day",
      st_date: dayjs(fromDate).format("YYYY-MM-DD"),
      end_date: dayjs(toDate).format("YYYY-MM-DD"),
      r_id: "R05",
    };
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_trip`,
        JSON.stringify(params),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )

      .then((res) => {
        const JsonData = JSON.parse(res.data).data[0];
        console.log(JsonData);

        let rowDetails = JsonData.rowData.map((index) => ({
          st_time: index.Dat_1,
          et_time: index.Dat_2,
          runhrs: index.Dat_3,
        }));
        setTimeWiseDetails(rowDetails);
      });
  };
  useEffect(() => {
    getTimeDetails();
  }, [fromDate, toDate, item]);

  return (
    <React.Fragment>
      <>
        <Modal open={modalOpen} onClose={handleClose}>
          <Box sx={style}>
            <Grid>
              <Grid
                item
                xs={12}
                sx={{
                  backgroundColor: `${selectedTheme.main}`,
                  borderTopLeftRadius: `5px`,
                  borderTopRightRadius: `5px`,
                  color: `${selectedTheme.fontColor}`,
                  fontSize: 20,
                  height: 60,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Grid item xs={11} textAlign={"center"}>
                  Generate
                </Grid>
              </Grid>
              <Grid
                container
                item
                xs={12}
                sx={{ height: "100%" }}
                pl={4}
                pt={3}
              >
                <Grid
                  item
                  xs={5}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    flexDirection: "column",
                  }}
                >
                  <Grid>
                    <DateSelectBtn
                      fontcolor={selectedTheme.fontColor}
                      bgcolor={selectedTheme.main}
                      hover={selectedTheme.hover}
                      onClick={handleToday}
                    >
                      Today
                    </DateSelectBtn>
                  </Grid>
                  <Grid>
                    <DateSelectBtn
                      fontcolor={selectedTheme.fontColor}
                      bgcolor={selectedTheme.main}
                      hover={selectedTheme.hover}
                      onClick={handleCurrentWeek}
                    >
                      Current Week
                    </DateSelectBtn>
                  </Grid>
                  <Grid>
                    <DateSelectBtn
                      fontcolor={selectedTheme.fontColor}
                      bgcolor={selectedTheme.main}
                      hover={selectedTheme.hover}
                      onClick={handleCustom}
                    >
                      Custom
                    </DateSelectBtn>
                  </Grid>
                </Grid>
                <Grid item xs={7} pr={3}>
                  <Grid
                    sx={{
                      width: "100%",
                      height: "70px",
                      // display: "flex",
                      // justifyContent: "space-evenly",
                      alignItems: "center",
                      pt: 0.5,
                      pr: 1,
                      pl: 3,
                    }}
                  >
                    <Grid sx={{ width: "100%", height: "20px" }}>From :</Grid>
                    <Grid pt={1}>
                      {openDate ? (
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DatePicker
                            slotProps={{
                              layout: {
                                sx: {
                                  [`.${pickersLayoutClasses.contentWrapper}`]: {
                                    "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                      {
                                        fontSize: "1.1rem",
                                      },
                                    "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                      {
                                        fontSize: "1rem",
                                      },
                                    "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                      {
                                        fontSize: "1rem",
                                        fontWeight: "bold",
                                        color: `${selectedTheme.main}`,
                                      },
                                  },
                                },
                              },
                            }}
                            format="DD-MM-YYYY"
                            value={dayjs(fromDate)}
                            onChange={selectFrom}
                          />
                        </LocalizationProvider>
                      ) : (
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DatePicker
                            disabled
                            slotProps={{
                              layout: {
                                sx: {
                                  [`.${pickersLayoutClasses.contentWrapper}`]: {
                                    "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                      {
                                        fontSize: "1.1rem",
                                      },
                                    "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                      {
                                        fontSize: "1rem",
                                      },
                                    "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                      {
                                        fontSize: "1rem",
                                        fontWeight: "bold",
                                        color: `${selectedTheme.main}`,
                                      },
                                  },
                                },
                              },
                            }}
                            format="DD-MM-YYYY"
                            value={dayjs(fromDate)}
                            onChange={selectFrom}
                          />
                        </LocalizationProvider>
                      )}
                    </Grid>
                  </Grid>
                  <Grid
                    sx={{
                      width: "100%",
                      height: "70px",
                      // display: "flex",
                      // justifyContent: "space-evenly",
                      alignItems: "center",
                      pt: 3.5,
                      pr: 1,
                      pl: 3,
                    }}
                  >
                    <Grid sx={{ width: "100%", height: "20px" }}>To :</Grid>
                    <Grid pt={1}>
                      {openDate ? (
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DatePicker
                            slotProps={{
                              layout: {
                                sx: {
                                  [`.${pickersLayoutClasses.contentWrapper}`]: {
                                    "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                      {
                                        fontSize: "1.1rem",
                                      },
                                    "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                      {
                                        fontSize: "1rem",
                                      },
                                    "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                      {
                                        fontSize: "1rem",
                                        fontWeight: "bold",
                                        color: `${selectedTheme.main}`,
                                      },
                                  },
                                },
                              },
                            }}
                            format="DD-MM-YYYY"
                            value={dayjs(toDate)}
                            defaultValue={fromDate}
                            minDate={fromDate}
                            maxDate={maxDays}
                            onChange={selectTo}
                          />
                        </LocalizationProvider>
                      ) : (
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DatePicker
                            disabled
                            slotProps={{
                              layout: {
                                sx: {
                                  [`.${pickersLayoutClasses.contentWrapper}`]: {
                                    "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                      {
                                        fontSize: "1.1rem",
                                      },
                                    "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                      {
                                        fontSize: "1rem",
                                      },
                                    "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                      {
                                        fontSize: "1rem",
                                        fontWeight: "bold",
                                        color: `${selectedTheme.main}`,
                                      },
                                  },
                                },
                              },
                            }}
                            format="DD-MM-YYYY"
                            value={dayjs(toDate)}
                            defaultValue={fromDate}
                            minDate={fromDate}
                            maxDate={maxDays}
                            onChange={selectTo}
                          />
                        </LocalizationProvider>
                      )}
                    </Grid>
                  </Grid>
                </Grid>
                <Grid
                  sx={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    justifyContent: "space-evenly",
                    mt: 5,
                  }}
                >
                  <Button
                    onClick={handleClose}
                    sx={{
                      width: "150px",
                      height: "50px",
                      backgroundColor: selectedTheme.main,
                      color: selectedTheme.fontColor,
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={(e) => {
                      getDateWiseDetails(
                        dayjs(fromDate).format("YYYY-MM-DD") + " 00:00:00",
                        dayjs(toDate).format("YYYY-MM-DD") + " 23:59:59"
                      );
                    }}
                    sx={{
                      width: "150px",
                      height: "50px",
                      backgroundColor: selectedTheme.main,
                      color: selectedTheme.fontColor,
                    }}
                  >
                    {loading ? <CircularProgress /> : "Start"}
                  </Button>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Modal>
      </>

      <Grid container>
        {(who === "customer" ||
          who === "Customer" ||
          who === "dealer" ||
          who === "Dealer") && (
          <Customer_NavBar notification={false} item={item} whoNav={who} />
        )}
        {(who === "Oem" || who === "OEM" || who === "oem") && (
          <Oem_Navbar notification={false} item={item} whoNav={who} />
        )}
        <Grid
          sx={{
            width: "100%",

            maxHeight: 1800,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "space-between",
          }}
        >
          <Grid item xs={12}>
            <Grid container sx={{ p: 1 }}>
              <Grid item xs={12} md={12} lg={12}>
                <AssetInfo
                  webliveupdate={webliveupdate}
                  itemDetils={item}
                  navList={"Maps"}
                />
              </Grid>

              <Grid
                container
                item
                xs={12}
                direction="row"
                spacing={2}
                style={{ height: 950 }}
              >
                <Grid
                  item
                  xs={12}
                  md={8}
                  lg={8}
                  sx={{ mt: "1em", height: "100%" }}
                >
                  <Paper>
                    <div
                      style={{
                        position: "absolute",
                        top: "14em",
                        right: "46em",
                        zIndex: 1000, // Set a higher z-index to ensure it's above the map
                      }}
                    >
                      <Typography
                        style={{
                          fontSize: "1.5rem",
                          fontFamily: "Times New Roman",
                          color: "#001a33",
                          "&.MuiTypography-root ": {
                            fontFamily: "Times New Roman !important",
                          },
                        }}
                      >
                        {/* <span>Date : </span> */}
                        {currentDetailIndex < startdate.length && (
                          <span style={{ marginLeft: 20 }}>
                            {dayjs(startdate[currentDetailIndex].date).format(
                              "DD-MM-YYYY HH:mm:ss"
                            )}
                          </span>
                        )}
                        <br />
                        {/* <span style={{ marginLeft: 12 }}>Lat : </span>
                        {currentDetailIndex < startdate.length && (
                          <span style={{ marginLeft: 40 }}>
                            {startdate[currentDetailIndex].lat}
                          </span>
                        )}
                        <br />
                        <span style={{ marginLeft: 10 }}>Lng : </span>
                        {currentDetailIndex < startdate.length && (
                          <span style={{ marginLeft: 35 }}>
                            {startdate[currentDetailIndex].lng}
                          </span>
                        )} */}
                      </Typography>
                    </div>

                    <MapContainer
                      center={position}
                      zoom={desiredZoomLevel}
                      scrollWheelZoom={false}
                      style={{ width: "65.8%", height: "97%" }}
                      ref={mapRef}
                    >
                      <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      />

                      {startdate.length > 0 ? (
                        <>
                          <AnimatedPolyline
                            positions={startdate}
                            currentDetailIndex={currentDetailIndex}
                          />
                          <Marker
                            position={startingPoint}
                            icon={startMarkerIcon}
                          >
                            <Popup>Starting Point</Popup>
                          </Marker>

                          {endMarkerPosition && (
                            // Ending Marker if animation is complete
                            <Marker
                              position={endMarkerPosition}
                              icon={endMarkerIcon}
                            >
                              <Popup>End Point</Popup>
                            </Marker>
                          )}
                          {/* Only render the current position marker if animation is ongoing and end marker is not reached */}
                          {currentDetailIndex < startdate.length &&
                          !endMarkerPosition ? (
                            <Marker
                              icon={currentLocationMarker}
                              position={[
                                startdate[currentDetailIndex].lat,
                                startdate[currentDetailIndex].lng,
                              ]}
                            >
                              <Popup>Current Location</Popup>
                            </Marker>
                          ) : null}

                          <FitPolyline
                            positions={startdate}
                            desiredZoom={desiredZoomLevel}
                          />
                        </>
                      ) : (
                        // If startdate has no value, show the default location (india)
                        <Marker position={india}>
                          <Popup>Default Location</Popup>
                        </Marker>
                      )}
                    </MapContainer>
                  </Paper>
                </Grid>
                <Grid item xs={12} md={4} lg={4} sx={{ mt: "1em" }}>
                  <Paper
                    elevation={3}
                    style={{
                      justifyContent: "center",
                      alignItems: "center",
                      alignContent: "center",
                      height: 950,
                    }}
                  >
                    <Grid item xs={12} md={12} lg={12} sx={{ padding: 2 }}>
                      <Typography
                        style={{
                          textAlign: "center",
                          fontSize: "1.5rem",
                          fontFamily: "Times New Roman",
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                          padding: 2,
                        }}
                      >
                        To Generate Map
                      </Typography>
                    </Grid>

                    <Grid
                      item
                      xs={12}
                      md={12}
                      pr={2}
                      pl={2}
                      style={{
                        height: "100%",
                        minHeight: 275,
                        width: "100%",
                      }}
                    >
                      <Grid
                        xs={12}
                        style={{
                          width: "100%",
                          height: "70px",
                          display: "flex",
                          justifyContent: "space-around",
                          alignItems: "center",
                        }}
                      >
                        <Grid
                          sx={{
                            fontSize: "1.5rem",
                            fontFamily: "Times New Roman",
                            lineHeight: 1,
                          }}
                        >
                          {dayjs(fromDate).format("YYYY-MM-DD")}
                        </Grid>
                        <Grid
                          sx={{
                            fontSize: "1.5rem",
                            fontFamily: "Times New Roman",
                            lineHeight: 1,
                          }}
                        >
                          <Icon
                            icon="tdesign:swap"
                            color={selectedTheme.main}
                          />
                        </Grid>
                        <Grid
                          sx={{
                            fontSize: "1.5rem",
                            fontFamily: "Times New Roman",
                            lineHeight: 1,
                          }}
                        >
                          {dayjs(toDate).format("YYYY-MM-DD")}
                        </Grid>
                        <Grid>
                          <CalendarMonthIcon
                            onClick={handleCalenderOpen}
                            sx={{
                              width: "50px",
                              height: "50px",
                              color: selectedTheme.main,
                            }}
                          />
                        </Grid>
                      </Grid>
                      <Grid
                        xs={12}
                        style={{
                          width: "100%",
                          height: "90px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Grid display="flex" justifyContent="flex-start">
                          {animationRunning && !animationPaused ? (
                            <PauseCircleIcon
                              onClick={startAnimation}
                              style={{
                                color: selectedTheme.main,
                                width: "80px",
                                height: "60px",
                                paddingRight: 20,
                              }}
                            />
                          ) : (
                            <PlayCircleFilledIcon
                              onClick={(e) => {
                                getDateWiseDetails(
                                  dayjs(fromDate).format("YYYY-MM-DD") +
                                    " 00:00:00",
                                  dayjs(toDate).format("YYYY-MM-DD") +
                                    " 23:59:59"
                                );
                              }}
                              style={{
                                color: selectedTheme.main,
                                width: "80px",
                                height: "60px",
                                paddingRight: 20,
                              }}
                            />
                          )}
                        </Grid>
                        <Grid
                          style={{
                            width: "150px",
                          }}
                        >
                          <Button
                            style={{
                              width: "100%",
                              height: "40px",
                              backgroundColor: selectedTheme.main, // Assuming selectedTheme is defined
                              color: selectedTheme.fontColor,
                            }}
                            onClick={handleSpeedToggle}
                          >
                            Speed {speed === 3 ? "4X" : `${speed}X`}
                          </Button>
                        </Grid>
                        <Grid
                          style={{
                            width: "150px",
                          }}
                        >
                          <Button
                            onClick={handleReset}
                            style={{
                              width: "100%",
                              height: "40px",
                              backgroundColor: selectedTheme.main,
                              color: "black",
                              color: `${selectedTheme.fontColor}`,
                            }}
                          >
                            Reset
                          </Button>
                        </Grid>
                      </Grid>
                      <Grid
                        xs={12}
                        style={{
                          width: "100%",
                          height: "20px",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          paddingLeft: 20,
                          borderBottom: `3px solid ${selectedTheme.main}`,
                        }}
                      >
                        <Grid container mt={6}>
                          <Grid item>
                            <Snackbar
                              sx={{
                                width: 460,
                                position: "relative",
                                // Set position to relative
                              }}
                              open={snackbarOpen}
                              autoHideDuration={10000}
                              onClose={handleSnackbarClose}
                              anchorOrigin={{
                                vertical: "bottom",
                                horizontal: "right",
                              }}
                            >
                              <Alert
                                sx={{
                                  width: "100%",
                                  fontSize: "1rem",
                                  textTransform: "capitalize",
                                  textAlign: "center",
                                  backgroundColor: selectedTheme.light,
                                }}
                                severity="info"
                              >
                                {snackbarMessage}
                              </Alert>
                            </Snackbar>
                          </Grid>
                          {/* Other Grid items go here */}
                        </Grid>
                      </Grid>

                      <Grid
                        item
                        xs={12}
                        sx={{ padding: 0.5, mt: 2, height: 620 }}
                      >
                        <Paper sx={{ height: "100%" }}>
                          <TableContainer
                            sx={{ height: "100%", overflow: "auto" }}
                          >
                            <Table size="small" stickyHeader>
                              <TableHead>
                                <TableCell
                                  sx={{
                                    textAlign: "left",
                                    fontSize: "1.5rem",
                                    backgroundColor: `${selectedTheme.main}`,
                                    fontFamily: "Times New Roman",
                                    lineHeight: 1.5,
                                    color: `${selectedTheme.fontColor}`,
                                  }}
                                >
                                  Start
                                </TableCell>
                                <TableCell
                                  sx={{
                                    textAlign: "left",
                                    fontSize: "1.5rem",
                                    backgroundColor: `${selectedTheme.main}`,
                                    fontFamily: "Times New Roman",
                                    lineHeight: 1.5,
                                    color: `${selectedTheme.fontColor}`,
                                  }}
                                >
                                  End
                                </TableCell>
                                <TableCell
                                  sx={{
                                    textAlign: "left",
                                    fontSize: "1.5rem",
                                    backgroundColor: `${selectedTheme.main}`,
                                    fontFamily: "Times New Roman",
                                    lineHeight: 1.5,
                                    color: `${selectedTheme.fontColor}`,
                                  }}
                                >
                                  Run Hrs
                                </TableCell>
                                <TableCell
                                  sx={{
                                    textAlign: "left",
                                    fontSize: "1.5rem",
                                    backgroundColor: `${selectedTheme.main}`,
                                    fontFamily: "Times New Roman",
                                    lineHeight: 1.5,
                                  }}
                                ></TableCell>
                              </TableHead>
                              <TableBody>
                                {timewiseDetails &&
                                timewiseDetails.length > 0 ? (
                                  timewiseDetails.map((item, index) => {
                                    return (
                                      <TableRow key={index}>
                                        <TableCell
                                          sx={{
                                            textAlign: "left",
                                            fontSize: "1.2rem",
                                            borderBottom: `1px solid ${selectedTheme.main}`,
                                            fontFamily: "Times New Roman",
                                            lineHeight: 1.5,
                                          }}
                                        >
                                          {item.st_time}
                                        </TableCell>
                                        <TableCell
                                          sx={{
                                            textAlign: "left",
                                            fontSize: "1.2rem",
                                            borderBottom: `1px solid ${selectedTheme.main}`,
                                            fontFamily: "Times New Roman",
                                            lineHeight: 1.5,
                                          }}
                                        >
                                          {item.et_time}
                                        </TableCell>
                                        <TableCell
                                          sx={{
                                            textAlign: "center",
                                            fontSize: "1.2rem",
                                            borderBottom: `1px solid ${selectedTheme.main}`,
                                            fontFamily: "Times New Roman",
                                            lineHeight: 1.5,
                                          }}
                                        >
                                          {item.runhrs}
                                        </TableCell>
                                        <TableCell
                                          sx={{
                                            textAlign: "center",
                                            fontSize: "1.2rem",
                                            fontFamily: "Times New Roman",
                                            padding: 0,
                                            borderBottom: `1px solid ${selectedTheme.main}`,
                                          }}
                                        >
                                          <IconButton
                                            onClick={() => {
                                              getDateWiseDetails(
                                                item.st_time,
                                                item.et_time
                                              );
                                            }}
                                          >
                                            <PlayCircleFilledIcon
                                              style={{
                                                color: selectedTheme.main,
                                                "&:hover": selectedTheme.hover,
                                                width: "35px",
                                                height: "35px",
                                              }}
                                            />
                                          </IconButton>
                                        </TableCell>
                                      </TableRow>
                                    );
                                  })
                                ) : (
                                  <TableRow>
                                    <TableCell
                                      colSpan={4}
                                      sx={{
                                        textAlign: "center",
                                        fontSize: "1.5rem",
                                        fontFamily: "Times New Roman",
                                        padding: "16px",
                                        borderBottom: `1px solid ${selectedTheme.main}`,
                                        color: "red",
                                        letterSpacing: 1.5,
                                      }}
                                    >
                                      No Data Available
                                    </TableCell>
                                  </TableRow>
                                )}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        </Paper>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={12} sx={{ mt: 12 }}>
              <Footer />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

export default Maps;
