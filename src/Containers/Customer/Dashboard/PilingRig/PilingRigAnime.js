import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  Modal,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React, { useState, useEffect } from "react";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import Footer from "../../../../Components/Footer";
import pilingrigimage from "../../../../Images/Piling Rig_Machine.png";
import groundImage from "../../../../Images/Piling Rig_Soil.png";
import pilingrod from "../../../../Images/Piling Rig_Rod.png";
import pilingHollowImg from "../../../../Images/Piling Rig_Hole.png";
import chargeGray from "../../../../Images/Charging_Gray.png";
import chargeRed from "../../../../Images/Charging_Red.png";
import box from "../../../../Images/Box.png";
import box1 from "../../../../Images/Box_1.png";
import axios from "axios";
import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import { DateSelectBtn } from "../../../../Styles/Styles";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { pickersLayoutClasses } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import PauseCircleIcon from "@mui/icons-material/PauseCircle";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import Snackbar from "@mui/material/Snackbar";
import PilingRigMap from "../../../../Components/Customer/Dashboard/PilingRigMap";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PilingRigDash from "./PilingRigDash";
import { Icon } from "@iconify/react";
import DashboardMap from "../../../../Components/Customer/Dashboard/DashboardMap";
import { useLocation } from "react-router-dom";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";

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

const PilingRigAnime = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const make = useSelector((state) => state.defaultAsset.make);

  const who = useSelector((state) => state.defaultAsset.who);
  const selectedTheme = getStyle(make);
  const [selected, setSelected] = useState("Custom");
  const [selectedValue, setSelectedValue] = React.useState("today");
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [toggled, setToggled] = useState(false);
  const [openDate, setOpenDate] = useState(false);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [loading, setLoading] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const handleDashboardOpenButton = () => {
    setDashboardOpen(true);
  };
  const handleClose = () => setModalOpen(false);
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

  const [drillingDetails, setDrillingDetails] = useState([]);
  const [animationDrillingDetails, setAnimationDrillingDetails] = useState([]);
  const [marginTop, setMarginTop] = useState(10);
  const [marginTopRig, setMarginTopRig] = useState(10);
  const [open, setOpen] = useState(false);
  const [animationRunning, setAnimationRunning] = useState(false);
  const [currentDetailIndex, setCurrentDetailIndex] = useState(0);
  const [pilingTime, setPilingTime] = useState("");
  const [animationPaused, setAnimationPaused] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [webliveupdate, setWebliveUpdate] = useState("");

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const showSnackbar = (message, duration = 10000) => {
    setSnackbarMessage(message);
    setSnackbarOpen(true);

    setTimeout(() => {
      setSnackbarOpen(false);
    }, duration);
  };
  const animationRef = useRef();
  const latVal =
    drillingDetails &&
    drillingDetails.length > 0 &&
    drillingDetails[currentDetailIndex] &&
    drillingDetails[currentDetailIndex].lat !== undefined
      ? drillingDetails[currentDetailIndex].lat
      : "11.1271";
  const longVal =
    drillingDetails &&
    drillingDetails.length > 0 &&
    drillingDetails[currentDetailIndex] &&
    drillingDetails[currentDetailIndex].lng !== undefined
      ? drillingDetails[currentDetailIndex].lng
      : "78.6569";
  const url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_playback_screen`;

  useEffect(() => {
    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),

        make: item.mac_make,
      })
    );
    setWebliveUpdate(item.upd_on);
  }, [assignedCode, item]);

  useEffect(() => {
    if (animationDrillingDetails.length > 0) {
      startAnimation();
    }
  }, [animationDrillingDetails]);

  const getDateWisePilingDetails = async (std, etd) => {
    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),

        make: item.mac_make,
      })
    );
    const machCode = item.mac_code.toUpperCase();
    const assignedCode = item.prod_code.toUpperCase();
    setLoading(true);
    try {
      const params = {
        json_type: "p013_play",
        prod: assignedCode,
        mac: machCode,
        st_date: std,
        end_date: etd,
      };

      const response = await axios.post(url, JSON.stringify(params), {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      const jsonData = JSON.parse(response.data).data;
      setAnimationDrillingDetails(jsonData);
      setModalOpen(false);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const animateNext = (index) => {
    if (index < animationDrillingDetails.length && !animationPaused) {
      const item = animationDrillingDetails[index];
      const endingRigPoint = Number(item.cd) * 9.5;
      const endingPoint = Number(item.hd) * 9.5;
      setMarginTop(endingPoint);
      setMarginTopRig(endingRigPoint);

      if (index === animationDrillingDetails.length - 1) {
        setAnimationRunning(false);
        setMarginTop(10);
        setMarginTopRig(10);
        setOpen(false);
        showSnackbar("Playback completed", 10000);
      }

      animationRef.current = setTimeout(() => {
        setCurrentDetailIndex(index + 1);
      }, 500 / speed);
    }
  };
  useEffect(() => {
    if (animationPaused) {
      clearTimeout(animationRef.current);
      showSnackbar("Playback Paused", 10000);
    } else {
      animateNext(currentDetailIndex);
    }
  }, [animationPaused, currentDetailIndex, speed, snackbarMessage]);
  const startAnimation = () => {
    if (animationRunning) {
      setAnimationPaused(!animationPaused);
    } else {
      setAnimationRunning(true);
      setAnimationPaused(false);
      setDrillingDetails(animationDrillingDetails);
      animateNext(0);
      setOpen(true);
      showSnackbar("Playback started", 10000);
    }
  };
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
  const handleReset = () => {
    setAnimationPaused(true);
    setAnimationRunning(false);
    setSpeed(1);
    setMarginTop(10);
    setMarginTopRig(10);
    setOpen(false);
    setCurrentDetailIndex(0);
  };
  const getPilingTime = () => {
    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    const machCode = item.mac_code.toUpperCase();
    const assignedCode = item.prod_code.toUpperCase();

    const params = {
      json_type: "piling_data",
      prod: assignedCode,
      mac: machCode,
      st_date: dayjs(fromDate).format("YYYY-MM-DD"),
      end_date: dayjs(toDate).format("YYYY-MM-DD"),
    };
    axios
      .post(url, JSON.stringify(params), {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      })

      .then((res) => {
        const JsonData = JSON.parse(res.data).data;
        setPilingTime(JsonData);
        console.log(JsonData);
      });
  };
  useEffect(() => {
    getPilingTime();
  }, [fromDate, toDate]);

  useEffect(() => {
    if (item) {
      dispatch(
        setDefaultData({
          productCode: item.assign.toUpperCase(),
          assignedCode: item.prod_code.toUpperCase(),
          make: item.mac_make,
          updatedOn: item.upd_on,
          who: who,
        })
      );
    }
    setWebliveUpdate(item.upd_on);
  }, [item]);

  let componentToRender;
  switch (item && item.live_table) {
    case "E001":
      componentToRender = (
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
                        <Grid sx={{ width: "100%", height: "20px" }}>
                          From :
                        </Grid>
                        <Grid pt={1}>
                          {openDate ? (
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                              <DatePicker
                                slotProps={{
                                  layout: {
                                    sx: {
                                      [`.${pickersLayoutClasses.contentWrapper}`]:
                                        {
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
                                      [`.${pickersLayoutClasses.contentWrapper}`]:
                                        {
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
                                      [`.${pickersLayoutClasses.contentWrapper}`]:
                                        {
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
                                      [`.${pickersLayoutClasses.contentWrapper}`]:
                                        {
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
                          color: "black",
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={(e) => {
                          getDateWisePilingDetails(
                            dayjs(fromDate).format("YYYY-MM-DD") + " 00:00:00",
                            dayjs(toDate).format("YYYY-MM-DD") + " 23:59:59"
                          );
                        }}
                        sx={{
                          width: "150px",
                          height: "50px",
                          backgroundColor: selectedTheme.main,
                          color: "black",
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
          <Grid
            item
            container
            xs={12}
            style={{ minHeight: 950, backgroundColor: "#f2f2f2" }}
            spacing={2}
            pl={1.5}
          >
            <Grid item xs={12} md={7} style={{ minHeight: 950 }}>
              <Paper
                elevation={3}
                style={{
                  height: "100%",
                  minHeight: 950,
                  marginTop: 25,
                  borderRadius: "0.5rem",
                }}
              >
                <Grid item container xs={12} spacing={3}>
                  <Grid item xs={12} md={7}>
                    <Grid
                      container
                      item
                      xs={12}
                      style={{
                        display: "flex",
                        justifyContent: "start",
                        height: "100%",
                        maxHeight: 950,
                      }}
                    >
                      <img
                        src={groundImage}
                        alt="image"
                        style={{
                          width: "100%", // Updated
                          maxWidth: 820,
                          height: 500,
                          paddingLeft: "20px",
                          paddingRight: "20px",
                          paddingBottom: "20px",
                          position: "relative",
                          marginTop: "400px",
                        }}
                      />
                      <div
                        style={{
                          marginLeft: "208px",
                          position: "absolute",
                          marginTop: "35px",
                          height: `${marginTopRig}px`,
                          border: "1px solid black",
                        }}
                      ></div>
                      {open === true ? (
                        <img
                          src={pilingHollowImg}
                          style={{
                            marginLeft: "185px",
                            position: "absolute",
                            marginTop: "400px",
                            height: `${marginTop}px`,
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
                          marginTop: `${marginTopRig}px`,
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
                      {drillingDetails &&
                      drillingDetails.length > 0 &&
                      drillingDetails[currentDetailIndex] &&
                      parseInt(drillingDetails[currentDetailIndex].rpm) <
                        500 ? (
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
                      {drillingDetails &&
                      drillingDetails.length > 0 &&
                      drillingDetails[currentDetailIndex] &&
                      parseInt(drillingDetails[currentDetailIndex].rpm) >
                        500 ? (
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

                      <DashboardIcon
                        onClick={() => {
                          handleDashboardOpenButton();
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
                          maxWidth: "300px",
                          height: 50,
                          position: "relative",
                          padding: 5,
                          marginLeft: -350,
                          marginTop: 355,
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        <Typography
                          style={{
                            fontSize: "2rem",
                            fontFamily: "Times New Roman",
                            "&.MuiTypography-root ": {
                              fontfamily: "Times New Roman !important",
                            },
                          }}
                        >
                          {drillingDetails &&
                          drillingDetails.length > 0 &&
                          drillingDetails[currentDetailIndex] &&
                          drillingDetails[currentDetailIndex].d !== undefined
                            ? drillingDetails[currentDetailIndex].d
                            : "Date and Time"}
                        </Typography>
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
                          marginTop: 430,
                          backgroundColor: "rgb(255, 255, 255, 0.4)",
                          borderRadius: 10,
                        }}
                      >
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
                            {drillingDetails &&
                            drillingDetails.length > 0 &&
                            drillingDetails[currentDetailIndex] &&
                            drillingDetails[currentDetailIndex].hd !== undefined
                              ? drillingDetails[currentDetailIndex].hd + " m"
                              : "-"}
                          </Typography>
                        </Grid>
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
                            {drillingDetails &&
                            drillingDetails.length > 0 &&
                            drillingDetails[currentDetailIndex] &&
                            drillingDetails[currentDetailIndex].cd !== undefined
                              ? drillingDetails[currentDetailIndex].cd + " m"
                              : "-"}
                          </Typography>
                        </Grid>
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
                            {drillingDetails &&
                            drillingDetails.length > 0 &&
                            drillingDetails[currentDetailIndex] &&
                            drillingDetails[currentDetailIndex].sd !== undefined
                              ? drillingDetails[currentDetailIndex].sd + " m"
                              : "-"}
                          </Typography>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid item xs={12} md={5}>
                    <Grid
                      item
                      container
                      xs={12}
                      spacing={1}
                      flexDirection="column"
                    >
                      <Grid
                        item
                        xs={12}
                        md={12}
                        pr={2}
                        style={{
                          height: "100%",
                          minHeight: 275,
                          width: "100%",
                        }}
                      >
                        <TableContainer>
                          <Table size="small">
                            <TableHead>
                              <TableCell
                                sx={{
                                  textAlign: "center",
                                  fontSize: "2rem",
                                  fontWeight: "bold",
                                  borderBottom: `3px solid ${selectedTheme.main}`,
                                  fontFamily: "Times New Roman",
                                  lineHeight: 1,
                                }}
                              >
                                Playback
                              </TableCell>
                            </TableHead>
                          </Table>
                        </TableContainer>
                        <Grid
                          xs={12}
                          style={{
                            width: "100%",
                            height: "70px",
                            display: "flex",
                            justifyContent: "space-between",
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
                            <Icon icon="tdesign:swap" color="green" />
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
                                onClick={startAnimation}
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
                                backgroundColor: selectedTheme.main,
                                color: "black",
                              }}
                              onClick={handleSpeedToggle}
                            >
                              Speed {speed === 3 ? "4X" : speed + "X"}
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
                            height: "70px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            paddingLeft: 20,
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
                      </Grid>
                      <Grid
                        item
                        xs={12}
                        md={12}
                        mt={2}
                        pr={2}
                        style={{
                          height: "100%",
                          maxHeight: 675,
                          width: "100%",
                          // maxWidth: "600px",
                        }}
                      >
                        <TableContainer sx={{ pl: 2, pr: 2 }}>
                          <Table>
                            <TableHead>
                              <TableRow>
                                <TableCell
                                  colSpan={2}
                                  sx={{
                                    textAlign: "center",
                                    fontSize: "2rem",
                                    fontWeight: "bold",
                                    borderBottom: `3px solid ${selectedTheme.main}`,
                                    fontFamily: "Times New Roman",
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
                                  Power Head Mode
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
                                  {drillingDetails &&
                                  drillingDetails.length > 0 &&
                                  drillingDetails[currentDetailIndex] &&
                                  drillingDetails[currentDetailIndex].pm !==
                                    undefined
                                    ? drillingDetails[currentDetailIndex].pm
                                    : "-"}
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
                                  Power Head Torque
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
                                  {drillingDetails &&
                                  drillingDetails.length > 0 &&
                                  drillingDetails[currentDetailIndex] &&
                                  drillingDetails[currentDetailIndex].pt !==
                                    undefined
                                    ? drillingDetails[currentDetailIndex].pt
                                    : "-"}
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
                                  Power Head Speed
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
                                  {drillingDetails &&
                                  drillingDetails.length > 0 &&
                                  drillingDetails[currentDetailIndex] &&
                                  drillingDetails[currentDetailIndex].ps !==
                                    undefined
                                    ? drillingDetails[currentDetailIndex].ps
                                    : "-"}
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
                                  {drillingDetails &&
                                  drillingDetails.length > 0 &&
                                  drillingDetails[currentDetailIndex] &&
                                  drillingDetails[currentDetailIndex].x !==
                                    undefined
                                    ? drillingDetails[currentDetailIndex].x +
                                      " °"
                                    : "-"}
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
                                  {drillingDetails &&
                                  drillingDetails.length > 0 &&
                                  drillingDetails[currentDetailIndex] &&
                                  drillingDetails[currentDetailIndex].y !==
                                    undefined
                                    ? drillingDetails[currentDetailIndex].y +
                                      " °"
                                    : "-"}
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
                                  Rotation Angle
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
                                  {drillingDetails &&
                                  drillingDetails.length > 0 &&
                                  drillingDetails[currentDetailIndex] &&
                                  drillingDetails[currentDetailIndex].r !==
                                    undefined
                                    ? drillingDetails[currentDetailIndex].r +
                                      " °"
                                    : "-"}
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
                                  Main Pump 1 Pressure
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
                                  {drillingDetails &&
                                  drillingDetails.length > 0 &&
                                  drillingDetails[currentDetailIndex] &&
                                  drillingDetails[currentDetailIndex].p1 !==
                                    undefined
                                    ? drillingDetails[currentDetailIndex].p1 +
                                      " bar"
                                    : "-"}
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
                                  Main Pump 2 Pressure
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
                                  {drillingDetails &&
                                  drillingDetails.length > 0 &&
                                  drillingDetails[currentDetailIndex] &&
                                  drillingDetails[currentDetailIndex].p2 !==
                                    undefined
                                    ? drillingDetails[currentDetailIndex].p2 +
                                      " bar"
                                    : "-"}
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
                                  Auxilary Pump Pressure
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
                                  {drillingDetails &&
                                  drillingDetails.length > 0 &&
                                  drillingDetails[currentDetailIndex] &&
                                  drillingDetails[currentDetailIndex].ap !==
                                    undefined
                                    ? drillingDetails[currentDetailIndex].ap +
                                      " bar"
                                    : "-"}
                                </TableCell>
                              </TableRow>
                            </TableBody>
                          </Table>
                        </TableContainer>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>
            <Grid item xs={12} md={5} style={{ minHeight: 950 }} pr={1.5}>
              <Paper
                elevation={3}
                style={{
                  minHeight: 950,
                  paddingTop: 3,
                  borderRadius: "0.5rem",
                }}
              >
                <Grid item container xs={12} spacing={1} flexDirection="column">
                  <Grid
                    item
                    xs={12}
                    md={12}
                    style={{
                      height: "100%",
                      minHeight: 425,
                      width: "100%",
                    }}
                  >
                    <Grid item container xs={12}>
                      <Grid
                        item
                        xs={12}
                        md={12}
                        style={{
                          height: "100%",
                          minHeight: 475,
                          width: "100%",
                          maxWidth: "785px",
                        }}
                      >
                        <Grid xs={12} pl={2} pt={2}>
                          <DashboardMap
                            latVal={latVal}
                            longVal={longVal}
                            height={500}
                            width={780}
                          />
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    md={12}
                    mt={2}
                    pr={2}
                    style={{
                      height: "100%",
                      maxHeight: 525,
                      width: "100%",
                    }}
                  >
                    <TableContainer style={{ paddingLeft: 15, height: "100%" }}>
                      <Table stickyHeader>
                        <TableHead>
                          <TableRow>
                            <TableCell
                              colSpan={4}
                              sx={{
                                textAlign: "center",
                                fontSize: "2rem",
                                fontWeight: "bold",
                                borderBottom: "2px solid black",
                                fontFamily: "Times New Roman",
                                backgroundColor: selectedTheme.light,
                              }}
                            >
                              Piling Data
                            </TableCell>
                          </TableRow>
                        </TableHead>
                      </Table>
                    </TableContainer>
                    <TableContainer
                      sx={{ paddingLeft: 2, height: "100%", maxHeight: 400 }}
                    >
                      <Table stickyHeader>
                        <TableHead>
                          <TableRow>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                borderBottom: "2px solid black",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Start
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                borderBottom: "2px solid black",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              End
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                borderBottom: "2px solid black",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Distance
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                borderBottom: "2px solid black",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Play
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {pilingTime &&
                            pilingTime.map((row, index) => (
                              <TableRow key={index}>
                                <TableCell
                                  sx={{
                                    textAlign: "center",
                                    fontSize: "1rem",
                                    fontFamily: "Times New Roman",
                                    padding: 0,
                                  }}
                                >
                                  {row.st_date}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    textAlign: "center",
                                    fontSize: "1rem",
                                    fontFamily: "Times New Roman",
                                    padding: 0,
                                  }}
                                >
                                  {row.et_date}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    textAlign: "center",
                                    fontSize: "1rem",
                                    fontFamily: "Times New Roman",
                                    padding: 0,
                                  }}
                                >
                                  {row.dist}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    textAlign: "center",
                                    fontSize: "1rem",
                                    fontFamily: "Times New Roman",
                                    padding: 0,
                                  }}
                                >
                                  <IconButton
                                    onClick={() => {
                                      getDateWisePilingDetails(
                                        row.st_date,
                                        row.et_date
                                      );
                                    }}
                                  >
                                    <PlayCircleFilledIcon
                                      style={{
                                        color: selectedTheme.main,
                                        "&:hover": selectedTheme.hover,
                                        width: "40px",
                                        height: "40px",
                                      }}
                                    />
                                  </IconButton>
                                </TableCell>
                              </TableRow>
                            ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Grid>
                </Grid>
              </Paper>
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
      {dashboardOpen === true ? (
        <PilingRigDash />
      ) : (
        <Grid style={{ backgroundColor: "#f2f2f2" }}>
          {(who === "customer" || who === "Customer") && (
            <Customer_NavBar notification={true} whoNav={who} item={item} />
          )}
          {(who === "Oem" || who === "OEM" || who === "oem") && <Oem_Navbar />}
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

export default PilingRigAnime;
