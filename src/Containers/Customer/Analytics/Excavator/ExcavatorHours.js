import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import axios from "axios";
import _ from "lodash";
import ReactECharts from "echarts-for-react";
import { useDispatch, useSelector } from "react-redux";
import { TableCell, TableRow } from "@mui/material";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import Footer from "../../../../Components/Footer";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import { useLocation } from "react-router-dom";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";
import CircularProgress from "@mui/material/CircularProgress";

const ExcavatorHours = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const who = useSelector((state) => state.defaultAsset.who);

  const selectedTheme = getStyle(make);

  const [runDailyData, setRunDailyData] = useState([]);
  const [runDailyDataT, setRunDailyDataT] = useState([]);
  const [runMonthlyData, setRunMonthlyData] = useState([]);
  const [runMonthlyDataT, setRunMonthlyDataT] = useState([]);
  const [runYearlyData, setRunYearlyData] = useState([]);
  const [runYearlyDataT, setRunYearlyDataT] = useState([]);
  const [runLifetimeData, setRunLifetimeData] = useState([]);
  const [runLifetimeDataT, setRunLifetimeDataT] = useState([]);

  const [dailySplitData, setDailySplitData] = useState(false);
  const [monthlySplitData, setMonthlySplitData] = useState(false);
  const [yearlySplitData, setYearlySplitData] = useState(false);
  const [lifetimeSplitData, setLifetimeSplitData] = useState(false);

  const [webliveupdate, setWebliveUpdate] = useState("");

  const [loadingDaily, setLoadingDaily] = useState(true);
  const [loadingMonthly, setLoadingMonthly] = useState(true);
  const [loadingYearly, setLoadingYearly] = useState(true);
  const [loadingLifetime, setLoadingLifetime] = useState(true);

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  let elementsDailyData = runDailyDataT.length ? runDailyDataT : [];
  const elementsDailyHtml = elementsDailyData.map((item, index) => {
    const handleClick = (click) => {
      if (click == 0) {
        alert("Daily");
      }
    };
    return (
      <TableRow key={"row_" + index} onClick={() => handleClick(item.click)}>
        <TableCell
          style={{
            fontFamily: "Times New Roman",
            fontSize: "1.5rem",
            borderBottom: `1px solid ${selectedTheme.main}`,
          }}
        >
          {_.get(item, "name", "Loading...")}
        </TableCell>
        <TableCell
          style={{
            fontFamily: "Times New Roman",
            fontSize: "1.5rem",
            textAlign: "right",
            borderBottom: `1px solid ${selectedTheme.main}`,
          }}
        >
          {item.value}Hrs
        </TableCell>
      </TableRow>
    );
  });

  let elementsMonthlyData = runMonthlyDataT.length ? runMonthlyDataT : [];
  const elementsMonthlyHtml = elementsMonthlyData.map((item, index) => {
    const handleClick = (click) => {
      if (click == 0) {
        alert("Monthly");
      }
    };
    return (
      <TableRow key={"row_" + index} onClick={() => handleClick(item.click)}>
        <TableCell
          style={{
            fontFamily: "Times New Roman",
            fontSize: "1.5rem",
            borderBottom: `1px solid ${selectedTheme.main}`,
          }}
        >
          {_.get(item, "name", "Loading...")}
        </TableCell>
        <TableCell
          style={{
            fontFamily: "Times New Roman",
            fontSize: "1.5rem",
            textAlign: "right",
            borderBottom: `1px solid ${selectedTheme.main}`,
          }}
        >
          {item.value}Hrs
        </TableCell>
      </TableRow>
    );
  });

  let elementsYearlyData = runYearlyDataT.length ? runYearlyDataT : [];
  const elementsYearlyHtml = elementsYearlyData.map((item, index) => {
    const handleClick = (click) => {
      if (click == 0) {
        alert("Yearly");
      }
    };
    return (
      <TableRow key={"row_" + index} onClick={() => handleClick(item.click)}>
        <TableCell
          style={{
            fontFamily: "Times New Roman",
            fontSize: "1.5rem",
            borderBottom: `1px solid ${selectedTheme.main}`,
          }}
        >
          {_.get(item, "name", "Loading...")}
        </TableCell>
        <TableCell
          style={{
            fontFamily: "Times New Roman",
            fontSize: "1.5rem",
            textAlign: "right",
            borderBottom: `1px solid ${selectedTheme.main}`,
          }}
        >
          {item.value}Hrs
        </TableCell>
      </TableRow>
    );
  });

  let elementsLifetimeData = runLifetimeDataT.length ? runLifetimeDataT : [];
  const elementsLifetimeHtml = elementsLifetimeData.map((item, index) => {
    const handleClick = (click) => {
      if (click == 0) {
        alert("Lifetime");
      }
    };
    return (
      <TableRow key={"row_" + index} onClick={() => handleClick(item.click)}>
        <TableCell
          style={{
            fontFamily: "Times New Roman",
            fontSize: "1.5rem",
            borderBottom: `1px solid ${selectedTheme.main}`,
          }}
        >
          {_.get(item, "name", "Loading...")}
        </TableCell>
        <TableCell
          style={{
            fontFamily: "Times New Roman",
            fontSize: "1.5rem",
            textAlign: "right",
            borderBottom: `1px solid ${selectedTheme.main}`,
          }}
        >
          {item.value}Hrs
        </TableCell>
      </TableRow>
    );
  });

  useEffect(() => {
    setRunDailyData([]);
    setRunDailyDataT([]);
    setRunMonthlyData([]);
    setRunMonthlyDataT([]);
    setRunYearlyData([]);
    setRunYearlyDataT([]);
    setRunLifetimeData([]);
    setRunLifetimeDataT([]);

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
    var monthStart = thisYear + "-" + thisMonth + "-" + "01";
    var monthend =
      thisYear + "-" + thisMonth + "-" + lastday(thisYear, thisMonth);
    var yearStart = thisYear + "-" + "01" + "-" + "01";
    var yearEnd = thisYear + "-" + "12" + "-" + "31";

    const reqDailyData = {
      json_type: "get machine run hour",
      prod: assignedCode,
      mac: machCode,
      st_date: today,
      end_date: today,
    };
    console.log(JSON.stringify(reqDailyData));
    setLoadingDaily(true);
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/exa_mac_hrs`,
        JSON.stringify(reqDailyData),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        let chartData = JSON.parse(response.data).data.map((item) => {
          let chartObj = {};
          chartObj.value = item.val;
          chartObj.name = item.key;
          return chartObj;
        });
        setRunDailyData(chartData);

        let tableData = JSON.parse(response.data).data.map((item) => {
          let tableObj = {};
          tableObj.value = item.val;
          tableObj.name = item.key;
          tableObj.click = item.click;
          return tableObj;
        });
        setRunDailyDataT(tableData);
        setLoadingDaily(false);
      });

    const reqMonthlyData = {
      json_type: "get machine run hour",
      prod: assignedCode,
      mac: machCode,
      st_date: monthStart,
      end_date: monthend,
    };
    console.log(JSON.stringify(reqMonthlyData));
    setLoadingMonthly(true);
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/exa_mac_hrs`,
        JSON.stringify(reqMonthlyData),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        let chartData = JSON.parse(response.data).data.map((item) => {
          let chartObj = {};
          chartObj.value = item.val;
          chartObj.name = item.key;
          return chartObj;
        });
        setRunMonthlyData(chartData);

        let tableData = JSON.parse(response.data).data.map((item) => {
          let tableObj = {};
          tableObj.value = item.val;
          tableObj.name = item.key;
          tableObj.click = item.click;
          return tableObj;
        });
        setRunMonthlyDataT(tableData);
        setLoadingMonthly(false);
      });

    const reqYearlyData = {
      json_type: "get machine run hour",
      prod: assignedCode,
      mac: machCode,
      st_date: yearStart,
      end_date: yearEnd,
    };
    console.log(JSON.stringify(reqYearlyData));
    setLoadingYearly(true);
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/exa_mac_hrs`,
        JSON.stringify(reqYearlyData),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        let chartData = JSON.parse(response.data).data.map((item) => {
          let chartObj = {};
          chartObj.value = item.val;
          chartObj.name = item.key;
          return chartObj;
        });
        setRunYearlyData(chartData);

        let tableData = JSON.parse(response.data).data.map((item) => {
          let tableObj = {};
          tableObj.value = item.val;
          tableObj.name = item.key;
          tableObj.click = item.click;
          return tableObj;
        });
        setRunYearlyDataT(tableData);
        setLoadingYearly(false);
      });

    const reqLifetimeData = {
      json_type: "get lifetime machine run hour",
      prod: assignedCode,
      mac: machCode,
    };
    console.log(JSON.stringify(reqLifetimeData));
    setLoadingLifetime(true);
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/exa_mac_hrs`,
        JSON.stringify(reqLifetimeData),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        let chartData = JSON.parse(response.data).data.map((item) => {
          let chartObj = {};
          chartObj.value = item.val;
          chartObj.name = item.key;
          return chartObj;
        });
        setRunLifetimeData(chartData);

        let tableData = JSON.parse(response.data).data.map((item) => {
          let tableObj = {};
          tableObj.value = item.val;
          tableObj.name = item.key;
          tableObj.click = item.click;
          return tableObj;
        });
        setRunLifetimeDataT(tableData);
        setLoadingLifetime(false);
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

  const dailyHoursOption = {
    title: {
      show: false,
      text: "Running Hours - Daily",
      left: "center",
      top: "top",
      textStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.5rem",
      },
    },
    tooltip: {
      show: true,
      trigger: "item",
      backgroundColor: "rgba(50,50,50,1.0)",
      axisPointer: {
        type: "line",
      },
      textStyle: {
        color: "rgb(255,255,255)",
        // fontWeight: "bold"
      },
      formatter(params) {
        return (
          params.data.name +
          " " +
          "<br/>" +
          "<hr />" +
          params.data.value +
          " " +
          "Hrs" +
          "<br/>"
        );
      },
    },
    legend: {
      top: "85%",
      left: "center",
    },
    series: [
      {
        name: "Run Hours",
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#fff",
          borderWidth: 2,
        },
        label: {
          show: false,
          position: "center",
        },
        emphasis: {
          label: {
            show: true,
            fontSize: "40",
            fontWeight: "bold",
          },
        },
        labelLine: {
          show: false,
        },
        data: runDailyData,
      },
    ],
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
          name: "Running Hours Daily",
          type: "jpg",
          backgroundColor: "auto",
          excludeComponents: ["toolbox"],
        },
      },
    },
  };

  const monthlyHoursOption = {
    title: {
      show: false,
      text: "Running Hours - Monthly",
      left: "center",
      top: "top",
      textStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.5rem",
      },
    },
    tooltip: {
      show: true,
      trigger: "item",
      backgroundColor: "rgba(50,50,50,1.0)",
      axisPointer: {
        type: "line",
      },
      textStyle: {
        color: "rgb(255,255,255)",
        // fontWeight: "bold"
      },
      formatter(params) {
        return (
          params.data.name +
          " " +
          "<br/>" +
          "<hr />" +
          params.data.value +
          " " +
          "Hrs" +
          "<br/>"
        );
      },
    },
    legend: {
      top: "85%",
      left: "center",
    },
    series: [
      {
        name: "Run Hours",
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#fff",
          borderWidth: 2,
        },
        label: {
          show: false,
          position: "center",
        },
        emphasis: {
          label: {
            show: true,
            fontSize: "40",
            fontWeight: "bold",
          },
        },
        labelLine: {
          show: false,
        },
        data: runMonthlyData,
      },
    ],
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
          name: "Running Hours Monthly",
          type: "jpg",
          backgroundColor: "auto",
          excludeComponents: ["toolbox"],
        },
      },
    },
  };

  const yearlyHoursOption = {
    title: {
      show: false,
      text: "Running Hours - Yearly",
      left: "center",
      top: "top",
      textStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.5rem",
      },
    },
    tooltip: {
      show: true,
      trigger: "item",
      backgroundColor: "rgba(50,50,50,1.0)",
      axisPointer: {
        type: "line",
      },
      textStyle: {
        color: "rgb(255,255,255)",
        // fontWeight: "bold"
      },
      formatter(params) {
        return (
          params.data.name +
          " " +
          "<br/>" +
          "<hr />" +
          params.data.value +
          " " +
          "Hrs" +
          "<br/>"
        );
      },
    },
    legend: {
      top: "85%",
      left: "center",
    },
    series: [
      {
        name: "Run Hours",
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#fff",
          borderWidth: 2,
        },
        label: {
          show: false,
          position: "center",
        },
        emphasis: {
          label: {
            show: true,
            fontSize: "40",
            fontWeight: "bold",
          },
        },
        labelLine: {
          show: false,
        },
        data: runYearlyData,
      },
    ],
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
          name: "Running Hours Yearly",
          type: "jpg",
          backgroundColor: "auto",
          excludeComponents: ["toolbox"],
        },
      },
    },
  };

  const lifetimeHoursOption = {
    title: {
      show: false,
      text: "Running Hours - Lifetime",
      left: "center",
      top: "top",
      textStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.5rem",
      },
    },
    tooltip: {
      show: true,
      trigger: "item",
      backgroundColor: "rgba(50,50,50,1.0)",
      axisPointer: {
        type: "line",
      },
      textStyle: {
        color: "rgb(255,255,255)",
        // fontWeight: "bold"
      },
      formatter(params) {
        return (
          params.data.name +
          " " +
          "<br/>" +
          "<hr />" +
          params.data.value +
          " " +
          "Hrs" +
          "<br/>"
        );
      },
    },
    legend: {
      top: "85%",
      left: "center",
    },
    series: [
      {
        name: "Run Hours",
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#fff",
          borderWidth: 2,
        },
        label: {
          show: false,
          position: "center",
        },
        emphasis: {
          label: {
            show: true,
            fontSize: "40",
            fontWeight: "bold",
          },
        },
        labelLine: {
          show: false,
        },
        data: runLifetimeData,
      },
    ],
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
          name: "Running Hours Yearly",
          type: "jpg",
          backgroundColor: "auto",
          excludeComponents: ["toolbox"],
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

      <Grid item xs={12} md={12} lg={12} sx={{ pl: 1, pr: 1 }}>
        <AssetInfo
          webliveupdate={webliveupdate}
          itemDetils={item}
          navList={"Hours"}
        />
      </Grid>

      <Grid
        sx={{
          width: "100%",
          minHeight: 915,
          maxHeight: 1200,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "space-between",
        }}
      >
        <Grid
          sx={{
            flexGrow: 1,
            padding: 1,
            "& .MuiTextField-root": {
              margin: 5,
              width: "50ch",
            },
          }}
        >
          <Grid
            container
            justifyContent="center"
            style={{ marginBottom: "15px" }}
          >
            <Grid container justifyContent="center" item xs={12} spacing={3}>
              <Grid item xs={12} md={12} lg={3}>
                <Paper
                  elevation={3}
                  sx={{
                    padding: 1,
                    textAlign: "center",
                    color: "#FFFFFF",
                    borderRadius: "0.5rem",
                  }}
                >
                  <Typography
                    gutterBottom="true"
                    align="center"
                    variant="h5"
                    component="h5"
                    style={{
                      fontFamily: "Times New Roman",
                      color: "#000000",
                      fontSize: "1.8rem",
                    }}
                  >
                    Running Hours - Daily
                  </Typography>
                  <hr
                    style={{
                      border: `1px solid ${selectedTheme.main}`,
                      padding: 0,
                    }}
                  />
                  {loadingDaily ? (
                    <CircularProgress />
                  ) : (
                    <>
                      <ReactECharts
                        option={dailyHoursOption}
                        style={{ height: "395%" }}
                      />
                      <Table className="basic-table" size="small">
                        <TableBody>{elementsDailyHtml}</TableBody>
                      </Table>
                    </>
                  )}
                </Paper>
              </Grid>
              <Grid item xs={12} md={12} lg={3}>
                <Paper
                  elevation={3}
                  sx={{
                    padding: 1,
                    textAlign: "center",
                    color: "#FFFFFF",
                    borderRadius: "0.5rem",
                  }}
                >
                  <Typography
                    gutterBottom="true"
                    align="center"
                    variant="h5"
                    component="h5"
                    style={{
                      fontFamily: "Times New Roman",
                      color: "#000000",
                      fontSize: "1.8rem",
                    }}
                  >
                    Running Hours - Monthly
                  </Typography>
                  <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
                  {loadingMonthly ? (
                    <CircularProgress />
                  ) : (
                    <>
                      <ReactECharts
                        option={monthlyHoursOption}
                        style={{ height: "395%" }}
                      />
                      <Table className="basic-table" size="small">
                        <TableBody>{elementsMonthlyHtml}</TableBody>
                      </Table>
                    </>
                  )}
                </Paper>
              </Grid>
              <Grid item xs={12} md={12} lg={3}>
                <Paper
                  elevation={3}
                  sx={{
                    padding: 1,
                    textAlign: "center",
                    color: "#FFFFFF",
                    borderRadius: "0.5rem",
                  }}
                >
                  <Typography
                    gutterBottom="true"
                    align="center"
                    variant="h5"
                    component="h5"
                    style={{
                      fontFamily: "Times New Roman",
                      color: "#000000",
                      fontSize: "1.8rem",
                    }}
                  >
                    Running Hours - Yearly
                  </Typography>
                  <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
                  {loadingYearly ? (
                    <CircularProgress />
                  ) : (
                    <>
                      <ReactECharts
                        option={yearlyHoursOption}
                        style={{ height: "395%" }}
                      />
                      <Table className="basic-table" size="small">
                        <TableBody>{elementsYearlyHtml}</TableBody>
                      </Table>
                    </>
                  )}
                </Paper>
              </Grid>
              <Grid item xs={12} md={12} lg={3}>
                <Paper
                  elevation={3}
                  sx={{
                    padding: 1,
                    textAlign: "center",
                    color: "#FFFFFF",
                    borderRadius: "0.5rem",
                  }}
                >
                  <Typography
                    gutterBottom="true"
                    align="center"
                    variant="h5"
                    component="h5"
                    style={{
                      fontFamily: "Times New Roman",
                      color: "#000000",
                      fontSize: "1.8rem",
                    }}
                  >
                    Running Hours - Total
                  </Typography>
                  <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
                  {/* <ReactECharts
                    option={lifetimeHoursOption}
                    style={{ height: "395%" }}
                  />
                  {yearlySplitData ? (
                    <Table className="basic-table" size="small">
                      <TableBody>
                        {elementsLifetimeHtml} "I'm a dummy"
                      </TableBody>
                    </Table>
                  ) : (
                    <Table className="basic-table" size="small">
                      <TableBody>{elementsLifetimeHtml}</TableBody>
                    </Table>
                  )} */}
                  {loadingLifetime ? (
                    <CircularProgress />
                  ) : (
                    <>
                      <ReactECharts
                        option={lifetimeHoursOption}
                        style={{ height: "395%" }}
                      />
                      <Table className="basic-table" size="small">
                        <TableBody>{elementsLifetimeHtml}</TableBody>
                      </Table>
                    </>
                  )}
                </Paper>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        <Grid>
          <Footer />
        </Grid>
      </Grid>
    </Grid>
  );
};

export default ExcavatorHours;
