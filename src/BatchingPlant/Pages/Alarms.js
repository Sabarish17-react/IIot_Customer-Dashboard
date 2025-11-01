import Grid from "@mui/material/Grid";
import React, { useEffect, useState } from "react";
import Navbar from "../Shared/NavbarNew";
import { Helmet, HelmetProvider } from "react-helmet-async";
import AlarmsPieChart from "../Components/AlarmsPieChart";
import Divider from "@mui/material/Divider";
import { themes } from "../Theme/themes";
import Footer from "../Components/Footer";
import { BorderLinearProgress, SelectorPaper } from "../Styles/Styles";
import Paper from "@mui/material/Paper";
import dayjs from "dayjs";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { pickersLayoutClasses } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useDispatch, useSelector } from "react-redux";
import { fetchPlants } from "../../App/Features/PlantDropdownSlice";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import AlarmsTable from "../Components/AlarmsTable";
import axios from "axios";
import Chart from "../Components/AlarmsChart";
import PropTypes from "prop-types";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableFooter from "@mui/material/TableFooter";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import IconButton from "@mui/material/IconButton";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import LastPageIcon from "@mui/icons-material/LastPage";
import { AlarmsTCell } from "../Styles/Styles";
import TableHead from "@mui/material/TableHead";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../App/Features/setDefaultAsset";
import { useLocation } from "react-router-dom";

const Alarms = () => {
  const [toggleMY, setToggleMY] = useState("year");
  const [month, setMonth] = useState(dayjs());
  const [date, setDate] = useState(dayjs());
  const [year, setYear] = useState(dayjs());
  const [plantName, setPlantName] = useState({
    name: "",
    mCode: "",
    gCode: "",
  });
  const [toggleChart, setToggleChart] = useState(true);
  const [fromMon, setFromMon] = useState(
    dayjs().startOf("month").format("YYYY-MM-DD")
  );
  const [toMon, setToMon] = useState(
    dayjs().endOf("month").format("YYYY-MM-DD")
  );
  const [fromYear, setFromYear] = useState(
    dayjs().startOf("year").format("YYYY-MM-DD")
  );
  const [toYear, setToYear] = useState(
    dayjs().endOf("year").format("YYYY-MM-DD")
  );
  const [tableData, setTableData] = useState([]);
  const [chartData, setChartData] = useState({
    xAxis: [],
    yAxis: [],
  });
  const [alarmID, setAlarmID] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(6);
  const [desc, setDesc] = useState("");
  const [errorMsg, setErrorMsg] = useState(null);
  const [openErr, setOpenErr] = useState(false);
  const [errorStatus, setErrorStatus] = useState(null);
  const [pieData, setPieData] = useState([]);
  const [pieTotal, setPieTotal] = useState(null);
  const [pieValues, setPieValues] = useState({
    normal: "",
    operational: "",
    performance: "",
  });

  const who = useSelector((state) => state.defaultAsset.who);
  const make = useSelector((state) => state.defaultAsset.make);

  const location = useLocation();

  const { item } = location.state || {};
  console.log(JSON.stringify(item));

  const handleCloseErr = () => {
    setOpenErr(false);
  };

  TablePaginationActions.propTypes = {
    count: PropTypes.number.isRequired,
    onPageChange: PropTypes.func.isRequired,
    page: PropTypes.number.isRequired,
    rowsPerPage: PropTypes.number.isRequired,
  };

  function TablePaginationActions(props) {
    const theme = useTheme();
    const { count, page, rowsPerPage, onPageChange } = props;

    const handleFirstPageButtonClick = (event) => {
      onPageChange(event, 0);
    };

    const handleBackButtonClick = (event) => {
      onPageChange(event, page - 1);
    };

    const handleNextButtonClick = (event) => {
      onPageChange(event, page + 1);
    };

    const handleLastPageButtonClick = (event) => {
      onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
    };

    return (
      <Box sx={{ flexShrink: 0, ml: 2.5 }}>
        <IconButton
          onClick={handleFirstPageButtonClick}
          disabled={page === 0}
          aria-label="first page"
        >
          {theme.direction === "rtl" ? <LastPageIcon /> : <FirstPageIcon />}
        </IconButton>
        <IconButton
          onClick={handleBackButtonClick}
          disabled={page === 0}
          aria-label="previous page"
        >
          {theme.direction === "rtl" ? (
            <KeyboardArrowRight />
          ) : (
            <KeyboardArrowLeft />
          )}
        </IconButton>
        <IconButton
          onClick={handleNextButtonClick}
          disabled={page >= Math.ceil(count / rowsPerPage) - 1}
          aria-label="next page"
        >
          {theme.direction === "rtl" ? (
            <KeyboardArrowLeft />
          ) : (
            <KeyboardArrowRight />
          )}
        </IconButton>
        <IconButton
          onClick={handleLastPageButtonClick}
          disabled={page >= Math.ceil(count / rowsPerPage) - 1}
          aria-label="last page"
        >
          {theme.direction === "rtl" ? <FirstPageIcon /> : <LastPageIcon />}
        </IconButton>
      </Box>
    );
  }

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - tableData.length) : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const inputs = useSelector((state) => state.fetchAllPlants.data);
  const plantOne = useSelector((state) => state.fetchAllPlants.plant);
  const g_code = useSelector((state) => state.fetchAllPlants.gCode);
  const pName = useSelector((state) => state.fetchAllPlants.pName);
  const initialPlant = { name: pName, mCode: plantOne, gCode: g_code };
  // console.log(initialPlant);
  const url =
    "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_alarms";

  const dispatch = useDispatch();

  const handleYearChange = (newYear) => {
    setYear(newYear);
    setFromYear(dayjs(newYear).startOf("year").format("YYYY-MM-DD"));
    setToYear(dayjs(newYear).endOf("year").format("YYYY-MM-DD"));
  };

  const handleMonthChange = (newMonth) => {
    setMonth(newMonth);
    setFromMon(dayjs(dayjs(newMonth).format("YYYY-MM")).toDate());
    setToMon(dayjs(dayjs(newMonth).format("YYYY-MM")).endOf("month").toDate());
  };

  const handlePlantChange = (event) => {
    const { value } = event.target;
    const selectedItem = inputs.find((item) => item.name === value);
    setPlantName({
      name: selectedItem.name,
      mCode: selectedItem.m_code,
      gCode: selectedItem.g_code,
    });
  };

  const getTableData = (toggle, fromDate, toDate) => {
    setPieValues({
      normal: "",
      operational: "",
      performance: "",
    });
    const params = {
      json_type: "alarms list consolidated",
      m_code: plantName.mCode ? plantName.mCode : initialPlant.mCode,
      g_code: plantName.gCode ? plantName.gCode : initialPlant.gCode,
      start: fromDate,
      end: toDate,
    };
    axios
      .post(url, params, {
        headers: { "Content-Type": "application/text" },
      })
      .then((res) => {
        const JsonData = JSON.parse(res.data);
        let data = [];
        // console.log(JsonData.data.length);
        for (let i = 0; i < JsonData.data.length; i++) {
          data.push(JsonData.data[i]);
        }
        if (data.length === 0) {
          setErrorMsg(
            `No Data in ${
              plantName.name === "" ? initialPlant.name : plantName.name
            }`
          );
          setErrorStatus("error");
          setOpenErr(true);
          setTableData([]);
          setChartData({ xAxis: [], yAxis: [] });
        } else {
          setAlarmID(data[0].id);
          setDesc(data[0].desc);
          if (toggle === "year") {
            getChartDataMonthwise(data[0].id, fromDate, toDate);
          } else if (toggle === "month") {
            getChartDataDaywise(data[0].id, fromDate, toDate);
          } else {
            getChartDataHourwise(data[0].id, fromDate, toDate);
          }
          setTableData(data);
        }
      });
  };

  const getChartDataDaywise = (id, fromDate, toDate) => {
    const params = {
      json_type: "alarms list daywise",
      m_code: plantName.mCode ? plantName.mCode : initialPlant.mCode,
      g_code: plantName.gCode ? plantName.gCode : initialPlant.gCode,
      start: fromDate,
      end: toDate,
      id: id ? id : alarmID,
    };

    axios
      .post(url, params, {
        headers: {
          "Content-Type": "appliction/text",
        },
      })
      .then((res) => {
        const JsonData = JSON.parse(res.data);

        let data = [];
        let date = [];
        let counts = [];
        for (let i = 0; i < JsonData.data.length; i++) {
          data.push(JsonData.data[i]);
          // date.push(JsonData.data[i].date);
          // count.push(JsonData.data[i].count);
        }
        if (data.length === 0) {
          setErrorMsg(
            `No Data in ${
              plantName.name === "" ? initialPlant.name : plantName.name
            }`
          );
          setErrorStatus("error");
          setOpenErr(true);
        } else {
          const startDate = dayjs(fromDate);
          const endDate = dayjs(toDate);
          const daysInMonth = endDate.diff(startDate, "day") + 1;
          const generatedData = [];

          for (let i = 0; i < daysInMonth; i++) {
            const currentDate = startDate.add(i, "day").format("YYYY-MM-DD");
            const existingData = data.find((item) => item.date === currentDate);
            const count = existingData ? parseInt(existingData.count) : 0;

            generatedData.push({
              date: currentDate,
              count: count,
            });
          }
          // console.log(generatedData);
          for (let i = 0; i < generatedData.length; i++) {
            date.push(generatedData[i].date);
            counts.push(generatedData[i].count);
          }
          // console.log(data);
          setChartData({ xAxis: date, yAxis: counts });
        }
      });
  };

  const getChartDataMonthwise = (id, fromDate, toDate) => {
    const params = {
      json_type: "alarms list monthwise",
      m_code: plantName.mCode ? plantName.mCode : initialPlant.mCode,
      g_code: plantName.gCode ? plantName.gCode : initialPlant.gCode,
      start: fromDate,
      end: toDate,
      id: id ? id : alarmID,
    };
    // console.log(JSON.stringify(params));
    axios
      .post(url, params, {
        headers: {
          "Content-Type": "appliction/text",
        },
      })
      .then((res) => {
        const JsonData = JSON.parse(res.data);
        // console.log(res.data);
        let data = [];
        let date = [];
        let count = [];
        for (let i = 0; i < JsonData.data.length; i++) {
          data.push(JsonData.data[i]);
        }

        if (data.length === 0) {
          setErrorMsg(
            `No Data in ${
              plantName.name === "" ? initialPlant.name : plantName.name
            }`
          );
          setErrorStatus("error");
          setOpenErr(true);
        } else {
          const allMonths = [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ];
          const completeData = allMonths.map((month) => {
            const existingData = data.find(
              (item) => item.date.split("-")[1] === month
            );

            const count = existingData ? existingData.count : 0;
            return {
              date: month,
              count: count,
            };
          });

          for (let i = 0; i < completeData.length; i++) {
            date.push(completeData[i].date);
            count.push(completeData[i].count);
          }

          setChartData({ xAxis: date, yAxis: count });
        }

        // console.log(JSON.stringify(data));
      });
  };

  const getChartDataHourwise = (id, fromDate, toDate) => {
    const params = {
      json_type: "alarms list hourwise",
      m_code: plantName.mCode ? plantName.mCode : initialPlant.mCode,
      g_code: plantName.gCode ? plantName.gCode : initialPlant.gCode,
      start: fromDate,
      end: toDate,
      id: id ? id : alarmID,
    };
    // console.log(JSON.stringify(params));
    axios
      .post(url, params, {
        headers: {
          "Content-Type": "appliction/text",
        },
      })
      .then((res) => {
        const JsonData = JSON.parse(res.data);
        // console.log(res.data);
        let data = [];
        let date = [];
        let count = [];
        for (let i = 0; i < JsonData.data.length; i++) {
          data.push(JsonData.data[i]);
          // date.push(JsonData.data[i].hour);
          // count.push(JsonData.data[i].count);
        }
        if (data.length === 0) {
          setErrorMsg(
            `No Data in ${
              plantName.name === "" ? initialPlant.name : plantName.name
            }`
          );
          setErrorStatus("error");
          setOpenErr(true);
        } else {
          const allMonths = [
            1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
            20, 21, 22, 23, 24,
          ];
          const completeData = allMonths.map((month) => {
            const existingData = data.find((item) => item.hour === month);

            const count = existingData ? existingData.count : 0;
            return {
              date: month,
              count: count,
            };
          });
          for (let i = 0; i < completeData.length; i++) {
            date.push(completeData[i].date);
            count.push(completeData[i].count);
          }

          setChartData({ xAxis: date, yAxis: count });
        }
      });
  };

  const getPieChartData = (fromDate, toDate) => {
    const params = {
      json_type: "alarms list chart",
      m_code: plantName.mCode ? plantName.mCode : initialPlant.mCode,
      g_code: plantName.gCode ? plantName.gCode : initialPlant.gCode,
      start: fromDate,
      end: toDate,
    };
    // console.log(JSON.stringify(params));
    axios
      .post(url, params, {
        headers: {
          "Content-Type": "appliction/text",
        },
      })
      .then((res) => {
        const JsonData = JSON.parse(res.data);
        // console.log(res.data);
        const data = JsonData.data.map((item) => ({
          value: item.count,
          name: item.status,
        }));
        setPieData(data);

        for (let i = 0; i < data.length; i++) {
          if (data[i].name === "Operational") {
            setPieValues((prev) => ({ ...prev, operational: data[i].value }));
          } else if (data[i].name === "Performance") {
            setPieValues((prev) => ({ ...prev, performance: data[i].value }));
          } else {
            setPieValues((prev) => ({ ...prev, normal: data[i].value }));
          }
        }

        setPieTotal(JsonData.tot_count);
      });
  };

  useEffect(() => {
    dispatch(fetchPlants());
    setToggleMY("year");
    getTableData(
      "year",
      dayjs(year).startOf("year").format("YYYY-MM-DD"),
      dayjs(year).endOf("year").format("YYYY-MM-DD")
    );
    getPieChartData(
      dayjs(year).startOf("year").format("YYYY-MM-DD"),
      dayjs(year).endOf("year").format("YYYY-MM-DD")
    );
    setPieValues({
      normal: "",
      operational: "",
      performance: "",
    });
  }, [initialPlant.mCode, plantName.mCode]);

  // useEffect(() => {
  //   getChartDataMonthwise(
  //     alarmID,
  //     dayjs(year).startOf("year").format("YYYY-MM-DD"),
  //     dayjs(year).endOf("year").format("YYYY-MM-DD")
  //   );
  // }, []);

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
    <HelmetProvider>
      <Grid>
        <Helmet>
          <title>Batching Plant - Production</title>
        </Helmet>
        <Grid container sx={{ padding: "1rem 1.5rem 0 1.5rem" }}>
          <Navbar item={item} whoNav={who} />

          {errorMsg && (
            <Snackbar
              open={openErr}
              autoHideDuration={6000}
              anchorOrigin={{ vertical: "top", horizontal: "center" }}
              onClose={handleCloseErr}
              sx={{
                width: 500,
                "& .MuiSvgIcon-root": {
                  width: 29,
                  height: 29,
                },
              }}
            >
              <Alert
                variant="filled"
                severity={errorStatus}
                onClose={handleCloseErr}
                sx={{
                  width: "100%",
                  fontSize: "1.2rem",
                  textTransform: "capitalize",
                }}
              >
                {`${errorMsg}`}
              </Alert>
            </Snackbar>
          )}
          <Grid
            item
            xs={12}
            sx={{ marginBottom: "2em", gap: 2, height: 460 }}
            className="center"
          >
            <Grid item xs={4} sx={{ height: "100%" }}>
              <Paper
                elevation={3}
                sx={{
                  borderRadius: `${themes.border.radius}`,
                  height: "100%",
                  p: 1,
                }}
              >
                <Grid
                  item
                  xs={12}
                  sx={{
                    height: "12%",
                    padding: "5px",
                    mb: "5px",
                    borderBottom: `1px solid ${themes.bgColor.main}`,
                    fontFamily: `${themes.font.family}`,
                    fontSize: "1.5rem",
                    letterSpacing: 1,
                    textAlign: "center",
                  }}
                  className="center"
                >
                  <Grid
                    item
                    xs={7}
                    sx={{ textAlign: "right", fontWeight: "bold" }}
                  >
                    Alarm Analytics
                  </Grid>
                  <Grid
                    item
                    xs={5}
                    sx={{
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                    }}
                  >
                    <FormControl
                      size="small"
                      sx={{ width: "60%", height: "100%" }}
                    >
                      <Select
                        fullWidth
                        displayEmpty
                        value={
                          plantName.name ? plantName.name : initialPlant.name
                        }
                        onChange={handlePlantChange}
                      >
                        <MenuItem disabled value="">
                          <em>Select Plant Name</em>
                        </MenuItem>
                        {inputs.map((item, key) => (
                          <MenuItem key={key} value={item.name}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
                <Grid item xs={12} sx={{ height: "88%" }} className="center">
                  <Grid item xs={7} sx={{ height: "100%" }}>
                    <AlarmsPieChart data={pieData} max={pieTotal} />
                  </Grid>
                  <Grid
                    item
                    xs={5}
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-around",
                      alignItems: "space-around",
                    }}
                  >
                    <Grid item xs={12} sx={{ rowGap: 3, minHeight: "90%" }}>
                      <Grid
                        item
                        xs={12}
                        sx={{
                          height: "20%",
                          mt: 4,
                          mb: 2,
                          mr: 2,
                          ml: 2,
                          borderRadius: "10px",
                        }}
                        className="center"
                      >
                        <Box sx={{ width: "100%" }}>
                          <Box className="spaceBetween">
                            <Box
                              sx={{
                                fontFamily: `${themes.font.family}`,
                                fontSize: "1.25rem",
                                opacity: 0.9,
                              }}
                            >
                              Normal
                            </Box>
                            <Box
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: `${themes.font.family}`,
                                fontWeight: "bold",
                                opacity: 0.85,
                              }}
                            >
                              {pieValues.normal}
                            </Box>
                          </Box>
                          <Box sx={{ width: "100%", mt: 1 }}>
                            <BorderLinearProgress
                              variant="determinate"
                              sx={{
                                "& .MuiLinearProgress-bar1Determinate": {
                                  backgroundColor: `${themes.pie.color2}`,
                                },
                              }}
                              value={(pieValues.normal / pieTotal) * 100}
                            />
                          </Box>
                        </Box>
                      </Grid>
                      <Grid
                        item
                        xs={12}
                        sx={{
                          height: "20%",
                          m: 2,
                          borderRadius: "10px",
                        }}
                        className="center"
                      >
                        <Box sx={{ width: "100%" }}>
                          <Box className="spaceBetween">
                            <Box
                              sx={{
                                fontFamily: `${themes.font.family}`,
                                fontSize: "1.25rem",
                                opacity: 0.9,
                              }}
                            >
                              Operational
                            </Box>
                            <Box
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: `${themes.font.family}`,
                                fontWeight: "bold",
                                opacity: 0.85,
                              }}
                            >
                              {pieValues.operational}
                            </Box>
                          </Box>
                          <Box sx={{ width: "100%", mt: 1 }}>
                            <BorderLinearProgress
                              variant="determinate"
                              sx={{
                                "& .MuiLinearProgress-bar1Determinate": {
                                  backgroundColor: `${themes.pie.color6}`,
                                },
                              }}
                              value={(pieValues.operational / pieTotal) * 100}
                            />
                          </Box>
                        </Box>
                      </Grid>
                      <Grid
                        item
                        xs={12}
                        sx={{
                          height: "20%",
                          m: 2,
                          borderRadius: "10px",
                        }}
                        className="center"
                      >
                        <Box sx={{ width: "100%" }}>
                          <Box className="spaceBetween">
                            <Box
                              sx={{
                                fontFamily: `${themes.font.family}`,
                                fontSize: "1.25rem",
                                opacity: 0.9,
                              }}
                            >
                              Performance
                            </Box>
                            <Box
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: `${themes.font.family}`,
                                fontWeight: "bold",
                                opacity: 0.85,
                              }}
                            >
                              {pieValues.performance}
                            </Box>
                          </Box>
                          <Box sx={{ width: "100%", mt: 1 }}>
                            <BorderLinearProgress
                              variant="determinate"
                              sx={{
                                "& .MuiLinearProgress-bar1Determinate": {
                                  backgroundColor: `${themes.pie.color9}`,
                                },
                              }}
                              value={(pieValues.performance / pieTotal) * 100}
                            />
                          </Box>
                        </Box>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>
            <Grid item xs={8} sx={{ height: "100%" }}>
              <Paper
                elevation={3}
                sx={{
                  borderRadius: `${themes.border.radius}`,
                  height: "100%",
                  p: 1,
                }}
              >
                <Grid
                  item
                  xs={12}
                  sx={{
                    height: "12%",
                    padding: "5px",
                    mb: "5px",
                    borderBottom: `1px solid ${themes.bgColor.main}`,
                    fontFamily: `${themes.font.family}`,
                    fontSize: "1.5rem",
                    letterSpacing: 1,
                    textAlign: "center",
                  }}
                  className="center"
                >
                  <Grid
                    item
                    xs={6}
                    sx={{ textAlign: "right", fontWeight: "bold" }}
                  >
                    Alarm History
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sx={{
                      height: 80,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Grid sx={{ mr: 1 }}>
                      <ToggleButtonGroup
                        color="primary"
                        value={toggleMY}
                        onChange={(event) => setToggleMY(event.target.value)}
                        exclusive={true}
                        sx={{
                          height: 45,
                          "& .MuiToggleButton-root": {
                            backgroundColor: `${themes.main.color3}`,
                            border: `1px solid white`,
                            fontFamily: `${themes.font.family}`,
                            color: "black",
                            fontSize: "1.2rem",

                            "&:not(:first-of-type)": {
                              borderLeft: `1px solid white`,
                            },
                            "&:hover": {
                              backgroundColor: `${themes.main.color2}`,
                            },
                          },
                          "& .Mui-selected ": {
                            backgroundColor: `${themes.main.color1} !important`,
                            color: `white !important`,
                            fontFamily: `${themes.font.family} !important`,
                            fontSize: "1.2rem !important",
                          },
                        }}
                      >
                        <ToggleButton
                          value="date"
                          onClick={() => {
                            getTableData(
                              "date",
                              dayjs(date).format("YYYY-MM-DD"),
                              dayjs(date).format("YYYY-MM-DD")
                            );
                            getPieChartData(
                              dayjs(date).format("YYYY-MM-DD"),
                              dayjs(date).format("YYYY-MM-DD")
                            );
                          }}
                        >
                          Date
                        </ToggleButton>
                        <ToggleButton
                          value="month"
                          onClick={() => {
                            getTableData(
                              "month",
                              dayjs(
                                dayjs(dayjs(month).format("YYYY-MM")).toDate()
                              ).format("YYYY-MM-DD"),
                              dayjs(
                                dayjs(dayjs(month).format("YYYY-MM"))
                                  .endOf("month")
                                  .toDate()
                              ).format("YYYY-MM-DD")
                            );
                            getPieChartData(
                              dayjs(
                                dayjs(dayjs(month).format("YYYY-MM")).toDate()
                              ).format("YYYY-MM-DD"),
                              dayjs(
                                dayjs(dayjs(month).format("YYYY-MM"))
                                  .endOf("month")
                                  .toDate()
                              ).format("YYYY-MM-DD")
                            );
                          }}
                        >
                          Month
                        </ToggleButton>
                        <ToggleButton
                          value="year"
                          onClick={() => {
                            getTableData(
                              "year",
                              dayjs(year).startOf("year").format("YYYY-MM-DD"),
                              dayjs(year).endOf("year").format("YYYY-MM-DD")
                            );
                            getPieChartData(
                              dayjs(year).startOf("year").format("YYYY-MM-DD"),
                              dayjs(year).endOf("year").format("YYYY-MM-DD")
                            );
                          }}
                        >
                          Year
                        </ToggleButton>
                      </ToggleButtonGroup>
                    </Grid>
                    <Grid>
                      {toggleMY === "date" && (
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DatePicker
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                height: 40,
                              },
                            }}
                            openTo="day"
                            views={["day", "month", "year"]}
                            value={date}
                            format="DD-MM-YYYY"
                            onYearChange={(newDate) => {
                              setDate(newDate);
                              getTableData(
                                "date",
                                dayjs(newDate).format("YYYY-MM-DD"),
                                dayjs(newDate).format("YYYY-MM-DD")
                              );
                              getPieChartData(
                                dayjs(newDate).format("YYYY-MM-DD"),
                                dayjs(newDate).format("YYYY-MM-DD")
                              );
                            }}
                            slotProps={{
                              layout: {
                                sx: {
                                  [`.${pickersLayoutClasses.contentWrapper}`]: {
                                    "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                      {
                                        fontSize: "1.1rem !important",
                                      },
                                    "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                      {
                                        fontSize: "1rem !important",
                                      },
                                    "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                      {
                                        fontSize: "1rem !important",
                                        fontWeight: "bold !important",
                                        color: `${themes.bgColor.main} !important`,
                                      },
                                  },
                                },
                              },
                            }}
                          />
                        </LocalizationProvider>
                      )}

                      {toggleMY === "month" && (
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DatePicker
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                height: 40,
                              },
                            }}
                            openTo="month"
                            views={["month", "year"]}
                            value={month}
                            onYearChange={(newYear) => {
                              setMonth(newYear);
                              handleMonthChange(newYear);
                              getTableData(
                                "month",
                                dayjs(
                                  dayjs(
                                    dayjs(newYear).format("YYYY-MM")
                                  ).toDate()
                                ).format("YYYY-MM-DD"),
                                dayjs(
                                  dayjs(dayjs(newYear).format("YYYY-MM"))
                                    .endOf("month")
                                    .toDate()
                                ).format("YYYY-MM-DD")
                              );
                              getPieChartData(
                                dayjs(
                                  dayjs(
                                    dayjs(newYear).format("YYYY-MM")
                                  ).toDate()
                                ).format("YYYY-MM-DD"),
                                dayjs(
                                  dayjs(dayjs(newYear).format("YYYY-MM"))
                                    .endOf("month")
                                    .toDate()
                                ).format("YYYY-MM-DD")
                              );
                            }}
                            slotProps={{
                              layout: {
                                sx: {
                                  [`.${pickersLayoutClasses.contentWrapper}`]: {
                                    "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                      {
                                        fontSize: "1.1rem !important",
                                      },
                                    "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                      {
                                        fontSize: "1rem !important",
                                      },
                                    "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                      {
                                        fontSize: "1rem !important",
                                        fontWeight: "bold !important",
                                        color: `${themes.bgColor.main} !important`,
                                      },
                                  },
                                },
                              },
                            }}
                          />
                        </LocalizationProvider>
                      )}

                      {toggleMY === "year" && (
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DatePicker
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                height: 40,
                              },
                            }}
                            slotProps={{
                              layout: {
                                sx: {
                                  [`.${pickersLayoutClasses.contentWrapper}`]: {
                                    "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                      {
                                        fontSize: "1.1rem !important",
                                      },
                                    "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                      {
                                        fontSize: "1rem !important",
                                      },
                                    "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                      {
                                        fontSize: "1rem !important",
                                        fontWeight: "bold !important",
                                        color: `${themes.bgColor.main} !important`,
                                      },
                                  },
                                },
                              },
                            }}
                            views={["year"]}
                            value={year}
                            onChange={(newYear) => {
                              handleYearChange(newYear);
                              setToggleChart(true);
                              getTableData(
                                "year",
                                dayjs(newYear)
                                  .startOf("year")
                                  .format("YYYY-MM-DD"),
                                dayjs(newYear)
                                  .endOf("year")
                                  .format("YYYY-MM-DD")
                              );
                              getPieChartData(
                                dayjs(newYear)
                                  .startOf("year")
                                  .format("YYYY-MM-DD"),
                                dayjs(newYear)
                                  .endOf("year")
                                  .format("YYYY-MM-DD")
                              );
                            }}
                          />
                        </LocalizationProvider>
                      )}
                    </Grid>
                  </Grid>
                </Grid>
                <Grid item xs={12} sx={{ height: "85%" }}>
                  {toggleMY === "date" && (
                    <Chart
                      xAxis={chartData.xAxis}
                      yAxis={chartData.yAxis}
                      interval={0}
                      rotate={0}
                      height="385"
                      date={`${dayjs(date).format("DD-MM-YYYY")}`}
                      gap={50}
                      id={alarmID}
                      desc={desc}
                      axisName={"Hours"}
                    />
                  )}
                  {toggleMY === "month" && (
                    <Chart
                      xAxis={chartData.xAxis}
                      yAxis={chartData.yAxis}
                      interval={0}
                      rotate={30}
                      height="385"
                      date={`${dayjs(month).format("MMMM  YYYY")}`}
                      gap={50}
                      id={alarmID}
                      desc={desc}
                      axisName={""}
                    />
                  )}
                  {toggleMY === "year" && (
                    <Chart
                      xAxis={chartData.xAxis}
                      yAxis={chartData.yAxis}
                      interval={0}
                      rotate={0}
                      height="385"
                      gap={55}
                      date={dayjs(year).format("YYYY")}
                      id={alarmID}
                      desc={desc}
                      axisName={""}
                    />
                  )}
                </Grid>
              </Paper>
            </Grid>
          </Grid>
          <Grid
            item
            xs={12}
            sx={{ marginBottom: "1em", gap: 2, height: 450 }}
            className="center"
          >
            <Grid item xs={4} sx={{ height: "100%" }}>
              <Paper
                elevation={3}
                sx={{
                  borderRadius: `${themes.border.radius}`,
                  height: "100%",
                  p: 1,
                }}
                className="center"
              >
                <TableContainer
                  sx={{
                    height: "100%",
                    borderRadius: `${themes.border.radius}`,
                  }}
                >
                  <Table
                    sx={{ minWidth: 500 }}
                    stickyHeader
                    aria-label="custom pagination table"
                  >
                    <TableHead>
                      <TableRow>
                        <AlarmsTCell colSpan={2}>
                          Scope For Improvement
                        </AlarmsTCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <AlarmsTCell
                          align="left"
                          sx={{ width: "80% !important" }}
                        >
                          Time Optimization Potential
                        </AlarmsTCell>
                        <AlarmsTCell align="center">125 Mins.</AlarmsTCell>
                      </TableRow>
                      <TableRow>
                        <AlarmsTCell
                          align="left"
                          sx={{ width: "80% !important" }}
                        >
                          Scope for Productivity Enhancement
                        </AlarmsTCell>
                        <AlarmsTCell align="center">52 Cu.m.</AlarmsTCell>
                      </TableRow>
                      <TableRow>
                        <AlarmsTCell
                          align="left"
                          sx={{ width: "80% !important" }}
                        >
                          Scope for Energy Optimization
                        </AlarmsTCell>
                        <AlarmsTCell align="center">20KWH</AlarmsTCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
            <Grid item xs={8} sx={{ height: "100%" }}>
              <Paper
                elevation={3}
                sx={{
                  borderRadius: `${themes.border.radius}`,
                  height: "100%",
                  p: 1,
                }}
              >
                <TableContainer
                  sx={{
                    height: "100%",
                    overflowY: "scroll",
                  }}
                >
                  <Table
                    sx={{ minWidth: 500 }}
                    stickyHeader
                    aria-label="custom pagination table"
                  >
                    <TableHead>
                      <TableRow>
                        <AlarmsTCell>Alarm id</AlarmsTCell>
                        <AlarmsTCell>Alarm Description</AlarmsTCell>
                        <AlarmsTCell>Criticality</AlarmsTCell>
                        <AlarmsTCell>No of Occurance</AlarmsTCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {(rowsPerPage > 0
                        ? tableData.slice(
                            page * rowsPerPage,
                            page * rowsPerPage + rowsPerPage
                          )
                        : tableData
                      ).map((row, key) => (
                        <TableRow
                          key={key}
                          sx={{
                            cursor: "pointer",
                            backgroundColor:
                              alarmID === row.id
                                ? `${themes.pie.color7}`
                                : "white",
                            border:
                              alarmID === row.id
                                ? "1px solid white"
                                : "inherit",
                            "&:hover": {
                              backgroundColor:
                                alarmID === row.id
                                  ? "rgb(179, 230, 255,0.8)"
                                  : `${themes.bgColor.light}`,
                            },
                          }}
                          onClick={() => {
                            setAlarmID(row.id);
                            setDesc(row.desc);
                            if (toggleMY === "year") {
                              getChartDataMonthwise(
                                row.id,
                                dayjs(year)
                                  .startOf("year")
                                  .format("YYYY-MM-DD"),
                                dayjs(year).endOf("year").format("YYYY-MM-DD")
                              );
                            } else if (toggleMY === "month") {
                              getChartDataDaywise(
                                row.id,
                                dayjs(
                                  dayjs(dayjs(month).format("YYYY-MM")).toDate()
                                ).format("YYYY-MM-DD"),
                                dayjs(
                                  dayjs(dayjs(month).format("YYYY-MM"))
                                    .endOf("month")
                                    .toDate()
                                ).format("YYYY-MM-DD")
                              );
                            } else {
                              getChartDataHourwise(
                                row.id,
                                dayjs(date).format("YYYY-MM-DD"),
                                dayjs(date).format("YYYY-MM-DD")
                              );
                            }
                          }}
                        >
                          <AlarmsTCell align="center">{row.id}</AlarmsTCell>
                          <AlarmsTCell
                            align="left"
                            sx={{ pl: "80px !important" }}
                          >
                            {row.desc}
                          </AlarmsTCell>
                          <AlarmsTCell align="center">{row.status}</AlarmsTCell>
                          <AlarmsTCell align="center">{row.count}</AlarmsTCell>
                        </TableRow>
                      ))}
                      {emptyRows > 0 && (
                        <TableRow style={{ height: 53 * emptyRows }}>
                          <AlarmsTCell colSpan={6} />
                        </TableRow>
                      )}
                    </TableBody>
                    <TableFooter>
                      <TableRow>
                        <TablePagination
                          rowsPerPageOptions={[
                            6,
                            12,
                            18,
                            24,
                            30,
                            36,
                            42,
                            48,
                            54,
                            60,
                            { label: "All", value: 0 },
                          ]}
                          colSpan={6}
                          count={tableData.length}
                          rowsPerPage={rowsPerPage}
                          page={page}
                          SelectProps={{
                            inputProps: {
                              "aria-label": "rows per page",
                            },
                            native: true,
                          }}
                          onPageChange={handleChangePage}
                          onRowsPerPageChange={handleChangeRowsPerPage}
                          ActionsComponent={TablePaginationActions}
                        />
                      </TableRow>
                    </TableFooter>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          </Grid>
        </Grid>
        <Grid sx={{ marginTop: "1em" }}>
          <Footer />
        </Grid>
      </Grid>
    </HelmetProvider>
  );
};

export default Alarms;
