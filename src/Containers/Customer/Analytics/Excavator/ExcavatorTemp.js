import Paper from "@mui/material/Paper";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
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
import { useLocation } from "react-router-dom";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";

const ExcavatorTemp = () => {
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
  const [webliveupdate, setWebliveUpdate] = useState("");

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  useEffect(() => {
    const machCode = item.mac_code.toUpperCase();

    setHydraulicPeakData([]);
    setCoolantPeakData([]);
    setHydraulicCount([]);
    setCoolantCount([]);
    setHydraulicLiveXData([]);
    setHydraulicLiveYData([]);
    setCoolantLiveXData([]);
    setCoolantLiveYData([]);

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

    const requestHydraulicPeakData = {
      json_type: "hydraulic oil temperature",
      prod: assignedCode,
      mac: machCode,
      st_date: today,
    };
    console.log(JSON.stringify(requestHydraulicPeakData));
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/common_temp`,
        JSON.stringify(requestHydraulicPeakData),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        let chartData = JSON.parse(response.data).data.map((item) => item.val);
        setHydraulicPeakData(chartData);
        console.log(chartData);
      });

    const requestCoolantPeakData = {
      json_type: "engine coolant temperature",
      prod: assignedCode,
      mac: machCode,
      st_date: today,
    };
    console.log(JSON.stringify(requestCoolantPeakData));
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/common_temp`,
        JSON.stringify(requestCoolantPeakData),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        let chartData = JSON.parse(response.data).data.map((item) => item.val);
        setCoolantPeakData(chartData);
      });

    const requestHydraulicCount = {
      json_type: "hydraulic count",
      prod: assignedCode,
      mac: machCode,
      st_date: today,
    };
    console.log(JSON.stringify(requestHydraulicCount));
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/common_temp`,
        JSON.stringify(requestHydraulicCount),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        let hydraulicCountData = {};
        hydraulicCountData.day = JSON.parse(response.data).day;
        hydraulicCountData.month = JSON.parse(response.data).month;
        hydraulicCountData.year = JSON.parse(response.data).year;
        hydraulicCountData.life = JSON.parse(response.data).life;
        setHydraulicCount(hydraulicCountData);
      });

    const requestCoolantCount = {
      json_type: "coolant count",
      prod: assignedCode,
      mac: machCode,
      st_date: today,
    };
    console.log(JSON.stringify(requestCoolantCount));
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/common_temp`,
        JSON.stringify(requestCoolantCount),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        let coolantCountData = {};
        coolantCountData.day = JSON.parse(response.data).day;
        coolantCountData.month = JSON.parse(response.data).month;
        coolantCountData.year = JSON.parse(response.data).year;
        coolantCountData.life = JSON.parse(response.data).life;
        setCoolantCount(coolantCountData);
      });

    const requestHydraulicLiveData = {
      json_type: "hydraulic temp live",
      prod: assignedCode,
      mac: machCode,
      st_date: today,
    };
    console.log(JSON.stringify(requestHydraulicLiveData));
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/common_temp`,
        JSON.stringify(requestHydraulicLiveData),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        let hydraulicLiveDatax = JSON.parse(response.data).data.map(
          (item) => item.date
        );
        let hydraulicLiveDatay = JSON.parse(response.data).data.map(
          (item) => item.value
        );
        setHydraulicLiveXData(hydraulicLiveDatax);
        setHydraulicLiveYData(hydraulicLiveDatay);
        console.log(hydraulicLiveDatax);
        console.log(hydraulicLiveDatay);
      });

    const requestCoolantLiveData = {
      json_type: "coolant temp live",
      prod: assignedCode,
      mac: machCode,
      st_date: today,
    };
    console.log(JSON.stringify(requestCoolantLiveData));
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/common_temp`,
        JSON.stringify(requestCoolantLiveData),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        let coolantLiveDatax = JSON.parse(response.data).data.map(
          (item) => item.date
        );
        let coolantLiveDatay = JSON.parse(response.data).data.map(
          (item) => item.value
        );
        setCoolantLiveXData(coolantLiveDatax);
        setCoolantLiveYData(coolantLiveDatay);
      });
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

  const peakCoolantTempOptions = {
    grid: {
      top: 40,
      height: 300,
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
        barWidth: 40,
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
            var axisData = opt.series[0].data;
            var series = opt.series;
            var label = opt.yAxis;
            var table =
              '<table style="width:50%;text-align:center;border: 1px solid black"><tbody><tr>' +
              '<td style="font-weight: bold">Period</td>' +
              '<td style="font-weight: bold">Coolant Oil Temperature</td>' +
              "</tr>";
            for (var i = 0, l = axisData.length; i < l; i++) {
              table +=
                "<tr>" +
                '<td style="border: 1px solid black">' +
                label[0].data[i] +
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

  const peakHydraulicTempOptions = {
    grid: {
      top: 40,
      height: 300,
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
        data: hydraulicPeakData,
        barWidth: 40,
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
            var axisData = opt.series[0].data;
            var series = opt.series;
            var label = opt.yAxis;
            var table =
              '<table style="width:50%;text-align:center;border: 1px solid black"><tbody><tr>' +
              '<td style="font-weight: bold">Period</td>' +
              '<td style="font-weight: bold">Coolant Oil Temperature</td>' +
              "</tr>";
            for (var i = 0, l = axisData.length; i < l; i++) {
              table +=
                "<tr>" +
                '<td style="border: 1px solid black">' +
                label[0].data[i] +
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
      top: 55,
      right: 30,
      bottom: 40,
      left: 70,
      height: 250,
    },
    xAxis: {
      show: true,
      type: "category",
      data: coolantLiveXData,
      name: "Time",
      nameLocation: "middle",
      nameGap: 30,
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

  const liveHydraulicTempOptions = {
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
      top: 55,
      right: 30,
      bottom: 40,
      left: 70,
      height: 250,
    },
    xAxis: {
      show: true,
      type: "category",
      data: hydraulicLiveXData,
      name: "Time",
      nameLocation: "middle",
      nameGap: 30,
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
        data: hydraulicLiveYData,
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

  return (
    <Grid>
      {(who === "customer" ||
        who === "Customer" ||
        who === "dealer" ||
        who === "Dealer") && (
        <Customer_NavBar
          notification={true}
          assignedCode={assignedCode}
          item={item}
          whoNav={who}
        />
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
        <Grid container justifyContent="center" sx={{ mt: 3 }}>
          <Grid
            container
            justifyContent="center"
            item
            xs={12}
            spacing={3}
            sx={{ mb: "1em", height: "30rem" }}
          >
            <Grid
              item
              xs={12}
              md={12}
              lg={5}
              spacing={0}
              sx={{ height: "100%" }}
            >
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
                <Typography
                  variant="h5"
                  component="h5"
                  sx={{
                    fontFamily: "Times New Roman",
                    color: "#000000",
                    fontSize: "1.8rem",
                  }}
                >
                  Coolant Oil Temperature(°C)
                </Typography>
                <hr
                  style={{
                    border: `1px solid ${selectedTheme.main}`,
                    marginBottom: "20px",
                  }}
                />
                <ReactECharts
                  style={{ height: "90%" }}
                  option={peakCoolantTempOptions}
                />
              </Paper>
            </Grid>
            <Grid
              container
              item
              xs={7}
              spacing={0}
              sx={{ height: "100%", rowGap: 2 }}
            >
              {/* <Grid item xs={12} md={12} lg={12} style={{ height: "30%" }}>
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
                  <Typography
                    variant="h5"
                    component="h5"
                    sx={{
                      fontFamily: "Times New Roman",
                      color: "#000000",
                      fontSize: "1.8rem",
                    }}
                  >
                    Peak Temperature - Counts
                  </Typography>
                  <hr
                    style={{
                      border: `1px solid ${selectedTheme.main}`,
                      marginBottom: "10px",
                    }}
                  />
                  <Table className="basic-table" size="small">
                    <TableBody>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.2rem",
                            borderRight: `3px solid ${selectedTheme.main}`,
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          Day
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.2rem",
                            borderRight: `3px solid ${selectedTheme.main}`,
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          Month
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.2rem",
                            borderRight: `3px solid ${selectedTheme.main}`,
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          Year
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.2rem",
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          Lifetime
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontSize: "1.6rem",
                            textAlign: "center",
                            borderRight: `3px solid ${selectedTheme.main}`,
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          {coolantCount.day ? coolantCount.day : "0"}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: "1.6rem",
                            textAlign: "center",
                            borderRight: `3px solid ${selectedTheme.main}`,
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          {coolantCount.month ? coolantCount.month : "0"}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: "1.6rem",
                            textAlign: "center",
                            borderRight: `3px solid ${selectedTheme.main}`,
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          {coolantCount.year ? coolantCount.year : "0"}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: "1.6rem",
                            textAlign: "center",
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          {coolantCount.life ? coolantCount.life : "0"}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </Paper>
              </Grid> */}
              <Grid item xs={12} md={12} lg={12} sx={{ height: "100%" }}>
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
                  <Typography
                    variant="h5"
                    component="h5"
                    sx={{
                      fontFamily: "Times New Roman",
                      color: "#000000",
                      fontSize: "1.8rem",
                    }}
                  >
                    Live Temperature(°C)
                  </Typography>
                  <hr
                    style={{
                      border: `1px solid ${selectedTheme.main}`,
                      marginBottom: "20px",
                    }}
                  />
                  <ReactECharts
                    style={{ height: "95%" }}
                    option={liveCoolantTempOptions}
                  />
                </Paper>
              </Grid>
            </Grid>
          </Grid>
        </Grid>

        <Grid
          container
          justifyContent="center"
          sx={{ mt: 1, mb: "1em", height: "30rem" }}
        >
          <Grid
            container
            justify="center"
            item
            xs={12}
            spacing={3}
            sx={{ height: "30rem" }}
          >
            <Grid
              item
              xs={12}
              md={12}
              lg={5}
              spacing={0}
              sx={{ height: "100%" }}
            >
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
                <Typography
                  variant="h5"
                  component="h5"
                  sx={{
                    fontFamily: "Times New Roman",
                    color: "#000000",
                    fontSize: "1.8rem",
                  }}
                >
                  Hydraulic Oil Temperature(°C)
                </Typography>
                <hr
                  style={{
                    border: `1px solid ${selectedTheme.main}`,
                    marginBottom: "20px",
                  }}
                />
                <ReactECharts
                  style={{ height: "90%" }}
                  option={peakHydraulicTempOptions}
                />
              </Paper>
            </Grid>
            <Grid
              container
              justify="center"
              item
              xs={7}
              sx={{ rowGap: 2, height: "100%" }}
            >
              {/* <Grid item xs={12} md={12} lg={12} sx={{ height: "30%" }}>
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
                  <Typography
                    variant="h5"
                    component="h5"
                    sx={{
                      fontFamily: "Times New Roman",
                      color: "#000000",
                      fontSize: "1.8rem",
                    }}
                  >
                    Peak Temperature - Counts
                  </Typography>
                  <hr
                    style={{
                      border: `1px solid ${selectedTheme.main}`,
                      marginBottom: "10px",
                    }}
                  />
                  <Table className="basic-table" size="small">
                    <TableBody>
                      <TableRow>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.2rem",
                            borderRight: `3px solid ${selectedTheme.main}`,
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          Day
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.2rem",
                            borderRight: `3px solid ${selectedTheme.main}`,
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          Month
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.2rem",
                            borderRight: `3px solid ${selectedTheme.main}`,
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          Year
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "left",
                            fontSize: "1.2rem",
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          Lifetime
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontSize: "1.6rem",
                            textAlign: "center",
                            borderRight: `3px solid ${selectedTheme.main}`,
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          {hydraulicCount.day ? hydraulicCount.day : "0"}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: "1.6rem",
                            textAlign: "center",
                            borderRight: `3px solid ${selectedTheme.main}`,
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          {hydraulicCount.month ? hydraulicCount.month : "0"}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: "1.6rem",
                            textAlign: "center",
                            borderRight: `3px solid ${selectedTheme.main}`,
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          {hydraulicCount.year ? hydraulicCount.year : "0"}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: "1.6rem",
                            textAlign: "center",
                            borderBottom: "none",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          {hydraulicCount.life ? hydraulicCount.life : "0"}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </Paper>
              </Grid> */}

              <Grid item xs={12} md={12} lg={12} sx={{ height: "100%" }}>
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
                  <Typography
                    variant="h5"
                    component="h5"
                    sx={{
                      fontFamily: "Times New Roman",
                      color: "#000000",
                      fontSize: "1.8rem",
                    }}
                  >
                    Live Temperature(°C)
                  </Typography>
                  <hr
                    style={{
                      border: `1px solid ${selectedTheme.main}`,
                      marginBottom: "20px",
                    }}
                  />
                  <ReactECharts
                    style={{ height: "90%" }}
                    option={liveHydraulicTempOptions}
                  />
                </Paper>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <Grid sx={{ marginTop: "1rem" }}>
        <Footer />
      </Grid>
    </Grid>
  );
};

export default ExcavatorTemp;
