import ChartTable from "../Components/ChartTable";
import Gauges from "../Components/DashGaugeChart";
import Chart from "../Components/DashChart";
import Footer from "../Components/Footer";
import Grid from "@mui/material/Grid";
import { CSVLink } from "react-csv";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import React, { useEffect, useState } from "react";
import {
  ConcProdPaper,
  DataTableGrid,
  GraphGrid,
  GraphPaper,
} from "../Styles/Styles";
import Navbar from "../Shared/NavbarNew";
import { themes } from "../Theme/themes";
import axios from "axios";
import dayjs from "dayjs";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import excelIcon from "./../Images/excelIcon.png";
import { useDispatch, useSelector } from "react-redux";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { pickersLayoutClasses } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { Helmet, HelmetProvider } from "react-helmet-async";
// import ActivityTracker from "../Utilities/ActivityTracker";
import { fetchPlants } from "../../App/Features/PlantDropdownSlice";
import { Box, CircularProgress } from "@mui/material";
import { useLocation } from "react-router-dom";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../App/Features/setDefaultAsset";

const date = new Date();
const YEAR = date.getFullYear();
const MONTH = date.getFullYear("MMMM");

const Dashboard = () => {
  const [showTable2, setShowTable2] = useState(false);
  const [icon2, setIcon2] = useState(false);
  const [gaugeDay, setGaugeDay] = useState({});
  const [gaugeMon, setGaugeMon] = useState({});
  const [gaugeYear, setGaugeYear] = useState({});
  const [gaugeTarget, setGaugeTarget] = useState({});
  const [gaugeHours, setGaugeHours] = useState(null);
  const [toggleChart, setToggleChart] = useState(true);
  const [yearData, setYearData] = useState([]);
  const [monthData, setMonthData] = useState([]);
  const [dayData, setDayData] = useState([]);
  const [yearDataMon, setYearDataMon] = useState([]);
  const [yearDataConc, setYearDataConc] = useState([]);
  const [monDataMon, setMonDataMon] = useState([]);
  const [monDataProd, setMonDataProd] = useState([]);
  const [dayDataTime, setDayDataTime] = useState([]);
  const [dayDataProd, setDayDataProd] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [namesetB, setNameB] = useState(false);
  const inputs = useSelector((state) => state.fetchAllPlants.data);

  const g_code = useSelector((state) => state.fetchAllPlants.gCode);
  const pName = useSelector((state) => state.fetchAllPlants.pName);
  //const initialPlant = { name: pName, mCode: plantOne, gCode: g_code };

  const [plantName, setPlantName] = useState({
    name: "",
    mCode: "",
    gCode: "",
  });
  const [toggleMY, setToggleMY] = useState("month");
  const [month, setMonth] = useState(dayjs());
  const [date, setDate] = useState(dayjs());
  const [year, setYear] = useState(dayjs());
  const [totalProd, setTotalProd] = useState("");
  const [loading, setLoading] = useState(false);
  const who = useSelector((state) => state.defaultAsset.who);
  const make = useSelector((state) => state.defaultAsset.make);

  const open = Boolean(anchorEl);

  const dispatch = useDispatch();
  const location = useLocation();

  const { item } = location.state || {};
  console.log(JSON.stringify(item));

  const headers = [
    { label: monthData.length > 0 ? "Day" : "Month", key: "val1" },
    { label: "Prod(Cu.m.)", key: "val2" },
  ];

  const plantOne = item.mac_code.toUpperCase();

  const formattedTableData =
    monthData.length > 0
      ? monthData.map((row) => ({
          val1: String(row.val1).padEnd(100, " "),
          val2: row.val2.padEnd(100, " "),
        }))
      : yearData.map((row) => ({
          val1: String(row.val1).padEnd(100, " "),
          val2: row.val2.padEnd(100, " "),
        }));

  const handleYearChange = (newYear) => {
    setYear(newYear);

    getYearWiseChartData(newYear);
    handleClose();
  };
  const handleMonthChange = (newMonth) => {
    setMonth(newMonth);

    getMonthWiseData(newMonth);
    handleClose();
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const toggle2 = () => {
    setIcon2(!icon2);
    setShowTable2(!showTable2);
  };

  const handlePlantChange = (event) => {
    const { value } = event.target;
    const selectedItem = inputs && inputs.find((item) => item.name === value);
    setPlantName({
      name: selectedItem.name,
      mCode: selectedItem.m_code,
      gCode: selectedItem.g_code,
    });
  };

  const getDayWiseData = (day) => {
    setDayData([]);
    setDayDataProd([]);
    setDayDataTime([]);
    const params = {
      json_type: "production hourwise",
      m_code: plantName.mCode,
      g_code: plantName.gCode,
      start: day
        ? dayjs(day).format("YYYY-MM-DD")
        : dayjs().format("YYYY-MM-DD"),
    };
    setLoading(true);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_dashboard",
        params,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        const JsonData = JSON.parse(response.data);
        // console.log(JSON.parse(response.data));
        let times = [];
        let prod = [];
        let data = JsonData.data.map((item) => ({
          val1: item.time,
          val2: item.prod_qty,
        }));

        setDayData(data);

        for (let x in JsonData.data) {
          times.push(JsonData.data[x].time);
          prod.push(JsonData.data[x].prod_qty);
        }
        setDayDataTime(times);
        setDayDataProd(prod);
        setLoading(false);
      })
      .catch((err) => {
        //alert(err);
        //console.log(err);
      });
  };

  const getYearWiseChartData = (year) => {
    setYearData([]);
    setMonDataProd([]);
    setYearDataConc([]);
    const params = {
      json_type: "production yearwise",
      m_code: plantName.mCode,
      g_code: plantName.gCode,
      year: year ? dayjs(year).format("YYYY") : YEAR,
    };
    setLoading(true);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_dashboard",
        params,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        const JsonData = JSON.parse(response.data);
        // console.log(JsonData);
        let months = [];
        let conc = [];
        let data = JsonData.data.map((item) => ({
          val1: item.mon,
          val2: item.conc_prod,
        }));

        // for (let x in JsonData.data) {
        //   data.push(JsonData.data[x]);
        // }
        setYearData(data);

        for (let x in JsonData.data) {
          months.push(JsonData.data[x].mon);
          conc.push(JsonData.data[x].conc_prod);
        }
        setYearDataMon(months);
        setYearDataConc(conc);
        setLoading(false);
      })
      .catch((err) => {
        // alert(err);
      });
  };

  const getMonthWiseData = (mon) => {
    setMonthData([]);
    setMonDataProd([]);
    setMonDataMon([]);
    const params = {
      json_type: "production monthwise",
      m_code: plantName.mCode,
      g_code: plantName.gCode,
      year: mon ? dayjs(mon).format("YYYY") : YEAR,
      month: mon ? dayjs(mon).format("MMMM") : MONTH,
    };
    setLoading(true);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_dashboard",
        params,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        //console.log(JSON.parse(response.data));

        const JsonData = JSON.parse(response.data);
        let date = [];
        let prod = [];
        let data = JsonData.data.map((item) => ({
          val1: item.date,
          val2: item.prod,
        }));
        setMonthData(data);

        for (let x in JsonData.data) {
          date.push(JsonData.data[x].date);
          prod.push(JsonData.data[x].prod);
        }
        setMonDataMon(date);
        setMonDataProd(prod);
        setLoading(false);
      })
      .catch((err) => {
        //alert(err);
        //console.log(err);
      });
  };

  const getGaugeChartData = () => {
    const params = {
      json_type: "total production report",
      m_code: plantName.mCode,
      g_code: plantName.gCode,
      start: dayjs().format("YYYY-MM-DD"),
    };
    setLoading(true);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_dashboard",
        params,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        const JsonData = JSON.parse(response.data);
        // console.log(JsonData);
        let day = JsonData.prod_data.day;
        let month = JsonData.prod_data.mon;
        let year = JsonData.prod_data.year;
        let target = JsonData.prod_data.target;
        let hours = JsonData.run_hrs;
        let prod = JsonData.tot_prod;

        setGaugeDay(day);
        setGaugeMon(month);
        setGaugeYear(year);
        setGaugeTarget(target);
        setGaugeHours(hours);
        setTotalProd(prod);
        setLoading(false);
      })
      .catch((err) => {
        // alert(err);
      });
  };

  let isInitialSetupDone = false;
  useEffect(() => {
    dispatch(fetchPlants());
    // Flag to track initial setup

    // if (!isInitialSetupDone && inputs && inputs.length === 0) {
    //   alert("DashU1");
    //   dispatch(fetchPlants());
    //   isInitialSetupDone = true; // Set the flag to true after initial setup
    // }

    // if (!isInitialSetupDone) {
    //   dispatch(fetchPlants());
    //   isInitialSetupDone = true; // Set the flag to true after initial setup
    // } else {
    //   // alert(JSON.stringify(inputs && inputs.find((item) => item.m_code)));
    //   // const selectedItem =
    //   //   inputs && inputs.find((item) => item.m_code === plantOne);
    //   // alert("Dash1-" + plantOne);
    //   // alert("Dash2-" + JSON.stringify(selectedItem));
    //   // if (selectedItem !== undefined) {
    //   //   setPlantName({
    //   //     name: selectedItem.name,
    //   //     mCode: selectedItem.m_code,
    //   //     gCode: selectedItem.g_code,
    //   //   });
    //   // }
    // }

    // if (!isInitialSetupDone && plantName.mCode && plantName.mCode !== "") {
    //   alert("DashU2");
    //   getGaugeChartData();
    //   getYearWiseChartData();
    //   isInitialSetupDone = true; // Set the flag to true after initial setup
    // }

    // if (!isInitialSetupDone && inputs.length && inputs.length !== 0) {

    //   //isInitialSetupDone = true; // Set the flag to true after initial setup
    // }
  }, []);

  useEffect(() => {
    if (inputs.length !== 0) {
      const selectedItem =
        inputs && inputs.find((item) => item.m_code === plantOne);
      //alert("Dash1-" + plantOne);
      //alert("Dash2-" + JSON.stringify(selectedItem));
      if (selectedItem !== undefined) {
        setPlantName({
          name: selectedItem.name,
          mCode: selectedItem.m_code,
          gCode: selectedItem.g_code,
        });
      }
    }
  }, [inputs]);

  useEffect(() => {
    if (plantName.mCode && plantName.mCode != "") {
      getGaugeChartData();
      // getYearWiseChartData();
    }
  }, [plantName.mCode]);
  useEffect(() => {
    if (plantName.mCode && plantName.mCode != "") {
      getYearWiseChartData(year);
      getMonthWiseData(month);
      getDayWiseData(date);
    }
  }, [plantName.mCode]);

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
        {/* <ActivityTracker /> */}
        <Helmet>
          <title>Batching Plant - Dashboard</title>
        </Helmet>

        <Grid>
          <Grid container sx={{ padding: "0 1rem 0 5px" }}>
            <Navbar item={item} whoNav={who} />
            <DataTableGrid
              item
              xs={12}
              sx={{
                display: "flex",
                gap: 3,
                mt: "8px",
                mb: "10px",
                height: 345,
              }}
            >
              <Grid item xs={2}>
                <GraphPaper sx={{ height: "322px !important" }} elevation={3}>
                  <Grid>
                    <FormControl fullWidth sx={{ paddingTop: "8px" }}>
                      <Select
                        displayEmpty
                        value={plantName.name}
                        onChange={handlePlantChange}
                      >
                        <MenuItem disabled value="">
                          <em>Select Plant Name</em>
                        </MenuItem>
                        {inputs &&
                          inputs.map((item, key) => (
                            <MenuItem key={key} value={item.name}>
                              {item.name}
                            </MenuItem>
                          ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid
                    sx={{
                      mt: 2,
                      p: 2.2,
                      height: 100,
                      backgroundColor: `${themes.main.color3}`,
                      borderRadius: `${themes.border.radius}`,
                      textAlign: "center",
                      fontFamily: `${themes.font.family}`,
                    }}
                  >
                    <Grid sx={{ fontSize: 22 }}>Total Concrete Produced</Grid>
                    <Grid sx={{ fontSize: 26, fontWeight: "bold", mt: 1 }}>
                      {Math.round(totalProd)} Cu.m
                    </Grid>
                  </Grid>
                  <Grid
                    sx={{
                      mt: 2,
                      p: 2.2,
                      height: 100,
                      backgroundColor: `${themes.main.color3}`,
                      borderRadius: `${themes.border.radius}`,
                      textAlign: "center",
                      fontFamily: `${themes.font.family}`,
                    }}
                  >
                    <Grid sx={{ fontSize: 22 }}>Running Hours</Grid>
                    <Grid sx={{ fontSize: 26, fontWeight: "bold", mt: 1 }}>
                      {gaugeHours}
                    </Grid>
                  </Grid>
                </GraphPaper>
              </Grid>
              <Grid item xs={10}>
                <Paper
                  sx={{
                    height: "100%",
                    borderRadius: `${themes.border.radius}`,
                  }}
                  elevation={3}
                  className="center"
                >
                  <Grid item xs={2.4} sx={{ height: "100%" }}>
                    <Grid sx={{ height: "82%", mb: 1 }}>
                      <Gauges
                        day={gaugeDay.pr_act}
                        month={gaugeMon.pr_act}
                        year={gaugeYear.pr_act}
                        dayMax={gaugeDay.pr_tar}
                        monthMax={gaugeMon.pr_tar}
                        yearMax={gaugeYear.pr_tar}
                        dTitle={-35}
                        mTitle={-41}
                        yTitle={-48}
                        dDet={10}
                        mDet={10}
                        yDet={8}
                        unit="Cu.m."
                      />
                    </Grid>
                    <Grid
                      sx={{
                        borderTop: `2.3px solid ${themes.bgColor.main}`,
                        p: 1,
                        ml: 5,
                        mr: 5,
                        height: "18%",
                        fontSize: "1.6rem",
                        textAlign: "center",
                        fontFamily: `${themes.font.family}`,
                      }}
                    >
                      Productivity
                    </Grid>
                  </Grid>
                  <Grid item xs={2.4} sx={{ height: "100%" }}>
                    <Grid sx={{ height: "82%", mb: 1 }}>
                      <Gauges
                        day={gaugeDay.eff}
                        month={gaugeMon.eff}
                        year={gaugeYear.eff}
                        dayMax={100}
                        monthMax={100}
                        yearMax={100}
                        dTitle={-20}
                        mTitle={-25}
                        yTitle={-27}
                        dDet={12}
                        mDet={14}
                        yDet={12}
                        unit="%"
                      />
                    </Grid>
                    <Grid
                      sx={{
                        borderTop: `2.3px solid ${themes.bgColor.main}`,
                        p: 1,
                        ml: 5,
                        mr: 5,
                        height: "18%",
                        fontSize: "1.6rem",
                        textAlign: "center",
                        fontFamily: `${themes.font.family}`,
                      }}
                    >
                      Efficiency
                    </Grid>
                  </Grid>
                  <Grid item xs={2.4} sx={{ height: "100%" }}>
                    <Grid sx={{ height: "82%", mb: 1 }}>
                      <Gauges
                        day={gaugeDay.mix_act}
                        month={gaugeMon.mix_act}
                        year={gaugeYear.mix_act}
                        dayMax={gaugeDay.mix_tar}
                        monthMax={gaugeMon.mix_tar}
                        yearMax={gaugeYear.mix_tar}
                        dTitle={-20}
                        mTitle={-21}
                        yTitle={-24}
                        dDet={8}
                        mDet={10}
                        yDet={15}
                        unit=""
                      />
                    </Grid>
                    <Grid
                      sx={{
                        borderTop: `2.3px solid ${themes.bgColor.main}`,
                        p: 1,
                        ml: 5,
                        mr: 5,
                        height: "18%",
                        fontSize: "1.6rem",
                        textAlign: "center",
                        fontFamily: `${themes.font.family}`,
                      }}
                    >
                      Mixer Run Hrs
                    </Grid>
                  </Grid>
                  <Grid item xs={2.4} sx={{ height: "100%" }}>
                    <Grid sx={{ height: "82%", mb: 1 }}>
                      <Gauges
                        day={gaugeDay.uti}
                        month={gaugeMon.uti}
                        year={gaugeYear.uti}
                        dayMax={100}
                        monthMax={100}
                        yearMax={100}
                        dTitle={-22}
                        mTitle={-26}
                        yTitle={-30}
                        dDet={10}
                        mDet={15}
                        yDet={15}
                        unit="%"
                      />
                    </Grid>
                    <Grid
                      sx={{
                        borderTop: `2.3px solid ${themes.bgColor.main}`,
                        p: 1,
                        ml: 5,
                        mr: 5,
                        height: "18%",
                        fontSize: "1.6rem",
                        textAlign: "center",
                        fontFamily: `${themes.font.family}`,
                      }}
                    >
                      Utilisation
                    </Grid>
                  </Grid>
                  <Grid item xs={2.4} sx={{ height: "100%" }}>
                    <Grid sx={{ height: "82%", mb: 1 }}>
                      <Gauges
                        day={gaugeDay.prod_act}
                        month={gaugeMon.prod_act}
                        year={gaugeYear.prod_act}
                        dayMax={gaugeDay.prod_tar}
                        monthMax={gaugeMon.prod_tar}
                        yearMax={gaugeYear.prod_tar}
                        dTitle={-45}
                        mTitle={-50}
                        yTitle={-65}
                        dDet={9}
                        mDet={18}
                        yDet={15}
                        unit="Cu.m"
                      />
                    </Grid>
                    <Grid
                      sx={{
                        borderTop: `2.3px solid ${themes.bgColor.main}`,
                        p: 1,
                        ml: 5,
                        mr: 5,
                        height: "18%",
                        fontSize: "1.6rem",
                        textAlign: "center",
                        fontFamily: `${themes.font.family}`,
                      }}
                    >
                      Conc. Produced
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
            </DataTableGrid>

            <GraphGrid
              item
              xs={12}
              sx={{
                display: "flex",
                height: 530,
                marginBottom: "1rem",
                mt: "10px",
              }}
            >
              <ConcProdPaper sx={{ pl: "16px", pr: "16px" }}>
                <Grid
                  item
                  xs={12}
                  lg={12}
                  md={12}
                  sm={12}
                  className="spaceAround"
                  sx={{
                    height: 60,
                    borderBottom: `2px solid ${themes.bgColor.main}`,
                    fontSize: 20,
                    fontWeight: "bold",
                    flexGrow: 1,
                  }}
                >
                  <Grid
                    item
                    xs={8.5}
                    lg={8.5}
                    md={8.5}
                    sm={8.5}
                    className="end"
                    sx={{ pr: "15%" }}
                  >
                    <Grid
                      sx={{
                        paddingRight: 1,
                        fontFamily: `${themes.font.family}`,
                        fontSize: "1.5rem",
                      }}
                    >
                      Concrete Production
                    </Grid>
                    -
                    <Grid
                      sx={{
                        paddingLeft: 1,
                        cursor: "pointer",
                        fontFamily: `${themes.font.family}`,
                        fontSize: "1.5rem",
                      }}
                      onClick={(e) => {
                        handleYearChange(e.target.value);
                        setMonth(null);
                      }}
                    >
                      {toggleMY === "date" &&
                        `${dayjs(date).format("DD MMMM YYYY")}`}
                      {toggleMY === "month" &&
                        `${dayjs(month).format("MMMM YYYY")}`}
                      {toggleMY === "year" && dayjs(year).format("YYYY")}
                    </Grid>
                  </Grid>
                  <Grid
                    item
                    xs={3.5}
                    lg={3.5}
                    md={3.5}
                    sm={3.5}
                    className="spaceBetween"
                  >
                    <Grid>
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
                        <ToggleButton value="date">Date</ToggleButton>
                        <ToggleButton value="month">Month</ToggleButton>
                        <ToggleButton value="year">Year</ToggleButton>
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
                            views={["day"]}
                            value={date}
                            format="DD-MM-YYYY"
                            onChange={(newDate) => {
                              //alert(newDate);
                              setDate(newDate);
                              getDayWiseData(newDate);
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
                            openTo={"month"}
                            views={["year", "month"]}
                            value={month}
                            onChange={(newMonth) => {
                              handleMonthChange(newMonth);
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
                            }}
                          />
                        </LocalizationProvider>
                      )}
                    </Grid>
                  </Grid>
                </Grid>
                <Grid
                  item
                  xs={12}
                  lg={12}
                  md={12}
                  sm={12}
                  className="spaceBetween"
                >
                  <Grid item xs={3.1}>
                    {toggleMY === "date" && (
                      <ChartTable
                        data={dayData}
                        label={"Time"}
                        loading={loading}
                      />
                    )}
                    {toggleMY === "month" && (
                      <ChartTable
                        data={monthData}
                        label={"Date"}
                        loading={loading}
                      />
                    )}
                    {toggleMY === "year" && (
                      <ChartTable
                        data={yearData}
                        label={"Month"}
                        loading={loading}
                      />
                    )}
                  </Grid>
                  <Grid item xs={8.9}>
                    {toggleMY === "date" && (
                      <>
                        {loading === true ? (
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                            }}
                          >
                            <CircularProgress
                              size={100}
                              sx={{
                                justifyContent: "center",
                              }}
                            />
                          </Box>
                        ) : (
                          <Chart
                            xAxis={dayDataTime}
                            yAxis={dayDataProd}
                            interval={0}
                            rotate={30}
                            width="100%"
                            height="450"
                            yr={`${dayjs(date).format("DD MMMM YYYY")}`}
                            gap={50}
                            loading={loading}
                          />
                        )}
                      </>
                    )}
                    {toggleMY === "month" && (
                      <>
                        {loading === true ? (
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                            }}
                          >
                            <CircularProgress
                              size={100}
                              sx={{
                                justifyContent: "center",
                              }}
                            />
                          </Box>
                        ) : (
                          <Chart
                            xAxis={monDataMon}
                            yAxis={monDataProd}
                            interval={0}
                            rotate={30}
                            width="100%"
                            height="450"
                            yr={`${dayjs(month).format("MMMM  YYYY")}`}
                            gap={50}
                            loading={loading}
                          />
                        )}
                      </>
                    )}
                    {toggleMY === "year" && (
                      <>
                        {loading === true ? (
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                            }}
                          >
                            <CircularProgress
                              size={100}
                              sx={{
                                justifyContent: "center",
                              }}
                            />
                          </Box>
                        ) : (
                          <Chart
                            xAxis={yearDataMon}
                            yAxis={yearDataConc}
                            interval={0}
                            rotate={0}
                            width="100%"
                            height="450"
                            yr={year ? dayjs(year).format("YYYY") : YEAR}
                            gap={68}
                            loading={loading}
                          />
                        )}
                      </>
                    )}
                  </Grid>
                  {/* <Grid item xs={0.3}>
                    <TooltipChart
                      title="Download Excel"
                      sx={{
                        backgroundColor: "transparent",
                        color: `${themes.bgColor.hover}`,
                      }}
                    >
                      <Grid>
                        <CSVLink
                          style={{
                            textDecoration: "none",
                            color: "white",
                          }}
                          className="csvStyle"
                          data={formattedTableData}
                          headers={headers}
                          filename={
                            monthData.length > 0
                              ? "Concrete Production Daywise.csv"
                              : "Concrete Production Monthwise.csv"
                          }
                        >
                          <img
                            src={excelIcon}
                            style={{
                              width: 32,
                              height: 32,
                              opacity: 0.4,
                            }}
                          />
                        </CSVLink>
                      </Grid>
                    </TooltipChart>
                  </Grid> */}
                </Grid>
              </ConcProdPaper>
            </GraphGrid>
          </Grid>
        </Grid>
        <Grid sx={{ marginTop: "1em" }}>
          <Footer />
        </Grid>
      </Grid>
    </HelmetProvider>
  );
};

export default Dashboard;
