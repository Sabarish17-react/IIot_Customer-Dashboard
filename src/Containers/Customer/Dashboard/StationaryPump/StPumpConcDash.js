import React, { useEffect, useState } from "react";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import {
  Box,
  FormControl,
  Grid,
  IconButton,
  LinearProgress,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Typography,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { themes } from "../../../../Themes/Themes";
import dayjs from "dayjs";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import BarChartBoom from "../../../../Chart/BarChartBoom";
import axios from "axios";
import CircularProgress from "@mui/material/CircularProgress";
import { Label } from "@mui/icons-material";
import { InlineIcon } from "@iconify/react";
import Papa from "papaparse"; // Import PapaParse
import Gauges from "../../../../BatchingPlant/Components/DashGaugeChart";
import BoomGauge from "../../../../Chart/BoomGauge";
import Footer from "../../../../Components/Footer";
import { useLocation } from "react-router-dom";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../../../App/Features/setDefaultAsset";

const StPumpConcDash = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const who = useSelector((state) => state.defaultAsset.who);
  const make = useSelector((state) => state.defaultAsset.make);

  const selectedTheme = getStyle(make);

  const [toggleMY, setToggleMY] = useState("month");
  const [month, setMonth] = useState(dayjs());
  const [date, setDate] = useState(dayjs());
  const [year, setYear] = useState(dayjs());
  const [yearDataMon, setYearDataMon] = useState([]);
  const [yearDataHrs, setYearDataHrs] = useState([]);
  const [monDataMon, setMonDataMon] = useState([]);
  const [monDataHrs, setMonDataHrs] = useState([]);
  const [dayDataTime, setDayDataTime] = useState([]);
  const [dayDataProd, setDayDataProd] = useState([]);

  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);
  // const [loading3, setLoading3] = useState(false);
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(6);
  const [Utilisationday, setUtilisationDay] = useState([]);
  const [Utilisationdmonth, setUtilisationMonth] = useState([]);
  const [Utilisationyear, setUtilisationYear] = useState([]);
  const [Efficiencyday, setEfficiencyDay] = useState([]);
  const [Efficiencydmonth, setEfficiencyMonth] = useState([]);
  const [Efficiencyyear, setEfficiencyYear] = useState([]);
  const [Productivityday, setProductivityDay] = useState([]);
  const [Productvitydmonth, setProductivityMonth] = useState([]);
  const [Productivityyear, setProductivityYear] = useState([]);
  const [tarProductivity, setTarproductivity] = useState([]);
  const [concpumpday, setConcpumpDay] = useState([]);
  const [concpumpmonth, setConcpumpMonth] = useState([]);
  const [concpumpyear, setConcpumpYear] = useState([]);
  const [cphrsday, setCphrsDay] = useState([]);
  const [cphrsmonth, setcphrsMonth] = useState([]);
  const [cphrsyear, setcphrsYear] = useState([]);
  const [totConcpump, setTotConcpump] = useState([]);
  const [totcphrs, setTotCphrs] = useState([]);
  const [totptohrs, setTotPtohrs] = useState([]);
  const [webliveupdate, setWebliveUpdate] = useState("");
  const location = useLocation();
  const dispatch = useDispatch();

  const { item } = location.state || {};
  console.log(JSON.stringify(item));

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getDetailsInfo = () => {
    const machCode = item.mac_code.toUpperCase();
    const params = {
      json_type: "consolidated conc pump data",
      prod: assignedCode,
      mac: machCode,
    };
    console.log(params);
    setLoading2(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/p007_conc_pump_hrs`,
        JSON.stringify(params),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        const JsonData = JSON.parse(response.data);

        setUtilisationDay(JsonData.data[0].d_uti);
        setUtilisationMonth(JsonData.data[0].m_uti);
        setUtilisationYear(JsonData.data[0].y_uti);
        setEfficiencyDay(JsonData.data[0].d_eff);
        setEfficiencyMonth(JsonData.data[0].m_eff);
        setEfficiencyYear(JsonData.data[0].y_eff);
        setCphrsDay(JsonData.data[0].d_cp);
        setcphrsMonth(JsonData.data[0].m_cp);
        setcphrsYear(JsonData.data[0].y_cp);
        setConcpumpDay(JsonData.data[0].d_conc);
        setConcpumpMonth(JsonData.data[0].m_conc);
        setConcpumpYear(JsonData.data[0].y_conc);
        setTotConcpump(JsonData.data[0].t_conc);
        setTotCphrs(JsonData.data[0].t_cp);
        setTotPtohrs(JsonData.data[0].t_pto);
        setTarproductivity(JsonData.data[0].t_rate);
        setProductivityDay(JsonData.data[0].d_rate);
        setProductivityMonth(JsonData.data[0].m_rate);
        setProductivityYear(JsonData.data[0].y_rate);
        setLoading2(false);
      });
  };

  const handleDateChange = (date) => {
    const machCode = item.mac_code.toUpperCase();
    const params = {
      json_type: "hourwise conc pump hours",
      prod: assignedCode,
      mac: machCode,
      st_date: dayjs(date).format("YYYY-MM-DD"),
      end_date: dayjs(date).format("YYYY-MM-DD"),
    };
    console.log(params);
    setLoading1(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/p007_conc_pump_hrs`,
        JSON.stringify(params),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));

        let todayDetais = JSON.parse(response.data).data.map((item) => ({
          day: item.date,
          qty: item.qty,
          hrs: item.hrs,
        }));
        setData(todayDetais);
        console.log(todayDetais);

        let hrs = [];
        let prod = [];

        for (let x in JSON.parse(response.data).data) {
          hrs.push(JSON.parse(response.data).data[x].hrs);
          prod.push(JSON.parse(response.data).data[x].qty);
        }
        setDayDataTime(hrs);
        setDayDataProd(prod);
        setLoading1(false);
      });
  };

  const handleMonthChange = (newMonth) => {
    const machCode = item.mac_code.toUpperCase();
    const fromDate = newMonth.startOf("month");

    const currentDate = dayjs();

    const toDate = currentDate.isBefore(newMonth.endOf("month"))
      ? currentDate
      : newMonth.endOf("month");

    const formattedFromDate = fromDate.format("YYYY-MM-DD");
    const formattedToDate = toDate.format("YYYY-MM-DD");
    console.log("Month range:", formattedFromDate, formattedToDate);
    const params = {
      json_type: "daywise conc pump hour",
      prod: assignedCode,
      mac: machCode,
      st_date: formattedFromDate,
      end_date: formattedToDate,
    };
    console.log(params);
    setLoading1(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/p007_conc_pump_hrs`,
        JSON.stringify(params),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));

        let monthDetais = JSON.parse(response.data).data.map((item) => ({
          date: item.date,
          qty: item.qty,
          hrs: item.hrs,
        }));
        setData(monthDetais);
        console.log(monthDetais);

        let date = [];
        let prod = [];

        for (let x in JSON.parse(response.data).data) {
          date.push(JSON.parse(response.data).data[x].date);
          prod.push(JSON.parse(response.data).data[x].qty);
        }
        setMonDataHrs(date);
        setMonDataMon(prod);
        setLoading1(false);
      });
  };

  const handleYearChange = (newYear) => {
    const machCode = item.mac_code.toUpperCase();
    const fromDate = newYear.startOf("year");
    const currentDate = dayjs();

    const toDate = currentDate.isBefore(newYear.endOf("year"))
      ? currentDate
      : newYear.endOf("year");

    const formattedFromDate = fromDate.format("YYYY-MM-DD");
    const formattedToDate = toDate.format("YYYY-MM-DD");

    const params = {
      json_type: "monthwise conc pump hour",
      prod: assignedCode,
      mac: machCode,
      st_date: formattedFromDate,
      end_date: formattedToDate,
    };
    console.log(params);
    setLoading1(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/p007_conc_pump_hrs`,
        JSON.stringify(params),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));

        let yearDetais = JSON.parse(response.data).data.map((item) => ({
          month: item.date,
          qty: item.qty,
          hrs: item.hrs,
        }));
        setData(yearDetais);
        console.log(yearDetais);

        let month = [];
        let prod = [];

        for (let x in JSON.parse(response.data).data) {
          month.push(JSON.parse(response.data).data[x].date);
          prod.push(JSON.parse(response.data).data[x].qty);
        }
        setYearDataHrs(month);
        setYearDataMon(prod);
        setLoading1(false);
      });
  };
  const handleCSVDownload = () => {
    if (!data || data.length === 0) {
      // Do not attempt to download if there is no data
      return;
    }

    // Define headers based on the toggleMY value
    const headers = [
      toggleMY === "date"
        ? "Hours"
        : toggleMY === "month"
        ? "Date"
        : toggleMY === "year"
        ? "Month"
        : "",
      "Prod(Cu.m.)",
    ];

    // Map data based on the toggleMY value
    const dataToDownload = data.map((row) => [
      toggleMY === "date"
        ? `'${row.hours}`
        : toggleMY === "month"
        ? `'${row.date}`
        : toggleMY === "year"
        ? row.month
        : "",
      toggleMY === "date"
        ? row.prodDay
        : toggleMY === "month"
        ? row.prodmonth
        : toggleMY === "year"
        ? row.prodYear
        : "",
      // Add more fields as needed
    ]);

    // Combine headers and data
    const csvData = [headers, ...dataToDownload];

    // Convert data to CSV format using Papa Parse
    const csv = Papa.unparse(csvData);

    // Create a Blob containing the CSV data
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

    // Create a link element to trigger the download
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute("download", "table_data.csv");
    document.body.appendChild(link);

    // Trigger the download
    link.click();

    // Cleanup
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    if (toggleMY === "date") {
      handleDateChange(dayjs());

      setDate(dayjs());
    } else if (toggleMY === "month") {
      handleMonthChange(dayjs());

      setMonth(dayjs());
    } else if (toggleMY === "year") {
      handleYearChange(dayjs());
      setYear(dayjs());
    }
  }, [toggleMY, assignedCode, item]);
  useEffect(() => {
    getDetailsInfo();
    setPage(0);
    setMonth(dayjs());
    setYear(dayjs());
    setDate(dayjs());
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
      setMonth(dayjs());
      setYear(dayjs());
      setDate(dayjs());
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
      setMonth(dayjs());
      setYear(dayjs());
      setDate(dayjs());
    }
  }, [item, who, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(resetAssignedCode());
    };
  }, [dispatch]);

  const Concpumpperhr = (totConcpump / totcphrs).toFixed(2);

  return (
    <React.Fragment>
      <Grid>
        {(who === "customer" || who === "Customer") && (
          <Customer_NavBar notification={true} item={item} whoNav={who} />
        )}
        {(who === "Oem" || who === "OEM" || who === "oem") && (
          <Oem_Navbar notification={true} item={item} whoNav={who} />
        )}
      </Grid>

      <Grid item xs={12} md={12} lg={12} sx={{ pl: 1, pr: 1 }}>
        <AssetInfo
          webliveupdate={webliveupdate}
          itemDetils={item}
          navList={"Conc.Dashboard"}
        />
      </Grid>

      <Grid container spacing={1} sx={{ pl: 1, pr: 0.5, pt: 2 }}>
        <Grid item width={"20%"} sx={{ height: 330 }}>
          <Paper elevation={3} sx={{ padding: 1.3, height: "100%" }}>
            <Grid
              sx={{
                height: "30%",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                  textAlign: "center",
                  alignContent: "center",
                  justifyContent: "center",
                  // backgroundColor: "#b3ffee",
                  borderTopRightRadius: "15px",
                  borderTopLeftRadius: "15px",
                  height: "40%",
                  color: "#8c8c8c",
                }}
              >
                Conc.Pumped
              </Typography>

              <Typography
                sx={{
                  fontFamily: "Times New Roman",
                  textAlign: "center",
                  fontWeight: "bold",
                  height: "60%",
                  // backgroundColor: "#b3ffee",
                  borderBottomRightRadius: "15px",
                  borderBottomLeftRadius: "15px",
                }}
              >
                <span style={{ fontSize: "1.8rem", color: "#4d4d4d" }}>
                  {totConcpump}
                </span>{" "}
                <span style={{ fontSize: "1.2rem" }}>Cu.m</span>
              </Typography>
            </Grid>
            <Grid sx={{ height: "30%", mt: 2 }}>
              <Typography
                sx={{
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                  textAlign: "center",
                  alignContent: "center",
                  justifyContent: "center",
                  // backgroundColor: "#b3ffee",
                  borderTopRightRadius: "15px",
                  borderTopLeftRadius: "15px",
                  height: "40%",
                  color: "#8c8c8c",
                }}
              >
                Conc.Pumping Hrs
              </Typography>

              <Typography
                sx={{
                  fontFamily: "Times New Roman",
                  textAlign: "center",
                  fontWeight: "bold",
                  height: "60%",
                  // backgroundColor: "#b3ffee",
                  borderBottomRightRadius: "15px",
                  borderBottomLeftRadius: "15px",
                }}
              >
                <span style={{ fontSize: "1.8rem", color: "#4d4d4d" }}>
                  {totcphrs}
                </span>{" "}
                <span style={{ fontSize: "1.2rem" }}>Hrs</span>
              </Typography>
            </Grid>
            <Grid sx={{ height: "30%", mt: 2 }}>
              <Typography
                sx={{
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                  textAlign: "center",
                  alignContent: "center",
                  justifyContent: "center",
                  // backgroundColor: "#b3ffee",
                  borderTopRightRadius: "15px",
                  borderTopLeftRadius: "15px",
                  height: "40%",
                  color: "#8c8c8c",
                }}
              >
                Conc.Pumped per Hrs
              </Typography>

              <Typography
                sx={{
                  fontFamily: "Times New Roman",
                  textAlign: "center",
                  fontWeight: "bold",
                  height: "60%",
                  // backgroundColor: "#b3ffee",
                  borderBottomRightRadius: "15px",
                  borderBottomLeftRadius: "15px",
                }}
              >
                <span style={{ fontSize: "1.8rem", color: "#4d4d4d" }}>
                  {Concpumpperhr}
                </span>{" "}
                <span style={{ fontSize: "1.2rem" }}>Hrs</span>
              </Typography>
            </Grid>
          </Paper>
        </Grid>
        <Grid item width={"20%"} sx={{ height: 330 }}>
          <Paper elevation={4} sx={{ height: "100%" }}>
            <Grid sx={{ height: "82%", mb: 1 }}>
              {loading2 ? (
                <CircularProgress
                  style={{
                    height: 100,
                    width: 100,
                    color: `${selectedTheme.main}`,
                    justifyContent: "center",
                  }}
                />
              ) : (
                <BoomGauge
                  day={Productivityday}
                  month={Productvitydmonth}
                  year={Productivityyear}
                  dayMax={tarProductivity}
                  monthMax={tarProductivity}
                  yearMax={tarProductivity}
                  dTitle={-35}
                  mTitle={-41}
                  yTitle={-48}
                  dDet={10}
                  mDet={10}
                  yDet={8}
                  unit="Cu.m."
                />
              )}
              {loading2 ? (
                ""
              ) : (
                <Grid
                  sx={{ height: "18%", padding: "0px 10px 0px 10px", mb: 2 }}
                >
                  <hr
                    style={{
                      border: "1px solid rgb(0, 104, 82 ,0.4)",
                      margin: "0px",
                    }}
                  />
                  <Typography
                    sx={{
                      fontFamily: "Times New Roman",
                      textAlign: "center",
                      fontSize: "1.5rem",
                    }}
                  >
                    Productivity
                  </Typography>
                </Grid>
              )}
            </Grid>
          </Paper>
        </Grid>
        <Grid item width={"20%"} sx={{ height: 330 }}>
          <Paper elevation={4} sx={{ height: "100%" }}>
            <Grid sx={{ height: "82%", mb: 1 }}>
              {loading2 ? (
                <CircularProgress
                  style={{
                    height: 100,
                    width: 100,
                    color: `${selectedTheme.main}`,
                    justifyContent: "center",
                  }}
                />
              ) : (
                <BoomGauge
                  day={Efficiencyday}
                  month={Efficiencydmonth}
                  year={Efficiencyyear}
                  dayMax={100}
                  monthMax={100}
                  yearMax={100}
                  dTitle={-35}
                  mTitle={-41}
                  yTitle={-48}
                  dDet={10}
                  mDet={10}
                  yDet={8}
                  unit="%"
                />
              )}
              {loading2 ? (
                ""
              ) : (
                <Grid
                  sx={{ height: "18%", padding: "0px 10px 0px 10px", mb: 2 }}
                >
                  <hr
                    style={{
                      border: "1px solid rgb(0, 104, 82 ,0.4)",
                      margin: "0px",
                      // color: "#5397ac",
                    }}
                  />
                  <Typography
                    sx={{
                      fontFamily: "Times New Roman",
                      textAlign: "center",
                      fontSize: "1.5rem",
                    }}
                  >
                    Efficiency
                  </Typography>
                </Grid>
              )}
            </Grid>
          </Paper>
        </Grid>
        <Grid item width={"20%"} sx={{ height: 330 }}>
          <Paper elevation={4} sx={{ height: "100%" }}>
            <Grid sx={{ height: "82%", mb: 1 }}>
              {loading2 ? (
                <CircularProgress
                  style={{
                    height: 100,
                    width: 100,
                    color: `${selectedTheme.main}`,
                    justifyContent: "center",
                  }}
                />
              ) : (
                <BoomGauge
                  day={Utilisationday}
                  month={Utilisationdmonth}
                  year={Utilisationyear}
                  dayMax={100}
                  monthMax={100}
                  yearMax={100}
                  dTitle={-35}
                  mTitle={-41}
                  yTitle={-48}
                  dDet={10}
                  mDet={10}
                  yDet={8}
                  unit="%"
                />
              )}
              {loading2 ? (
                ""
              ) : (
                <Grid
                  sx={{ height: "18%", padding: "0px 10px 0px 10px", mb: 2 }}
                >
                  <hr
                    style={{
                      border: "1px solid rgb(0, 104, 82 ,0.4)",
                      margin: "0px",
                    }}
                  />
                  <Typography
                    sx={{
                      fontFamily: "Times New Roman",
                      textAlign: "center",
                      fontSize: "1.5rem",
                    }}
                  >
                    Utilisation
                  </Typography>
                </Grid>
              )}
            </Grid>
          </Paper>
        </Grid>
        <Grid item width={"20%"} sx={{ height: 330 }}>
          <Paper elevation={3} sx={{ height: "100%" }}>
            <Grid>
              <TableContainer sx={{ padding: 1 }}>
                <Table style={{ height: 190 }}>
                  <TableBody>
                    <TableRow>
                      <TableCell
                        align="center"
                        sx={{
                          width: "35%",
                          fontSize: "1.5rem",
                          fontFamily: "Times New Roman",
                          borderBottom: "none",
                          // backgroundColor: "#b3ffee",
                          borderTopLeftRadius: "15px",
                          borderBottomLeftRadius: "15px",
                          color: "#4d4d4d",
                        }}
                      >
                        {cphrsday}
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          width: "30%",
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                          // backgroundColor: "#b3ffee",
                          borderBottom: "none",
                          color: "#8c8c8c",
                        }}
                      >
                        Day
                      </TableCell>

                      <TableCell
                        align="center"
                        sx={{
                          width: "35%",
                          fontSize: "1.5rem",
                          fontFamily: "Times New Roman",
                          // backgroundColor: "#b3ffee",
                          borderTopRightRadius: "15px",
                          borderBottomRightRadius: "15px",
                          borderBottom: "none",
                          color: "#4d4d4d",
                        }}
                      >
                        {concpumpday}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell sx={{ borderBottom: "none" }}></TableCell>
                      <TableCell sx={{ borderBottom: "none" }}></TableCell>
                      <TableCell sx={{ borderBottom: "none" }}></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        align="center"
                        sx={{
                          width: "35%",
                          fontSize: "1.5rem",
                          fontFamily: "Times New Roman",
                          borderBottom: "none",
                          // backgroundColor: "#b3ffee",
                          borderTopLeftRadius: "15px",
                          borderBottomLeftRadius: "15px",
                          color: "#4d4d4d",
                        }}
                      >
                        {cphrsmonth}
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          width: "30%",
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                          borderBottom: "none",
                          color: "#8c8c8c",
                          // backgroundColor: "#b3ffee",
                        }}
                      >
                        Month
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          width: "35%",
                          fontSize: "1.5rem",
                          fontFamily: "Times New Roman",

                          // backgroundColor: "#b3ffee",
                          borderTopRightRadius: "15px",
                          borderBottomRightRadius: "15px",
                          borderBottom: "none",
                          color: "#4d4d4d",
                        }}
                      >
                        {concpumpmonth}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell sx={{ borderBottom: "none" }}></TableCell>
                      <TableCell sx={{ borderBottom: "none" }}></TableCell>
                      <TableCell sx={{ borderBottom: "none" }}></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        align="center"
                        sx={{
                          width: "35%",
                          fontSize: "1.5rem",
                          fontFamily: "Times New Roman",
                          borderBottom: "none",
                          borderBottom: "none",
                          // backgroundColor: "#b3ffee",
                          borderTopLeftRadius: "15px",
                          borderBottomLeftRadius: "15px",
                          color: "#4d4d4d",
                        }}
                      >
                        {cphrsyear}
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          width: "30%",
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                          borderBottom: "none",
                          color: "#8c8c8c",
                          // backgroundColor: "#b3ffee",
                        }}
                      >
                        Year
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          width: "35%",
                          fontSize: "1.5rem",
                          fontFamily: "Times New Roman",
                          borderBottom: "none",
                          // backgroundColor: "#b3ffee",
                          borderTopRightRadius: "15px",
                          borderBottomRightRadius: "15px",
                          borderBottom: "none",
                          color: "#4d4d4d",
                        }}
                      >
                        {concpumpyear}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>

            <Grid>
              <hr
                style={{
                  border: "1px solid rgb(0, 104, 82 ,0.4)",
                  margin: "0px",
                }}
              />
            </Grid>

            <Grid
              item
              width={"100%"}
              sx={{ display: "flex", flexDirection: "row" }}
            >
              <Grid width={"35%"}>
                <Typography
                  sx={{
                    textAlign: "center",
                    fontSize: "1.4rem",
                    fontFamily: "Times New Roman",
                  }}
                >
                  CP Hrs
                </Typography>
              </Grid>
              <Grid width={"30%"}>
                <Typography
                  sx={{
                    textAlign: "left",
                    fontSize: "1.4rem",
                    fontFamily: "Times New Roman",
                  }}
                ></Typography>
              </Grid>
              <Grid width={"35%"}>
                <Typography
                  sx={{
                    textAlign: "left",
                    fontSize: "1.4rem",
                    fontFamily: "Times New Roman",
                  }}
                >
                  Conc.Pumped{" "}
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={1} sx={{ pl: 1, pr: 0.5, pt: 2 }}>
        <Grid
          item
          xs={12}
          sm={6}
          md={3}
          sx={{ pl: 1, pr: 1, pt: 2, height: "100%" }}
        >
          <Paper elevation={4} sx={{ padding: 2.5, borderRadius: "10px" }}>
            <Typography
              sx={{
                textAlign: "center",
                fontFamily: "Times New Roman",
                display: "flex",
                justifyContent: "center", // Add this line to center the content
              }}
            >
              {toggleMY === "date" ? (
                <TableCell
                  sx={{
                    fontSize: "1.4rem",
                    borderBottom: "none",
                    padding: 0,
                  }}
                >
                  Date - {dayjs(date).format("DD-MM-YYYY")}
                </TableCell>
              ) : toggleMY === "month" ? (
                <TableCell
                  align="center"
                  sx={{ fontSize: "1.4rem", borderBottom: "none", padding: 0 }}
                >
                  {dayjs(month).format("MMMM  YYYY")}
                </TableCell>
              ) : toggleMY === "year" ? (
                <TableCell
                  align="center"
                  sx={{ fontSize: "1.4rem", borderBottom: "none", padding: 0 }}
                >
                  Year -{dayjs(year).format("YYYY")}
                </TableCell>
              ) : (
                ""
              )}
            </Typography>
            <hr
              style={{
                border: `1px solid ${selectedTheme.main}`,
              }}
            />

            {loading1 ? (
              <TableContainer>
                <Table>
                  <TableBody>
                    <TableRow>
                      <TableCell align="center" colSpan={4}>
                        <CircularProgress
                          style={{
                            height: 100,
                            width: 100,
                            color: `${selectedTheme.main}`,
                            justifyContent: "center",
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <React.Fragment>
                <TableContainer
                  sx={{
                    width: "100%",
                    height: 470,
                  }}
                >
                  <Table
                    aria-label="custom pagination table"
                    sx={{
                      width: "100%",
                    }}
                  >
                    <TableHead>
                      <TableRow
                        sx={{
                          backgroundColor: `${selectedTheme.main}`,
                          "& .MuiTableCell-root": {
                            color: "white",
                            fontFamily: "Times New Roman",
                          },
                        }}
                      >
                        {toggleMY === "date" ? (
                          <TableCell align="center" sx={{ fontSize: "1.3rem" }}>
                            Hours
                          </TableCell>
                        ) : toggleMY === "month" ? (
                          <TableCell align="center" sx={{ fontSize: "1.3rem" }}>
                            Date
                          </TableCell>
                        ) : toggleMY === "year" ? (
                          <TableCell align="center" sx={{ fontSize: "1.3rem" }}>
                            Month
                          </TableCell>
                        ) : (
                          ""
                        )}
                        <TableCell
                          sx={{ fontSize: "1.3rem", pr: 2 }}
                          align="center"
                        >
                          Qty(Cu.m.)
                        </TableCell>
                        <TableCell
                          sx={{ fontSize: "1.3rem", pr: 2 }}
                          align="center"
                        >
                          Hours
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {data &&
                        data
                          .slice(
                            page * rowsPerPage,
                            page * rowsPerPage + rowsPerPage
                          )
                          .map((row) => {
                            return (
                              <React.Fragment>
                                <TableRow key={row}>
                                  <TableCell
                                    align="center"
                                    sx={{
                                      fontSize: "1.3rem",
                                      fontFamily: "Times New Roman",
                                      borderBottom: `2px solid ${selectedTheme.main}`,
                                    }}
                                  >
                                    {toggleMY === "date"
                                      ? row.day
                                      : toggleMY === "month"
                                      ? row.date
                                      : toggleMY === "year"
                                      ? row.month
                                      : ""}
                                  </TableCell>
                                  <TableCell
                                    align="right"
                                    sx={{
                                      fontSize: "1.3rem",
                                      fontFamily: "Times New Roman",
                                      borderBottom: `2px solid ${selectedTheme.main}`,
                                      pr: 5,
                                    }}
                                  >
                                    {toggleMY === "date"
                                      ? row.qty
                                      : toggleMY === "month"
                                      ? row.qty
                                      : toggleMY === "year"
                                      ? row.qty
                                      : ""}
                                  </TableCell>
                                  <TableCell
                                    align="right"
                                    sx={{
                                      fontSize: "1.3rem",
                                      fontFamily: "Times New Roman",
                                      borderBottom: `2px solid ${selectedTheme.main}`,
                                      pr: 5,
                                    }}
                                  >
                                    {toggleMY === "date"
                                      ? row.hrs
                                      : toggleMY === "month"
                                      ? row.hrs
                                      : toggleMY === "year"
                                      ? row.hrs
                                      : ""}
                                  </TableCell>
                                </TableRow>
                              </React.Fragment>
                            );
                          })}
                    </TableBody>
                  </Table>
                </TableContainer>

                <Grid
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Grid>
                    <Tooltip
                      title={
                        <span style={{ fontSize: "1.3rem" }}>
                          Download Excel
                        </span>
                      }
                    >
                      <IconButton>
                        <InlineIcon
                          width={25}
                          height={25}
                          onClick={handleCSVDownload}
                          icon="ic:file-download"
                          color={selectedTheme.main}
                        />
                      </IconButton>
                    </Tooltip>
                  </Grid>
                  <Grid>
                    <TablePagination
                      rowsPerPageOptions={[6, 12, 18]} // You can customize the options as per your requirement
                      component="div"
                      count={data.length}
                      rowsPerPage={rowsPerPage}
                      page={page}
                      onPageChange={handleChangePage}
                      onRowsPerPageChange={handleChangeRowsPerPage}
                    />
                  </Grid>
                </Grid>
              </React.Fragment>
            )}
          </Paper>
        </Grid>
        <Grid
          item
          xs={12}
          sm={6}
          md={9}
          sx={{ pl: 1, pr: 1, pt: 2, height: "100%" }}
        >
          <Paper elevation={4} sx={{ padding: 1, borderRadius: "10px" }}>
            <Grid
              container
              spacing={2}
              justifyContent="space-between"
              alignItems="center"
            >
              <Grid item xs={12} md={7}>
                <Typography
                  sx={{
                    textAlign: "left",
                    fontFamily: "Times New Roman",
                    fontSize: "1.6rem",
                    letterSpacing: 1,
                    pl: "1em", // Adjust the padding using responsive units
                  }}
                >
                  Concrete Pumped Data
                </Typography>
              </Grid>

              <Grid
                item
                xs={12}
                md={3}
                textAlign={{ xs: "center", md: "left" }}
              >
                <ToggleButtonGroup
                  color="primary"
                  value={toggleMY}
                  onChange={(event) => setToggleMY(event.target.value)}
                  exclusive={true}
                  sx={{
                    height: 45,
                    "& .MuiToggleButton-root": {
                      backgroundColor: `${selectedTheme.light} !important`,
                      border: `1px solid white`,
                      fontFamily: "Times New Roman !important",
                      color: "black !important",
                      fontSize: "1.2rem",

                      "&:not(:first-of-type)": {
                        borderLeft: `1px solid white`,
                      },
                      "&:hover": {
                        backgroundColor: `${selectedTheme.hover}`,
                      },
                    },
                    "& .Mui-selected ": {
                      backgroundColor: `${selectedTheme.main} !important`,
                      color: "white !important",
                      fontFamily: "Times New Roman !important",
                      fontSize: "1.2rem !important",
                    },
                  }}
                >
                  <ToggleButton value="date">Today</ToggleButton>
                  <ToggleButton value="month">Month</ToggleButton>
                  <ToggleButton value="year">Year</ToggleButton>
                </ToggleButtonGroup>
              </Grid>

              <Grid item xs={12} md={2} textAlign="center">
                {" "}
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
                      value={year}
                      format="DD-MM-YYYY"
                      onChange={(value) => {
                        handleDateChange(value);
                        setDate(value);
                        alert(value);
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
                                  // color: `${themes.bgColor.main} !important`,
                                },
                            },
                          },
                        },
                        textField: {
                          variant: "standard",
                          inputProps: {
                            style: {
                              fontSize: "1.2rem",
                              width: "50%",
                            },
                          },
                          InputProps: {
                            disableUnderline: true,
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
                      views={["month"]}
                      format="MMMM-YYYY"
                      value={year}
                      onChange={(value) => {
                        handleMonthChange(value);
                        setMonth(value);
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
                                  // color: `${themes.bgColor.main} !important`,
                                },
                            },
                          },
                        },
                        textField: {
                          variant: "standard",
                          inputProps: {
                            style: {
                              fontSize: "1.2rem",
                              width: "65%",
                            },
                          },
                          InputProps: {
                            disableUnderline: true,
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
                                  // color: `${themes.bgColor.main} !important`,
                                },
                            },
                          },
                        },
                        textField: {
                          variant: "standard",
                          inputProps: {
                            style: {
                              fontSize: "1.2rem",
                              width: "30%",
                            },
                          },
                          InputProps: {
                            disableUnderline: true,
                          },
                        },
                      }}
                      views={["year"]}
                      value={year}
                      onChange={(value) => {
                        handleYearChange(value);
                        setYear(value);
                      }}
                    />
                  </LocalizationProvider>
                )}
              </Grid>
            </Grid>
            <hr
              style={{
                border: `1px solid ${selectedTheme.main}`,
                marginBottom: 15,
              }}
            />
            {toggleMY === "date" && (
              <React.Fragment>
                {loading1 ? (
                  <CircularProgress
                    style={{
                      height: 100,
                      width: 100,
                      color: `${selectedTheme.main}`,
                      justifyContent: "center",
                    }}
                  />
                ) : (
                  <BarChartBoom
                    xAxis={dayDataTime}
                    yAxis={dayDataProd}
                    nameX="Hours"
                    nameY="Cu.m"
                    interval={0}
                    rotate={30}
                    width="100%"
                    height="528"
                    yr={`${dayjs(month).format("MMMM  YYYY")}`}
                    Ygap={50}
                    Xgap={60}
                  />
                )}
              </React.Fragment>
            )}
            {toggleMY === "month" && (
              <React.Fragment>
                {loading1 ? (
                  <CircularProgress
                    style={{
                      height: 100,
                      width: 100,
                      color: `${selectedTheme.main}`,
                      justifyContent: "center",
                    }}
                  />
                ) : (
                  <BarChartBoom
                    xAxis={monDataHrs}
                    yAxis={monDataMon}
                    nameX="Date"
                    nameY="Cu.m"
                    interval={0}
                    rotate={30}
                    width="100%"
                    height="527"
                    yr={`${dayjs(month).format("MMMM  YYYY")}`}
                    Ygap={80}
                    Xgap={80}
                  />
                )}
              </React.Fragment>
            )}
            {toggleMY === "year" && (
              <React.Fragment>
                {loading1 ? (
                  <CircularProgress
                    style={{
                      height: 100,
                      width: 100,
                      color: `${selectedTheme.main}`,
                      justifyContent: "center",
                    }}
                  />
                ) : (
                  <BarChartBoom
                    xAxis={yearDataHrs}
                    yAxis={yearDataMon}
                    nameX="Month"
                    nameY="Cu.m"
                    interval={0}
                    rotate={0}
                    width="100%"
                    height="527"
                    yr={year ? dayjs(year).format("YYYY") : "2023"}
                    Ygap={80}
                    Xgap={50}
                  />
                )}
              </React.Fragment>
            )}
          </Paper>
        </Grid>
      </Grid>
      <Grid sx={{ mt: 2, mb: 1 }}>
        <Footer />
      </Grid>
    </React.Fragment>
  );
};

export default StPumpConcDash;
