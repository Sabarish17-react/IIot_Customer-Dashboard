import React, { useEffect, useState } from "react";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import {
  FormControl,
  Grid,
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
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import { Typography } from "@mui/joy";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import ReactEcharts from "echarts-for-react";
import axios from "axios";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { error } from "pdf-lib";
import { forEach } from "lodash";
import { useLocation } from "react-router-dom";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";

const columnHeaders = [
  { label: "Sun", align: "center" },
  { label: "Mon", align: "center" },
  { label: "Tue", align: "center" },
  { label: "Wed", align: "center" },
  { label: "Thu", align: "center" },
  { label: "Fri", align: "center" },
  { label: "Sat", align: "center" },
];

export default function ReachStackerHours() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const [condition, setCondition] = React.useState("hours");
  const [conditionDay, setConditionDay] = useState("hours");
  const [allReachvalue, setAllReachValue] = useState([]);
  const [monthvalue, setMonthValue] = useState([]);
  const [hourseValue, setHourseValue] = useState([]);
  const [movesValue, setMovesValue] = useState([]);
  const [yearValue, setYearValue] = useState(dayjs());
  const [calenderData, setCalenderData] = useState([]);
  const [dayValue, setDayValue] = useState([]);
  const [dayHourseValue, setDayHourseValue] = useState([]);
  const [dayMoves, setDayMoves] = useState([]);
  const [displaymonth, setDisplaymonth] = useState("");
  const [displayYear, setDisplayYear] = useState("");
  const [webliveupdate, setWebliveUpdate] = useState("");

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const barChartData = [
    { name: "Mon", hrs: 120, moves: 10 },
    { name: "Tue", hrs: 200, moves: 15 },
    { name: "Wed", hrs: 150, moves: 12 },
    { name: "Thu", hrs: 80, moves: 8 },
    { name: "Fri", hrs: 70, moves: 7 },
    { name: "Sat", hrs: 110, moves: 11 },
    { name: "Sun", hrs: 130, moves: 13 },
  ];

  const make = useSelector((state) => state.defaultAsset).make;
  const selectedTheme = getStyle(make);

  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const who = useSelector((state) => state.defaultAsset.who);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeCondition = (event, newAlignment) => {
    setCondition(newAlignment);
  };
  const handleChangeConditionday = (event, newAlignment) => {
    setConditionDay(newAlignment);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleClickDate = () => {
    const machCode = item.mac_code.toUpperCase();
    const payload = {
      json_type: "year",
      year: dayjs(yearValue).format("YYYY"),
      prod: assignedCode,
      mac: machCode,
    };
    console.log(payload);
    axios
      .post(
        `https://customer_api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_count`,
        JSON.stringify(payload)
      )
      .then((response) => {
        // console.log(response.data);
        const data = [];

        JSON.parse(response.data).data.forEach((item) => {
          var rateval = 0;
          if (item.hrs != 0) {
            rateval = (item.count / item.hrs).toFixed(2);
          }
          data.push({
            month: item.month,
            hours: item.hrs,
            count: item.count,
            rate: rateval,
          });
        });
        setAllReachValue(data);
        const month = JSON.parse(response.data).data.map((item) => item.month);
        const hourse = JSON.parse(response.data).data.map((item) => item.hrs);
        const count = JSON.parse(response.data).data.map((item) => item.count);

        console.log(month);

        setMonthValue(month);
        setHourseValue(hourse);
        setMovesValue(count);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleChangeMonth = (month) => {
    const machCode = item.mac_code.toUpperCase();

    const year = 2023;
    const monthAbbreviations = {
      Jan: 0,
      Feb: 1,
      Mar: 2,
      Apr: 3,
      May: 4,
      Jun: 5,
      Jul: 6,
      Aug: 7,
      Sep: 8,
      Oct: 9,
      Nov: 10,
      Dec: 11,
    };

    const monthIndex = monthAbbreviations[month];

    const startOfMonth = dayjs()
      .year(yearValue.format("YYYY"))
      .month(monthIndex ? monthIndex : dayjs().month())
      .startOf("month");
    const formattedStartDate = startOfMonth.format("DD-MM-YYYY");
    const formattedStartmonth = startOfMonth.format("MMMM");

    setDisplaymonth(formattedStartmonth);

    console.log(formattedStartDate);

    let payload = {
      json_type: "mac hrs",
      prod: assignedCode,
      mac: machCode,
      st_date: formattedStartDate,
    };
    console.log(payload);
    axios
      .post(
        `https://customer_api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_calendar`,
        JSON.stringify(payload)
      )
      .then((response) => {
        console.log(response.data);
        const data = JSON.parse(response.data).data.map((item) => ({
          date: item.date,
          day: item.day,
          hours: item.hrs,
          status: item.sts,
          catchCount: item.catch_cnt,
          cons: item.conss,
          //rate: (Number(item.catch_cnt) / Number(item.hrs)).toFixed(2),
        }));
        const date = [],
          hourse = [],
          count = [];
        JSON.parse(response.data).data.forEach((element) => {
          if (element.date != "") {
            date.push(element.date);
            hourse.push(element.hrs);
            count.push(element.catch_cnt);
          }
        });
        //const date = JSON.parse(response.data).data.map((item) => item.date);

        setDayValue(date);
        setDayHourseValue(hourse);
        setDayMoves(count);

        console.log(data);
        setCalenderData(data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const chunkSize = 7;
  const chunks = [];
  const dates = calenderData;

  for (let i = 0; i < dates.length; i += chunkSize) {
    const chunk = dates.slice(i, i + chunkSize);
    console.log(chunks);
    chunks.push(chunk);
  }

  useEffect(() => {
    handleClickDate();
    handleChangeMonth(dayjs().format("MMM"));
  }, [yearValue, assignedCode, item]);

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
    <>
      {(who === "customer" || who === "Customer") && (
        <Customer_NavBar notification={true} item={item} whoNav={who} />
      )}
      {(who === "Oem" || who === "OEM" || who === "oem") && (
        <Oem_Navbar notification={true} item={item} whoNav={who} />
      )}

      <Grid sx={{ paddingLeft: "1rem", paddingRight: "1rem" }}>
        <AssetInfo
          webliveupdate={webliveupdate}
          itemDetils={item}
          navList={"Hours"}
        />
        <br />
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Grid
              sx={{
                backgroundColor: `${selectedTheme.main}`,
                color: `${selectedTheme.fontColor}`,
                padding: 0.5,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Grid
                sx={{
                  flex: 2,
                  marginLeft: "10rem",
                }}
              >
                {condition == "hours" ? (
                  <Typography
                    sx={{
                      fontSize: "1.3rem",
                      fontFamily: "Times New Roman",
                      fontWeight: "bold",
                      justifyContent: "center",
                      mt: "5px",
                      display: "flex",
                    }}
                  >
                    Machine Run Hours in {dayjs(yearValue).format("YYYY")}
                  </Typography>
                ) : (
                  <Typography
                    sx={{
                      fontSize: "1.3rem",
                      fontFamily: "Times New Roman",
                      fontWeight: "bold",
                      justifyContent: "center",
                      mt: "5px",
                      display: "flex",
                    }}
                  >
                    Machine Moves in month {dayjs(yearValue).format("YYYY")}
                  </Typography>
                )}
              </Grid>

              <Grid>
                <FormControl label="Year" size="large">
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      format="YYYY"
                      views={["year"]}
                      value={yearValue ? dayjs(yearValue) : dayjs()}
                      onChange={(date) => {
                        setYearValue(date);
                      }}
                      slotProps={{
                        textField: {
                          variant: "standard",
                          sx: {
                            width: 120,
                            paddingRight: 2,
                            paddingLeft: 2,
                            borderRadius: "5px",
                            marginRight: 2,
                            backgroundColor: "#e6e6e6",
                          },
                          InputProps: {
                            disableUnderline: true,
                            sx: {
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                            },
                          },
                        },
                      }}
                    />
                  </LocalizationProvider>
                </FormControl>
              </Grid>

              <Grid sx={{ justifyContent: "right" }}>
                <ToggleButtonGroup
                  color="primary"
                  value={condition}
                  exclusive
                  onChange={handleChangeCondition}
                  aria-label="Platform"
                >
                  <ToggleButton
                    value="hours"
                    sx={{
                      fontSize: "1.3rem",

                      color: "black",
                      fontFamily: "Times New Roman",
                    }}
                    style={{
                      height: "40px",
                      width: "150px",
                      textTransform: "capitalize",
                      backgroundColor:
                        condition === "hours" ? "#003366" : "#e6e6e6",
                      color: condition === "hours" ? "white" : "black",
                    }}
                  >
                    Hours
                  </ToggleButton>
                  <ToggleButton
                    value="moves"
                    sx={{
                      fontSize: "1.3rem",

                      color: "black",
                      fontFamily: "Times New Roman",
                    }}
                    style={{
                      height: "40px",
                      width: "150px",
                      textTransform: "capitalize",
                      backgroundColor:
                        condition === "moves" ? "#003366" : "#e6e6e6",
                      color: condition === "moves" ? "white" : "black",
                    }}
                  >
                    Moves
                  </ToggleButton>
                </ToggleButtonGroup>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} lg={5}>
            <Paper elevation={3}>
              <TableContainer sx={{ padding: "5px", maxHeight: 410 }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell
                        align="center"
                        sx={{
                          color: `${selectedTheme.fontColor}`,
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                          padding: 1.5,
                          fontWeight: "bold",
                          borderBottom: `2px solid ${selectedTheme.main}`,
                        }}
                      >
                        Month
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          color: `${selectedTheme.fontColor}`,
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                          padding: 1.5,
                          fontWeight: "bold",
                          borderBottom: `2px solid ${selectedTheme.main}`,
                        }}
                      >
                        Moves
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          color: `${selectedTheme.fontColor}`,
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                          padding: 1.5,
                          fontWeight: "bold",
                          borderBottom: `2px solid ${selectedTheme.main}`,
                        }}
                      >
                        Hours
                      </TableCell>

                      <TableCell
                        align="center"
                        sx={{
                          color: `${selectedTheme.fontColor}`,
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                          padding: 1.5,
                          fontWeight: "bold",
                          borderBottom: `2px solid ${selectedTheme.main}`,
                        }}
                      >
                        Moves/Hrs
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {allReachvalue &&
                      allReachvalue
                        .slice(
                          page * rowsPerPage,
                          page * rowsPerPage + rowsPerPage
                        )
                        .map((item) => {
                          return (
                            <TableRow
                              sx={{
                                cursor: "pointer",
                                "&:hover": {
                                  backgroundColor: "lightgrey",
                                },
                              }}
                              onClick={() => {
                                handleChangeMonth(item.month);
                              }}
                            >
                              <TableCell
                                align="center"
                                sx={{
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                  padding: 1.5,

                                  // borderBottom: `2px solid ${selectedTheme.main}`,
                                }}
                              >
                                {item.month}
                              </TableCell>
                              <TableCell
                                align="center"
                                sx={{
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                  padding: 1.5,
                                  // borderBottom: `2px solid ${selectedTheme.main}`,
                                }}
                              >
                                {item.count}
                              </TableCell>
                              <TableCell
                                align="right"
                                sx={{
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                  padding: 1.5,
                                  // borderBottom: `2px solid ${selectedTheme.main}`,
                                }}
                              >
                                {item.hours}
                              </TableCell>

                              <TableCell
                                align="right"
                                sx={{
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                  padding: 1.5,
                                  paddingRight: "5rem",
                                  // borderBottom: `2px solid ${selectedTheme.main}`,
                                }}
                              >
                                {parseFloat(item.rate).toFixed(0)}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination
                rowsPerPageOptions={[10, 25, 100]}
                component="div"
                count={allReachvalue.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                sx={{
                  ".MuiInputBase-root": {
                    fontSize: "1rem",
                    fontWeight: "600",
                    fontFamily:
                      'Times New Roman, "Times New Roman", Times, serif',
                  },
                  ".MuiTablePagination-toolbar": {
                    display: "flex",
                    alignItems: "right",
                  },
                  ".MuiTablePagination-displayedRows": {
                    fontSize: "1rem",
                    fontWeight: "600",
                    fontFamily:
                      'Times New Roman, "Times New Roman", Times, serif',
                  },

                  ".css-pdct74-MuiTablePagination-selectLabel": {
                    fontSize: "1rem",
                    fontWeight: "600",
                    fontFamily:
                      'Times New Roman, "Times New Roman", Times, serif',
                  },
                }}
              />
            </Paper>
          </Grid>
          <Grid item xs={12} lg={7}>
            <Paper elevation={3}>
              <Grid sx={{ padding: "2.5px" }}>
                <ReactEcharts
                  // key={Date.now()}
                  theme="light"
                  option={{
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
                    title: {
                      left: "center",
                      // text: props.title,
                      textStyle: {
                        fontSize: 28,
                        fontFamily: "Times New Roman",
                      },
                      // subtext: 'Fake data'
                    },

                    color: "#003366",
                    tooltip: {
                      trigger: "axis",
                      axisPointer: {
                        type: "shadow",
                      },
                      formatter: function (params) {
                        const hours = params[0].value;
                        const date = monthvalue[params[0].dataIndex];

                        return condition === "hours"
                          ? `Run Hours <hr/> Month: ${date}<br /> Hours:${hours}`
                          : `Moves <hr/> Month: ${date}<br /> Moves:${hours}`;
                      },
                    },

                    grid: {
                      top: "8%",
                      left: "4%",
                      right: "4%",
                      bottom: "8%",
                      containLabel: true,
                    },
                    xAxis: [
                      {
                        type: "category",
                        data: monthvalue,

                        name: "Months",
                        nameGap: 38,
                        nameLocation: "middle",

                        axisLabel: {
                          interval: 0,
                          color: "black",

                          fontSize: "1.5rem",
                          fontFamily: "Times New Roman",
                          fontWeight: "normal",
                          interval: 0,
                        },
                        nameTextStyle: {
                          fontSize: 20,
                          color: "#003366",
                          fontFamily: "Times New Roman",
                        },
                      },
                    ],
                    yAxis: [
                      {
                        type: "value",
                        name: condition == "hours" ? "Hours" : "Moves",
                        nameGap: condition == "hours" ? 50 : 70,
                        nameLocation: "middle",
                        nameTextStyle: {
                          fontSize: 20,
                          color: "#003366",
                          fontFamily: "Times New Roman",
                        },
                        axisLabel: {
                          // formatter: props.valueformat,
                          color: "black",
                          fontSize: 18,
                          fontFamily: "Times New Roman",
                          fontWeight: "normal",
                        },
                      },
                    ],
                    series: [
                      {
                        // name: props.tooltip,
                        type: "bar",
                        barWidth: 30,
                        // barWidth: props.barwidth,
                        showBackground: true,
                        data: condition == "moves" ? movesValue : hourseValue,
                      },
                    ],
                  }}
                  style={{ width: "100%", height: 385 }}
                />
              </Grid>
            </Paper>
          </Grid>
        </Grid>
        <br />
        <Grid container spacing={2} sx={{ marginBottom: "2rem" }}>
          <Grid item xs={12}>
            <Grid
              sx={{
                backgroundColor: `${selectedTheme.main}`,
                color: `${selectedTheme.fontColor}`,
                padding: 0.5,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Grid
                sx={{
                  flex: 2,
                  paddingLeft: "5rem",
                }}
              >
                {conditionDay == "hours" ? (
                  <Typography
                    sx={{
                      fontSize: "1.3rem",
                      fontFamily: "Times New Roman",
                      fontWeight: "bold",
                      justifyContent: "center",
                      mt: "5px",
                      display: "flex",
                    }}
                  >
                    Machine Run Hours in {displaymonth}-
                    {dayjs(yearValue).format("YYYY")}
                  </Typography>
                ) : (
                  <Typography
                    sx={{
                      fontSize: "1.3rem",
                      fontFamily: "Times New Roman",
                      fontWeight: "bold",
                      justifyContent: "center",
                      mt: "5px",
                      display: "flex",
                    }}
                  >
                    Machine Moves in {displaymonth}-
                    {dayjs(yearValue).format("YYYY")}
                  </Typography>
                )}
              </Grid>

              <Grid sx={{ justifyContent: "right" }}>
                <ToggleButtonGroup
                  color="primary"
                  value={conditionDay}
                  exclusive
                  onChange={handleChangeConditionday}
                  aria-label="Platform"
                >
                  <ToggleButton
                    value="hours"
                    sx={{
                      fontSize: "1.3rem",

                      color: "black",
                      fontFamily: "Times New Roman",
                    }}
                    style={{
                      height: "40px",
                      width: "150px",
                      textTransform: "capitalize",
                      backgroundColor:
                        conditionDay === "hours" ? "#003366" : "#e6e6e6",
                      color: conditionDay === "hours" ? "white" : "black",
                    }}
                  >
                    Hours
                  </ToggleButton>
                  <ToggleButton
                    value="moves"
                    sx={{
                      fontSize: "1.3rem",

                      color: "black",
                      fontFamily: "Times New Roman",
                    }}
                    style={{
                      height: "40px",
                      width: "150px",
                      textTransform: "capitalize",
                      backgroundColor:
                        conditionDay === "moves" ? "#003366" : "#e6e6e6",
                      color: conditionDay === "moves" ? "white" : "black",
                    }}
                  >
                    Moves
                  </ToggleButton>
                </ToggleButtonGroup>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} lg={5}>
            {" "}
            <Paper elevation={3}>
              <TableContainer sx={{ mt: 0 }}>
                <Table
                  component={Paper}
                  sx={{ width: "100%", minHeight: 435 }}
                  aria-label="customized table"
                >
                  <TableHead
                    style={{
                      fontSize: "1.5rem",
                      fontFamily: "Times New Roman",
                    }}
                  >
                    <TableRow>
                      {columnHeaders &&
                        columnHeaders.map((item) => (
                          <TableCell
                            key={item.label}
                            align={item.align}
                            sx={{
                              padding: 1.5,
                              width: "14.28%",
                              fontWeight: "bold",
                              fontFamily: "Times New Roman ",
                              fontSize: "1.3rem",
                              borderLeft: "2px solid #FFFFFF",
                              borderBottom: `2px solid ${selectedTheme.main}`,
                            }}
                          >
                            {item.label}
                          </TableCell>
                        ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {chunks.map((chunk, rowIndex) => (
                      <TableRow key={rowIndex}>
                        {chunk.map((date, cellIndex) => (
                          <React.Fragment>
                            <TableCell
                              sx={{ cursor: "pointer" }}
                              style={{
                                //borderLeft: `2px solid ${selectedTheme.main}`,
                                //  {{cellIndex === 6 ? "":""}}

                                borderBottom: `2px solid ${selectedTheme.main}`,
                                // borderRight: `2px solid ${selectedTheme.main}`,
                                borderRight:
                                  cellIndex == 6
                                    ? ""
                                    : `2px solid ${selectedTheme.main}`,

                                backgroundColor: "White",
                                color: "black",
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",

                                paddingLeft: 0,
                                paddingRight: 0,
                                position: "relative", // Add relative positioning
                              }}
                              key={cellIndex}
                              align="center"
                            >
                              <span
                                style={{
                                  fontSize: "0.7rem",
                                  marginBottom: 20,
                                  position: "absolute", // Absolute positioning for date at top corner
                                  top: 0,
                                  left: "7%",
                                  // transform: "translateX(-50%)", // Center horizontally
                                }}
                              >
                                {date.date}
                              </span>

                              {conditionDay == "hours" ? (
                                <span
                                  style={{
                                    fontSize: "1.3rem",
                                    position: "absolute", // Absolute positioning for hours at bottom corner
                                    // fontWeight: "bold",
                                    top: "50%",
                                    left: "50%",
                                    transform: "translate(-50%, -50%)", // Center horizontally
                                  }}
                                >
                                  {date.hours}
                                </span>
                              ) : (
                                <span
                                  style={{
                                    fontSize: "1.3rem",
                                    fontWeight: "bold",
                                    position: "absolute", // Absolute positioning for catchCount at center
                                    top: "50%",
                                    left: "50%",
                                    transform: "translate(-50%, -50%)", // Center both vertically and horizontally
                                  }}
                                >
                                  {date.catchCount}
                                </span>
                              )}
                            </TableCell>
                          </React.Fragment>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>
          <Grid item xs={12} lg={7}>
            <Paper elevation={3}>
              <Grid sx={{ padding: "5px" }}>
                <ReactEcharts
                  // key={Date.now()}
                  theme="light"
                  option={{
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
                    title: {
                      left: "center",
                      // text: props.title,
                      textStyle: {
                        fontSize: 28,
                        fontFamily: "Times New Roman",
                      },
                      // subtext: 'Fake data'
                    },

                    color: "#003366",
                    tooltip: {
                      trigger: "axis",
                      axisPointer: {
                        type: "shadow",
                      },
                      formatter: function (params) {
                        const hours = params[0].value;
                        const date = dayValue[params[0].dataIndex];

                        return conditionDay === "hours"
                          ? `Run Hours <hr/> day: ${date}<br /> Hours:${hours}`
                          : `Moves <hr/> day: ${date}<br /> Moves:${hours} `;
                      },
                    },

                    grid: {
                      top: "8%",
                      left: "4%",
                      right: "4%",
                      bottom: "8%",
                      containLabel: true,
                    },
                    xAxis: [
                      {
                        type: "category",
                        data: dayValue,
                        name: "Days",
                        nameGap: 38,
                        nameLocation: "middle",

                        axisLabel: {
                          interval: 0,
                          color: "black",

                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                          fontWeight: "normal",
                          interval: 0,
                        },
                        nameTextStyle: {
                          fontSize: 20,
                          color: "#003366",
                          fontFamily: "Times New Roman",
                        },
                      },
                    ],
                    yAxis: [
                      {
                        type: "value",
                        name: conditionDay == "hours" ? "Hours" : "Moves",
                        nameGap: conditionDay == "hours" ? 30 : 40,
                        nameLocation: "middle",
                        nameTextStyle: {
                          fontSize: 20,
                          color: "#003366",
                          fontFamily: "Times New Roman",
                        },
                        axisLabel: {
                          // formatter: props.valueformat,
                          color: "black",
                          fontSize: 18,
                          fontFamily: "Times New Roman",
                          fontWeight: "normal",
                        },
                      },
                    ],
                    series: [
                      {
                        // name: props.tooltip,
                        type: "bar",
                        barWidth: 20,
                        // barWidth: props.barwidth,
                        showBackground: true,
                        data:
                          conditionDay == "hours" ? dayHourseValue : dayMoves,
                      },
                    ],
                  }}
                  style={{ width: "100%", height: 425 }}
                />
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
}
