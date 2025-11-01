import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import {
  Box,
  Button,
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
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Typography,
} from "@mui/material";
import Footer from "../../../../Components/Footer";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import AccessAlarmIcon from "@mui/icons-material/AccessAlarm";
import HistoryIcon from "@mui/icons-material/History";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import dayjs from "dayjs";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { BorderLinearProgress, DateSelectBtn } from "../../../../Styles/Styles";
import EChartsReact from "echarts-for-react";
import axios from "axios";
import RefreshIcon from "@mui/icons-material/Refresh";
import CircularProgress from "@mui/joy/CircularProgress";
import CloseIcon from "@mui/icons-material/Close";
import { iteratee } from "lodash";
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
const style1 = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 750,
  height: 400,
  bgcolor: "background.paper",
  borderRadius: "10px",
  boxShadow: 24,
};

const PilingRigAlarm = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);

  const make = useSelector((state) => state.defaultAsset.make);

  const who = useSelector((state) => state.defaultAsset.who);
  const selectedTheme = getStyle(make);
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [toggled, setToggled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openDate, setOpenDate] = useState(false);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [barModalOpen, setBarModalOpen] = useState(false);
  const [selected, setSelected] = useState("Custom");
  const [selectedValue, setSelectedValue] = React.useState("today");
  const [toggleMY, setToggleMY] = useState("year");
  const [from, setFrom] = useState(dayjs());
  const [to, setTo] = useState(null);
  const [dayWiseAlarmDetails, setDayWiseAlarmDetails] = useState([]);
  const [highlyIntimatedAlarm, setHighlyIntimatedAlarm] = useState([]);
  const [liveAlarmDetails, setLiveAlarmDetails] = useState([]);
  const [alarmHistory, setAlarmHistory] = useState([]);
  const [alarmBarTable, setAlarmBarTable] = useState([]);
  const [alarmId, setAlarmId] = useState([]);
  const [alarmCount, setAlarmCount] = useState([]);
  const [alarmDesc, setAlarmDesc] = useState([]);
  const [year, setYear] = useState(dayjs().startOf("year"));
  const [month, setMonth] = useState(dayjs().startOf("month"));
  const [day, setDay] = useState(dayjs().startOf("day"));
  const [modalLoading, setModalLoading] = useState(false);
  const [webliveupdate, setWebliveUpdate] = useState("");

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const currentYear = dayjs(year).startOf("year");
  const currentMonth = dayjs(month).startOf("month");
  const currentDay = dayjs(day).subtract(-1, "day");
  const toDateYear = dayjs(year).endOf("year").format("YYYY-MM-DD");
  const toDateMonth = dayjs(month).endOf("month").format("YYYY-MM-DD");
  const toDateDay = dayjs(day).endOf("day").format("YYYY-MM-DD");
  const handleClose = () => setModalOpen(false);
  const handleCalenderOpen = (id) => {
    setModalOpen(true);
  };

  const handleBarClose = () => setBarModalOpen(false);

  var date = new Date();
  var thisMonth = "" + date.getMonth();
  var thisDate = "" + date.getDate();
  var thisDay = "" + date.getDay();
  var thisYear = "" + date.getFullYear();
  const maxDays = dayjs(fromDate).subtract(-9, "day");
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

  const url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_alarms`;

  const getDayWiseAlarmDetails = () => {
    const machCode = item.mac_code.toUpperCase();
    const params = {
      json_type: "get_alarms_data",
      prod: assignedCode,
      mac: machCode,
      value: "custom",
      st_date: dayjs(fromDate).format("YYYY-MM-DD"),
      en_date: dayjs(toDate).format("YYYY-MM-DD"),
    };
    axios
      .post(url, params, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        const JsonData = JSON.parse(res.data).data;
        setDayWiseAlarmDetails(JsonData);
      })
      .catch((error) => {
        console.error("Error: ", error);
      });
  };

  useEffect(() => {
    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    setWebliveUpdate(item.upd_on);
    getDayWiseAlarmDetails();
  }, [assignedCode, item, fromDate, toDate]);

  const getLiveAlarmDetails = () => {
    const machCode = item.mac_code.toUpperCase();

    const params = {
      json_type: "get_alarms_data",
      prod: assignedCode,
      mac: machCode,
      value: "live",
    };
    setLoading(true);
    axios
      .post(url, params, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        const JsonData = JSON.parse(res.data).data;
        setLiveAlarmDetails(JsonData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error: ", error);
      });
  };

  useEffect(() => {
    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    setWebliveUpdate(item.upd_on);
    getLiveAlarmDetails();
  }, [assignedCode, item]);

  const getAlarmHistoryDetails = (start, end) => {
    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    const machCode = item.mac_code.toUpperCase();

    setAlarmCount([]);
    setAlarmDesc([]);
    setAlarmId([]);
    if (toggleMY === "date") {
      const params = {
        prod: assignedCode,
        mac: machCode,
        json_type: "get_alarms_data_graph",
        st_date: start,
        en_date: end,
      };
      axios
        .post(url, params, {
          headers: {
            "Content-Type": "application/text",
          },
        })
        .then((res) => {
          const JsonData = JSON.parse(res.data).data;
          console.log(JsonData);
          setAlarmHistory(JsonData);
          let chartYaxis = JsonData.map((item) => item.a_id);
          setAlarmId(chartYaxis);
          let chartXaxis = JsonData.map((item) => item.count);
          setAlarmCount(chartXaxis);
          let chartToolTip = JsonData.map((item) => item.a_desc);
          setAlarmDesc(chartToolTip);
        })
        .catch((error) => {
          console.error("Error: ", error);
        });
    } else if (toggleMY === "month") {
      const params = {
        prod: assignedCode,
        mac: machCode,
        json_type: "get_alarms_data_graph",
        st_date: start,
        en_date: end,
      };
      axios
        .post(url, params, {
          headers: {
            "Content-Type": "application/text",
          },
        })
        .then((res) => {
          const JsonData = JSON.parse(res.data).data;
          console.log(JsonData);
          setAlarmHistory(JsonData);
          let chartYaxis = JsonData.map((item) => item.a_id);
          setAlarmId(chartYaxis);
          let chartXaxis = JsonData.map((item) => item.count);
          setAlarmCount(chartXaxis);
          let chartToolTip = JsonData.map((item) => item.a_desc);
          setAlarmDesc(chartToolTip);
        })
        .catch((error) => {
          console.error("Error: ", error);
        });
    } else {
      const params = {
        prod: assignedCode,
        mac: machCode,
        json_type: "get_alarms_data_graph",
        st_date: start,
        en_date: end,
      };
      axios
        .post(url, params, {
          headers: {
            "Content-Type": "application/text",
          },
        })
        .then((res) => {
          const JsonData = JSON.parse(res.data).data;
          console.log(JsonData);
          setAlarmHistory(JsonData);
          let chartYaxis = JsonData.map((item) => item.a_id);
          setAlarmId(chartYaxis);
          let chartXaxis = JsonData.map((item) => item.count);
          setAlarmCount(chartXaxis);
          let chartToolTip = JsonData.map((item) => item.a_desc);
          setAlarmDesc(chartToolTip);
        })
        .catch((error) => {
          console.error("Error: ", error);
        });
    }
  };

  useEffect(() => {
    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    setWebliveUpdate(item.upd_on);
    if (toggleMY === "date") {
      getAlarmHistoryDetails(dayjs(day).format("YYYY-MM-DD"), toDateDay);
    } else if (toggleMY === "month") {
      getAlarmHistoryDetails(dayjs(month).format("YYYY-MM-DD"), toDateMonth);
    } else {
      getAlarmHistoryDetails(dayjs(year).format("YYYY-MM-DD"), toDateYear);
    }
  }, [day, toDateDay, month, toDateMonth, year, toDateYear]);
  const handleBarClick = (params) => {
    const machCode = item.mac_code.toUpperCase();

    // Access the data related to the clicked bar
    setBarModalOpen(true);

    const dataIndex = params.dataIndex;
    const clickedAlarmDesc = alarmDesc[dataIndex];
    const clickedAlarmCount = alarmCount[dataIndex];

    // Your custom logic with the clicked data
    // console.log(
    //   `Clicked Alarm ID: ${clickedAlarmDesc}, Count: ${clickedAlarmCount}`
    // );
    if (toggleMY === "date") {
      const params1 = {
        json_type: "get_graph_data",
        prod: assignedCode,
        mac: machCode,
        value: "day",
        a_name: clickedAlarmDesc,
      };
      setModalLoading(true);
      axios
        .post(url, params1, {
          headers: {
            "Content-Type": "application/text",
          },
        })
        .then((res) => {
          const JsonData = JSON.parse(res.data).data;
          console.log(JsonData);
          setAlarmBarTable(JsonData);
          setModalLoading(false);
        })
        .catch((error) => {
          console.error("Error: ", error);
        });
    } else if (toggleMY === "month") {
      const params1 = {
        json_type: "get_graph_data",
        prod: assignedCode,
        mac: machCode,
        value: "month",
        a_name: clickedAlarmDesc,
      };
      setModalLoading(true);
      axios
        .post(url, params1, {
          headers: {
            "Content-Type": "application/text",
          },
        })
        .then((res) => {
          const JsonData = JSON.parse(res.data).data;
          console.log(JsonData);
          setAlarmBarTable(JsonData);
          setModalLoading(false);
        })
        .catch((error) => {
          console.error("Error: ", error);
        });
    }
  };

  const getHighlyIntimatedAlarm = () => {
    const machCode = item.mac_code.toUpperCase();

    const params = {
      json_type: "get_high_alarms_data",
      prod: assignedCode,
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
        console.log(JsonData);
        setHighlyIntimatedAlarm(JsonData);
      })
      .catch((error) => {
        console.error("Error: ", error);
      });
  };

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

  const handleOptions = {
    toolbox: {
      itemSize: 20,
      right: 0,
      feature: {
        magicType: {
          show: true,
          type: ["line", "bar"],
          option: {
            line: {
              smooth: true,
              areaStyle: {},
            },
            bar: {},
          },
        },
        saveAsImage: { show: true },
      },
    },
    grid: {
      left: "4%",
      right: "4%",
      bottom: "10%",
      containLabel: true,
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
      formatter: function (params) {
        // Assuming your API response includes additional information for each data point
        let dataIndex = params[0].dataIndex;
        let alarmDescValue = alarmDesc[dataIndex]; // Accessing corresponding alarmId
        let alarmCountValue = alarmCount[dataIndex]; // Accessing corresponding alarmCount

        // Customize the tooltip content based on your API data
        let tooltipContent = `Alarm: ${alarmDescValue}<br/>Count: ${alarmCountValue}`;
        return tooltipContent;
      },
    },
    yAxis: {
      // Switched to yAxis
      show: true,
      type: "category", // Changed to category
      data: alarmId,
      inverse: true,
      name: "AlarmId",
      nameLocation: "middle",
      nameGap: 60,
      nameTextStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.2rem",
        color: "#000",
      },
      axisLabel: {
        fontFamily: "Times New Roman",
        fontSize: "1.0rem",
        color: "#000",
        interval: 0,
      },
      axisTick: {
        show: true,
        alignWithLabel: true,
      },
    },
    xAxis: {
      // Switched to xAxis
      type: "value",
      name: "No.of Times",
      nameLocation: "middle",
      nameGap: 50,
      nameTextStyle: {
        fontSize: 20,
        color: "black",
        fontFamily: "Times New Roman",
      },
      axisLabel: {
        fontSize: 20,
        color: "black",
        fontFamily: "Times New Roman",
      },
    },
    series: [
      {
        data: alarmCount,
        type: "bar", // Changed to horizontalBar
        barWidth: "40%",
      },
    ],
  };

  let componentToRender;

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
                      color: "black",
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    sx={{
                      width: "150px",
                      height: "50px",
                      backgroundColor: selectedTheme.main,
                      color: "black",
                    }}
                    onClick={handleClose}
                  >
                    Ok
                  </Button>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Modal>
      </>
      <>
        <Modal open={barModalOpen} onClose={handleBarClose}>
          <Box sx={style1}>
            <Grid
              item
              xs={12}
              sx={{
                width: "100%",
                height: "12%",
                backgroundColor: selectedTheme.main,
                display: "flex",
              }}
            >
              <Grid
                item
                xs={7}
                sx={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  justifyContent: "right",
                  alignItems: "center",
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  fontFamily: "Times New Roman",
                }}
              >
                Alarm History
              </Grid>
              <Grid
                item
                xs={5}
                sx={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  justifyContent: "right",
                  alignItems: "center",
                }}
              >
                <CloseIcon onClick={handleBarClose} />
              </Grid>
            </Grid>
            {modalLoading === true ? (
              <Grid
                item
                xs={12}
                sx={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: "1.5rem",
                  fontFamily: "Times New Roman",
                  fontWeight: "bold",
                }}
              >
                <CircularProgress
                  color="neutral"
                  thickness={5}
                  value={66}
                  variant="plain"
                  sx={{ "--CircularProgress-size": "100px", opacity: 0.6 }}
                >
                  Loading
                </CircularProgress>
              </Grid>
            ) : (
              <TableContainer sx={{ padding: 2, maxHeight: 310 }}>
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
                          p: 1.5,
                        }}
                      >
                        Alarm Description
                      </TableCell>
                      <TableCell
                        sx={{
                          textAlign: "center",
                          fontSize: "1.5rem",
                          fontWeight: "bold",
                          fontFamily: "Times New Roman",
                          backgroundColor: selectedTheme.main,
                          p: 1.5,
                        }}
                      >
                        Alarm Time
                      </TableCell>
                      <TableCell
                        sx={{
                          textAlign: "center",
                          fontSize: "1.5rem",
                          fontWeight: "bold",
                          fontFamily: "Times New Roman",
                          backgroundColor: selectedTheme.main,
                          p: 1.5,
                        }}
                      >
                        Acknowledgement Time
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {alarmBarTable &&
                      alarmBarTable.map((row, index) => (
                        <TableRow>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                              position: "sticky",
                              top: 0,
                              zIndex: 1,
                            }}
                          >
                            {row.a_name}
                          </TableCell>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                              position: "sticky",
                              top: 0,
                              zIndex: 1,
                            }}
                          >
                            {row.time}
                          </TableCell>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                              position: "sticky",
                              top: 0,
                              zIndex: 1,
                            }}
                          >
                            {row.ackTime}
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Box>
        </Modal>
      </>
      {loading === true ? (
        <Grid
          sx={{
            width: "100%",
            minHeight: 950,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <CircularProgress
            color="neutral"
            thickness={5}
            value={66}
            variant="plain"
            sx={{ "--CircularProgress-size": "100px", opacity: 0.6 }}
          >
            Loading
          </CircularProgress>
        </Grid>
      ) : (
        <Grid container gap={2.5}>
          <Grid item container xs={12} style={{ minHeight: 950 }} spacing={2}>
            <Grid item xs={12} md={5} style={{ minHeight: 950 }}>
              <Paper
                elevation={3}
                style={{
                  height: "100%",
                  minHeight: 950,
                  borderRadius: "0.5rem",
                }}
              >
                <Grid
                  item
                  xs={12}
                  style={{ height: "100%", maxHeight: 150, padding: 10 }}
                >
                  <Paper
                    elevation={4}
                    style={{
                      height: "100%",
                      maxHeight: 150,
                      borderRadius: "0.5rem",
                    }}
                  >
                    <Grid
                      item
                      xs={12}
                      sx={{
                        height: "100%",
                        maxHeight: 150,
                        display: "flex",
                      }}
                    >
                      <Grid
                        item
                        xs={12}
                        md={4}
                        sx={{
                          borderRight: `3px solid ${selectedTheme.main}`,
                        }}
                      >
                        <Grid
                          sx={{
                            display: "flex",
                            justifyContent: "left",
                            alignItems: "center",
                            pl: 2,
                          }}
                        >
                          <Grid
                            sx={{
                              fontSize: "1.5rem",
                              fontFamily: "Times new Roman",
                              fontWeight: "bold",
                            }}
                          >
                            Day
                          </Grid>
                        </Grid>
                        <Grid
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            fontSize: "2.5rem",
                            fontFamily: "Times new Roman",
                            fontWeight: "bold",
                            mt: 1,
                            cursor: "pointer",
                          }}
                        >
                          <Tooltip
                            title={
                              <Typography
                                sx={{
                                  fontSize: "1rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {highlyIntimatedAlarm.length > 0
                                  ? highlyIntimatedAlarm[0].a_name
                                  : "No Alarm"}
                              </Typography>
                            }
                          >
                            {highlyIntimatedAlarm.length > 0
                              ? highlyIntimatedAlarm[0].count
                              : "0"}
                          </Tooltip>
                        </Grid>
                        <Grid
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            cursor: "pointer",
                          }}
                        >
                          <Tooltip
                            title={
                              <Typography
                                sx={{
                                  fontSize: "1rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {highlyIntimatedAlarm.length > 0
                                  ? highlyIntimatedAlarm[0].a_name
                                  : "No Alarm"}
                              </Typography>
                            }
                          >
                            {highlyIntimatedAlarm.length > 0
                              ? highlyIntimatedAlarm[0].a_id
                              : "0"}
                          </Tooltip>
                        </Grid>
                      </Grid>
                      <Grid
                        item
                        xs={12}
                        md={4}
                        sx={{
                          borderRight: `3px solid ${selectedTheme.main}`,
                        }}
                      >
                        <Grid
                          sx={{
                            display: "flex",
                            justifyContent: "left",
                            alignItems: "center",
                            pl: 2,
                          }}
                        >
                          <Grid
                            sx={{
                              fontSize: "1.5rem",
                              fontFamily: "Times new Roman",
                              fontWeight: "bold",
                            }}
                          >
                            Week
                          </Grid>
                        </Grid>
                        <Grid
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            fontSize: "2.5rem",
                            fontFamily: "Times new Roman",
                            fontWeight: "bold",
                            mt: 1,
                            cursor: "pointer",
                          }}
                        >
                          <Tooltip
                            title={
                              <Typography
                                sx={{
                                  fontSize: "1rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {highlyIntimatedAlarm.length > 0
                                  ? highlyIntimatedAlarm[1].a_name
                                  : "No Alarm"}
                              </Typography>
                            }
                          >
                            {highlyIntimatedAlarm.length > 0
                              ? highlyIntimatedAlarm[1].count
                              : "0"}
                          </Tooltip>
                        </Grid>
                        <Grid
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            cursor: "pointer",
                          }}
                        >
                          <Tooltip
                            title={
                              <Typography
                                sx={{
                                  fontSize: "1rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {highlyIntimatedAlarm.length > 0
                                  ? highlyIntimatedAlarm[1].a_name
                                  : "No Alarm"}
                              </Typography>
                            }
                          >
                            {highlyIntimatedAlarm.length > 0
                              ? highlyIntimatedAlarm[1].a_id
                              : "0"}
                          </Tooltip>
                        </Grid>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Grid
                          sx={{
                            display: "flex",
                            justifyContent: "left",
                            alignItems: "center",
                            pl: 2,
                          }}
                        >
                          <Grid
                            sx={{
                              fontSize: "1.5rem",
                              fontFamily: "Times new Roman",
                              fontWeight: "bold",
                            }}
                          >
                            Month
                          </Grid>
                        </Grid>
                        <Grid
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            fontSize: "2.5rem",
                            fontFamily: "Times new Roman",
                            fontWeight: "bold",
                            mt: 1,
                            cursor: "pointer",
                          }}
                        >
                          <Tooltip
                            title={
                              <Typography
                                sx={{
                                  fontSize: "1rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {highlyIntimatedAlarm.length > 0
                                  ? highlyIntimatedAlarm[2].a_name
                                  : "No Alarm"}
                              </Typography>
                            }
                          >
                            {highlyIntimatedAlarm.length > 0
                              ? highlyIntimatedAlarm[2].count
                              : "0"}
                          </Tooltip>
                        </Grid>
                        <Grid
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            cursor: "pointer",
                          }}
                        >
                          <Tooltip
                            title={
                              <Typography
                                sx={{
                                  fontSize: "1rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {highlyIntimatedAlarm.length > 0
                                  ? highlyIntimatedAlarm[2].a_name
                                  : "No Alarm"}
                              </Typography>
                            }
                          >
                            {highlyIntimatedAlarm.length > 0
                              ? highlyIntimatedAlarm[2].a_id
                              : "0"}
                          </Tooltip>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>
                <Grid
                  item
                  xs={12}
                  style={{ height: "100%", maxHeight: 800, padding: 10 }}
                >
                  <Paper
                    elevation={4}
                    style={{
                      height: "100%",
                      maxHeight: 780,
                      borderRadius: "0.5rem",
                    }}
                  >
                    <Grid
                      item
                      xs={12}
                      sx={{
                        height: "100%",
                        maxHeight: 60,
                      }}
                    >
                      <TableContainer>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell
                                width="35%"
                                sx={{
                                  textAlign: "left",
                                  fontSize: "1.5rem",
                                  fontWeight: "bold",
                                  fontFamily: "Times New Roman",
                                  borderBottom: `3px solid ${selectedTheme.main}`,
                                  p: 1,
                                }}
                              >
                                Graph Analytics
                              </TableCell>
                              <TableCell
                                width="18%"
                                sx={{
                                  textAlign: "right",
                                  fontSize: "1.5rem",
                                  fontWeight: "bold",
                                  fontFamily: "Times New Roman",
                                  borderBottom: `3px solid ${selectedTheme.main}`,
                                  p: 1,
                                }}
                              >
                                <ToggleButtonGroup
                                  color="primary"
                                  value={toggleMY}
                                  onChange={(event) =>
                                    setToggleMY(event.target.value)
                                  }
                                  exclusive={true}
                                  sx={{
                                    height: 35,
                                    "& .MuiToggleButton-root": {
                                      //backgroundColor: "#f8e5a0",
                                      border: `1px solid white`,
                                      fontFamily: "Times New Roman",
                                      color: "black",
                                      fontSize: "1.2rem",

                                      "&:not(:first-of-type)": {
                                        borderLeft: `1px solid white`,
                                      },
                                      //   "&:hover": {
                                      //     backgroundColor: "#f5d870",
                                      //   },
                                    },
                                    "& .Mui-selected ": {
                                      //backgroundColor: "#edbd10",
                                      color: `white !important`,
                                      fontFamily: "Times New Roman",
                                      fontSize: "1.2rem !important",
                                    },
                                  }}
                                >
                                  <ToggleButton
                                    style={{
                                      backgroundColor:
                                        toggleMY === "date"
                                          ? selectedTheme.main
                                          : selectedTheme.light,
                                      color:
                                        toggleMY === "date" ? "black" : "black",
                                    }}
                                    value="date"
                                    onClick={() => {
                                      getAlarmHistoryDetails(
                                        dayjs(day).format("YYYY-MM-DD"),
                                        toDateDay
                                      );
                                    }}
                                  >
                                    Date
                                  </ToggleButton>
                                  <ToggleButton
                                    style={{
                                      backgroundColor:
                                        toggleMY === "month"
                                          ? selectedTheme.main
                                          : selectedTheme.light,
                                      color:
                                        toggleMY === "month"
                                          ? "black"
                                          : "black",
                                    }}
                                    value="month"
                                    onClick={() => {
                                      getAlarmHistoryDetails(
                                        dayjs(month).format("YYYY-MM-DD"),
                                        toDateMonth
                                      );
                                    }}
                                  >
                                    Month
                                  </ToggleButton>
                                  <ToggleButton
                                    style={{
                                      backgroundColor:
                                        toggleMY === "year"
                                          ? selectedTheme.main
                                          : selectedTheme.light,
                                      color:
                                        toggleMY === "year" ? "black" : "black",
                                    }}
                                    value="year"
                                    onClick={() => {
                                      getAlarmHistoryDetails(
                                        dayjs(year).format("YYYY-MM-DD"),
                                        toDateYear
                                      );
                                    }}
                                  >
                                    Year
                                  </ToggleButton>
                                </ToggleButtonGroup>
                              </TableCell>
                              <TableCell
                                width="25%"
                                sx={{
                                  textAlign: "right",
                                  fontSize: "1.5rem",
                                  fontWeight: "bold",
                                  fontFamily: "Times New Roman",
                                  borderBottom: `3px solid ${selectedTheme.main}`,
                                  p: 1,
                                }}
                              >
                                {toggleMY === "year" && (
                                  <LocalizationProvider
                                    dateAdapter={AdapterDayjs}
                                  >
                                    <DatePicker
                                      sx={{
                                        "& .MuiOutlinedInput-root": {
                                          height: 36,
                                          width: "100%",
                                        },
                                      }}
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
                                      format="YYYY"
                                      openTo="year"
                                      views={["year"]}
                                      value={dayjs(currentYear)}
                                      onChange={setYear}
                                    />
                                  </LocalizationProvider>
                                )}
                                {toggleMY === "month" && (
                                  <LocalizationProvider
                                    dateAdapter={AdapterDayjs}
                                  >
                                    <DatePicker
                                      sx={{
                                        "& .MuiOutlinedInput-root": {
                                          height: 36,
                                          width: "100%",
                                        },
                                      }}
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
                                      format="YYYY/MM/DD"
                                      openTo="month"
                                      views={["month", "year"]}
                                      value={dayjs(currentMonth)}
                                      onChange={setMonth}
                                    />
                                  </LocalizationProvider>
                                )}
                                {toggleMY === "date" && (
                                  <LocalizationProvider
                                    dateAdapter={AdapterDayjs}
                                  >
                                    <DatePicker
                                      sx={{
                                        "& .MuiOutlinedInput-root": {
                                          height: 36,
                                          width: "100%",
                                        },
                                      }}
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
                                      format="YYYY/MM/DD"
                                      openTo="day"
                                      views={["day"]}
                                      value={dayjs(currentDay)}
                                      onChange={setDay}
                                    />
                                  </LocalizationProvider>
                                )}
                              </TableCell>
                            </TableRow>
                          </TableHead>
                        </Table>
                      </TableContainer>
                    </Grid>
                    <Grid
                      item
                      xs={12}
                      sx={{
                        height: "100%",
                        maxHeight: 700,
                      }}
                    >
                      <EChartsReact
                        onEvents={{
                          click:
                            toggleMY === "date" || toggleMY === "month"
                              ? handleBarClick
                              : "",
                        }}
                        option={handleOptions}
                        style={{ width: "100%", height: "100%" }}
                      />
                    </Grid>
                  </Paper>
                </Grid>
              </Paper>
            </Grid>
            <Grid item xs={12} md={7} style={{ minHeight: 950 }}>
              <Paper
                elevation={3}
                style={{
                  height: "100%",
                  minHeight: 450,
                  borderRadius: "0.5rem",
                }}
              >
                <Grid item xs={12} style={{ maxHeight: 300, padding: 10 }}>
                  <Paper
                    elevation={3}
                    style={{
                      // height: "100%",
                      height: 300,
                      borderRadius: "0.5rem",
                    }}
                  >
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell
                              width="58%"
                              sx={{
                                textAlign: "right",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                borderBottom: `3px solid ${selectedTheme.main}`,
                                p: 1,
                              }}
                            >
                              Live Alarms
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "left",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                borderBottom: `3px solid ${selectedTheme.main}`,
                                p: 1,
                              }}
                            >
                              <AccessAlarmIcon sx={{ mt: 1 }} />
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "right",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                borderBottom: `3px solid ${selectedTheme.main}`,
                                p: 0,
                              }}
                            >
                              <Tooltip title="Refresh">
                                <RefreshIcon
                                  sx={{
                                    mt: 1,
                                    mr: 2,
                                    width: 40,
                                    height: 40,
                                    color: selectedTheme.main,
                                    cursor: "pointer",
                                  }}
                                  onClick={getLiveAlarmDetails}
                                />
                              </Tooltip>
                            </TableCell>
                          </TableRow>
                        </TableHead>
                      </Table>
                    </TableContainer>
                    <TableContainer sx={{ padding: 2, maxHeight: 240 }}>
                      <Table stickyHeader>
                        <TableHead>
                          <TableRow>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                backgroundColor: selectedTheme.main,
                                borderRight: "3px solid white",
                              }}
                            >
                              Alarm Description
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                backgroundColor: selectedTheme.main,
                                borderRight: "3px solid white",
                              }}
                            >
                              Criticality
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                backgroundColor: selectedTheme.main,
                              }}
                            >
                              Alarm Time
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        {liveAlarmDetails.length > 0 ? (
                          <TableBody>
                            {liveAlarmDetails &&
                              liveAlarmDetails.map((row, index) => (
                                <TableRow key={index}>
                                  <TableCell
                                    sx={{
                                      textAlign: "center",
                                      fontSize: "1.2rem",
                                      borderBottom: "1px solid black",
                                      fontFamily: "Times New Roman",
                                      padding: 1,
                                      position: "sticky",
                                      top: 0,
                                      zIndex: 1,
                                    }}
                                  >
                                    {row.a_desc}
                                  </TableCell>
                                  <TableCell
                                    sx={{
                                      textAlign: "center",
                                      fontSize: "1.2rem",
                                      borderBottom: "1px solid black",
                                      fontFamily: "Times New Roman",
                                      padding: 1,
                                      position: "sticky",
                                      top: 0,
                                      zIndex: 1,
                                    }}
                                  >
                                    {row.criticality}
                                  </TableCell>
                                  <TableCell
                                    sx={{
                                      textAlign: "center",
                                      fontSize: "1.2rem",
                                      borderBottom: "1px solid black",
                                      fontFamily: "Times New Roman",
                                      padding: 1,
                                      position: "sticky",
                                      top: 0,
                                      zIndex: 1,
                                    }}
                                  >
                                    {row.a_time}
                                  </TableCell>
                                </TableRow>
                              ))}
                          </TableBody>
                        ) : (
                          <TableBody>
                            <TableRow>
                              <TableCell
                                colSpan={3}
                                sx={{
                                  textAlign: "center",
                                  fontSize: "1.5rem",
                                  fontWeight: "bold",
                                  borderBottom: "1px solid black",
                                  fontFamily: "Times New Roman",
                                  padding: 7,
                                }}
                              >
                                NO Alarms intimates Now
                              </TableCell>
                            </TableRow>
                          </TableBody>
                        )}
                      </Table>
                    </TableContainer>
                  </Paper>
                </Grid>
                <Grid
                  item
                  xs={12}
                  style={{ maxHeight: 300, padding: 10, marginTop: 15 }}
                >
                  <Paper
                    elevation={3}
                    style={{
                      // height: "100%",
                      height: 300,
                      borderRadius: "0.5rem",
                    }}
                  >
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell
                              width="58%"
                              sx={{
                                textAlign: "right",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                borderBottom: `3px solid ${selectedTheme.main}`,
                                p: 1,
                              }}
                            >
                              Alarms History
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "left",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                borderBottom: `3px solid ${selectedTheme.main}`,
                                p: 1,
                              }}
                            >
                              <HistoryIcon sx={{ mt: 1 }} />
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "right",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                borderBottom: `3px solid ${selectedTheme.main}`,
                                p: 0,
                              }}
                            >
                              <Tooltip title="View Calender">
                                <CalendarMonthIcon
                                  sx={{
                                    mt: 1,
                                    mr: 2,
                                    width: 40,
                                    height: 40,
                                    color: selectedTheme.main,
                                    cursor: "pointer",
                                  }}
                                  onClick={handleCalenderOpen}
                                />
                              </Tooltip>
                            </TableCell>
                          </TableRow>
                        </TableHead>
                      </Table>
                    </TableContainer>
                    <TableContainer sx={{ padding: 2, maxHeight: 240 }}>
                      <Table stickyHeader>
                        <TableHead>
                          <TableRow>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                backgroundColor: selectedTheme.main,
                                borderRight: "3px solid white",
                              }}
                            >
                              Alarm Description
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                backgroundColor: selectedTheme.main,
                                borderRight: "3px solid white",
                              }}
                            >
                              Criticality
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                backgroundColor: selectedTheme.main,
                                borderRight: "3px solid white",
                              }}
                            >
                              Alarm Time
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                backgroundColor: selectedTheme.main,
                              }}
                            >
                              Acknowledgement Time
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {dayWiseAlarmDetails &&
                            dayWiseAlarmDetails.map((row, index) => (
                              <TableRow>
                                <TableCell
                                  sx={{
                                    textAlign: "center",
                                    fontSize: "1.2rem",
                                    borderBottom: "1px solid black",
                                    fontFamily: "Times New Roman",
                                    padding: 1,
                                    position: "sticky",
                                    top: 0,
                                    zIndex: 1,
                                  }}
                                >
                                  {row.a_desc}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    textAlign: "center",
                                    fontSize: "1.2rem",
                                    borderBottom: "1px solid black",
                                    fontFamily: "Times New Roman",
                                    padding: 1,
                                    position: "sticky",
                                    top: 0,
                                    zIndex: 1,
                                  }}
                                >
                                  {row.criticality}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    textAlign: "center",
                                    fontSize: "1.2rem",
                                    borderBottom: "1px solid black",
                                    fontFamily: "Times New Roman",
                                    padding: 1,
                                    position: "sticky",
                                    top: 0,
                                    zIndex: 1,
                                  }}
                                >
                                  {row.a_time}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    textAlign: "center",
                                    fontSize: "1.2rem",
                                    borderBottom: "1px solid black",
                                    fontFamily: "Times New Roman",
                                    padding: 1,
                                    position: "sticky",
                                    top: 0,
                                    zIndex: 1,
                                  }}
                                >
                                  {row.ack_time}
                                </TableCell>
                              </TableRow>
                            ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Paper>
                </Grid>
                <Grid
                  item
                  xs={12}
                  style={{ maxHeight: 300, padding: 10, marginTop: 15 }}
                >
                  <Paper
                    elevation={3}
                    style={{
                      // height: "100%",
                      height: 300,
                      borderRadius: "0.5rem",
                    }}
                  >
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell
                              width="60%"
                              sx={{
                                textAlign: "right",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                borderBottom: `3px solid ${selectedTheme.main}`,
                                p: 1,
                              }}
                            >
                              Total No.of Alarms
                            </TableCell>
                            <TableCell
                              width="20%"
                              sx={{
                                textAlign: "right",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                borderBottom: `3px solid ${selectedTheme.main}`,
                                p: 1,
                              }}
                            >
                              <ToggleButtonGroup
                                color="primary"
                                value={toggleMY}
                                onChange={(event) =>
                                  setToggleMY(event.target.value)
                                }
                                exclusive={true}
                                sx={{
                                  height: 35,
                                  "& .MuiToggleButton-root": {
                                    //backgroundColor: "#f8e5a0",
                                    border: `1px solid white`,
                                    fontFamily: "Times New Roman",
                                    color: "black",
                                    fontSize: "1.2rem",

                                    "&:not(:first-of-type)": {
                                      borderLeft: `1px solid white`,
                                    },
                                    //   "&:hover": {
                                    //     backgroundColor: "#f5d870",
                                    //   },
                                  },
                                  "& .Mui-selected ": {
                                    //backgroundColor: "#edbd10",
                                    color: `white !important`,
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.2rem !important",
                                  },
                                }}
                              >
                                <ToggleButton
                                  style={{
                                    backgroundColor:
                                      toggleMY === "date"
                                        ? selectedTheme.main
                                        : selectedTheme.light,
                                    color:
                                      toggleMY === "date" ? "black" : "black",
                                  }}
                                  value="date"
                                  onClick={() => {
                                    getAlarmHistoryDetails(
                                      dayjs(day).format("YYYY-MM-DD"),
                                      toDateDay
                                    );
                                  }}
                                >
                                  Date
                                </ToggleButton>
                                <ToggleButton
                                  style={{
                                    backgroundColor:
                                      toggleMY === "month"
                                        ? selectedTheme.main
                                        : selectedTheme.light,
                                    color:
                                      toggleMY === "month" ? "black" : "black",
                                  }}
                                  value="month"
                                  onClick={() => {
                                    getAlarmHistoryDetails(
                                      dayjs(month).format("YYYY-MM-DD"),
                                      toDateMonth
                                    );
                                  }}
                                >
                                  Month
                                </ToggleButton>
                                <ToggleButton
                                  style={{
                                    backgroundColor:
                                      toggleMY === "year"
                                        ? selectedTheme.main
                                        : selectedTheme.light,
                                    color:
                                      toggleMY === "year" ? "black" : "black",
                                  }}
                                  value="year"
                                  onClick={() => {
                                    getAlarmHistoryDetails(
                                      dayjs(year).format("YYYY-MM-DD"),
                                      toDateYear
                                    );
                                  }}
                                >
                                  Year
                                </ToggleButton>
                              </ToggleButtonGroup>
                            </TableCell>
                            <TableCell
                              width="20%"
                              sx={{
                                textAlign: "right",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                borderBottom: `3px solid ${selectedTheme.main}`,
                                p: 1,
                              }}
                            >
                              {toggleMY === "year" && (
                                <LocalizationProvider
                                  dateAdapter={AdapterDayjs}
                                >
                                  <DatePicker
                                    sx={{
                                      "& .MuiOutlinedInput-root": {
                                        height: 36,
                                        width: "100%",
                                      },
                                    }}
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
                                    format="YYYY"
                                    openTo="year"
                                    views={["year"]}
                                    value={dayjs(currentYear)}
                                    onChange={setYear}
                                  />
                                </LocalizationProvider>
                              )}
                              {toggleMY === "month" && (
                                <LocalizationProvider
                                  dateAdapter={AdapterDayjs}
                                >
                                  <DatePicker
                                    sx={{
                                      "& .MuiOutlinedInput-root": {
                                        height: 36,
                                        width: "100%",
                                      },
                                    }}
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
                                    format="YYYY/MM/DD"
                                    openTo="month"
                                    views={["month", "year"]}
                                    value={dayjs(currentMonth)}
                                    onChange={setMonth}
                                  />
                                </LocalizationProvider>
                              )}
                              {toggleMY === "date" && (
                                <LocalizationProvider
                                  dateAdapter={AdapterDayjs}
                                >
                                  <DatePicker
                                    sx={{
                                      "& .MuiOutlinedInput-root": {
                                        height: 36,
                                        width: "100%",
                                      },
                                    }}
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
                                    format="YYYY/MM/DD"
                                    openTo="day"
                                    views={["day"]}
                                    value={dayjs(currentDay)}
                                    onChange={setDay}
                                  />
                                </LocalizationProvider>
                              )}
                            </TableCell>
                          </TableRow>
                        </TableHead>
                      </Table>
                    </TableContainer>
                    <TableContainer sx={{ padding: 2, maxHeight: 240 }}>
                      <Table stickyHeader>
                        <TableHead>
                          <TableRow>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                backgroundColor: selectedTheme.main,
                                borderRight: "3px solid white",
                              }}
                            >
                              Alarm Description
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                backgroundColor: selectedTheme.main,
                                borderRight: "3px solid white",
                              }}
                            >
                              Criticality
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                fontWeight: "bold",
                                fontFamily: "Times New Roman",
                                backgroundColor: selectedTheme.main,
                              }}
                            >
                              No.of Occurance
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {alarmHistory &&
                            alarmHistory.map((row, index) => (
                              <TableRow key={index}>
                                <TableCell
                                  sx={{
                                    textAlign: "center",
                                    fontSize: "1.2rem",
                                    borderBottom: "1px solid black",
                                    fontFamily: "Times New Roman",
                                    padding: 1,
                                    position: "sticky",
                                    top: 0,
                                    zIndex: 1,
                                  }}
                                >
                                  {row.a_desc}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    textAlign: "center",
                                    fontSize: "1.2rem",
                                    borderBottom: "1px solid black",
                                    fontFamily: "Times New Roman",
                                    padding: 1,
                                    position: "sticky",
                                    top: 0,
                                    zIndex: 1,
                                  }}
                                >
                                  {row.criticality}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    textAlign: "center",
                                    fontSize: "1.2rem",
                                    borderBottom: "1px solid black",
                                    fontFamily: "Times New Roman",
                                    padding: 1,
                                    position: "sticky",
                                    top: 0,
                                    zIndex: 1,
                                  }}
                                >
                                  {row.count}
                                </TableCell>
                              </TableRow>
                            ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Paper>
                </Grid>
              </Paper>
            </Grid>
          </Grid>
        </Grid>
      )}
    </React.Fragment>
  );

  return (
    <Grid>
      {(who === "customer" || who === "Customer") && (
        <Customer_NavBar notification={true} whoNav={who} item={item} />
      )}
      {(who === "Oem" || who === "OEM" || who === "oem") && <Oem_Navbar />}
      <Grid container>
        <Grid item xs={12} sx={{ p: 1 }}>
          <AssetInfo
            webliveupdate={webliveupdate}
            itemDetils={item}
            navList={"Alarms"}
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

export default PilingRigAlarm;
