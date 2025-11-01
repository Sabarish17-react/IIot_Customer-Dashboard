import React, { useEffect, useState } from "react";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import {
  Box,
  Grid,
  IconButton,
  LinearProgress,
  Paper,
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
import Footer from "../../../../Components/Footer";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../../../App/Features/setDefaultAsset";
import { useLocation } from "react-router-dom";

const SLMConcDash = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const who = useSelector((state) => state.defaultAsset.who);
  const make = useSelector((state) => state.defaultAsset.make);
  const productCode = useSelector((state) => state.defaultAsset.productCode);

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
  const [loading3, setLoading3] = useState(false);
  const [data, setData] = useState([]);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(6);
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

  const handleDateChange = (date) => {
    const machCode = item.mac_code.toUpperCase();
    const params = {
      r_id: "prod_hr_wise",
      prod: assignedCode,
      mac: machCode,
      st_date: dayjs(date).format("YYYY-MM-DD"),
    };
    console.log(params);
    // setLoading1(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/p002_reports`,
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
          hours: item.hr,
          prodDay: item.prod,
        }));
        setData(todayDetais);
        console.log(todayDetais);

        let hrs = [];
        let prod = [];

        for (let x in JSON.parse(response.data).data) {
          hrs.push(JSON.parse(response.data).data[x].hr);
          prod.push(JSON.parse(response.data).data[x].prod);
        }
        setDayDataTime(hrs);
        setDayDataProd(prod);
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
      r_id: "prod_day_wise",
      prod: assignedCode,
      mac: machCode,
      st_date: formattedFromDate,
      end_date: formattedToDate,
    };
    console.log(params);
    // setLoading1(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/p002_reports`,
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
          prodmonth: item.prod,
        }));
        setData(monthDetais);
        console.log(monthDetais);

        let date = [];
        let prod = [];

        for (let x in JSON.parse(response.data).data) {
          date.push(JSON.parse(response.data).data[x].date);
          prod.push(JSON.parse(response.data).data[x].prod);
        }
        setMonDataHrs(date);
        setMonDataMon(prod);
      });
  };

  const handleYearChange = (newYear) => {
    const machCode = item.mac_code.toUpperCase();
    const yeardate = dayjs(newYear).format("YYYY");

    const params = {
      r_id: "prod_month_wise",
      prod: assignedCode,
      mac: machCode,
      year: yeardate,
    };
    console.log(params);
    // setLoading1(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/p002_reports`,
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
          month: item.month,
          prodYear: item.prod,
        }));
        setData(yearDetais);
        console.log(yearDetais);

        let month = [];
        let prod = [];

        for (let x in JSON.parse(response.data).data) {
          month.push(JSON.parse(response.data).data[x].month);
          prod.push(JSON.parse(response.data).data[x].prod);
        }
        setYearDataHrs(month);
        setYearDataMon(prod);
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
      handleDateChange(year);
      setDate(dayjs());
    } else if (toggleMY === "month") {
      handleMonthChange(year);
      setMonth(dayjs());
    } else if (toggleMY === "year") {
      handleYearChange(year);
      // setYear(dayjs());
    }
  }, [toggleMY, assignedCode, item]);

  const emptyRows =
    rowsPerPage - Math.min(rowsPerPage, data.length - page * rowsPerPage);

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
      </Grid>

      <Grid item xs={12} md={12} lg={12} sx={{ pl: 1, pr: 1 }}>
        <AssetInfo
          webliveupdate={webliveupdate}
          itemDetils={item}
          navList={"Conc.Dashboard"}
        />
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

            {loading1 || loading2 ? (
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
                          align="right"
                        >
                          Prod(Cu.m.)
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
                                      ? row.hours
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
                                      ? row.prodDay
                                      : toggleMY === "month"
                                      ? row.prodmonth
                                      : toggleMY === "year"
                                      ? row.prodYear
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
                  SLM Concrete Production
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
                {loading3 ? (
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
                {loading3 ? (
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
                    Ygap={50}
                    Xgap={80}
                  />
                )}
              </React.Fragment>
            )}
            {toggleMY === "year" && (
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
                Ygap={60}
                Xgap={50}
              />
            )}
          </Paper>
        </Grid>
      </Grid>
      <Grid sx={{ mt: 11 }}>
        <Footer />
      </Grid>
    </React.Fragment>
  );
};

export default SLMConcDash;
