import Paper from "@mui/material/Paper";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import TableContainer from "@mui/material/TableContainer";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import React, { useEffect, useState } from "react";
import Footer from "../../../../Components/Footer";
import ReactECharts from "echarts-for-react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";

import CircularProgress from "@mui/material/CircularProgress";
import { FormControl, IconButton, TextField } from "@mui/material";
import BarChartIcon from "@mui/icons-material/BarChart";
import TableChartIcon from "@mui/icons-material/TableChart";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { values } from "lodash";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";
import { useLocation } from "react-router-dom";

const SLMTemp = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);

  const make = useSelector((state) => state.defaultAsset.make);
  const who = useSelector((state) => state.defaultAsset.who);

  const selectedTheme = getStyle(make);

  const [hydraulicPeakData, setHydraulicPeakData] = useState([]);
  const [coolantPeakData, setCoolantPeakData] = useState([]);
  const [hydraulicCount, setHydraulicCount] = useState({});
  const [coolantCount, setCoolantCount] = useState({});
  const [hydraulicLiveXData, setHydraulicLiveXData] = useState([]);
  const [hydraulicLiveYData, setHydraulicLiveYData] = useState([]);
  const [coolantLiveXData, setCoolantLiveXData] = useState([]);
  const [coolantLiveYData, setCoolantLiveYData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loading1, setLoading1] = useState(true);

  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [webliveupdate, setWebliveUpdate] = useState("");

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const handleDateChange = (date) => {
    const machCode = item.mac_code.toUpperCase();

    var date = new Date();
    const requestCoolantPeakData = {
      json_type: "engine coolant temperature",
      prod: assignedCode,
      mac: machCode,
      st_date: dayjs(date).format("DD-MM-YYYY"),
    };
    setLoading1(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/common_temp`,
        JSON.stringify(requestCoolantPeakData),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        if (JSON.parse(response.data).json_sts === "1") {
          let chartData = JSON.parse(response.data).data.map(
            (item) => item.val
          );
          setCoolantPeakData(chartData);
          console.log(chartData);
        } else if (JSON.parse(response.data).json_sts === "2") {
          setCoolantPeakData(0);
        }
        setLoading1(false);
      });

    const requestCoolantCount = {
      json_type: "coolant count",
      prod: assignedCode,
      mac: machCode,
      st_date: dayjs(date).format("DD-MM-YYYY"),
    };
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/common_temp`,
        JSON.stringify(requestCoolantCount),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        if (JSON.parse(response.data).json_sts == "1") {
          let coolantCountData = {};
          coolantCountData.day = JSON.parse(response.data).day;
          coolantCountData.month = JSON.parse(response.data).month;
          coolantCountData.year = JSON.parse(response.data).year;
          coolantCountData.life = JSON.parse(response.data).life;
          setCoolantCount(coolantCountData);
        } else if (JSON.parse(response.data).json_sts == "2") {
          setCoolantCount(0);
        }
      });
    const requestCoolantLiveData = {
      json_type: "coolant temp live",
      prod: assignedCode,
      mac: machCode,
      st_date: dayjs(date).format("DD-MM-YYYY"),
    };
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/common_temp`,
        JSON.stringify(requestCoolantLiveData),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        if (JSON.parse(response.data).json_sts == "1") {
          let coolantLiveDatax = JSON.parse(response.data).data.map(
            (item) => item.date
          );
          let coolantLiveDatay = JSON.parse(response.data).data.map(
            (item) => item.value
          );
          setCoolantLiveXData(coolantLiveDatax);
          setCoolantLiveYData(coolantLiveDatay);
        } else if (JSON.parse(response.data).json_sts == "2") {
          setCoolantLiveXData(0);
          setCoolantLiveYData(0);
        }
        setLoading(false);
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
    const day = dayjs().format("DD-MM-YYYY");
    handleDateChange(day);
  }, [assignedCode, item]);

  const peakCoolantTempOptions = {
    grid: {
      top: 10,
      left: 80,
      right: 30,
      height: 350,
    },
    xAxis: {
      show: true,
      type: "value",
      axisLabel: {
        fontFamily: "Times New Roman",
        fontSize: "1.2rem",
        color: "#000",
      },
    },
    yAxis: {
      show: true,
      type: "category",
      data: ["Day", "Month", "Year", "Lifetime"],
      axisLabel: {
        fontFamily: "Times New Roman",
        fontSize: "1.2rem",
        color: "#000",
      },
    },
    series: [
      {
        name: "Peak Temperature",
        type: "bar",
        data: coolantPeakData,
        color: "#003E88",
        label: {
          show: true,
          position: "right",
          fontFamily: "Times New Roman",
          fontSize: "1.2rem",
          color: "#000",
        },
      },
    ],
    legend: {
      show: false,
    },
    tooltip: {
      show: true,
      trigger: "axis",
      backgroundColor: "rgba(50,50,50,1.0)",
      axisPointer: {
        type: "line",
      },
      textStyle: {
        color: "rgb(255,255,255)",
      },
      formatter(params) {
        for (let x in params) {
          return (
            "Coolant Oil Temperature" +
            "<hr />" +
            "Period" +
            " " +
            ":" +
            " " +
            params[x].name +
            "<br/>" +
            "Temperature" +
            " " +
            ":" +
            " " +
            params[x].value +
            "(°C)"
          );
        }
      },
    },
  };

  const liveCoolantTempOptions = {
    title: {
      show: false,
      text: "Live Temperature",
      left: "center",
      top: "top",
      textStyle: {
        fontSize: 20,
      },
    },
    grid: {
      top: 35,
      right: 30,
      bottom: 50,
      left: 70,
    },
    xAxis: {
      show: true,
      type: "category",
      data: coolantLiveXData,
      name: "Time",
      nameLocation: "middle",
      nameGap: 35,
      nameTextStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.2rem",
        color: "#000",
      },
      axisTick: {
        show: true,
        alignWithLabel: true,
      },
      axisLabel: {
        fontFamily: "Times New Roman",
        fontSize: "1.2rem",
        color: "#000",
      },
    },
    yAxis: {
      show: true,
      type: "value",
      splitNumber: 10,
      name: "Temperature(°C)",
      nameLocation: "middle",
      nameGap: 40,
      nameTextStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.2rem",
        color: "#000",
      },
      axisLabel: {
        fontFamily: "Times New Roman",
        fontSize: "1.2rem",
        color: "#000",
      },
    },
    dataZoom: {
      start: 0,
      type: "inside",
    },
    series: [
      {
        data: coolantLiveYData,
        type: "line",
        smooth: true,
        label: {
          show: true,
          position: "top",
          fontSize: 12,
          fontWeight: "bold",
        },
        color: "#003E88",
        areaStyle: {
          color: "rgb(0, 62, 136)",
          opacity: 0,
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
            "Temp Trend" +
            "<hr />" +
            "Time" +
            " " +
            ":" +
            " " +
            params[x].name +
            "<br/>" +
            "Temp" +
            " " +
            ":" +
            " " +
            params[x].value +
            " " +
            "°C"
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
          <Customer_NavBar notification={true} item={item} whoNav={who} />
        )}
        {(who === "Oem" || who === "OEM" || who === "oem") && (
          <Oem_Navbar notification={true} item={item} whoNav={who} />
        )}

        <Grid
          sx={{
            flexGrow: 1,
            p: 1,
            "& .MuiTextField-root": {
              margin: 5,
              width: "50ch",
            },
          }}
        >
          <AssetInfo
            webliveupdate={webliveupdate}
            itemDetils={item}
            navList={"Temperature"}
          />
          {loading === true ? (
            <CircularProgress
              style={{
                position: "absolute",
                top: "25%",
                left: "50%",
                width: "10em",
                height: "10em ",
                color: `${selectedTheme.main}`,
              }}
            />
          ) : (
            <Grid
              container
              justifyContent="center"
              spacing={2}
              sx={{ marginTop: "0.5rem" }}
            >
              <React.Fragment>
                <Grid item xs={12} md={6} lg={1.5} sx={{ height: "100%" }}>
                  <Paper elevation={3} sx={{ height: "100%" }}>
                    <Typography
                      variant="h5"
                      component="h5"
                      sx={{
                        fontFamily: "Times New Roman",
                        color: "#000000",
                        fontSize: "1.6rem",
                        textAlign: "center",
                        paddingTop: 1.8,
                      }}
                    >
                      Peak values
                    </Typography>

                    <hr
                      style={{
                        border: `1px solid ${selectedTheme.main}`,
                        // marginBottom: "20px",
                      }}
                    />

                    <TableContainer>
                      <Table sx={{ height: 400 }}>
                        <TableBody>
                          <TableRow>
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.5rem",

                                color: "black",
                                borderRight: `2px solid ${selectedTheme.main}`,
                                borderBottom: `2px solid  ${selectedTheme.main}`,
                              }}
                            >
                              Day
                            </TableCell>
                            {/* <TableCell
                                align="center"
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderRight: `2px solid ${selectedTheme.main}`,
                                  borderBottom: `2px solid ${selectedTheme.main}`,
                                }}
                              >
                                {coolantCount.day ? coolantCount.day : "0"}
                              </TableCell> */}
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                // borderRight: `2px solid ${selectedTheme.main}`,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              {coolantPeakData ? coolantPeakData[0] : "NO DATA"}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.5rem",
                                color: "black",
                                borderRight: `2px solid ${selectedTheme.main}`,
                                borderBottom: `2px solid  ${selectedTheme.main}`,
                              }}
                            >
                              Month
                            </TableCell>
                            {/* <TableCell
                                align="center"
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderRight: `2px solid ${selectedTheme.main}`,
                                  borderBottom: `2px solid ${selectedTheme.main}`,
                                }}
                              >
                                {coolantCount.month ? coolantCount.month : "0"}
                              </TableCell> */}
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                // borderRight: `2px solid ${selectedTheme.main}`,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              {coolantPeakData ? coolantPeakData[1] : "NO DATA"}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.5rem",
                                color: "black",
                                borderRight: `2px solid ${selectedTheme.main}`,
                                borderBottom: `2px solid  ${selectedTheme.main}`,
                              }}
                            >
                              Year
                            </TableCell>
                            {/* <TableCell
                                align="center"
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderRight: `2px solid ${selectedTheme.main}`,
                                  borderBottom: `2px solid ${selectedTheme.main}`,
                                }}
                              >
                                {coolantCount.year ? coolantCount.year : "0"}
                              </TableCell> */}
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                // borderRight: `2px solid ${selectedTheme.main}`,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              {coolantPeakData ? coolantPeakData[2] : "NO DATA"}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.5rem",
                                color: "black",
                                borderRight: `2px solid ${selectedTheme.main}`,
                                borderBottom: `2px solid  ${selectedTheme.main}`,
                              }}
                            >
                              Life
                            </TableCell>
                            {/* <TableCell
                                align="center"
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderRight: `2px solid ${selectedTheme.main}`,
                                  borderBottom: `2px solid ${selectedTheme.main}`,
                                }}
                              >
                                {coolantCount.life ? coolantCount.life : "0"}
                              </TableCell> */}
                            <TableCell
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                // borderRight: `2px solid ${selectedTheme.main}`,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              {coolantPeakData ? coolantPeakData[3] : "NO DATA"}
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Paper>
                </Grid>
                <Grid item xs={12} md={6} lg={10.5}>
                  <Paper
                    elevation={3}
                    sx={{
                      height: "100%",
                      padding: 1,
                      textAlign: "center",
                      color: "#FFFFFF",
                      borderRadius: "0.5rem",
                    }}
                  >
                    <Grid
                      item
                      xs={12}
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "center",
                        alignItems: "center",
                        "& .MuiTextField-root": {
                          margin: "0px",
                          width: "70%",
                        },
                      }}
                    >
                      <Grid item xs={6} style={{ textAlign: "right" }}>
                        <Typography
                          variant="h5"
                          component="h5"
                          sx={{
                            fontFamily: "Times New Roman",
                            color: "#000000",
                            fontSize: "1.8rem",
                          }}
                        >
                          Live Temperature (°C)
                        </Typography>
                      </Grid>
                      <Grid
                        item
                        xs={6}
                        style={{ textAlign: "right", marginRight: "20px" }}
                      >
                        <FormControl>
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              slotProps={{
                                textField: {
                                  variant: "standard",

                                  InputProps: {
                                    disableUnderline: true,
                                    sx: {
                                      fontSize: "1.5rem",
                                      fontFamily: "Times New Roman",
                                      padding: 0,
                                      width: 150,
                                    },
                                  },
                                },
                              }}
                              value={selectedDate}
                              format="DD/MM/YYYY"
                              onChange={(value) => {
                                setSelectedDate(value);
                                handleDateChange(value);
                              }}
                            />
                          </LocalizationProvider>
                        </FormControl>
                      </Grid>
                    </Grid>

                    <hr
                      style={{
                        border: `1px solid ${selectedTheme.main}`,
                        marginBottom: "20px",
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
                      <ReactECharts
                        style={{ height: "80%" }}
                        option={liveCoolantTempOptions}
                      />
                    )}
                  </Paper>
                </Grid>
              </React.Fragment>
            </Grid>
          )}
        </Grid>
      </Grid>

      <Grid sx={{ marginTop: "13rem", position: "relative" }}>
        <Footer />
      </Grid>
    </React.Fragment>
  );
};

export default SLMTemp;
