import Grid from "@mui/material/Grid";
import React from "react";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { faExpandArrowsAlt } from "@fortawesome/free-solid-svg-icons";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import ReactECharts from "echarts-for-react";
import Button from "@mui/material/Button";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import FuelGauge from "../../../../Components/Customer/Dashboard/FuelGauge";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import Footer from "../../../../Components/Footer";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import {
  CircularProgress,
  FormControl,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";
import { useLocation } from "react-router-dom";

const ExcavatorFuel = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const who = useSelector((state) => state.defaultAsset.who);
  const fuel_type = useSelector((state) => state.defaultAsset.fuel_type);

  const selectedTheme = getStyle(make);
  const [maxGraph1, setMaxGraph1] = useState(false);
  const [maxGraph2, setMaxGraph2] = useState(false);
  const [maxGraph3, setMaxGraph3] = useState(false);

  const [fuelData, setFuelData] = useState({});
  const [hourFuelChartX, setHourFuelChartX] = useState([]);
  const [hourFuelChartD, setHourFuelChartD] = useState([]);
  const [hourFuelChartXDatewise, setHourFuelChartXDatewise] = useState([]);
  const [hourFuelChartDDatewise, setHourFuelChartDDatewise] = useState([]);

  const [refillDailyY, setRefillDailyY] = useState([]);
  const [refillDailyD1, setRefillDailyD1] = useState([]);
  const [refillDailyD2, setRefillDailyD2] = useState([]);

  const [refillMonthlyY, setRefillMonthlyY] = useState([]);
  const [refillMonthlyD1, setRefillMonthlyD1] = useState([]);
  const [refillMonthlyD2, setRefillMonthlyD2] = useState([]);

  const [refillYearlyY, setRefillYearlyY] = useState([]);
  const [refillYearlyD1, setRefillYearlyD1] = useState([]);
  const [refillYearlyD2, setRefillYearlyD2] = useState([]);
  const [selectedRow, setSelectedRow] = useState(0);

  const [date, setDate] = useState(dayjs());
  const [tableDate, setTableDate] = useState([]);
  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);
  const [loading3, setLoading3] = useState(false);
  const [loading4, setLoading4] = useState(false);
  const [dateinfo, setDateInfo] = useState("");
  const [fuelDataLtr, setFuelDataLtr] = useState("");
  const [webliveupdate, setWebliveUpdate] = useState("");

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const handleRowClick = (index) => {
    setSelectedRow(index);
    setDateInfo(tableDate[index].date);

    const machCode = item.mac_code.toUpperCase();

    const requestFuelLiveGraphPercent = {
      json_type: "fuel live graph",
      prod: assignedCode,
      mac: machCode,
      st_date: tableDate[index].date,
    };
    console.log(JSON.stringify(requestFuelLiveGraphPercent));
    setLoading4(true);
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_fuel`,
        JSON.stringify(requestFuelLiveGraphPercent),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        const responseData = JSON.parse(response.data);
        if (responseData && responseData.data) {
          let chartAxis = JSON.parse(response.data).data.map(
            (item) => item.date
          );
          let chartData = JSON.parse(response.data).data.map(
            (item) => item.value
          );
          setHourFuelChartXDatewise(chartAxis);
          setHourFuelChartDDatewise(chartData);
          setLoading4(false);
        }
      });
  };

  const handleOpenG1 = () => {
    setMaxGraph1(true);
  };

  const handleCloseG1 = () => {
    setMaxGraph1(false);
  };

  const handleOpenG2 = () => {
    setMaxGraph2(true);
  };

  const handleCloseG2 = () => {
    setMaxGraph2(false);
  };

  const handleOpenG3 = () => {
    setMaxGraph3(true);
  };

  const handleCloseG3 = () => {
    setMaxGraph3(false);
  };

  useEffect(() => {
    const machCode = item.mac_code.toUpperCase();

    var date = new Date();
    var thisMonth = "" + (date.getMonth() + 1);
    var thisDate = "" + date.getDate();
    var thisYear = "" + date.getFullYear();
    if (thisMonth.length < 2) {
      thisMonth = "0" + thisMonth;
    }
    if (thisDate.length < 2) {
      thisDate = "0" + thisDate;
    }
    var lastday = function (thisYear, thisMonth) {
      return new Date(thisYear, thisMonth, 0).getDate();
    };
    var today = thisYear + "-" + thisMonth + "-" + thisDate;
    var monthend =
      thisYear + "-" + thisMonth + "-" + lastday(thisYear, thisMonth);

    if (assignedCode.toUpperCase() == assignedCode) {
      const requestFuelLiveData = {
        json_type: "fuel live percn",
        prod: assignedCode,
        mac: machCode,
      };
      console.log(JSON.stringify(requestFuelLiveData));
      setLoading1(true);
      axios
        .post(
          `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_fuel`,
          JSON.stringify(requestFuelLiveData),
          {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          }
        )
        .then((response) => {
          console.log(response.data);
          setFuelData(JSON.parse(response.data).data[0].fuel_p);
          setFuelDataLtr(JSON.parse(response.data).data[0].fuel_ltr);
          setLoading1(false);
        });

      const requestFuelLiveGraph = {
        json_type: "fuel today graph",
        prod: assignedCode,
        mac: machCode,
        st_date: today,
      };
      console.log(JSON.stringify(requestFuelLiveGraph));
      setLoading2(true);
      axios
        .post(
          `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_fuel`,
          JSON.stringify(requestFuelLiveGraph),
          {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          }
        )
        .then((response) => {
          console.log(JSON.stringify(response.data));
          const responseData = JSON.parse(response.data);
          if (responseData && responseData.data) {
            let chartAxis = JSON.parse(response.data).data.map(
              (item) => item.date
            );
            let chartData = JSON.parse(response.data).data.map(
              (item) => item.value
            );
            setHourFuelChartX(chartAxis);
            setHourFuelChartD(chartData);
            setLoading2(false);
          }
        });
    }
  }, [assignedCode, item]);

  const handleDate = (date) => {
    const machCode = item.mac_code.toUpperCase();
    const dateRequest = {
      json_type: "fuel day report",
      prod: assignedCode,
      mac: machCode,
      month: dayjs(date).format("MM"),
      year: dayjs(date).format("YYYY"),
    };
    console.log(dateRequest);
    setLoading3(true);
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${assignedCode}_fuel`,
        JSON.stringify(dateRequest),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));

        let dateDetails = JSON.parse(response.data).data.map((item) => ({
          date: item.date,
          start: item.start,
          end: item.end,
        }));
        setTableDate(dateDetails);
        setLoading3(false);
      });
  };
  useEffect(() => {
    handleDate(date);

    setHourFuelChartXDatewise([]);
    setHourFuelChartDDatewise([]);
  }, [date, assignedCode, item]);

  useEffect(() => {
    setHourFuelChartXDatewise([]);
    setHourFuelChartDDatewise([]);

    // Check if tableDate is not empty before calling handleRowClick
    if (tableDate.length > 0) {
      // You can choose a specific row index to be initially selected
      const initialSelectedRow = 0;

      // Trigger handleRowClick for the initially selected row
      handleRowClick(initialSelectedRow);
    }
  }, [tableDate]); // Now useEffect will run whenever tableDate changes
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

  const hourTankOptions = {
    title: {
      show: false,
      text: "Fuel Trend",
      left: "center",
      top: "top",
      textStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.5rem",
      },
    },
    grid: {
      top: 55,
      right: 30,
      bottom: 40,
      left: 70,
    },
    xAxis: {
      show: true,
      type: "category",
      data: hourFuelChartX,
      name: "Time",
      nameLocation: "middle",
      nameGap: 25,
      nameTextStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.2rem",
        color: "#000",
      },
      axisLabel: {
        fontFamily: "Times New Roman",
        fontSize: "1.0rem",
        color: "#000",
      },
      axisTick: {
        show: true,
        alignWithLabel: true,
      },
    },
    yAxis: {
      show: true,
      type: "value",
      splitNumber: 10,
      name: fuel_type === "P" ? "Fuel Percentage" : "Fuel Litre",
      nameLocation: "middle",
      nameGap: 40,
      nameTextStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.2rem",
        color: "#000",
      },
      axisLabel: {
        fontFamily: "Times New Roman",
        fontSize: "1.1rem",
        color: "#000",
      },
    },
    dataZoom: {
      start: 0,
      type: "inside",
    },
    series: [
      {
        data: hourFuelChartD,
        type: "line",
        smooth: true,
        label: {
          show: true,
          position: "top",
          fontFamily: "Times New Roman",
          fontSize: 12,
          fontWeight: "normal",
        },
        color: "#003E88",
        areaStyle: {
          color: "rgb(0, 62, 136)",
          opacity: 0.99,
          // shadowBlur: 10
        },
      },
    ],
    tooltip: {
      show: true,
      trigger: "axis",
      backgroundColor: "rgba(50,50,50,1.0)",
      axisPointer: {
        type: "line",
      },
      textStyle: {
        color: "rgb(255,255,255)",
        fontWeight: "bold",
      },
      formatter(params) {
        for (let x in params) {
          return (
            "Fuel Trend" +
            "<hr />" +
            "Time" +
            " " +
            ":" +
            " " +
            params[x].name +
            "<br/>" +
            "Fuel" +
            " " +
            ":" +
            " " +
            params[x].value +
            " " +
            "%"
          );
        }
      },
    },
    toolbox: {
      show: true,
      orient: "horizontal",
      itemSize: 15,
      itemGap: 10,
      showTitle: true,
      feature: {
        saveAsImage: {
          show: true,
          title: "Save image",
          name: "HOUR FUEL CHART",
          type: "jpg",
          backgroundColor: "auto",
          excludeComponents: ["toolbox"],
        },
        dataView: {
          show: true,
          title: "Data View",
          readOnly: true,
          optionToContent: function (opt) {
            var axisData = opt.xAxis[0].data;
            var series = opt.series;
            var table =
              '<table style="width:50%;text-align:center;border: 1px solid black"><tbody><tr>' +
              '<td style="font-weight: bold">Time</td>' +
              '<td style="font-weight: bold">Fuel Percentage</td>' +
              "</tr>";
            for (var i = 0, l = axisData.length; i < l; i++) {
              table +=
                "<tr>" +
                '<td style="border: 1px solid black">' +
                axisData[i] +
                "</td>" +
                '<td style="border: 1px solid black">' +
                series[0].data[i] +
                "</td>" +
                "</tr>";
            }
            table += "</tbody></table>";
            return table;
          },
        },
        magicType: {
          type: ["line", "bar"],
        },
      },
    },
  };

  const hourTankOptionsDatewise = {
    title: {
      show: false,
      text: "Fuel Trend",
      left: "center",
      top: "top",
      textStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.5rem",
      },
    },
    grid: {
      top: 70,
      right: 30,

      left: 70,
      bottom: 50,
    },
    xAxis: {
      show: true,
      type: "category",
      data: hourFuelChartXDatewise,
      name: "Time",
      nameLocation: "middle",
      nameGap: 55,
      nameTextStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.2rem",
        color: "#000",
      },
      axisLabel: {
        fontFamily: "Times New Roman",
        fontSize: "1.0rem",
        color: "#000",
      },
      axisTick: {
        show: true,
        alignWithLabel: true,
      },
    },
    yAxis: {
      show: true,
      type: "value",
      splitNumber: 10,
      name: fuel_type === "P" ? "Fuel Percentage" : "Fuel Litre",
      nameLocation: "middle",
      nameGap: 40,
      nameTextStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.2rem",
        color: "#000",
      },
      axisLabel: {
        fontFamily: "Times New Roman",
        fontSize: "1.1rem",
        color: "#000",
      },
    },
    dataZoom: {
      start: 0,
      type: "inside",
    },
    series: [
      {
        data: hourFuelChartDDatewise,
        type: "line",
        smooth: true,
        label: {
          show: true,
          position: "top",
          fontFamily: "Times New Roman",
          fontSize: 12,
          fontWeight: "normal",
        },
        color: "#003E88",
        areaStyle: {
          color: "rgb(0, 62, 136)",
          opacity: 0.99,
          // shadowBlur: 10
        },
      },
    ],
    tooltip: {
      show: true,
      trigger: "axis",
      backgroundColor: "rgba(50,50,50,1.0)",
      axisPointer: {
        type: "line",
      },
      textStyle: {
        color: "rgb(255,255,255)",
        fontWeight: "bold",
      },
      formatter(params) {
        let tooltipContent = "Fuel Trend" + "<hr />";
        for (let i = 0; i < params.length; i++) {
          tooltipContent +=
            "Time" +
            " " +
            ":" +
            " " +
            params[i].name +
            "<br/>" +
            "Fuel" +
            " " +
            ":" +
            " " +
            params[i].value +
            " " +
            "%<br/>";
        }
        return tooltipContent;
      },
    },
    toolbox: {
      show: true,
      orient: "horizontal",
      itemSize: 15,
      itemGap: 10,
      showTitle: true,
      feature: {
        saveAsImage: {
          show: true,
          title: "Save image",
          name: "HOUR FUEL CHART",
          type: "jpg",
          backgroundColor: "auto",
          excludeComponents: ["toolbox"],
        },
        dataView: {
          show: true,
          title: "Data View",
          readOnly: true,
          optionToContent: function (opt) {
            var axisData = opt.xAxis[0].data;
            var series = opt.series;
            var table =
              '<table style="width:50%;text-align:center;border: 1px solid black"><tbody><tr>' +
              '<td style="font-weight: bold">Time</td>' +
              '<td style="font-weight: bold">Fuel Percentage</td>' +
              "</tr>";
            for (var i = 0, l = axisData.length; i < l; i++) {
              table +=
                "<tr>" +
                '<td style="border: 1px solid black">' +
                axisData[i] +
                "</td>" +
                '<td style="border: 1px solid black">' +
                series[0].data[i] +
                "</td>" +
                "</tr>";
            }
            table += "</tbody></table>";
            return table;
          },
        },
        magicType: {
          type: ["line", "bar"],
        },
      },
    },
  };

  return (
    <Grid>
      {(who === "customer" ||
        who === "Customer" ||
        who === "dealer" ||
        who === "Dealer") && (
        <Customer_NavBar notification={true} item={item} whoNav={who} />
      )}
      {(who === "Oem" || who === "OEM" || who === "oem") && (
        <Oem_Navbar notification={true} item={item} whoNav={who} />
      )}
      <Grid container sx={{ padding: 1, gap: 2 }}>
        <AssetInfo
          webliveupdate={webliveupdate}
          itemDetils={item}
          navList={"Fuel"}
        />

        <Grid
          item
          xs={12}
          sx={{
            display: "flex",
            gap: 3,
            mt: 1,
          }}
        >
          <Grid item xs={12} md={12} lg={2}>
            <Paper
              elevation={3}
              sx={{
                p: 1,
                textAlign: "center",
                color: "#FFFFFF",
                borderRadius: "0.5rem",
                height: 380,
              }}
            >
              <Typography
                align="center"
                sx={{
                  fontFamily: "Times New Roman",
                  color: "#000000",
                  lineHeight: 1.2,
                  fontSize: "1.8rem",
                }}
              >
                Fuel Tank Level
              </Typography>
              <hr
                style={{
                  border: `1px solid ${selectedTheme.main}`,
                  marginBottom: 15,
                }}
              />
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
                <React.Fragment>
                  {Object.keys(fuelData).length ? (
                    <FuelGauge
                      fuelLvl={fuelData}
                      color={` ${selectedTheme.main}`}
                    />
                  ) : (
                    <FuelGauge fuelLvl={"0"} color={` ${selectedTheme.main}`} />
                  )}
                </React.Fragment>
              )}

              <Typography
                gutterBottom="true"
                align="center"
                variant="caption"
                component="p"
                style={{
                  fontSize: "1.2rem",
                  fontWeight: "bold",
                  color: "#404040",
                  fontFamily: "Times New Roman",
                }}
              >
                Fuel in Tank
              </Typography>
              <Typography
                gutterBottom="true"
                align="center"
                variant="caption"
                component="p"
                style={{
                  fontSize: "1.6rem",
                  fontWeight: "bold",
                  color: "#404040",
                  fontFamily: "Times New Roman",
                }}
              >
                {fuelDataLtr} ltr
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={12} lg={10}>
            <Paper
              elevation={3}
              sx={{
                padding: 1,
                textAlign: "center",
                color: "#FFFFFF",
                borderRadius: "0.5rem",
                height: 380,
              }}
            >
              <Typography
                gutterBottom="true"
                align="center"
                variant="h5"
                component="h5"
                style={{
                  fontSize: "1.6rem",

                  color: "#404040",
                  fontFamily: "Times New Roman",
                }}
              >
                Fuel Tank Level in{" "}
                {fuel_type && fuel_type === "P" ? "%" : "litre "} for the date
                <span style={{ paddingLeft: "20px", fontWeight: "bold" }}>
                  {dayjs().format("DD/MM/YYYY")}
                </span>
              </Typography>
              <hr
                style={{
                  border: `1px solid ${selectedTheme.main}`,
                  marginBottom: "0.85rem",
                }}
              />
              {loading2 ? (
                <CircularProgress
                  style={{
                    height: 100,
                    width: 100,
                    color: `${selectedTheme.main}`,
                    justifyContent: "center",
                    alignItems: "center",
                    marginTop: "5rem",
                  }}
                />
              ) : (
                <React.Fragment>
                  {hourTankOptions ? (
                    <ReactECharts option={hourTankOptions} />
                  ) : (
                    <CircularProgress
                      style={{
                        height: 100,
                        width: 100,
                        color: `${selectedTheme.main}`,
                        justifyContent: "center",
                        alignItems: "center",
                        marginTop: "5rem",
                      }}
                    />
                  )}
                </React.Fragment>
              )}
            </Paper>
          </Grid>
        </Grid>

        <Grid
          item
          xs={12}
          sx={{
            display: "flex",
            gap: 3,
            mt: 1,
          }}
        >
          <Grid item xs={12} md={12} lg={2}>
            <Paper
              elevation={3}
              sx={{
                p: 1,
                textAlign: "center",
                color: "#FFFFFF",
                borderRadius: "0.5rem",
                height: 450,
              }}
            >
              <Grid
                sx={{
                  "& .MuiTextField-root": {
                    margin: "0px",
                    width: "70%",
                    pl: 5,
                  },
                }}
              >
                <FormControl>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      openTo="month"
                      views={["month", "year"]}
                      value={date}
                      onChange={(value) => {
                        setDate(value);
                        handleDate(value);
                      }}
                      slotProps={{
                        textField: {
                          variant: "standard",
                          sx: {
                            fontSize: "3.2rem",
                          },
                          InputProps: {
                            disableUnderline: true,
                            sx: {
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              fontWeight: "bold",
                            },
                          },
                        },
                      }}
                    />
                  </LocalizationProvider>
                </FormControl>
              </Grid>

              <hr
                style={{
                  border: `1px solid ${selectedTheme.main}`,
                  marginBottom: 15,
                }}
              />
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
                <TableContainer style={{ maxHeight: 360 }}>
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          align="center"
                          style={{
                            fontSize: "1.25rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: `${selectedTheme.main}`,
                            color: `${selectedTheme.fontColor}`,
                          }}
                        >
                          Date
                        </TableCell>
                        <TableCell
                          align="center"
                          style={{
                            fontSize: "1.25rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: `${selectedTheme.main}`,
                            color: `${selectedTheme.fontColor}`,
                          }}
                        >
                          Start
                        </TableCell>
                        <TableCell
                          align="center"
                          style={{
                            fontSize: "1.25rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: `${selectedTheme.main}`,
                            color: `${selectedTheme.fontColor}`,
                          }}
                        >
                          End
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {tableDate.length > 0 &&
                        tableDate.map((item, index) => (
                          <TableRow
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                selectedRow === index
                                  ? `${selectedTheme.light} !important`
                                  : "inherit",
                              "&:hover": {
                                backgroundColor: `${selectedTheme.light} !important`,
                              },
                            }}
                            onClick={(e) => {
                              handleRowClick(index);
                            }}
                          >
                            <TableCell
                              style={{
                                fontSize: "1.25rem",
                                fontFamily: "Times New Roman",
                                lineHeight: 1,
                              }}
                            >
                              {item.date}
                            </TableCell>
                            <TableCell
                              style={{
                                fontSize: "1.25rem",
                                fontFamily: "Times New Roman",
                                lineHeight: 1,
                              }}
                            >
                              {item.start}
                            </TableCell>
                            <TableCell
                              style={{
                                fontSize: "1.25rem",
                                fontFamily: "Times New Roman",
                                lineHeight: 1,
                              }}
                            >
                              {item.end}
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Paper>
          </Grid>
          <Grid item xs={12} md={12} lg={10}>
            <Paper
              elevation={3}
              sx={{
                padding: 1,
                textAlign: "center",
                color: "#FFFFFF",
                borderRadius: "0.5rem",
                height: 450,
              }}
            >
              <Grid container alignItems="center" justifyContent="center">
                <Grid item sx={{ textAlign: "center" }}>
                  <Typography
                    style={{
                      fontSize: "1.6rem",
                      color: "#404040",
                      fontFamily: "Times New Roman",
                    }}
                  >
                    Fuel Tank Level in {fuel_type === "P" ? "%" : "litre "} for
                    the date
                    <span style={{ paddingLeft: "20px", fontWeight: "bold" }}>
                      {dayjs(dateinfo).format("DD/MM/YYYY")}
                    </span>
                  </Typography>
                </Grid>
              </Grid>

              <hr
                style={{
                  border: `1px solid ${selectedTheme.main}`,
                  marginBottom: "0.85rem",
                }}
              />
              {loading4 ? (
                <CircularProgress
                  style={{
                    height: 100,
                    width: 100,
                    color: `${selectedTheme.main}`,
                    justifyContent: "center",
                  }}
                />
              ) : (
                <ReactECharts
                  option={hourTankOptionsDatewise}
                  style={{ height: 350 }}
                />
              )}
            </Paper>
          </Grid>
        </Grid>
      </Grid>
      <Grid sx={{ mt: 1 }}>
        <Footer />
      </Grid>
    </Grid>
  );
};

export default ExcavatorFuel;
