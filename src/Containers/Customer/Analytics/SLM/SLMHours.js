import {
  Box,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import { useDispatch, useSelector } from "react-redux";
import Footer from "../../../../Components/Footer";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import axios from "axios";
import ReactApexChart from "react-apexcharts";
import { themes } from "../../../../Themes/Themes";
import { BorderBottom } from "@mui/icons-material";
import RadialBarChart from "../../../../Chart/RadialBarChart ";
import dayjs from "dayjs";
import CircularProgress from "@mui/material/CircularProgress";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";
import { useLocation } from "react-router-dom";

const SLMHours = () => {
  const who = useSelector((state) => state.defaultAsset.who);
  const make = useSelector((state) => state.defaultAsset.make);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);

  const selectedTheme = getStyle(make);

  const [runDailyDataOnhrs, setRunDailyDataOnhrs] = useState("");
  const [runDailyDataTarget, setRunDailyDataTarget] = useState("");
  const [runMonthlyDataOnhrs, setRunMonthlyDataOnhrs] = useState("");
  const [runMonthlyDataTarget, setRunMonthlyDataTarget] = useState("");
  const [runYearlyDataOnhrs, setRunYearlyDataOnhrs] = useState("");
  const [runYearlyDataTarget, setRunYearlyDataTarget] = useState("");
  const [runLifetimeDataOnhrs, setRunLifetimeDataOnhrs] = useState("");
  const [runLifetimeDataTarget, setRunLifetimeDataTarget] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(6);
  const [pageDay, setPageDay] = useState(0);
  const [rowsPerPageDay, setRowsPerPageDay] = useState(6);
  const [odopage, setOdoPage] = useState(0);
  const [odorowsPerPage, setodoRowsPerPage] = useState(6);
  const [odopageDay, setodoPageDay] = useState(0);
  const [odorowsPerPageDay, setOdoRowsPerPageDay] = useState(6);

  const [monthRows, setMonthRows] = useState([]);
  const [dayrows, setDayRows] = useState([]);
  const [odomonthRows, setOdoMonthRows] = useState([]);
  const [odoDayrows, setOdoDayRows] = useState([]);
  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);
  const [loading3, setLoading3] = useState(false);
  const [loading4, setLoading4] = useState(false);
  const [loading5, setLoading5] = useState(false);

  const [selectedRow, setSelectedRow] = useState("December");

  const [webliveupdate, setWebliveUpdate] = useState("");

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const handleChangePageDay = (event, newPage) => {
    setPageDay(newPage);
  };

  const handleChangeRowsPerPageDay = (event) => {
    setRowsPerPageDay(parseInt(event.target.value, 10));
    setPageDay(0);
  };
  const handleChangePageOdo = (event, newPage) => {
    setOdoPage(newPage);
  };

  const handleChangeodoRowsPerPage = (event) => {
    setodoRowsPerPage(parseInt(event.target.value, 10));
    setOdoPage(0);
  };

  const handleChangePageDayOdo = (event, newPage) => {
    setodoPageDay(newPage);
  };

  const handleChangeodoRowsPerPageDay = (event) => {
    setOdoRowsPerPageDay(parseInt(event.target.value, 10));
    setodoPageDay(0);
  };

  const columnsMonth = [
    { label: "Month", align: "center" },
    { label: "Start Hours", align: "center" },
    { label: "End Hours", align: "center" },
    { label: "Run Hrs ", align: "center" },
    { label: "Utilization", align: "center" },
  ];
  const columnsDate = [
    { label: "Date", align: "center" },
    { label: "Start Hours", align: "center" },
    { label: "End Hours", align: "center" },
    { label: "Run Hrs ", align: "center" },
    { label: "Utilization", align: "center" },
  ];
  const odocolumnsMonth = [
    { label: "Month", align: "center" },
    { label: "Start", align: "center" },
    { label: "End", align: "center" },
    { label: "Run Odometer", align: "center" },
    // { label: "Utilization", align: "center" },
  ];
  const odocolumnsDate = [
    { label: "Date", align: "center" },
    { label: "Start", align: "center" },
    { label: "End", align: "center" },
    { label: "Run Odometer", align: "center" },
    // { label: "Utilization", align: "center" },
  ];
  const emptyRows =
    rowsPerPage - Math.min(rowsPerPage, monthRows.length - page * rowsPerPage);
  const emptyRows2 =
    rowsPerPageDay -
    Math.min(rowsPerPageDay, dayrows.length - pageDay * rowsPerPageDay);
  const emptyRows3 =
    odorowsPerPage -
    Math.min(odorowsPerPage, monthRows.length - odopage * odorowsPerPage);
  const emptyRows4 =
    odorowsPerPageDay -
    Math.min(
      odorowsPerPageDay,
      dayrows.length - odopageDay * odorowsPerPageDay
    );

  useEffect(() => {
    setRunDailyDataOnhrs("");
    setRunDailyDataTarget("");
    setRunMonthlyDataOnhrs("");
    setRunMonthlyDataTarget("");
    setRunYearlyDataOnhrs("");
    setRunYearlyDataTarget("");
    setRunLifetimeDataOnhrs("");
    setRunLifetimeDataTarget("");

    const machCode = item.mac_code.toUpperCase();

    const hoursRequest = {
      json_type: "get machine run hour",
      prod: assignedCode,
      mac: machCode,
      year: dayjs().format("YYYY"),
    };
    console.log(hoursRequest);
    setLoading1(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
        JSON.stringify(hoursRequest),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        const JsonData = JSON.parse(response.data);
        console.log(JsonData);
        setRunDailyDataOnhrs(JsonData.data[0].today_onHours);
        setRunDailyDataTarget(JsonData.data[0].today_target);
        setRunMonthlyDataOnhrs(JsonData.data[0].month_onHours);
        setRunMonthlyDataTarget(JsonData.data[0].month_target);
        setRunYearlyDataOnhrs(JsonData.data[0].year_onHours);
        setRunYearlyDataTarget(JsonData.data[0].year_target);
        setRunLifetimeDataOnhrs(JsonData.data[0].tot_onHours);
        setRunLifetimeDataTarget(JsonData.data[0].tot_target);
        setLoading1(false);
      });
  }, [assignedCode, item]);

  useEffect(() => {
    const machCode = item.mac_code.toUpperCase();

    const hoursRequest = {
      json_type: "get_month_hour",
      prod: assignedCode,
      mac: machCode,
      year: dayjs().format("YYYY"),
    };
    console.log(hoursRequest);
    setLoading2(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
        JSON.stringify(hoursRequest),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(response.data);
        let monthlyDetails = JSON.parse(response.data).data.map((item) => ({
          month: item.month,
          startHrs: item.st_on_hrs,
          endHrs: item.en_on_hrs,
          diffrun: item.diff_on_hrs,
          utilization: item.utilization,
        }));
        setMonthRows(monthlyDetails);
        console.log(monthlyDetails);
        setLoading2(false);
      });
  }, [assignedCode, item]);

  const handleMonthClick = (month) => {
    const machCode = item.mac_code.toUpperCase();

    setPageDay(0);
    const monthName = month;

    // Parse the month name and format it as 'MM'
    const formattedMonth = dayjs(monthName, "MMMM").format("MM");

    const DateRequest = {
      json_type: "get_day_hour",
      month: formattedMonth,
      prod: assignedCode,
      mac: machCode,
      year: dayjs().format("YYYY"),
    };
    console.log(DateRequest);
    setLoading3(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
        JSON.stringify(DateRequest),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(response.data);

        let dayDetails = JSON.parse(response.data).data.map((item) => ({
          day: item.day,
          startHrs: item.st_on_hrs,
          endHrs: item.en_on_hrs,
          rundiff: item.diff_on_hrs,
          utilization: item.utilization,
        }));
        setDayRows(dayDetails);
        console.log(dayDetails);
        setLoading3(false);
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
    // Get the current month
    const currentMonth = dayjs().format("MMMM");
    setSelectedRow(currentMonth);
    handleMonthClick(currentMonth);
  }, [assignedCode, item]);

  useEffect(() => {
    const machCode = item.mac_code.toUpperCase();

    const odoRequest = {
      json_type: "get_month_odo",
      prod: assignedCode,
      mac: machCode,
      year: dayjs().format("YYYY"),
    };
    console.log(odoRequest);
    setLoading4(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
        JSON.stringify(odoRequest),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(response.data);
        let monthlyDetails = JSON.parse(response.data).data.map((item) => ({
          month: item.month,
          startOdo: item.st_odo,
          endOdo: item.en_odo,
          ododiff: item.diff_on_odo,
        }));
        setOdoMonthRows(monthlyDetails);
        console.log(monthlyDetails);
        setLoading4(false);
      });
  }, [assignedCode, item]);

  const handleOdoMonthClick = (month) => {
    const machCode = item.mac_code.toUpperCase();

    setodoPageDay(0);
    const monthName = month;

    // Parse the month name and format it as 'MM'
    const formattedMonth = dayjs(monthName, "MMMM").format("MM");

    const DateRequest = {
      json_type: "get_day_odo",
      month: formattedMonth,
      prod: assignedCode,
      mac: machCode,
      year: dayjs().format("YYYY"),
    };
    console.log(DateRequest);
    setLoading5(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
        JSON.stringify(DateRequest),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(response.data);

        let dayDetails = JSON.parse(response.data).data.map((item) => ({
          day: item.day,
          startOdo: item.st_odo,
          endOdo: item.en_odo,
          ododiff: item.diff_on_odo,
        }));
        setOdoDayRows(dayDetails);
        console.log(dayDetails);
        setLoading5(false);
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

    // Get the current month
    const currentMonth = dayjs().format("MMMM");
    setSelectedRow(currentMonth);
    handleOdoMonthClick(currentMonth);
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

  return (
    <React.Fragment>
      <Grid>
        {(who === "customer" || who === "Customer") && (
          <Grid item xs={12} sm={6}>
            <Customer_NavBar notification={true} item={item} whoNav={who} />
          </Grid>
        )}
        {(who === "Oem" || who === "OEM" || who === "oem") && (
          <Grid item xs={12} sm={6}>
            <Oem_Navbar notification={true} item={item} whoNav={who} />
          </Grid>
        )}
      </Grid>

      <Grid item xs={12} md={12} lg={12} sx={{ pl: 1, pr: 1 }}>
        <AssetInfo
          webliveupdate={webliveupdate}
          itemDetils={item}
          navList={"Hours"}
        />
      </Grid>

      <Grid container spacing={2} sx={{ pl: 1, pr: 1, mt: 0.5 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={3} sx={{ padding: 1 }}>
            {loading1 ? (
              <CircularProgress
                style={{
                  height: 100,
                  width: 100,
                  color: `${selectedTheme.main}`,
                  justifyContent: "center",
                  alignItems: "center",
                  marginLeft: "200px",
                }}
              />
            ) : (
              <React.Fragment>
                {runDailyDataOnhrs && (
                  <RadialBarChart
                    label="Today"
                    machineOnHours={runDailyDataOnhrs || 0}
                    targetHours={runDailyDataTarget}
                    height={280}
                  />
                )}
              </React.Fragment>
            )}

            <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell
                    align="center"
                    width="50%"
                    style={{
                      fontFamily: "Times New Roman",
                      borderRight: `3px solid ${selectedTheme.main}`,
                      borderBottom: "none",
                      padding: 0,
                    }}
                  >
                    <span style={{ fontSize: "1.8rem" }}>
                      {runDailyDataOnhrs}
                    </span>{" "}
                    <span style={{ fontSize: "1.2rem" }}>Hrs</span>
                  </TableCell>
                  <TableCell
                    align="center"
                    width="50%"
                    style={{
                      fontFamily: "Times New Roman",
                      fontSize: "1.8rem",
                      borderBottom: "none",
                      padding: 0,
                    }}
                  >
                    <span style={{ fontSize: "1.8rem" }}>
                      {runDailyDataTarget}
                    </span>{" "}
                    <span style={{ fontSize: "1.2rem" }}>Hrs</span>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={3} sx={{ padding: 1 }}>
            {loading1 ? (
              <CircularProgress
                style={{
                  height: 100,
                  width: 100,
                  color: `${selectedTheme.main}`,
                  justifyContent: "center",
                  alignItems: "center",
                  marginLeft: "200px",
                }}
              />
            ) : (
              <React.Fragment>
                {runMonthlyDataOnhrs && (
                  <RadialBarChart
                    label="Monthly"
                    machineOnHours={runMonthlyDataOnhrs}
                    targetHours={runMonthlyDataTarget}
                    height={280}
                  />
                )}
              </React.Fragment>
            )}
            <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell
                    align="center"
                    width="50%"
                    style={{
                      fontFamily: "Times New Roman",
                      fontSize: "1.8rem",
                      borderRight: `3px solid${selectedTheme.main}`,
                      borderBottom: "none",
                      padding: 0,
                    }}
                  >
                    <span style={{ fontSize: "1.8rem" }}>
                      {runMonthlyDataOnhrs}
                    </span>{" "}
                    <span style={{ fontSize: "1.2rem" }}>Hrs</span>
                  </TableCell>
                  <TableCell
                    align="center"
                    width="50%"
                    style={{
                      fontFamily: "Times New Roman",
                      fontSize: "1.8rem",
                      borderBottom: "none",
                      padding: 0,
                    }}
                  >
                    <span style={{ fontSize: "1.8rem" }}>
                      {runMonthlyDataTarget}
                    </span>{" "}
                    <span style={{ fontSize: "1.2rem" }}>Hrs</span>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={3} sx={{ padding: 1 }}>
            {loading1 ? (
              <CircularProgress
                style={{
                  height: 100,
                  width: 100,
                  color: `${selectedTheme.main}`,
                  justifyContent: "center",
                  alignItems: "center",
                  marginLeft: "200px",
                }}
              />
            ) : (
              <React.Fragment>
                {runYearlyDataOnhrs && (
                  <RadialBarChart
                    label="Yearly"
                    machineOnHours={runYearlyDataOnhrs}
                    targetHours={runYearlyDataTarget}
                    height={280}
                  />
                )}
              </React.Fragment>
            )}

            <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell
                    align="center"
                    width="50%"
                    style={{
                      fontFamily: "Times New Roman",
                      fontSize: "1.8rem",
                      // borderRight: `3px solid${selectedTheme.main}`,
                      borderBottom: "none",
                      padding: 0,
                    }}
                  >
                    <span style={{ fontSize: "1.8rem" }}>
                      {runYearlyDataOnhrs}
                    </span>{" "}
                    <span style={{ fontSize: "1.2rem" }}>Hrs</span>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={3} sx={{ padding: 1 }}>
            {loading1 ? (
              <CircularProgress
                style={{
                  height: 100,
                  width: 100,
                  color: `${selectedTheme.main}`,
                  justifyContent: "center",
                  alignItems: "center",
                  marginLeft: "200px",
                }}
              />
            ) : (
              <React.Fragment>
                {runLifetimeDataOnhrs && (
                  <RadialBarChart
                    label="Life"
                    machineOnHours={runLifetimeDataOnhrs}
                    targetHours={runLifetimeDataTarget}
                    height={280}
                  />
                )}
              </React.Fragment>
            )}
            <hr
              style={{ border: `1px solid ${selectedTheme.main}`, padding: 0 }}
            />
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell
                    align="center"
                    width="50%"
                    style={{
                      fontFamily: "Times New Roman",
                      fontSize: "1.8rem",
                      // borderRight: `3px solid${selectedTheme.main}`,
                      borderBottom: "none",
                      padding: 0,
                    }}
                  >
                    <span style={{ fontSize: "1.8rem" }}>
                      {runLifetimeDataOnhrs}
                    </span>{" "}
                    <span style={{ fontSize: "1.2rem" }}>Hrs</span>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Paper>
        </Grid>
      </Grid>

      <Grid item xs={12} md={12} lg={12} sx={{ pl: 1, pr: 1, pt: 2 }}>
        <Paper>
          <Typography
            sx={{
              fontFamily: "Times New Roman",
              fontSize: "1.8rem",
              letterSpacing: 2.5,
              textAlign: "center",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: `${selectedTheme.main}`,
              color: "#FFFFFF",
            }}
          >
            Machine Run Hours
          </Typography>
        </Paper>
      </Grid>
      <Grid container spacing={2} sx={{ pl: 1, pr: 1, mt: 0.2 }}>
        <Grid item xs={12} sm={6} md={6}>
          <Paper elevation={3} sx={{ overflowX: "auto" }}>
            <React.Fragment>
              <TableContainer
                sx={{ padding: 1, maxHeight: "100%", overflowY: "auto" }}
              >
                <Table stickyHeader>
                  <TableHead>
                    <TableRow>
                      {columnsMonth &&
                        columnsMonth.map((item) => (
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.4rem",
                              align: item.align,
                              color: "#000000",
                              backgroundColor: `${selectedTheme.light}`,
                            }}
                          >
                            {item.label}
                          </TableCell>
                        ))}
                    </TableRow>
                  </TableHead>
                  {loading2 ? (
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
                  ) : (
                    <TableBody>
                      {(rowsPerPage > 0
                        ? monthRows.slice(
                            page * rowsPerPage,
                            page * rowsPerPage + rowsPerPage
                          )
                        : monthRows
                      ).map((item, index) => {
                        return (
                          <TableRow
                            key={index}
                            onClick={(e) => {
                              handleMonthClick(item.month);
                              setSelectedRow(item.month);
                            }}
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                selectedRow === item.month
                                  ? "rgb(204, 255, 244,0.5)"
                                  : "inherit",
                              "&:hover": {
                                backgroundColor: "rgb(204, 255, 244,0.4)",
                              },
                            }}
                          >
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.25rem",
                                paddingRight: "10px",
                                borderBottom: `1px solid ${selectedTheme.main}`,
                                lineHeight: 1,
                              }}
                            >
                              {item.month}
                            </TableCell>
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.25rem",
                                paddingRight: "10px",
                                borderBottom: `1px solid ${selectedTheme.main}`,
                                lineHeight: 1,
                              }}
                            >
                              {item.startHrs}
                            </TableCell>
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.25rem",
                                paddingRight: "10px",
                                borderBottom: `1px solid ${selectedTheme.main}`,
                                lineHeight: 1,
                              }}
                            >
                              {item.endHrs}
                            </TableCell>
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.25rem",
                                paddingRight: "10px",
                                borderBottom: `1px solid ${selectedTheme.main}`,
                                lineHeight: 1,
                              }}
                            >
                              {item.diffrun}
                            </TableCell>
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.25rem",
                                paddingRight: "10px",
                                borderBottom: `1px solid ${selectedTheme.main}`,
                                lineHeight: 1,
                              }}
                            >
                              {item.utilization}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                      {emptyRows > 0 && (
                        <TableRow style={{ height: 61.67 * emptyRows }}>
                          {/* <TableCell colSpan={6} /> */}
                        </TableRow>
                      )}
                    </TableBody>
                  )}
                </Table>
              </TableContainer>
              <TablePagination
                rowsPerPageOptions={[6, 12, 18]} // You can customize the options as per your requirement
                component="div"
                count={monthRows.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            </React.Fragment>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <Paper elevation={3} sx={{ overflowX: "auto" }}>
            <TableContainer
              sx={{ padding: 1, maxHeight: "100%", overflowY: "auto" }}
            >
              <Table>
                <TableHead>
                  <TableRow>
                    {columnsDate &&
                      columnsDate.map((item) => (
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.4rem",
                            align: item.align,
                            color: "#000000",
                            backgroundColor: `${selectedTheme.light}`,
                          }}
                        >
                          {item.label}
                        </TableCell>
                      ))}
                  </TableRow>
                </TableHead>
                {loading3 ? (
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
                ) : (
                  <TableBody>
                    {(rowsPerPageDay > 0
                      ? dayrows.slice(
                          pageDay * rowsPerPageDay,
                          pageDay * rowsPerPageDay + rowsPerPageDay
                        )
                      : dayrows
                    ).map((item, index) => (
                      <TableRow key={index}>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.25rem",
                            paddingRight: "10px",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            lineHeight: 1,
                          }}
                        >
                          {item.day}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.25rem",
                            paddingRight: "10px",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            lineHeight: 1,
                          }}
                        >
                          {item.startHrs}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.25rem",
                            paddingRight: "10px",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            lineHeight: 1,
                          }}
                        >
                          {item.endHrs}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.25rem",
                            paddingRight: "10px",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            lineHeight: 1,
                          }}
                        >
                          {item.rundiff}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.25rem",
                            paddingRight: "10px",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            lineHeight: 1,
                          }}
                        >
                          {item.utilization}
                        </TableCell>
                      </TableRow>
                    ))}
                    {emptyRows2 > 0 && (
                      <TableRow style={{ height: 52.5 * emptyRows2 }}>
                        {/* <TableCell colSpan={6} /> */}
                      </TableRow>
                    )}
                  </TableBody>
                )}
              </Table>
            </TableContainer>

            <TablePagination
              rowsPerPageOptions={[6, 12, 18]} // You can customize the options as per your requirement
              component="div"
              count={dayrows.length}
              rowsPerPage={rowsPerPageDay}
              page={pageDay}
              onPageChange={handleChangePageDay}
              onRowsPerPageChange={handleChangeRowsPerPageDay}
            />
          </Paper>
        </Grid>
      </Grid>

      <Grid item xs={12} md={12} lg={12} sx={{ pl: 1, pr: 1, pt: 2 }}>
        <Paper>
          <Typography
            sx={{
              fontFamily: "Times New Roman",
              fontSize: "1.8rem",
              letterSpacing: 2.5,
              textAlign: "center",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: `${selectedTheme.main}`,
              color: "#FFFFFF",
            }}
          >
            Odometer
          </Typography>
        </Paper>
      </Grid>

      <Grid container spacing={2} sx={{ pl: 1, pr: 1, mt: 0.2 }}>
        <Grid item xs={12} sm={6} md={6}>
          <Paper elevation={3} sx={{ overflowX: "auto" }}>
            <React.Fragment>
              <TableContainer
                sx={{ padding: 1, maxHeight: "100%", overflowY: "auto" }}
              >
                <Table stickyHeader>
                  <TableHead>
                    <TableRow>
                      {odocolumnsMonth &&
                        odocolumnsMonth.map((item) => (
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.4rem",
                              align: item.align,
                              color: "#000000",
                              backgroundColor: `${selectedTheme.light}`,
                            }}
                          >
                            {item.label}
                          </TableCell>
                        ))}
                    </TableRow>
                  </TableHead>
                  {loading4 ? (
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
                  ) : (
                    <TableBody>
                      {(odorowsPerPage > 0
                        ? odomonthRows.slice(
                            odopage * odorowsPerPage,
                            odopage * odorowsPerPage + odorowsPerPage
                          )
                        : odomonthRows
                      ).map((item, index) => {
                        return (
                          <TableRow
                            key={index}
                            onClick={(e) => {
                              handleOdoMonthClick(item.month);
                              setSelectedRow(item.month);
                            }}
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                selectedRow === item.month
                                  ? "rgb(204, 255, 244,0.5)"
                                  : "inherit",
                              "&:hover": {
                                backgroundColor: "rgb(204, 255, 244,0.4)",
                              },
                            }}
                          >
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.25rem",
                                paddingRight: "10px",
                                borderBottom: `1px solid ${selectedTheme.main}`,
                                lineHeight: 1,
                              }}
                            >
                              {item.month}
                            </TableCell>
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.25rem",
                                paddingRight: "10px",
                                borderBottom: `1px solid ${selectedTheme.main}`,
                                lineHeight: 1,
                              }}
                            >
                              {item.startOdo}
                            </TableCell>
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.25rem",
                                paddingRight: "10px",
                                borderBottom: `1px solid ${selectedTheme.main}`,
                                lineHeight: 1,
                              }}
                            >
                              {item.endOdo}
                            </TableCell>
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.25rem",
                                paddingRight: "10px",
                                borderBottom: `1px solid ${selectedTheme.main}`,
                                lineHeight: 1,
                              }}
                            >
                              {item.ododiff}
                            </TableCell>
                            {/* <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.25rem",
                                paddingRight: "10px",
                                borderBottom: `1px solid ${selectedTheme.main}`,
                                lineHeight: 1,
                              }}
                            >
                              {item.utilization}
                            </TableCell> */}
                          </TableRow>
                        );
                      })}
                      {emptyRows3 > 0 && (
                        <TableRow style={{ height: 61.67 * emptyRows3 }}>
                          {/* <TableCell colSpan={6} /> */}
                        </TableRow>
                      )}
                    </TableBody>
                  )}
                </Table>
              </TableContainer>
              <TablePagination
                rowsPerPageOptions={[6, 12, 18]} // You can customize the options as per your requirement
                component="div"
                count={odomonthRows.length}
                rowsPerPage={odorowsPerPage}
                page={odopage}
                onPageChange={handleChangePageOdo}
                onRowsPerPageChange={handleChangeodoRowsPerPage}
              />
            </React.Fragment>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <Paper elevation={3} sx={{ overflowX: "auto" }}>
            <TableContainer
              sx={{ padding: 1, maxHeight: "100%", overflowY: "auto" }}
            >
              <Table>
                <TableHead>
                  <TableRow>
                    {odocolumnsDate &&
                      odocolumnsDate.map((item) => (
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.4rem",
                            align: item.align,
                            color: "#000000",
                            backgroundColor: `${selectedTheme.light}`,
                          }}
                        >
                          {item.label}
                        </TableCell>
                      ))}
                  </TableRow>
                </TableHead>
                {loading5 ? (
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
                ) : (
                  <TableBody>
                    {(odorowsPerPageDay > 0
                      ? odoDayrows.slice(
                          odopageDay * odorowsPerPageDay,
                          odopageDay * odorowsPerPageDay + odorowsPerPageDay
                        )
                      : odoDayrows
                    ).map((item, index) => (
                      <TableRow key={index}>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.25rem",
                            paddingRight: "10px",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            lineHeight: 1,
                          }}
                        >
                          {item.day}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.25rem",
                            paddingRight: "10px",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            lineHeight: 1,
                          }}
                        >
                          {item.startOdo}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.25rem",
                            paddingRight: "10px",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            lineHeight: 1,
                          }}
                        >
                          {item.endOdo}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.25rem",
                            paddingRight: "10px",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            lineHeight: 1,
                          }}
                        >
                          {item.ododiff}
                        </TableCell>
                        {/* <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.25rem",
                            paddingRight: "10px",
                            borderBottom: `1px solid ${selectedTheme.main}`,
                            lineHeight: 1,
                          }}
                        >
                          {item.utilization}
                        </TableCell> */}
                      </TableRow>
                    ))}
                    {emptyRows4 > 0 && (
                      <TableRow style={{ height: 52.5 * emptyRows4 }}>
                        {/* <TableCell colSpan={6} /> */}
                      </TableRow>
                    )}
                  </TableBody>
                )}
              </Table>
            </TableContainer>

            <TablePagination
              rowsPerPageOptions={[6, 12, 18]} // You can customize the options as per your requirement
              component="div"
              count={odoDayrows.length}
              rowsPerPage={odorowsPerPageDay}
              page={odopageDay}
              onPageChange={handleChangePageDayOdo}
              onRowsPerPageChange={handleChangeodoRowsPerPageDay}
            />
          </Paper>
        </Grid>
      </Grid>
      <Grid item xs={12} sm={12} mt={2}>
        <Footer />
      </Grid>
    </React.Fragment>
  );
};

export default SLMHours;
