import Grid from "@mui/material/Grid";
import React, { useEffect, useRef, useState } from "react";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import DashboardMap from "../../../../Components/Customer/Dashboard/DashboardMap";
import ReactECharts from "echarts-for-react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import Paper from "@mui/material/Paper";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import Footer from "../../../../Components/Footer";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import SLM from "../../../../Images/SLM with Indian Flag@1.5x.png";
import SP from "../../../../Images/SP1800@300x.png";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import box from "../../../../Images/Box.png";

import {
  Box,
  Collapse,
  IconButton,
  Modal,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import AssetInfoVertical from "../../../../Components/Customer/AssetInfoVertical";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import dayjs from "dayjs";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import CircularProgress from "@mui/material/CircularProgress";
import { useLocation } from "react-router-dom";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../../../App/Features/setDefaultAsset";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "80%",
  height: 650,
  bgcolor: "background.paper",
  borderRadius: `10px`,
  boxShadow: 24,
};

const BasicTrack = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const [openModal, setOpenModal] = useState(false);
  const handleOpenModal = () => {
    setOpenModal(true);
  };
  const handleCloseModal = () => {
    setOpenModal(false);
  };
  const productCode = useSelector((state) => state.defaultAsset.productCode);

  const make = useSelector((state) => state.defaultAsset.make);

  const who = useSelector((state) => state.defaultAsset.who);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);

  const [errMessage, setErrorMessage] = useState("");
  const [dataLoading, setDataLoading] = useState(false);

  const [data, setData] = useState({});
  const [rpmVal, setRpmVal] = useState(0);
  const [engineTempVal, setEngineTempVal] = useState(0);
  const [batVoltVal, setBatVoltVal] = useState(0);
  const [hydOilPressVal, setHydOilPressVal] = useState(0);
  const [hydraulicTempVal, setHydraulicTempVal] = useState(0);
  const [fuelLevelVal, setFuelLevelVal] = useState(0);
  const [utilValx, setUtilValX] = useState([]);
  const [utilValy, setUtilVal1Y] = useState([]);
  const [utilValZ, setUtilValZ] = useState([]);
  const [latVal, setLatVal] = useState(20.5937);
  const [longVal, setLongVal] = useState(78.9629);
  const [webliveupdate, setWebliveUpdate] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [from, setFrom] = useState(dayjs().startOf("month"));
  const [to, setTo] = useState(dayjs().endOf("month"));
  const [fromYear, setFromYear] = useState(dayjs());
  const [concRunHours, setConcRunHours] = useState([]);
  const [conc7Day, setConc7Day] = useState([]);
  const [conc7Pump, setConc7Pump] = useState([]);
  const [conc7Eng, setConc7Eng] = useState([]);
  const [concRunHoursDay, setConcRunHoursDay] = useState([]);
  const [concDay, setConcDay] = useState([]);
  const [concDayEng, setConcDayEng] = useState([]);
  const [concDayPump, setConcDayPump] = useState([]);
  const [concRunHoursMonth, setConcRunHoursMonth] = useState([]);
  const [concMonth, setConcMonth] = useState([]);
  const [concMonthEng, setConcMonthEng] = useState([]);
  const [concMonthPump, setConcMonthPump] = useState([]);
  const [slmRunHours, setSlmRunHours] = useState([]);
  const [slm7Day, setSlm7Day] = useState([]);
  const [slm7MacHrs, setSlm7MacHrs] = useState([]);
  const [slmDayWise, setSlmDayWise] = useState([]);
  const [slmDayDate, setSlmDayDate] = useState([]);
  const [slmDayMacHrs, setSlmDayMacHrs] = useState([]);
  const [slmMonthWise, setSlmMonthWise] = useState([]);
  const [slmMonthDate, setSlmMonthDate] = useState([]);
  const [slmMonthMacHrs, setSlmMonthMacHrs] = useState([]);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  const selectedTheme = getStyle(make);
  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const fetchWebLiveData = (machCode) => {
    setDataLoading(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_weblive`,
        JSON.stringify({
          prod: assignedCode,
          mac: machCode,
        }),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        setDataLoading(false);
        const responseData = JSON.parse(response.data);
        setData(responseData);
        setBatVoltVal(responseData.bat_volt);
        setLatVal(responseData.lat);
        setLongVal(responseData.lon); // Fixed the wrong assignment from lat to lon
        setWebliveUpdate(responseData.l_time);
      })
      .catch((error) => {
        setDataLoading(false);
        if (
          error.response &&
          (error.response.status === 400 || error.response.status === 401)
        ) {
          setErrorMessage(error.response.data.message);
        } else {
          setErrorMessage("Something went wrong!!!");
        }
      });
  };

  const fetchUtilizationData = (machCode) => {
    setDataLoading(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_utilization`,
        JSON.stringify({
          prod: assignedCode,
          mac: machCode,
        }),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        setDataLoading(false);
        const responseData = JSON.parse(response.data).data;
        const date = responseData.map((item) => item.date);
        const run_uti = responseData.map((item) => item.run_uti);
        const idle_uti = responseData.map((item) => item.idle_uti);

        setUtilValX(date);
        setUtilVal1Y(run_uti);
        setUtilValZ(idle_uti);
      })
      .catch((error) => {
        setDataLoading(false);
        if (
          error.response &&
          (error.response.status === 400 || error.response.status === 401)
        ) {
          setErrorMessage(error.response.data.message);
        } else {
          setErrorMessage("Something went wrong!!!");
        }
      });
  };

  useEffect(() => {
    if (item && (item.live_table === "E001" || item.live_table === "E002")) {
      const machCode = item.mac_code.toUpperCase();
      fetchWebLiveData(machCode);
      fetchUtilizationData(machCode);
    }
  }, [assignedCode, item]);

  useEffect(() => {
    if (item && (item.live_table === "E001" || item.live_table === "E002")) {
      const machCode = item.mac_code.toUpperCase();
      const interval = setInterval(() => {
        fetchWebLiveData(machCode);
      }, 60000); // Fetch data every 60 seconds

      return () => clearInterval(interval);
    }
  }, [assignedCode, item]);

  useEffect(() => {
    if (item && item.live_table == "E001") {
      const machCode = item.mac_code.toUpperCase();
      setDataLoading(true);
      axios
        .post(
          `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
          JSON.stringify({
            prod: assignedCode,
            mac: machCode,
            json_type: "last 7 days",
          }),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }
        )
        .then((response) => {
          const JsonData = JSON.parse(response.data).data;
          setSlmRunHours(JsonData);
          let date = JsonData && JsonData.map((item) => item.date);
          let onHrs = JsonData && JsonData.map((item) => item.on_hrs);
          setSlm7Day(date);
          setSlm7MacHrs(onHrs);
        })
        .catch((error) => {
          setDataLoading(false);
          if (error.response.status === 400 || error.response.status === 401) {
            setErrorMessage(error.response.data.message);
          } else {
            setErrorMessage("Something went wrong!!!");
          }
        });
    } else if (item && item.live_table == "E002") {
      const machCode = item.mac_code.toUpperCase();
      setDataLoading(true);
      axios
        .post(
          `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
          JSON.stringify({
            prod: assignedCode,
            mac: machCode,
            json_type: "last 7 days",
          }),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }
        )
        .then((response) => {
          const JsonData = JSON.parse(response.data).data;
          setConcRunHours(JsonData);
          let date = JsonData && JsonData.map((item) => item.date);
          let onHrs = JsonData && JsonData.map((item) => item.on_hrs);
          let pump = JsonData && JsonData.map((item) => item.pump);
          setConc7Day(date);
          setConc7Eng(onHrs);
          setConc7Pump(pump);
        })
        .catch((error) => {
          setDataLoading(false);
          if (error.response.status === 400 || error.response.status === 401) {
            setErrorMessage(error.response.data.message);
          } else {
            setErrorMessage("Something went wrong!!!");
          }
        });
    }
  }, [assignedCode, item]);

  useEffect(() => {
    if (item && item.live_table == "E001") {
      const machCode = item.mac_code.toUpperCase();
      setDataLoading(true);
      axios
        .post(
          `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
          JSON.stringify({
            prod: assignedCode,
            mac: machCode,
            json_type: "daywise",
            st_date: dayjs(from).format("YYYY-MM-DD"),
            end_date: dayjs(to).format("YYYY-MM-DD"),
          }),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }
        )
        .then((response) => {
          const JsonData = JSON.parse(response.data).data;
          setSlmDayWise(JsonData);
          let date = JsonData && JsonData.map((item) => item.date);
          let onHrs = JsonData && JsonData.map((item) => item.on_hrs);
          setSlmDayDate(date);
          setSlmDayMacHrs(onHrs);
        })
        .catch((error) => {
          setDataLoading(false);
          if (error.response.status === 400 || error.response.status === 401) {
            setErrorMessage(error.response.data.message);
          } else {
            setErrorMessage("Something went wrong!!!");
          }
        });
    } else if (item && item.live_table == "E002") {
      const machCode = item.mac_code.toUpperCase();
      setDataLoading(true);
      axios
        .post(
          `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
          JSON.stringify({
            prod: assignedCode,
            mac: machCode,
            json_type: "daywise",
            st_date: dayjs(from).format("YYYY-MM-DD"),
            end_date: dayjs(to).format("YYYY-MM-DD"),
          }),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }
        )
        .then((response) => {
          const JsonData = JSON.parse(response.data).data;
          setConcRunHoursDay(JsonData);
          let date = JsonData && JsonData.map((item) => item.date);
          let onHrs = JsonData && JsonData.map((item) => item.on_hrs);
          let pump = JsonData && JsonData.map((item) => item.pump);
          setConcDay(date);
          setConcDayEng(onHrs);
          setConcDayPump(pump);
        })
        .catch((error) => {
          setDataLoading(false);
          if (error.response.status === 400 || error.response.status === 401) {
            setErrorMessage(error.response.data.message);
          } else {
            setErrorMessage("Something went wrong!!!");
          }
        });
    }
  }, [from, to]);

  useEffect(() => {
    if (item && item.live_table == "E001") {
      const machCode = item.mac_code.toUpperCase();
      setDataLoading(true);
      axios
        .post(
          `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
          JSON.stringify({
            prod: assignedCode,
            mac: machCode,
            json_type: "monthwise",
            year: dayjs(fromYear).format("YYYY"),
          }),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }
        )
        .then((response) => {
          const JsonData = JSON.parse(response.data).data;
          setSlmMonthWise(JsonData);
          let date = JsonData && JsonData.map((item) => item.date);
          let onHrs = JsonData && JsonData.map((item) => item.on_hrs);
          setSlmMonthDate(date);
          setSlmMonthMacHrs(onHrs);
        })
        .catch((error) => {
          setDataLoading(false);
          if (error.response.status === 400 || error.response.status === 401) {
            setErrorMessage(error.response.data.message);
          } else {
            setErrorMessage("Something went wrong!!!");
          }
        });
    } else if (item && item.live_table == "E002") {
      const machCode = item.mac_code.toUpperCase();
      setDataLoading(true);
      axios
        .post(
          `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
          JSON.stringify({
            prod: assignedCode,
            mac: machCode,
            json_type: "monthwise",
            year: dayjs(fromYear).format("YYYY"),
          }),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }
        )
        .then((response) => {
          const JsonData = JSON.parse(response.data).data;
          setConcRunHoursMonth(JsonData);
          let date = JsonData && JsonData.map((item) => item.date);
          let onHrs = JsonData && JsonData.map((item) => item.on_hrs);
          let pump = JsonData && JsonData.map((item) => item.pump_hrs);
          setConcMonth(date);
          setConcMonthEng(onHrs);
          setConcMonthPump(pump);
        })
        .catch((error) => {
          setDataLoading(false);
          if (error.response.status === 400 || error.response.status === 401) {
            setErrorMessage(error.response.data.message);
          } else {
            setErrorMessage("Something went wrong!!!");
          }
        });
    }
  }, [fromYear]);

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
          swap_cust: item.cust_code,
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
          swap_cust: item.cust_code,
        })
      );
    }
  }, [item, who, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(resetAssignedCode());
    };
  }, [dispatch]);

  const option = {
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
    xAxis: {
      type: "category",
      name: "Day",
      nameLocation: "middle",
      nameGap: 28,
      data: slm7Day,
      nameTextStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.3rem",
        color: "#000000",
      },
    },
    yAxis: {
      type: "value",
      name: "Hours",
      nameLocation: "middle",
      nameGap: 50,
      color: "#006852",
      nameTextStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.3rem",
        color: "#000000",
      },
    },
    series: [
      {
        data: slm7MacHrs,
        type: "bar",
        barWidth: 40,
        color: "#006852",
      },
    ],
    tooltip: {
      trigger: "item",
      textStyle: {
        fontSize: 18,
        fontFamily: "Times New Roman",
      },
      formatter: (params) => {
        const { value } = params;
        return `Mac Hrs: ${value}`;
      },
    },
  };

  const optionSlmModal = {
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
    xAxis: {
      type: "category",
      name: "Day",
      nameLocation: "middle",
      nameGap: 50,
      data: slmDayDate, // Ensure this contains all dates
      nameTextStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.3rem",
        color: "#000000",
      },
      axisTick: {
        alignWithLabel: true,
      },
      axisLabel: {
        interval: 0, // Ensure all labels are shown
        rotate: 45, // Optional: Rotate labels for better readability
        fontFamily: "Times New Roman",
        fontSize: "1.2rem",
        color: "#000000",
      },
    },
    yAxis: {
      type: "value",
      name: "Hours",
      nameLocation: "middle",
      nameGap: 50,
      color: "#006852",
      nameTextStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.3rem",
        color: "#000000",
      },
    },
    series: [
      {
        data: slmDayMacHrs,
        type: "bar",
        barWidth: 20,
        color: "#006852",
      },
    ],
    tooltip: {
      trigger: "item",
      textStyle: {
        fontSize: 18,
        fontFamily: "Times New Roman",
      },
      formatter: (params) => {
        const { value } = params;
        return `Mac Hrs: ${value}`;
      },
    },
  };

  const optionSlmModalMonth = {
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
    xAxis: {
      type: "category",
      name: "Day",
      nameLocation: "middle",
      nameGap: 50,
      data: slmMonthDate, // Ensure this contains all dates
      nameTextStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.3rem",
        color: "#000000",
      },
      axisTick: {
        alignWithLabel: true,
      },
    },
    yAxis: {
      type: "value",
      name: "Hours",
      nameLocation: "middle",
      nameGap: 50,
      color: "#006852",
      nameTextStyle: {
        fontFamily: "Times New Roman",
        fontSize: "1.3rem",
        color: "#000000",
      },
    },
    series: [
      {
        data: slmMonthMacHrs,
        type: "bar",
        barWidth: 20,
        color: "#006852",
      },
    ],
    tooltip: {
      trigger: "item",
      textStyle: {
        fontSize: 18,
        fontFamily: "Times New Roman",
      },
      formatter: (params) => {
        const { value } = params;
        return `Mac Hrs: ${value}`;
      },
    },
  };

  const inwardSeriesName = "Machine Hrs";
  const outwardSeriesName = "Pump Hrs";
  const yaxisSeriesName = "Hours";

  // Static data for the chart
  const staticXAxisData = conc7Day;
  const staticInwardData = conc7Eng;
  const staticOutwardData = conc7Pump;

  const chartOption = {
    color: "#006852",
    legend: {
      textStyle: {
        color: "black",
        fontFamily: "Times New Roman",
        fontSize: "1.5rem",
      },
    },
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

    tooltip: {
      trigger: "item", // Change trigger to "item" to trigger on each bar
      textStyle: {
        fontSize: 18,
        fontFamily: "Times New Roman",
      },
      formatter: (params) => {
        const { seriesName, value } = params;
        return `${seriesName}: ${value}`;
      },
    },
    grid: {
      left: "5%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: [
      {
        type: "category",
        data: staticXAxisData,
        name: "Day",
        nameGap: 28,
        nameLocation: "middle",
        nameTextStyle: {
          fontFamily: "Times New Roman",
          fontSize: "1.1rem",
          color: "#000000",
        },
        axisTick: {
          alignWithLabel: true,
        },
        axisLabel: {
          color: "black",
          fontSize: 20,
          fontFamily: "Times New Roman",
          fontWeight: "normal",
        },
        splitNumber: 2,
      },
    ],
    yAxis: [
      {
        type: "value",
        name: yaxisSeriesName,
        nameLocation: "middle",
        nameGap: 50,
        nameTextStyle: {
          fontFamily: "Times New Roman",
          fontSize: "1.3rem",
          color: "#000000",
        },
        axisLabel: {
          color: "black",
          fontSize: 18,
          fontFamily: "Times New Roman",
          padding: 5,
          fontWeight: "normal",
        },
        splitNumber: 5,
      },
    ],

    series: [
      {
        name: inwardSeriesName,
        type: "bar",
        barWidth: "40%", // Specify the bar width
        itemStyle: {
          // Specify the color for this series
          color: "#006852",
        },
        emphasis: {
          focus: "series",
        },
        data: staticInwardData,
        showBackground: true,
        backgroundStyle: {
          color: "rgba(0,0,0,0.03)",
        },
      },
      {
        name: outwardSeriesName,
        type: "bar",
        barWidth: "40%",
        itemStyle: {
          color: "#009978",
        },
        emphasis: {
          focus: "series",
        },
        data: staticOutwardData,
        showBackground: true,
        backgroundStyle: {
          color: "rgba(0,0,0,0.03)",
        },
      },
    ],
  };

  const inwardSeriesName1 = "Machine Hrs";
  const outwardSeriesName1 = "Pump Hrs";
  const yaxisSeriesName1 = "Hours";

  // Static data for the chart
  const staticXAxisDetails = concDay;
  const staticInwardDetails = concDayEng;
  const staticOutwardDetails = concDayPump;

  const chartOptionModalConc = {
    color: "#006852",
    legend: {
      textStyle: {
        color: "black",
        fontFamily: "Times New Roman",
        fontSize: "1.5rem",
      },
    },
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

    tooltip: {
      trigger: "item", // Change trigger to "item" to trigger on each bar
      textStyle: {
        fontSize: 18,
        fontFamily: "Times New Roman",
      },
      formatter: (params) => {
        const { seriesName, value } = params;
        return `${seriesName}: ${value}`;
      },
    },
    grid: {
      left: "5%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: [
      {
        type: "category",
        data: staticXAxisDetails,
        name: "Day",
        nameGap: 28,
        nameLocation: "middle",
        nameTextStyle: {
          fontFamily: "Times New Roman",
          fontSize: "1.1rem",
          color: "#000000",
        },
        axisTick: {
          alignWithLabel: true,
        },
        axisLabel: {
          color: "black",
          fontSize: 20,
          fontFamily: "Times New Roman",
          fontWeight: "normal",
        },
        splitNumber: 2,
      },
    ],
    yAxis: [
      {
        type: "value",
        name: yaxisSeriesName1,
        nameLocation: "middle",
        nameGap: 50,
        nameTextStyle: {
          fontFamily: "Times New Roman",
          fontSize: "1.3rem",
          color: "#000000",
        },
        axisLabel: {
          color: "black",
          fontSize: 18,
          fontFamily: "Times New Roman",
          padding: 5,
          fontWeight: "normal",
        },
        splitNumber: 5,
      },
    ],

    series: [
      {
        name: inwardSeriesName1,
        type: "bar",
        barWidth: "40%", // Specify the bar width
        itemStyle: {
          // Specify the color for this series
          color: "#006852",
        },
        emphasis: {
          focus: "series",
        },
        data: staticInwardDetails,
        showBackground: true,
        backgroundStyle: {
          color: "rgba(0,0,0,0.03)",
        },
      },
      {
        name: outwardSeriesName1,
        type: "bar",
        barWidth: "40%",
        itemStyle: {
          color: "#009978",
        },
        emphasis: {
          focus: "series",
        },
        data: staticOutwardDetails,
        showBackground: true,
        backgroundStyle: {
          color: "rgba(0,0,0,0.03)",
        },
      },
    ],
  };

  const inwardSeriesName2 = "Machine Hrs";
  const outwardSeriesName2 = "Pump Hrs";
  const yaxisSeriesName2 = "Hours";

  // Static data for the chart
  const staticXAxisDetails1 = concMonth;
  const staticInwardDetails1 = concMonthEng;
  const staticOutwardDetails1 = concMonthPump;

  const chartOptionModalConcMonth = {
    color: "#006852",
    legend: {
      textStyle: {
        color: "black",
        fontFamily: "Times New Roman",
        fontSize: "1.5rem",
      },
    },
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

    tooltip: {
      trigger: "item", // Change trigger to "item" to trigger on each bar
      textStyle: {
        fontSize: 18,
        fontFamily: "Times New Roman",
      },
      formatter: (params) => {
        const { seriesName, value } = params;
        return `${seriesName}: ${value}`;
      },
    },
    grid: {
      left: "5%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: [
      {
        type: "category",
        data: staticXAxisDetails1,
        name: "Day",
        nameGap: 28,
        nameLocation: "middle",
        nameTextStyle: {
          fontFamily: "Times New Roman",
          fontSize: "1.1rem",
          color: "#000000",
        },
        axisTick: {
          alignWithLabel: true,
        },
        axisLabel: {
          color: "black",
          fontSize: 20,
          fontFamily: "Times New Roman",
          fontWeight: "normal",
        },
        splitNumber: 2,
      },
    ],
    yAxis: [
      {
        type: "value",
        name: yaxisSeriesName2,
        nameLocation: "middle",
        nameGap: 50,
        nameTextStyle: {
          fontFamily: "Times New Roman",
          fontSize: "1.3rem",
          color: "#000000",
        },
        axisLabel: {
          color: "black",
          fontSize: 18,
          fontFamily: "Times New Roman",
          padding: 5,
          fontWeight: "normal",
        },
        splitNumber: 5,
      },
    ],

    series: [
      {
        name: inwardSeriesName2,
        type: "bar",
        barWidth: "40%", // Specify the bar width
        itemStyle: {
          // Specify the color for this series
          color: "#006852",
        },
        emphasis: {
          focus: "series",
        },
        data: staticInwardDetails1,
        showBackground: true,
        backgroundStyle: {
          color: "rgba(0,0,0,0.03)",
        },
      },
      {
        name: outwardSeriesName2,
        type: "bar",
        barWidth: "40%",
        itemStyle: {
          color: "#009978",
        },
        emphasis: {
          focus: "series",
        },
        data: staticOutwardDetails1,
        showBackground: true,
        backgroundStyle: {
          color: "rgba(0,0,0,0.03)",
        },
      },
    ],
  };

  return (
    <React.Fragment>
      <Modal open={open} onClose={handleClose}>
        <Box sx={style} p={1}>
          {item && item.live_table === "E001" ? (
            <React.Fragment>
              <Grid
                item
                container
                xs={12}
                sx={{
                  height: "auto",
                  minHeight: "60px",
                  backgroundColor: "#006852",
                }}
              >
                <Grid
                  item
                  xs={12}
                  md={6.5}
                  sx={{
                    textAlign: "right",
                    alignContent: "center",
                    fontSize: "1.7rem",
                    fontFamily: "Times New Roman",
                    color: "#fff",
                  }}
                >
                  Month Wise Run Hours
                </Grid>
                <Grid
                  item
                  xs={12}
                  md={5.5}
                  sx={{
                    textAlign: "right",
                    alignContent: "center",
                    fontSize: "1.7rem",
                    fontFamily: "Times New Roman",
                  }}
                >
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      slotProps={{
                        textField: {
                          variant: "standard",
                          sx: {
                            "& .MuiSvgIcon-root": {
                              width: "1.3em",
                              height: "1.3em",
                              color: "#fff",
                            },
                          },
                          InputProps: {
                            disableUnderline: true,
                            sx: {
                              height: 40,
                              width: "70%",
                              fontSize: "1.2rem",
                              fontFamily: "Times New Roman",
                              color: "#fff",
                              // fontWeight: "bold",
                              "& .MuiPickersYear-yearButton": {
                                fontSize: "1.2rem",
                              },
                            },
                          },
                        },
                      }}
                      format="YYYY"
                      openTo="year"
                      views={["year"]}
                      value={dayjs(fromYear)}
                      onChange={setFromYear}
                    />
                  </LocalizationProvider>
                </Grid>
              </Grid>
              <Grid
                item
                container
                xs={12}
                sx={{
                  height: "auto",
                  minHeight: "550px",
                  mt: 2,
                }}
                spacing={1}
              >
                <Grid item xs={12} md={4}>
                  <TableContainer
                    sx={{
                      width: "100%",
                      maxHeight: 540,
                    }}
                  >
                    <Table stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              backgroundColor: "#006852",
                              pl: 2,
                              color: "#fff",
                            }}
                          >
                            Month
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              backgroundColor: "#006852",
                              textAlign: "right",
                              pr: 2,
                              color: "#fff",
                            }}
                          >
                            Run Hours
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {slmMonthWise &&
                          slmMonthWise.map((item, index) => (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontSize: "1.1rem",
                                  fontFamily: "Times New Roman",
                                  pl: 2,
                                }}
                              >
                                {item.date}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.1rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "right",
                                  pr: 2,
                                }}
                              >
                                {item.on_hrs + " Hrs"}
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
                <Grid item xs={12} md={8}>
                  <ReactECharts
                    option={optionSlmModalMonth}
                    style={{ width: "100%", height: "490px" }}
                  />
                </Grid>
              </Grid>
            </React.Fragment>
          ) : (
            <React.Fragment>
              <Grid
                item
                container
                xs={12}
                sx={{
                  height: "auto",
                  minHeight: "60px",
                  backgroundColor: "#006852",
                }}
              >
                <Grid
                  item
                  xs={12}
                  md={6.5}
                  sx={{
                    textAlign: "right",
                    alignContent: "center",
                    fontSize: "1.7rem",
                    fontFamily: "Times New Roman",
                    color: "#fff",
                  }}
                >
                  Month Wise Run Hours
                </Grid>
                <Grid
                  item
                  xs={12}
                  md={5.5}
                  sx={{
                    textAlign: "right",
                    alignContent: "center",
                    fontSize: "1.7rem",
                    fontFamily: "Times New Roman",
                  }}
                >
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      slotProps={{
                        textField: {
                          variant: "standard",
                          sx: {
                            "& .MuiSvgIcon-root": {
                              width: "1.3em",
                              height: "1.3em",
                              color: "#fff",
                            },
                          },
                          InputProps: {
                            disableUnderline: true,
                            sx: {
                              height: 40,
                              width: "70%",
                              fontSize: "1.2rem",
                              fontFamily: "Times New Roman",
                              color: "#fff",
                              // fontWeight: "bold",
                              "& .MuiPickersYear-yearButton": {
                                fontSize: "1.2rem",
                              },
                            },
                          },
                        },
                      }}
                      format="YYYY"
                      openTo="year"
                      views={["year"]}
                      value={dayjs(fromYear)}
                      onChange={setFromYear}
                    />
                  </LocalizationProvider>
                </Grid>
              </Grid>
              <Grid
                item
                container
                xs={12}
                sx={{
                  height: "auto",
                  minHeight: "550px",
                  mt: 2,
                }}
                spacing={1}
              >
                <Grid item xs={12} md={4}>
                  <TableContainer
                    sx={{
                      width: "100%",
                      maxHeight: 540,
                    }}
                  >
                    <Table stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              backgroundColor: "#006852",
                              pl: 2,
                              color: "#fff",
                            }}
                          >
                            Month
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              backgroundColor: "#006852",
                              textAlign: "right",
                              pr: 2,
                              color: "#fff",
                            }}
                          >
                            Eng Run Hours
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              backgroundColor: "#006852",
                              textAlign: "right",
                              pr: 2,
                              color: "#fff",
                            }}
                          >
                            Pump Run Hours
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {concRunHoursMonth &&
                          concRunHoursMonth.map((item, index) => (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontSize: "1.1rem",
                                  fontFamily: "Times New Roman",
                                  pl: 2,
                                }}
                              >
                                {item.date}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.1rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "right",
                                  pr: 2,
                                }}
                              >
                                {item.on_hrs + " Hrs"}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.1rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "right",
                                  pr: 2,
                                }}
                              >
                                {item.pump_hrs + " Hrs"}
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
                <Grid item xs={12} md={8}>
                  <ReactECharts
                    option={chartOptionModalConcMonth}
                    style={{ width: "100%", height: "490px" }}
                  />
                </Grid>
              </Grid>
            </React.Fragment>
          )}
        </Box>
      </Modal>
      <Modal open={openModal} onClose={handleCloseModal}>
        <Box sx={style} p={1}>
          {item && item.live_table === "E001" ? (
            <React.Fragment>
              <Grid
                item
                container
                xs={12}
                sx={{
                  height: "auto",
                  minHeight: "60px",
                  backgroundColor: "#006852",
                }}
              >
                <Grid
                  item
                  xs={12}
                  md={6.5}
                  sx={{
                    textAlign: "right",
                    alignContent: "center",
                    fontSize: "1.7rem",
                    fontFamily: "Times New Roman",
                    color: "#fff",
                  }}
                >
                  Day Wise Run Hours
                </Grid>
                <Grid
                  item
                  xs={12}
                  md={5.5}
                  sx={{
                    textAlign: "right",
                    alignContent: "center",
                    fontSize: "1.7rem",
                    fontFamily: "Times New Roman",
                  }}
                >
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      slotProps={{
                        textField: {
                          variant: "standard",
                          sx: {
                            "& .MuiSvgIcon-root": {
                              width: "1.3em",
                              height: "1.3em",
                              color: "#fff",
                            },
                          },
                          InputProps: {
                            disableUnderline: true,
                            sx: {
                              height: 40,
                              width: "70%",
                              fontSize: "1.2rem",
                              fontFamily: "Times New Roman",
                              color: "#fff",
                              // fontWeight: "bold",
                              "& .MuiPickersYear-yearButton": {
                                fontSize: "1.2rem",
                              },
                            },
                          },
                        },
                      }}
                      format="YYYY-MM-DD"
                      openTo="year"
                      views={["year", "month", "day"]}
                      value={dayjs(from)}
                      onChange={setFrom}
                    />
                  </LocalizationProvider>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      slotProps={{
                        textField: {
                          variant: "standard",
                          sx: {
                            "& .MuiSvgIcon-root": {
                              width: "1.3em",
                              height: "1.3em",
                              color: "#fff",
                            },
                          },
                          InputProps: {
                            disableUnderline: true,
                            sx: {
                              height: 40,
                              width: "70%",
                              color: "#fff",
                              fontSize: "1.2rem",
                              fontFamily: "Times New Roman",
                              "& .MuiPickersYear-yearButton": {
                                fontSize: "1.2rem",
                              },
                            },
                          },
                        },
                      }}
                      format="YYYY-MM-DD"
                      openTo="year"
                      views={["year", "month", "day"]}
                      value={dayjs(to)}
                      onChange={setTo}
                    />
                  </LocalizationProvider>
                </Grid>
              </Grid>
              <Grid
                item
                container
                xs={12}
                sx={{
                  height: "auto",
                  minHeight: "550px",
                  mt: 2,
                }}
                spacing={1}
              >
                <Grid item xs={12} md={4}>
                  <TableContainer
                    sx={{
                      width: "100%",
                      maxHeight: 540,
                    }}
                  >
                    <Table stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              backgroundColor: "#006852",
                              pl: 2,
                              color: "#fff",
                            }}
                          >
                            Date
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              backgroundColor: "#006852",
                              textAlign: "right",
                              pr: 2,
                              color: "#fff",
                            }}
                          >
                            Run Hours
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {slmDayWise &&
                          slmDayWise.map((item, index) => (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontSize: "1.1rem",
                                  fontFamily: "Times New Roman",
                                  pl: 2,
                                }}
                              >
                                {item.date}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.1rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "right",
                                  pr: 2,
                                }}
                              >
                                {item.on_hrs + " Hrs"}
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
                <Grid item xs={12} md={8}>
                  <ReactECharts
                    option={optionSlmModal}
                    style={{ width: "100%", height: "490px" }}
                  />
                </Grid>
              </Grid>
            </React.Fragment>
          ) : (
            <React.Fragment>
              <Grid
                item
                container
                xs={12}
                sx={{
                  height: "auto",
                  minHeight: "60px",
                  backgroundColor: "#006852",
                }}
              >
                <Grid
                  item
                  xs={12}
                  md={6.5}
                  sx={{
                    textAlign: "right",
                    alignContent: "center",
                    fontSize: "1.7rem",
                    fontFamily: "Times New Roman",
                    color: "#fff",
                  }}
                >
                  Day Wise Run Hours
                </Grid>
                <Grid
                  item
                  xs={12}
                  md={5.5}
                  sx={{
                    textAlign: "right",
                    alignContent: "center",
                    fontSize: "1.7rem",
                    fontFamily: "Times New Roman",
                  }}
                >
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      slotProps={{
                        textField: {
                          variant: "standard",
                          sx: {
                            "& .MuiSvgIcon-root": {
                              width: "1.3em",
                              height: "1.3em",
                              color: "#fff",
                            },
                          },
                          InputProps: {
                            disableUnderline: true,
                            sx: {
                              height: 40,
                              width: "70%",
                              fontSize: "1.2rem",
                              fontFamily: "Times New Roman",
                              color: "#fff",
                              // fontWeight: "bold",
                              "& .MuiPickersYear-yearButton": {
                                fontSize: "1.2rem",
                              },
                            },
                          },
                        },
                      }}
                      format="YYYY-MM-DD"
                      openTo="year"
                      views={["year", "month", "day"]}
                      value={dayjs(from)}
                      onChange={setFrom}
                    />
                  </LocalizationProvider>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      slotProps={{
                        textField: {
                          variant: "standard",
                          sx: {
                            "& .MuiSvgIcon-root": {
                              width: "1.3em",
                              height: "1.3em",
                              color: "#fff",
                            },
                          },
                          InputProps: {
                            disableUnderline: true,
                            sx: {
                              height: 40,
                              width: "70%",
                              color: "#fff",
                              fontSize: "1.2rem",
                              fontFamily: "Times New Roman",
                              "& .MuiPickersYear-yearButton": {
                                fontSize: "1.2rem",
                              },
                            },
                          },
                        },
                      }}
                      format="YYYY-MM-DD"
                      openTo="year"
                      views={["year", "month", "day"]}
                      value={dayjs(to)}
                      onChange={setTo}
                    />
                  </LocalizationProvider>
                </Grid>
              </Grid>
              <Grid
                item
                container
                xs={12}
                sx={{
                  height: "auto",
                  minHeight: "550px",
                  mt: 2,
                }}
                spacing={1}
              >
                <Grid item xs={12} md={4}>
                  <TableContainer
                    sx={{
                      width: "100%",
                      maxHeight: 540,
                    }}
                  >
                    <Table stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              backgroundColor: "#006852",
                              pl: 2,
                              color: "#fff",
                            }}
                          >
                            Date
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              backgroundColor: "#006852",
                              textAlign: "right",
                              pr: 2,
                              color: "#fff",
                            }}
                          >
                            Eng Run Hours
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              backgroundColor: "#006852",
                              textAlign: "right",
                              pr: 2,
                              color: "#fff",
                            }}
                          >
                            Pump Run Hours
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {concRunHoursDay &&
                          concRunHoursDay.map((item, index) => (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontSize: "1.1rem",
                                  fontFamily: "Times New Roman",
                                  pl: 2,
                                }}
                              >
                                {item.date}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.1rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "right",
                                  pr: 2,
                                }}
                              >
                                {item.on_hrs + " Hrs"}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.1rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "right",
                                  pr: 2,
                                }}
                              >
                                {item.pump + " Hrs"}
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
                <Grid item xs={12} md={8}>
                  <ReactECharts
                    option={chartOptionModalConc}
                    style={{ width: "100%", height: "490px" }}
                  />
                </Grid>
              </Grid>
            </React.Fragment>
          )}
        </Box>
      </Modal>
      <Grid>
        {(who === "customer" || who === "Customer") && (
          <Customer_NavBar notification={true} item={item} whoNav={who} />
        )}
        {(who === "Oem" || who === "OEM" || who === "oem") && (
          <Oem_Navbar notification={true} item={item} whoNav={who} />
        )}
        <Grid container>
          <Grid item xs={12} sx={{ pl: 1, pr: 1 }}>
            <AssetInfo
              webliveupdate={webliveupdate}
              itemDetils={item}
              navList={"Dashboard"}
            />
          </Grid>
          {item && item.live_table === "E001" ? (
            <Grid
              item
              container
              xs={12}
              sx={{
                pl: 1,
                width: "100%",
                height: "auto",
                minHeight: "810px",
                pb: 1.5,
                gap: 1,
                mt: 1,
              }}
            >
              <Grid item xs={12} md={8.2} sx={{}}>
                <Grid
                  item
                  container
                  xs={12}
                  sx={{
                    minHeight: "450px",
                    borderRadius: "20px",
                    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
                  }}
                  component={Paper}
                  elevation={3}
                >
                  <Grid item container xs={12} pt={1}>
                    <Grid xs={12} md={5} sx={{}}>
                      <Grid
                        item
                        container
                        xs={12}
                        sx={{
                          height: "auto",
                          minHeight: "50px",
                          alignItems: "center",
                          display: "flex",
                          justifyContent: "center",
                          borderBottom: "1px solid black",
                          ml: 1,
                          mt: 0.5,
                          width: "98.5%",
                          // borderTopRightRadius: "20px",
                          // borderTopLeftRadius: "20px",
                          backgroundColor: "#006852",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "1.7rem",
                            fontFamily: "Times New Roman",
                            color: "#fff",
                          }}
                        >
                          Asset Information
                        </Typography>{" "}
                      </Grid>
                      {/* {dataLoading && (
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <CircularProgress
                        style={{
                          height: 100,
                          width: 100,
                          color: `${selectedTheme.main}`,
                        }}
                      />
                    </Box>
                  )} */}
                      <Grid item container xs={12}>
                        <Grid item xs={12} md={6}>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",

                              ml: 1,
                              pl: 1,
                              borderBottom: "2px solid #d9d9d9",
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Speed
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",
                              borderBottom: "2px solid #d9d9d9",
                              ml: 1,
                              pl: 1,
                              cursor: "pointer",
                            }}
                            onClick={() => {
                              handleOpen();
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Run Hours - Total
                            </Typography>{" "}
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",
                              cursor: "pointer",
                              borderBottom: "2px solid #d9d9d9",
                              ml: 1,
                              pl: 1,
                            }}
                            onClick={() => {
                              handleOpenModal();
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Run Hours - Today
                            </Typography>{" "}
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",

                              borderBottom: "2px solid #d9d9d9",
                              ml: 1,
                              pl: 1,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              KM Runs - Today
                            </Typography>{" "}
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",

                              borderBottom: "2px solid #d9d9d9",
                              ml: 1,
                              pl: 1,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              KM Runs - Total
                            </Typography>{" "}
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",

                              borderBottom: "2px solid #d9d9d9",
                              ml: 1,
                              pl: 1,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Battery Voltage
                            </Typography>{" "}
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",

                              borderBottom: "2px solid #d9d9d9",
                              ml: 1,
                              pl: 1,
                              //  borderBottomLeftRadius: "20px",
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Battery Status
                            </Typography>{" "}
                          </Grid>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",

                              borderBottom: "2px solid #d9d9d9",
                              pr: 1,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {data.speed + " Kmph"}
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",
                              cursor: "pointer",
                              borderBottom: "2px solid #d9d9d9",
                              pr: 1,
                            }}
                            onClick={() => {
                              handleOpen();
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {data.total_mac_hrs + " Hrs"}
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",
                              cursor: "pointer",
                              borderBottom: "2px solid #d9d9d9",
                              pr: 1,
                            }}
                            onClick={() => {
                              handleOpenModal();
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {data.today_mac_hrs + " Hrs"}
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",

                              borderBottom: "2px solid #d9d9d9",
                              pr: 1,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {data.trip_odo + " km"}
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",

                              borderBottom: "2px solid #d9d9d9",
                              pr: 1,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {data.tot_odo + " km"}
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",

                              borderBottom: "2px solid #d9d9d9",
                              pr: 1,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {data.bat_volt + " V"}
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",

                              borderBottom: "2px solid #d9d9d9",
                              pr: 1,
                              // borderBottomRightRadius: "20px",
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {data.bat_sts}
                            </Typography>
                          </Grid>
                        </Grid>
                      </Grid>
                    </Grid>
                    <Grid
                      xs={12}
                      md={7}
                      sx={{
                        display: "flex",
                        position: "relative",
                        pb: 2,
                      }}
                    >
                      <img
                        src={SLM}
                        style={{
                          width: "1000px",
                          height: "450px",
                          borderRadius: "20px",
                          marginLeft: -50,
                        }}
                      />

                      {data.ignition === "0" ? (
                        <PowerSettingsNewIcon
                          style={{
                            marginLeft: "35px",
                            position: "absolute",
                            color: "red",
                            width: 35,
                            height: 35,
                            marginTop: 12,
                          }}
                        />
                      ) : (
                        <PowerSettingsNewIcon
                          style={{
                            marginLeft: "35px",
                            position: "absolute",
                            color: "#33cc33",
                            width: 35,
                            height: 35,
                            marginTop: 12,
                          }}
                        />
                      )}
                      <img
                        src={box}
                        style={{
                          marginLeft: "28px",
                          position: "absolute",
                          color: "red",
                          width: 50,
                          height: 50,
                          marginTop: 4,
                        }}
                      />
                    </Grid>
                  </Grid>
                </Grid>
                <Grid
                  item
                  container
                  xs={12}
                  sx={{
                    minHeight: "495px",
                    mt: 1,
                    borderRadius: "20px",
                    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
                  }}
                  component={Paper}
                  elevation={3}
                >
                  <Grid
                    item
                    xs={12}
                    sx={{
                      width: "100%",
                      minHeight: "60px",
                      height: "auto",
                      fontSize: "1.7rem",
                      fontFamily: "Times New Roman",
                      backgroundColor: "#006852",
                      color: "#fff",
                      textAlign: "center",
                      alignContent: "center",
                      m: 1,
                    }}
                  >
                    SLM Run Hours(Last 7 Days)
                  </Grid>
                  <ReactECharts
                    option={option}
                    style={{ width: "100%", height: "490px" }}
                  />
                </Grid>
              </Grid>
              <Grid
                item
                xs={12}
                md={3.7}
                sx={{
                  borderRadius: "20px",
                  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
                  p: 1,
                  pt: 1.5,
                }}
                component={Paper}
                elevation={3}
              >
                <Grid
                  item
                  xs={12}
                  sx={{
                    // width: "100%",
                    height: "auto",
                    minHeight: "50px",
                    backgroundColor: "#006852",
                    alignContent: "center",
                    color: "#fff",
                  }}
                >
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "1.7rem",
                      fontFamily: "Times New Roman",
                      textAlign: "center",
                    }}
                  >
                    Location
                  </Typography>
                </Grid>
                <Grid
                  item
                  container
                  xs={12}
                  sx={{
                    minHeight: "100px",
                    height: "auto",
                    borderBottom: "1px solid black",
                  }}
                >
                  <Grid
                    item
                    xs={12}
                    md={2}
                    sx={{
                      minHeight: "100px",
                      height: "auto",
                      display: "flex",
                      justifyContent: "start",
                      alignItems: "center",
                    }}
                  >
                    {/* <Typography
                      sx={{ fontFamily: "Times New Roman", fontSize: "1.3rem" }}
                    >
                      Location
                    </Typography> */}
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    md={10}
                    sx={{
                      minHeight: "100px",
                      height: "auto",
                      display: "flex",
                      justifyContent: "end",
                      alignItems: "right",
                      alignContent: "right",
                    }}
                  >
                    <Typography
                      sx={{ fontFamily: "Times New Roman", fontSize: "1.3rem" }}
                    >
                      {data.location}
                    </Typography>
                  </Grid>
                </Grid>
                <Grid item xs={12} sx={{ minHeight: "495px", mt: 3.5 }}>
                  <DashboardMap
                    latVal={latVal}
                    longVal={longVal}
                    height={"53rem"}
                    border={"20px"}
                  />
                </Grid>
              </Grid>
            </Grid>
          ) : (
            <Grid
              item
              container
              xs={12}
              sx={{
                pl: 1,
                width: "100%",
                height: "auto",
                minHeight: "810px",
                pb: 1.5,
                gap: 1,
                mt: 1,
              }}
            >
              <Grid item xs={12} md={8.2}>
                <Grid
                  item
                  container
                  xs={12}
                  sx={{
                    minHeight: "495px",
                    borderRadius: "20px",
                    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
                  }}
                  component={Paper}
                  elevation={3}
                >
                  <Grid item container xs={12} pt={1}>
                    <Grid xs={12} md={5} sx={{}}>
                      <Grid
                        item
                        container
                        xs={12}
                        sx={{
                          height: "auto",
                          minHeight: "50px",
                          alignItems: "center",
                          display: "flex",
                          justifyContent: "center",
                          borderBottom: "1px solid black",
                          ml: 1,
                          mt: 0.5,
                          width: "98.5%",
                          // borderTopRightRadius: "20px",
                          // borderTopLeftRadius: "20px",
                          backgroundColor: "#006852",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "1.7rem",
                            fontFamily: "Times New Roman",
                            color: "#fff",
                          }}
                        >
                          Asset Information
                        </Typography>{" "}
                      </Grid>
                      <Grid item container xs={12}>
                        <Grid item xs={12} md={6}>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",

                              ml: 1,
                              pl: 1,
                              borderBottom: "2px solid #cccccc",
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Speed
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",
                              cursor: "pointer",
                              ml: 1,
                              pl: 1,
                              borderBottom: "2px solid #cccccc",
                            }}
                            onClick={() => {
                              handleOpen();
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Engine Run Hrs
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",
                              cursor: "pointer",
                              ml: 1,
                              pl: 1,
                              borderBottom: "2px solid #cccccc",
                            }}
                            onClick={() => {
                              handleOpen();
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Pump Run Hrs
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",
                              cursor: "pointer",
                              ml: 1,
                              pl: 1,
                              borderBottom: "2px solid #cccccc",
                            }}
                            onClick={() => {
                              handleOpenModal();
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Today Engine Run Hrs
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",
                              ml: 1,
                              pl: 1,
                              borderBottom: "2px solid #cccccc",
                              cursor: "pointer",
                            }}
                            onClick={() => {
                              handleOpenModal();
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Today Pump Run Hrs
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",
                              borderBottom: "2px solid #cccccc",
                              ml: 1,
                              pl: 1,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Battery Voltage
                            </Typography>{" "}
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",
                              borderBottom: "2px solid #cccccc",
                              ml: 1,
                              pl: 1,
                              //  borderBottomLeftRadius: "20px",
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Battery Status
                            </Typography>{" "}
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "start",
                              ml: 1,
                              pl: 1,
                              borderBottom: "2px solid #cccccc",
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Eff.Utilize
                            </Typography>
                          </Grid>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",
                              borderBottom: "2px solid #cccccc",
                              pr: 1,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {data.speed + " Kmph"}
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",
                              cursor: "pointer",
                              borderBottom: "2px solid #cccccc",
                              pr: 1,
                            }}
                            onClick={() => {
                              handleOpen();
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {data.total_mac_hrs + " Hrs"}
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",
                              cursor: "pointer",
                              borderBottom: "2px solid #cccccc",
                              pr: 1,
                            }}
                            onClick={() => {
                              handleOpen();
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {data.total_pump + " Hrs"}
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",
                              cursor: "pointer",
                              borderBottom: "2px solid #cccccc",
                              pr: 1,
                            }}
                            onClick={() => {
                              handleOpenModal();
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {data.today_mac_hrs + " Hrs"}
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",
                              borderBottom: "2px solid #cccccc",
                              pr: 1,
                            }}
                            onClick={() => {
                              handleOpenModal();
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {data.today_pump + " km"}
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",
                              borderBottom: "2px solid #cccccc",
                              pr: 1,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {data.bat_volt + " V"}
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",
                              borderBottom: "2px solid #cccccc",
                              pr: 1,
                              // borderBottomRightRadius: "20px",
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {" "}
                              {data.bat_sts}
                            </Typography>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sx={{
                              height: "auto",
                              minHeight: "50px",
                              alignItems: "center",
                              display: "flex",
                              justifyContent: "end",
                              borderBottom: "2px solid #cccccc",
                              pr: 1,
                              // borderBottomRightRadius: "20px",
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {" "}
                              {data.uti}
                            </Typography>
                          </Grid>
                        </Grid>
                      </Grid>
                    </Grid>
                    <Grid
                      xs={12}
                      md={7}
                      sx={{
                        display: "flex",
                        position: "relative",
                        pb: 2,
                      }}
                    >
                      <img
                        src={SP}
                        style={{
                          width: "700px",
                          height: "400px",
                          borderRadius: "20px",
                          marginLeft: "80px",
                          marginTop: "40px",
                        }}
                      />

                      {data.ignition === "0" ? (
                        <PowerSettingsNewIcon
                          style={{
                            marginLeft: "35px",
                            position: "absolute",
                            color: "red",
                            width: 35,
                            height: 35,
                            marginTop: 12,
                          }}
                        />
                      ) : (
                        <PowerSettingsNewIcon
                          style={{
                            marginLeft: "35px",
                            position: "absolute",
                            color: "#33cc33",
                            width: 35,
                            height: 35,
                            marginTop: 12,
                          }}
                        />
                      )}
                      <img
                        src={box}
                        style={{
                          marginLeft: "28px",
                          position: "absolute",
                          color: "red",
                          width: 50,
                          height: 50,
                          marginTop: 4,
                        }}
                      />
                    </Grid>
                  </Grid>
                </Grid>
                <Grid
                  item
                  container
                  xs={12}
                  sx={{
                    minHeight: "495px",
                    mt: 1,
                    borderRadius: "20px",
                    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
                    pb: 2,
                  }}
                  component={Paper}
                  elevation={3}
                >
                  <Grid
                    item
                    xs={12}
                    sx={{
                      width: "100%",
                      minHeight: "60px",
                      height: "auto",
                      fontSize: "1.7rem",
                      fontFamily: "Times New Roman",
                      backgroundColor: "#006852",
                      color: "#fff",
                      textAlign: "center",
                      alignContent: "center",
                      m: 1,
                    }}
                  >
                    Concrete Pump Run Hours(Last 7 Days)
                  </Grid>
                  <ReactECharts
                    option={chartOption}
                    style={{ width: "100%", height: "490px" }}
                  />
                </Grid>
              </Grid>
              <Grid
                item
                xs={12}
                md={3.7}
                sx={{
                  borderRadius: "20px",
                  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
                  p: 1,
                  pt: 1.5,
                }}
                component={Paper}
                elevation={3}
              >
                <Grid
                  item
                  xs={12}
                  sx={{
                    // width: "100%",
                    height: "auto",
                    minHeight: "50px",
                    backgroundColor: "#006852",
                    alignContent: "center",
                    color: "#fff",
                  }}
                >
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "1.7rem",
                      fontFamily: "Times New Roman",
                      textAlign: "center",
                    }}
                  >
                    Location
                  </Typography>
                </Grid>
                <Grid
                  item
                  container
                  xs={12}
                  sx={{
                    minHeight: "100px",
                    height: "auto",
                    borderBottom: "1px solid black",
                  }}
                >
                  <Grid
                    item
                    xs={12}
                    md={2}
                    sx={{
                      minHeight: "100px",
                      height: "auto",
                      display: "flex",
                      justifyContent: "start",
                      alignItems: "center",
                    }}
                  >
                    {/* <Typography
                      sx={{ fontFamily: "Times New Roman", fontSize: "1.3rem" }}
                    >
                      Location
                    </Typography> */}
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    md={10}
                    sx={{
                      minHeight: "100px",
                      height: "auto",
                      display: "flex",
                      justifyContent: "end",
                      alignItems: "right",
                      alignContent: "right",
                    }}
                  >
                    <Typography
                      sx={{ fontFamily: "Times New Roman", fontSize: "1.3rem" }}
                    >
                      {data.location}
                    </Typography>
                  </Grid>
                </Grid>
                <Grid item xs={12} sx={{ minHeight: "495px", mt: 3.5 }}>
                  <DashboardMap
                    latVal={latVal}
                    longVal={longVal}
                    height={"55rem"}
                    border={"20px"}
                  />
                </Grid>
              </Grid>
            </Grid>
          )}
        </Grid>
        <Footer />
      </Grid>
    </React.Fragment>
  );
};

export default BasicTrack;
