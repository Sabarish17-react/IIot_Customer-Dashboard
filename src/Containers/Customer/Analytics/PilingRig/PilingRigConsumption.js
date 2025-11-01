import {
  Grid,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import Footer from "../../../../Components/Footer";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import ReactECharts from "echarts-for-react";
import axios from "axios";
import CircularProgress from "@mui/joy/CircularProgress";
import Papa from "papaparse";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";
import { useLocation } from "react-router-dom";

const PilingRigConsumption = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);

  const make = useSelector((state) => state.defaultAsset.make);

  const who = useSelector((state) => state.defaultAsset.who);
  const selectedTheme = getStyle(make);
  const [from, setFrom] = useState(dayjs());
  const [to, setTo] = useState(null);
  const currentMonth = dayjs(from).startOf("year");
  const maxDays = currentMonth.endOf("year");
  const [monthWiseDetails, setMonthWiseDetails] = useState([]);
  const [dayWiseDetails, SetDayWiseDetails] = useState([]);
  const [chartXDetails, setChartXDetails] = useState("");
  const [chartXDayDetails, setChartXDayDetails] = useState("");
  const [chartRunHours, setChartRunHours] = useState("");
  const [runhrs, setRunHrs] = useState(false);
  const [chartFuelCons, setChartFuelCons] = useState("");
  const [fuelCons, setFuelCons] = useState(false);
  const [chartRate, setChartRate] = useState("");
  const [rate, setRate] = useState(false);
  const [chartDayRunHours, setChartDayRunHours] = useState("");
  const [runHrsDay, setRunHrsDay] = useState(false);
  const [chartDayFuelCons, setChartDayFuelCons] = useState("");
  const [fuelConsDay, setFuelConsDay] = useState(false);
  const [chartDayRate, setChartDayRate] = useState("");
  const [rateDay, setRateDay] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loading1, setLoading1] = useState(false);
  const [date, setDate] = useState("");
  const [webliveupdate, setWebliveUpdate] = useState("");

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const handleRunHrsView = () => {
    setRunHrs(true);
    setRate(false);
    setFuelCons(false);
  };
  const handleFuelConsView = () => {
    setFuelCons(true);
    setRunHrs(false);
    setRate(false);
  };
  const handleRateView = () => {
    setRate(true);
    setFuelCons(false);
    setRunHrs(false);
  };

  const handleRunHrsDayView = () => {
    setRunHrsDay(true);
    setRateDay(false);
    setFuelConsDay(false);
  };
  const handleFuelConsDayView = () => {
    setFuelConsDay(true);
    setRunHrsDay(false);
    setRateDay(false);
  };
  const handleRateDayView = () => {
    setRateDay(true);
    setFuelConsDay(false);
    setRunHrsDay(false);
  };

  const handleExcelDownloadMonth = () => {
    const csvData = [];
    const header = ["Month", "Run Hours", "Fuel Consumption", "Rate"];
    csvData.push(header);

    monthWiseDetails &&
      monthWiseDetails.forEach((item, index) => {
        const rowData = [item.month, item.run_hrs, item.fuel_cons, item.rate];
        csvData.push(rowData);
      });

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "PilingRig MonthWise Consumption.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExcelDownloadDay = () => {
    const csvData = [];
    const header = ["Date", "Run Hours", "Fuel Consumption", "Rate"];
    csvData.push(header);

    dayWiseDetails &&
      dayWiseDetails.forEach((item, index) => {
        const rowData = [item.month, item.run_hrs, item.fuel_cons, item.rate];
        csvData.push(rowData);
      });

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "PilingRig DayWise Consumption.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_consumption`;

  const monthWiseConsDetails = () => {
    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    setWebliveUpdate(item.upd_on);
    const machCode = item.mac_code.toUpperCase();
    const assignedCode = item.prod_code.toUpperCase();
    const params = {
      json_type: "get_cons_data",
      prod: assignedCode,
      mac: machCode,
      year: dayjs(currentMonth).format("YYYY"),
      value: "month",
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
        console.log(JsonData);
        setMonthWiseDetails(JsonData);
        let xaxis = JsonData.map((item) => item.month);
        setChartXDetails(xaxis);
        let chartrunhours = JsonData.map((item) => item.run_hrs);
        setChartRunHours(chartrunhours);
        let chartfuelcons = JsonData.map((item) => item.fuel_cons);
        setChartFuelCons(chartfuelcons);
        let chartRate = JsonData.map((item) => item.rate);
        setChartRate(chartRate);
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
    monthWiseConsDetails();
    handleRunHrsView();
  }, [assignedCode, item, from]);

  useEffect(() => {
    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    setWebliveUpdate(item.upd_on);
    if (monthWiseDetails.length > 0) {
      // Fetch day-wise details for the first month in the list
      getDayWiseDetails(monthWiseDetails[0].month);
    }
    handleRunHrsDayView();
  }, [monthWiseDetails]);

  const getDayWiseDetails = (month) => {
    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    setWebliveUpdate(item.upd_on);

    const machCode = item.mac_code.toUpperCase();
    const assignedCode = item.prod_code.toUpperCase();

    const format = dayjs(month, "MMM").format("MM");
    const format1 = dayjs(month, "MMM").format("MMMM");
    setDate(format1);
    const params = {
      json_type: "get_cons_data",
      prod: assignedCode,
      mac: machCode,
      year: dayjs(currentMonth).format("YYYY"),
      value: "day",
      month: format,
    };
    setLoading1(true);
    axios
      .post(url, params, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        const JsonData = JSON.parse(res.data).data;
        console.log(JsonData);
        SetDayWiseDetails(JsonData);
        let xDayaxis = JsonData.map((item) => item.day);
        setChartXDayDetails(xDayaxis);
        let chartDayrunhours = JsonData.map((item) => item.run_hrs);
        setChartDayRunHours(chartDayrunhours);
        let chartDayfuelcons = JsonData.map((item) => item.fuel_cons);
        setChartDayFuelCons(chartDayfuelcons);
        let charDaytRate = JsonData.map((item) => item.rate);
        setChartDayRate(charDaytRate);
        setLoading1(false);
      })
      .catch((error) => {
        console.error("Error: ", error);
      });
  };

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
      setWebliveUpdate(item.upd_on);
    }
  }, [item]);

  const monthWiseoption = {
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
    },

    xAxis: {
      show: true,
      type: "category",
      data: chartXDetails,
      name: "Month",
      nameLocation: "middle",
      nameGap: 40,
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
    yAxis: {
      type: "value",
      name:
        runhrs === true
          ? "Run Hours"
          : fuelCons === true
          ? "Fuel Consumption"
          : rate === true
          ? "Rate"
          : "",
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
        data:
          runhrs === true
            ? chartRunHours
            : fuelCons === true
            ? chartFuelCons
            : rate === true
            ? chartRate
            : "",
        type: "bar",
        barWidth: "40%",
      },
    ],
  };

  const dayWiseOption = {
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
    },
    xAxis: {
      type: "category",
      data: chartXDayDetails,
      name: "Date",
      nameLocation: "middle",
      nameGap: 80,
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
        rotate: 45,
      },
      axisTick: {
        show: true,
        alignWithLabel: true,
      },
    },
    yAxis: {
      type: "value",
      name:
        runHrsDay === true
          ? "Run Hours"
          : fuelConsDay === true
          ? "Fuel Consumption"
          : rateDay === true
          ? "Rate"
          : "",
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
        data:
          runHrsDay === true
            ? chartDayRunHours
            : fuelConsDay === true
            ? chartDayFuelCons
            : rateDay === true
            ? chartDayRate
            : "",
        type: "bar",
        barWidth: "40%",
      },
    ],
  };

  let componentToRender;

  componentToRender = (
    <React.Fragment>
      <Grid container gap={2.5}>
        <Grid item xs={12} md={12}>
          <Paper
            elevation={3}
            style={{
              height: "100%",
              minHeight: 50,
              borderRadius: "0.5rem",
              backgroundColor: selectedTheme.main,
              display: "flex",
              // justifyContent: "space-evenly",
              alignItems: "center",
            }}
          >
            <Grid item xs={12} md={6.8}>
              <Typography
                sx={{
                  textAlign: "right",
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  fontFamily: "Times New Roman",
                }}
              >
                Cons.Rate in Month Wise - {dayjs(currentMonth).format("YYYY")}
              </Typography>
            </Grid>

            <Grid
              item
              xs={12}
              md={5}
              sx={{
                textAlign: "right",
              }}
            >
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  sx={{ width: "20%", pr: 5 }}
                  slotProps={{
                    textField: {
                      variant: "standard",
                      InputProps: {
                        disableUnderline: true,
                        sx: {
                          fontSize: "1.5rem",
                          fontFamily: "Times New Roman",
                          fontWeight: "bold",
                          // pt: 0.3,
                        },
                      },
                    },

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
                  format="YYYY"
                  openTo="year"
                  views={["year"]}
                  value={dayjs(currentMonth)}
                  onChange={setFrom}
                />
              </LocalizationProvider>
            </Grid>
            <Grid
              item
              xs={12}
              md={0.2}
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Tooltip title="Excel Download">
                <IconButton>
                  <FileDownloadIcon
                    onClick={() => {
                      handleExcelDownloadMonth();
                    }}
                  />
                </IconButton>
              </Tooltip>
            </Grid>
          </Paper>
        </Grid>
        <Grid item container xs={12} style={{ minHeight: 450 }} spacing={2}>
          <Grid item xs={12} md={4} style={{ minHeight: 450 }}>
            <Paper
              elevation={3}
              style={{
                height: "100%",
                minHeight: 450,
                borderRadius: "0.5rem",
              }}
            >
              {loading === true ? (
                <Grid
                  sx={{
                    width: "100%",
                    maxHeight: 450,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    pt: 20,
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
                <TableContainer
                  sx={{ height: "100%", maxHeight: 450, pl: 1.2 }}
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
                            borderBottom: "2px solid black",
                            fontFamily: "Times New Roman",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Run Hours
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            borderBottom: "2px solid black",
                            fontFamily: "Times New Roman",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Fuel Cons
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            borderBottom: "2px solid black",
                            fontFamily: "Times New Roman",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Rate
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {monthWiseDetails &&
                        monthWiseDetails.map((row, index) => (
                          <TableRow key={index}>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                borderBottom: "1px solid black",
                                fontFamily: "Times New Roman",
                                padding: 1,
                                cursor: "pointer",
                              }}
                              onClick={() => {
                                getDayWiseDetails(row.month);
                              }}
                            >
                              {row.month}
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                borderBottom: "1px solid black",
                                fontFamily: "Times New Roman",
                                padding: 1,
                                cursor: "pointer",
                              }}
                              onClick={() => {
                                handleRunHrsView();
                              }}
                            >
                              {row.run_hrs}
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                borderBottom: "1px solid black",
                                fontFamily: "Times New Roman",
                                padding: 1,
                                cursor: "pointer",
                              }}
                              onClick={() => {
                                handleFuelConsView();
                              }}
                            >
                              {row.fuel_cons}
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                borderBottom: "1px solid black",
                                fontFamily: "Times New Roman",
                                padding: 1,
                                cursor: "pointer",
                              }}
                              onClick={() => {
                                handleRateView();
                              }}
                            >
                              {row.rate}
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Paper>
          </Grid>
          <Grid item xs={12} md={8} style={{ minHeight: 450 }}>
            <Paper
              elevation={3}
              style={{
                height: "100%",
                borderRadius: "0.5rem",
              }}
            >
              {loading === true ? (
                <Grid
                  sx={{
                    width: "100%",
                    maxHeight: 450,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    pt: 20,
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
                <ReactECharts
                  option={monthWiseoption}
                  style={{ height: "100%" }}
                />
              )}
            </Paper>
          </Grid>
        </Grid>
        <Grid item xs={12} md={12}>
          <Paper
            elevation={3}
            style={{
              height: "100%",
              minHeight: 50,
              borderRadius: "0.5rem",
              backgroundColor: selectedTheme.main,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Grid item xs={12} md={11.8}>
              <Typography
                sx={{
                  textAlign: "center",
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  fontFamily: "Times New Roman",
                }}
              >
                Cons.Rate in Day Wise - {date ? date : "January"}
              </Typography>
            </Grid>
            <Grid
              item
              xs={12}
              md={0.2}
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Tooltip title="Excel Download">
                <IconButton>
                  <FileDownloadIcon
                    onClick={() => {
                      handleExcelDownloadDay();
                    }}
                  />
                </IconButton>
              </Tooltip>
            </Grid>
          </Paper>
        </Grid>
        <Grid item container xs={12} style={{ minHeight: 450 }} spacing={2}>
          <Grid item xs={12} md={4} style={{ minHeight: 450 }}>
            <Paper
              elevation={3}
              style={{
                height: "100%",
                minHeight: 450,
                borderRadius: "0.5rem",
              }}
            >
              {loading1 === true ? (
                <Grid
                  sx={{
                    width: "100%",
                    maxHeight: 450,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    pt: 20,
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
                <TableContainer
                  sx={{ height: "100%", maxHeight: 450, pl: 1.2 }}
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
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Day
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            borderBottom: "2px solid black",
                            fontFamily: "Times New Roman",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Run Hours
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            borderBottom: "2px solid black",
                            fontFamily: "Times New Roman",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Fuel Cons
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            borderBottom: "2px solid black",
                            fontFamily: "Times New Roman",
                            backgroundColor: selectedTheme.main,
                          }}
                        >
                          Rate
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {dayWiseDetails &&
                        dayWiseDetails.map((row, index) => (
                          <TableRow>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                borderBottom: "2px solid black",
                                fontFamily: "Times New Roman",
                                padding: 1,
                                cursor: "pointer",
                              }}
                            >
                              {row.day}
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                borderBottom: "2px solid black",
                                fontFamily: "Times New Roman",
                                padding: 1,
                                cursor: "pointer",
                              }}
                              onClick={() => {
                                handleRunHrsDayView();
                              }}
                            >
                              {row.run_hrs}
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                borderBottom: "2px solid black",
                                fontFamily: "Times New Roman",
                                padding: 1,
                                cursor: "pointer",
                              }}
                              onClick={() => {
                                handleFuelConsDayView();
                              }}
                            >
                              {row.fuel_cons}
                            </TableCell>
                            <TableCell
                              sx={{
                                textAlign: "center",
                                fontSize: "1.2rem",
                                borderBottom: "2px solid black",
                                fontFamily: "Times New Roman",
                                padding: 1,
                                cursor: "pointer",
                              }}
                              onClick={() => {
                                handleRateDayView();
                              }}
                            >
                              {row.rate}
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Paper>
          </Grid>
          <Grid item xs={12} md={8} style={{ minHeight: 450 }}>
            <Paper
              elevation={3}
              style={{
                height: "100%",
                minHeight: 450,
                borderRadius: "0.5rem",
              }}
            >
              {loading1 === true ? (
                <Grid
                  sx={{
                    width: "100%",
                    maxHeight: 450,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    pt: 20,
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
                <ReactECharts
                  option={dayWiseOption}
                  style={{ height: "100%" }}
                />
              )}
            </Paper>
          </Grid>
        </Grid>
      </Grid>
    </React.Fragment>
  );
  return (
    <Grid>
      {(who === "customer" || who === "Customer") && (
        <Customer_NavBar
          notification={true}
          assignedCode={assignedCode}
          item={item}
          whoNav={who}
        />
      )}
      {(who === "Oem" || who === "OEM" || who === "oem") && <Oem_Navbar />}
      <Grid container>
        <Grid item xs={12} sx={{ p: 1, pl: 1.5 }}>
          <AssetInfo
            webliveupdate={webliveupdate}
            itemDetils={item}
            navList={"Consumption"}
          />
        </Grid>
        <Grid item xs={12} sx={{ p: 1, pl: 1.5 }}>
          {componentToRender}
        </Grid>
      </Grid>
      <Grid item xs={12} sx={{ p: 1, pl: 1.5 }}>
        <Footer />
      </Grid>
    </Grid>
  );
};

export default PilingRigConsumption;
