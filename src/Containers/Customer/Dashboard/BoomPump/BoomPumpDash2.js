import Grid from "@mui/material/Grid";
import React, { useEffect, useRef, useState } from "react";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import DashboardMap from "../../../../Components/Customer/Dashboard/DashboardMap";

import S36GaugeCard from "../../../../Components/Customer/Dashboard/BoomPump/S36GaugeCard";
import S36AssetCard from "../../../../Components/Customer/Dashboard/BoomPump/S36AssetCard";

import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import Paper from "@mui/material/Paper";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import Footer from "../../../../Components/Footer";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import CrawlerCraneMap from "../../../../Components/Customer/Dashboard/CrawlerCraneMap";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import {
  Box,
  Button,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Modal,
  Select,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import openImg from "../../../../Images/boompumpout.png";
import closeImg from "../../../../Images/boompumpt1.png";
import { Icon } from "@iconify/react";
import CloseIcon from "@mui/icons-material/Close";
import BoomEngineRpm from "../../../../Chart/BoomEngineRpm";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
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
  width: "98%",
  height: "95%",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
  overflow: "auto",
};

const columns = [
  // { label: "Ignition" },
  { label: "Engine RPM" },
  { label: "Engine Run Hrs" },
  // { label: "Engine Idle Hrs" },
  { label: "Fuel Consumption" },
  { label: "Idle Fuel Consumption" },
  // { label: "Odo Meter" },
  // { label: "Trip Odo Meter" },
  // { label: "Gear Position" },
  // { label: "Coolant Temp." },
  // { label: "Battery Voltage" },
];
const columnsPump = [
  { label: "PTO RPM" },
  { label: "Hydraulic Temp" },
  { label: "Hydraulic Press" },
  { label: "PTO Run Hrs" },
  { label: "Conc.Pump Hrs" },
  { label: "Water Pump Hours" },
  { label: "Cooler Hours" },
  { label: "Conc.Pumped/Hr." },
  { label: "Boom Hours" },
  { label: "Outtrigger Hrs" },
  { label: "Agitator Hrs" },
  { label: "Conc.Pumped" },
  // { label: "Conc.Pumped / Site" },
  { label: "No.of Strokes" },
  { label: "Filling Ratio" },
  { label: "No. of Strokes per min" },
];

const columnsHead = [
  { label: "     " },
  { label: "Today" },
  { label: "Month" },
  { label: "Year" },
  { label: "Total" },
];

const BoomPumpDash2 = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const who = useSelector((state) => state.defaultAsset.who);

  const [value, setValue] = React.useState("engine");
  const [alignment, setAlignment] = React.useState("total");
  const [open, setOpen] = useState(false);
  const [selectedColumn, setSelectedColumn] = useState(null); // State to store the selected column namegine
  const [enginevalues, setEngineValues] = useState([]);
  const [ignition, setIginition] = useState("");
  const [enginerpm, setEngineRpm] = useState("");
  const [enginerunhrs, setEngineRunHrs] = useState("");
  const [engineIdlerunhrs, setEngineIdleRunHrs] = useState("");
  const [totalOdo, setTotalOdo] = useState("");
  const [totalfuelcons, setTotalfuleCons] = useState("");
  const [totalIdlefuelcons, setTotalIdlefuelcons] = useState("");
  const [batVoltVal, setBatVoltVal] = useState("");
  const [gear, setGear] = useState("");
  const [coolanttemp, setCollantTemp] = useState("");
  const [engineOilpress, setEngileOilpress] = useState("");
  const [yearenginerunhrs, setyearEngineRunHrs] = useState("");
  const [yearEngineIdlerunhrs, setYearEngineIdleRunHrs] = useState("");
  const [yearfuelcons, setYearfuleCons] = useState("");
  const [yearIdlefuelcons, setYearIdlefuelcons] = useState("");
  const [yearOdo, setYearOdo] = useState("");
  const [monthenginerunhrs, setMonthEngineRunHrs] = useState("");
  const [monthEngineIdlerunhrs, setMonthEngineIdleRunHrs] = useState("");
  const [monthfuelcons, setMonthfuleCons] = useState("");
  const [monthIdlefuelcons, setMonthIdlefuelcons] = useState("");
  const [monthOdo, setMonthOdo] = useState("");
  const [dayenginerunhrs, setDayEngineRunHrs] = useState("");
  const [dayEngineIdlerunhrs, setDayEngineIdleRunHrs] = useState("");
  const [dayfuelcons, setDayfuleCons] = useState("");
  const [dayIdlefuelcons, setDayIdlefuelcons] = useState("");
  const [dayOdo, setDayOdo] = useState("");
  const [ptoRpmVal, setPtoRpmVal] = useState("");
  const [hydTempVal, setHydTempVal] = useState("");
  const [hydPressVal, setHydPressVal] = useState("");
  const [monthptoRunHrs, setMonthPtoRunHrs] = useState("");
  const [monthConcpumpHrs, setMonthConcpumpHrs] = useState("");
  const [monthConcpumed, setMonthConcpumped] = useState("");
  const [monthwaterpumpHrs, setMonthWaterpumpHrs] = useState("");
  const [monthStrokes, setMonthStrokes] = useState("");
  const [monthboomhrs, setMonthBoomHrs] = useState("");
  const [monthAgitator, setMonthAgitator] = useState("");
  const [monthSlewinghrs, setMonthSlewingHrs] = useState("");
  const [monthCoolerHrs, setMonthCoolerHrs] = useState("");
  const [monthOuttrigger, setMonthOuttriger] = useState("");
  const [monthConcpumpedperHrs, setMonthConcpumperdperHrs] = useState("");
  // const [monthConcpumpedpersite, setMonthConcpumperdperSite] = useState("");
  // const [monthStrokespersite, setMonthStrokespersite] = useState("");
  // const [monthStrokespermin, setMonthStrokespermin] = useState("");
  const [totalptoRunHrs, setTotalPtoRunHrs] = useState("");
  const [toatlConcpumpHrs, setTotalConcpumpHrs] = useState("");
  const [toatlConcpumed, setTotalConcpumped] = useState("");
  const [totalwaterpumpHrs, setTotalWaterpumpHrs] = useState("");
  const [totalStrokes, setTotalStrokes] = useState("");
  const [totalboomhrs, setTotalBoomHrs] = useState("");
  const [totalAgitator, setTotalAgitator] = useState("");
  const [totalSlewinghrs, setTotalSlewinghrs] = useState("");
  const [totalCoolerHrs, setTotalCoolerHrs] = useState("");
  const [totalOuttrigger, setTotalOuttriger] = useState("");
  const [totalConcpumpedperHrs, setTotalConcpumperdperHrs] = useState("");
  // const [totalConcpumpedpersite, setTotalConcpumperdperSite] = useState("");
  // const [totalStrokespersite, setTotalStrokespersite] = useState("");
  const [totalStrokespermin, setTotalStrokespermin] = useState("");
  const [yearptoRunHrs, setYearPtoRunHrs] = useState("");
  const [yearConcpumpHrs, setYearConcpumpHrs] = useState("");
  const [yearConcpumed, setYearConcpumped] = useState("");
  const [yearwaterpumpHrs, setYearWaterpumpHrs] = useState("");
  const [yearStrokes, setYearStrokes] = useState("");
  const [yearboomhrs, setYearBoomHrs] = useState("");
  const [yearAgitator, setYearAgitator] = useState("");
  const [yearSlewinghrs, setYearSlewingHrs] = useState("");
  const [yearCoolerHrs, setYearCoolerHrs] = useState("");
  const [yearOuttrigger, setYearOuttriger] = useState("");
  const [dayptoRunHrs, setDayPtoRunHrs] = useState("");
  const [dayConcpumpHrs, setDayConcpumpHrs] = useState("");
  const [dayConcpumed, setDayConcpumped] = useState("");
  const [daywaterpumpHrs, setDayWaterpumpHrs] = useState("");
  const [dayStrokes, setDayStrokes] = useState("");
  const [dayboomhrs, setDayBoomHrs] = useState("");
  const [dayAgitator, setDayAgitator] = useState("");
  const [daySlewinghrs, setDaySlewingHrs] = useState("");
  const [dayCoolerHrs, setDayCoolerHrs] = useState("");
  const [dayOuttrigger, setDayOuttriger] = useState("");
  const [fillingratio, setFillingRatio] = useState("");
  const [parameters1, setParameters1] = useState("g");
  const [parameters2, setParameters2] = useState("h");
  const [parameters3, setParameters3] = useState("j");
  const [parameteryear, setParameterYear] = useState(dayjs());
  const [webliveupdate, setWebliveUpdate] = useState("");

  const location = useLocation();
  const dispatch = useDispatch();

  const { item } = location.state || {};
  console.log(JSON.stringify(item));

  const [latG, setLatG] = useState({
    xAxisDataL: [],
    yAxisDataL: [],
  });
  const [lngG, setLngG] = useState({
    xAxisDataLng: [],
    yAxisDataLng: [],
  });
  const [speedG, setSpeedG] = useState({
    xAxisDataSpeed: [],
    yAxisDataSpeed: [],
  });
  const [d1G, setD1G] = useState({
    xAxisDatad1G: [],
    yAxisDatad1G: [],
  });
  const [gsmsignalG, setGsmSignalG] = useState({
    xAxisDatagsmsignal: [],
    yAxisDatagsmsignal: [],
  });
  const [ptorpmG, setPtorpmG] = useState({
    xAxisDataptorpm: [],
    yAxisDataptorpm: [],
  });
  const [engrpmG, setEngRpmG] = useState({
    xAxisDataengrpm: [],
    yAxisDataengrpm: [],
  });
  const [strokesperminG, setStrokesperminG] = useState({
    xAxisDatastroke: [],
    yAxisDatastroke: [],
  });
  const [hydoilpressG, setHydOilPressG] = useState({
    xAxisDatahydoil: [],
    yAxisDatahydoil: [],
  });
  const [hydoiltempG, setHydraOilTempG] = useState({
    xAxisDatahydoiltemp: [],
    yAxisDatahydoiltemp: [],
  });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [openImg, closeImg];
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex === 0 ? 1 : 0));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleChangeAlignment = (event, newAlignment) => {
    setAlignment(newAlignment);
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChangeParameters1 = (value) => {
    setParameters1(value);
  };
  const handleChangeParameters2 = (value) => {
    setParameters2(value);
  };
  const handleChangeParameters3 = (value) => {
    setParameters3(value);
  };

  const selectedTheme = getStyle(make);

  const detailsTable = () => {
    const machCode = item.mac_code.toUpperCase();
    const payload = {
      json_type: "live",
      prod_code: assignedCode,
      mac_code: machCode,
    };
    console.log(payload);
    setLoading(true);
    axios
      .post(
        "https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/BCS__Weblive",
        JSON.stringify(payload),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        if (JSON.parse(response.data).json_sts === "1") {
          setIginition(JSON.parse(response.data).data[0].d1);
          setEngineRpm(JSON.parse(response.data).data[0].eng_rpm);
          setEngineRunHrs(JSON.parse(response.data).data[0].t_eng);
          setEngineIdleRunHrs(JSON.parse(response.data).data[0].t_ieng);
          setTotalfuleCons(JSON.parse(response.data).data[0].t_fcons);
          setTotalIdlefuelcons(JSON.parse(response.data).data[0].t_ifcons);
          setTotalOdo(JSON.parse(response.data).data[0].t_eodo);
          setyearEngineRunHrs(JSON.parse(response.data).data[0].y_eng);
          setYearEngineIdleRunHrs(JSON.parse(response.data).data[0].y_ieng);
          setYearfuleCons(JSON.parse(response.data).data[0].y_fcons);
          setYearIdlefuelcons(JSON.parse(response.data).data[0].y_ifcons);
          setYearOdo(JSON.parse(response.data).data[0].y_eodo);
          setMonthEngineRunHrs(JSON.parse(response.data).data[0].m_eng);
          setMonthEngineIdleRunHrs(JSON.parse(response.data).data[0].m_ieng);
          setMonthfuleCons(JSON.parse(response.data).data[0].m_fcons);
          setMonthIdlefuelcons(JSON.parse(response.data).data[0].m_ifcons);
          setMonthOdo(JSON.parse(response.data).data[0].m_eodo);
          setDayEngineRunHrs(JSON.parse(response.data).data[0].d_eng);
          setDayEngineIdleRunHrs(JSON.parse(response.data).data[0].d_ieng);
          setDayfuleCons(JSON.parse(response.data).data[0].d_fcons);
          setDayIdlefuelcons(JSON.parse(response.data).data[0].d_ifcons);
          setDayOdo(JSON.parse(response.data).data[0].d_eodo);
          setGear(JSON.parse(response.data).data[0].gear);
          setEngileOilpress(JSON.parse(response.data).data[0].eng_pre);
          setCollantTemp(JSON.parse(response.data).data[0].eng_temp);
          setBatVoltVal(JSON.parse(response.data).data[0].volt);
          setPtoRpmVal(JSON.parse(response.data).data[0].pto_rpm);
          setHydTempVal(JSON.parse(response.data).data[0].hyd_oil_temp);
          setHydPressVal(JSON.parse(response.data).data[0].hyd_oil_pre);
          setTotalPtoRunHrs(JSON.parse(response.data).data[0].t_pto);
          setTotalConcpumpHrs(JSON.parse(response.data).data[0].t_cp);
          setTotalConcpumped(JSON.parse(response.data).data[0].t_conc);
          setTotalCoolerHrs(JSON.parse(response.data).data[0].t_cooler);
          setTotalStrokes(JSON.parse(response.data).data[0].t_nos);
          setTotalBoomHrs(JSON.parse(response.data).data[0].t_boom);
          setTotalOuttriger(JSON.parse(response.data).data[0].t_out);
          setTotalWaterpumpHrs(JSON.parse(response.data).data[0].t_wtr);
          setTotalAgitator(JSON.parse(response.data).data[0].t_agg);
          setTotalSlewinghrs(JSON.parse(response.data).data[0].t_slew);
          setDaySlewingHrs(JSON.parse(response.data).data[0].d_slew);
          setMonthSlewingHrs(JSON.parse(response.data).data[0].m_slew);
          setYearSlewingHrs(JSON.parse(response.data).data[0].y_slew);
          setTotalConcpumperdperHrs(JSON.parse(response.data).data[0].per_hr);
          setMonthPtoRunHrs(JSON.parse(response.data).data[0].m_pto);
          setMonthConcpumpHrs(JSON.parse(response.data).data[0].m_cp);
          setMonthConcpumped(JSON.parse(response.data).data[0].m_conc);
          setMonthCoolerHrs(JSON.parse(response.data).data[0].m_cooler);
          setMonthStrokes(JSON.parse(response.data).data[0].m_nos);
          setMonthBoomHrs(JSON.parse(response.data).data[0].m_boom);
          setMonthOuttriger(JSON.parse(response.data).data[0].m_out);
          setMonthWaterpumpHrs(JSON.parse(response.data).data[0].m_wtr);
          setMonthAgitator(JSON.parse(response.data).data[0].m_agg);
          setYearPtoRunHrs(JSON.parse(response.data).data[0].y_pto);
          setYearConcpumpHrs(JSON.parse(response.data).data[0].y_cp);
          setYearConcpumped(JSON.parse(response.data).data[0].y_conc);
          setYearCoolerHrs(JSON.parse(response.data).data[0].y_cooler);
          setYearStrokes(JSON.parse(response.data).data[0].y_nos);
          setYearBoomHrs(JSON.parse(response.data).data[0].y_boom);
          setYearOuttriger(JSON.parse(response.data).data[0].y_out);
          setYearWaterpumpHrs(JSON.parse(response.data).data[0].y_wtr);
          setYearAgitator(JSON.parse(response.data).data[0].y_agg);
          setDayPtoRunHrs(JSON.parse(response.data).data[0].d_pto);
          setDayConcpumpHrs(JSON.parse(response.data).data[0].d_cp);
          setDayConcpumped(JSON.parse(response.data).data[0].d_conc);
          setDayCoolerHrs(JSON.parse(response.data).data[0].d_cooler);
          setDayStrokes(JSON.parse(response.data).data[0].d_nos);
          setDayBoomHrs(JSON.parse(response.data).data[0].d_boom);
          setDayOuttriger(JSON.parse(response.data).data[0].d_out);
          setDayWaterpumpHrs(JSON.parse(response.data).data[0].d_wtr);
          setDayAgitator(JSON.parse(response.data).data[0].d_agg);
          setFillingRatio(JSON.parse(response.data).data[0].ratio);
          setTotalStrokespermin(JSON.parse(response.data).data[0].per_min);
        }
        setLoading(false);
      });
  };
  useEffect(() => {
    if (item && assignedCode) {
      detailsTable(); // Fetch data initially

      // Set up interval to fetch data every 3 seconds
      const intervalId = setInterval(() => {
        detailsTable();
      }, 20000);

      // Clear interval when the component unmounts or dependencies change
      return () => clearInterval(intervalId);
    }
  }, [assignedCode, item]);

  const handleOpenMoadl = (id) => {
    setOpen(true);
    setSelectedColumn(id);
    graphDetails();
  };

  const graphDetails = (parameteryear) => {
    const machCode = item.mac_code.toUpperCase();
    const payload = {
      json_type: "graph",
      prod_code: assignedCode,
      mac_code: machCode,
      year: dayjs(parameteryear).format("YYYY-MM-DD"),
    };
    console.log(payload);
    axios
      .post(
        "https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/BCS__Weblive",
        JSON.stringify(payload),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);

        if (JSON.parse(response.data).json_sts === "1") {
          let xAxisData = JSON.parse(response.data).graph.map((item) => item.a); // Extracting 'a' values for x-axis
          let yAxisData = JSON.parse(response.data).graph.map((item) => item.b); // Extracting 'b' values for y-axis
          setLatG({ xAxisData, yAxisData });

          let xAxisDataLng = JSON.parse(response.data).graph.map(
            (item) => item.a
          );
          let yAxisDataLng = JSON.parse(response.data).graph.map(
            (item) => item.c
          );
          setLngG({ xAxisDataLng, yAxisDataLng });
        }
        let xAxisDataSpeed = JSON.parse(response.data).graph.map(
          (item) => item.a
        );
        let yAxisDataSpeed = JSON.parse(response.data).graph.map(
          (item) => item.d
        );
        setSpeedG({ xAxisDataSpeed, yAxisDataSpeed });
        let xAxisDatad1G = JSON.parse(response.data).graph.map(
          (item) => item.a
        );
        let yAxisDatad1G = JSON.parse(response.data).graph.map(
          (item) => item.e
        );
        setD1G({ xAxisDatad1G, yAxisDatad1G });
        let xAxisDatagsmsignal = JSON.parse(response.data).graph.map(
          (item) => item.a
        );
        let yAxisDatagsmsignal = JSON.parse(response.data).graph.map(
          (item) => item.f
        );
        setGsmSignalG({ xAxisDatagsmsignal, yAxisDatagsmsignal });
        let xAxisDataptorpm = JSON.parse(response.data).graph.map(
          (item) => item.a
        );
        let yAxisDataptorpm = JSON.parse(response.data).graph.map(
          (item) => item.g
        );
        setPtorpmG({ xAxisDataptorpm, yAxisDataptorpm });
        let xAxisDataengrpm = JSON.parse(response.data).graph.map(
          (item) => item.a
        );
        let yAxisDataengrpm = JSON.parse(response.data).graph.map(
          (item) => item.h
        );
        setEngRpmG({ xAxisDataengrpm, yAxisDataengrpm });
        let xAxisDatastroke = JSON.parse(response.data).graph.map(
          (item) => item.a
        );
        let yAxisDatastroke = JSON.parse(response.data).graph.map(
          (item) => item.i
        );
        setStrokesperminG({ xAxisDatastroke, yAxisDatastroke });
        let xAxisDatahydoil = JSON.parse(response.data).graph.map(
          (item) => item.a
        );
        let yAxisDatahydoil = JSON.parse(response.data).graph.map(
          (item) => item.j
        );
        setHydOilPressG({ xAxisDatahydoil, yAxisDatahydoil });
        let xAxisDatahydoiltemp = JSON.parse(response.data).graph.map(
          (item) => item.a
        );
        let yAxisDatahydoiltemp = JSON.parse(response.data).graph.map(
          (item) => item.k
        );
        setHydraOilTempG({ xAxisDatahydoiltemp, yAxisDatahydoiltemp });
      });
  };

  const handleClose = () => {
    setOpen(false);
    setParameters1("g");
    setParameters2("i");
    setParameters3("k");
    setPtorpmG([]);
    setSpeedG([]);
    setEngRpmG([]);
    setStrokesperminG([]);
    setHydOilPressG([]);
    setHydOilPressG([]);
    setParameterYear(dayjs());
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

  useEffect(() => {
    return () => {
      dispatch(resetAssignedCode());
    };
  }, [dispatch]);

  return (
    <React.Fragment>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="parent-modal-title"
        aria-describedby="parent-modal-description"
      >
        <Box sx={style}>
          {selectedColumn === "Engine Run Hrs" ||
          selectedColumn === "Fuel Consumption" ||
          selectedColumn === "Idle Fuel Consumption" ||
          selectedColumn === "Idle Fuel Consumption" ||
          selectedColumn === "Conc.Pumped/Hr." ||
          selectedColumn === "Conc.Pump Hrs" ||
          selectedColumn === "Water Pump Hours" ||
          selectedColumn === "Cooler Hours" ||
          selectedColumn === "Boom Hours" ||
          selectedColumn === "Outtrigger Hrs" ||
          selectedColumn === "Agitator Hrs" ||
          selectedColumn == "Conc.Pumped" ||
          selectedColumn == "PTO Run Hrs" ||
          selectedColumn == "Slewing Hrs" ||
          selectedColumn === "No.of Strokes" ? (
            <TableContainer
              sx={{
                width: "60%",
                margin: "auto",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              <Table sx={{ border: `1px solid ${selectedTheme.main}` }}>
                <TableHead>
                  <TableRow>
                    {columnsHead.map((column, index) => (
                      <TableCell
                        align="center"
                        sx={{
                          fontSize: "1.3rem",
                          fontFamily: "Times Newe Roman",
                          backgroundColor: `${selectedTheme.main}`,
                          color: "#fff",
                        }}
                      >
                        {column.label}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>

                <TableBody>
                  <TableRow sx={{}}>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingLeft: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      Engine Run Hrs
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {dayenginerunhrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {monthenginerunhrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {yearenginerunhrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {enginerunhrs}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingLeft: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      Fuel Consumption
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {dayfuelcons}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {monthfuelcons}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {yearfuelcons}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {totalfuelcons}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingLeft: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      Idle Fuel Consumption
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {dayIdlefuelcons}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {monthIdlefuelcons}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {yearIdlefuelcons}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {totalIdlefuelcons}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingLeft: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      Idle Fuel Consumption
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {dayIdlefuelcons}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {monthIdlefuelcons}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {yearIdlefuelcons}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {totalIdlefuelcons}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingLeft: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      PTO Run Hrs
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {dayptoRunHrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {monthptoRunHrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {yearptoRunHrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {totalptoRunHrs}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingLeft: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      Conc.Pump Hrs
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {dayConcpumpHrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {monthConcpumpHrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {yearConcpumpHrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {toatlConcpumpHrs}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingLeft: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      Water Pump Hours
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {daywaterpumpHrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {monthwaterpumpHrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {yearwaterpumpHrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {totalwaterpumpHrs}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingLeft: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      Cooler Hours
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {dayCoolerHrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {monthCoolerHrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {yearCoolerHrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {totalCoolerHrs}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingLeft: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      Boom Hours
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {dayboomhrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {monthboomhrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {yearboomhrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {totalboomhrs}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingLeft: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      Outtrigger Hrs
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {dayOuttrigger}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {monthOuttrigger}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {yearOuttrigger}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {totalOuttrigger}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingLeft: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      Slewing Hrs
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {daySlewinghrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {monthSlewinghrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {yearSlewinghrs}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {totalSlewinghrs}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingLeft: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      Conc.Pumped
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {dayConcpumed}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {monthConcpumed}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {yearConcpumed}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {toatlConcpumed}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingLeft: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      No.of.Strokes
                    </TableCell>

                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {dayStrokes}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {monthStrokes}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {yearStrokes}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.35rem",
                        paddingRight: "40px",
                        borderBottom: `1px solid ${selectedTheme.main}`,
                      }}
                    >
                      {totalStrokes}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <>
              <Paper elevation={4} sx={{ width: "100%" }}>
                <Grid item xs={12} sm={12} md={12} lg={12} sx={{ mb: 1 }}>
                  <Paper
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center",
                      height: 45,
                      backgroundColor: "#006852",
                      color: "#FFF",
                      fontSize: "1.5rem",
                      letterSpacing: 1.2,
                    }}
                  >
                    General Analytics
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={12} md={12} lg={12} sx={{ mt: 0.5 }}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                      paddingLeft: "50px",
                      paddingRight: "50px",
                    }}
                  >
                    <FormControl variant="standard" sx={{ width: "15%", m: 1 }}>
                      <Select
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.35rem",
                        }}
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={parameters1}
                        placeholder="select"
                        onChange={(e) => {
                          handleChangeParameters1(e.target.value);
                        }}
                      >
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"d"}
                        >
                          Speed
                        </MenuItem>

                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"g"}
                        >
                          PTO RPM
                        </MenuItem>
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"h"}
                        >
                          Eng RPM
                        </MenuItem>
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"i"}
                        >
                          No of Strokes Per Min
                        </MenuItem>
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"j"}
                        >
                          Hyd. Oil Pressure
                        </MenuItem>
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"k"}
                        >
                          Hyd. Oil Temperature
                        </MenuItem>
                      </Select>
                    </FormControl>

                    <Typography
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.6rem",
                        color: "#000",
                        fontWeight: 600,
                        paddingTop: 2,
                        letterSpacing: 1,
                      }}
                    >
                      {parameters1 === "d" && "Speed  vs  Time"}
                      {parameters1 === "g" && "PTO RPM  vs  Time"}
                      {parameters1 === "h" && "Engine RPM  vs  Time"}
                      {parameters1 === "i" && "No of Strokes Per Min  vs  Time"}
                      {parameters1 === "j" && "  Hyd. Oil Pressure  vs  Time"}
                      {parameters1 === "k" && "Hyd. Oil Temperature  vs  Time"}
                    </Typography>

                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        slotProps={{
                          textField: {
                            variant: "standard",
                            style: { width: "10%" },
                            InputProps: {
                              disableUnderline: true,
                            },
                            sx: {
                              "& .MuiInputBase-input": {
                                fontSize: "1rem !important",
                              },
                              "& .MuiInputBase-input": {
                                font: "unset !important",
                                fontSize: "1.4em !important",
                                fontFamily: "Times New Roman !important",
                              },
                              "& .MuiSvgIcon-root": {
                                width: "1em",
                                height: "1em",
                                color: "#000000",
                              },
                            },
                          },
                          layout: {
                            sx: {
                              [`.${pickersLayoutClasses.toolbar}`]: {
                                "& .MuiPickersLayout-toolbar": {
                                  fontSize: "1rem !important",
                                },
                              },
                              [`.${pickersLayoutClasses.contentWrapper}`]: {
                                "& .MuiPickersYear-yearButton ": {
                                  fontSize: "1rem !important ",
                                },
                                "& .MuiDayCalendar-weekDayLabel": {
                                  fontSize: "1rem !important ",
                                },
                                "& .MuiPickersDay-root": {
                                  fontSize: "1rem !important",
                                },
                                "& .MuiPickersDay-root:not(.Mui-selected)": {
                                  fontSize: "1rem !important",
                                },
                                "& .MuiPickersCalendarHeader-label": {
                                  fontSize: "1rem !important",
                                },

                                "& .MuiPickersDay-root.Mui-selected ": {
                                  fontSize: "1rem !important",
                                },
                              },
                            },
                          },
                        }}
                        value={parameteryear}
                        onChange={(date) => {
                          setParameterYear(date);
                          graphDetails(date);
                        }}
                        views={["day"]}
                        format={"DD-MM-YYYY"}
                        openTo="date"
                      />
                    </LocalizationProvider>
                  </div>

                  <div>
                    {parameters1 === "b" ? (
                      <BoomEngineRpm
                        xAxis={latG.xAxisDataL}
                        yAxis={latG.yAxisDataL}
                      />
                    ) : parameters1 === "c" ? (
                      <BoomEngineRpm
                        xAxis={lngG.xAxisDataLng}
                        yAxis={lngG.yAxisDataLng}
                      />
                    ) : parameters1 === "d" ? (
                      <BoomEngineRpm
                        xAxis={speedG.xAxisDataSpeed}
                        yAxis={speedG.yAxisDataSpeed}
                        Yname="Speed"
                        Xname="Time"
                      />
                    ) : parameters1 === "e" ? (
                      <BoomEngineRpm
                        xAxis={d1G.xAxisDatad1G}
                        yAxis={d1G.yAxisDatad1G}
                      />
                    ) : parameters1 === "f" ? (
                      <BoomEngineRpm
                        xAxis={gsmsignalG.xAxisDatagsmsignal}
                        yAxis={gsmsignalG.yAxisDatagsmsignal}
                      />
                    ) : parameters1 === "g" ? (
                      <BoomEngineRpm
                        xAxis={ptorpmG.xAxisDataptorpm}
                        yAxis={ptorpmG.yAxisDataptorpm}
                        Yname="PTO RPM"
                        Xname="Time"
                      />
                    ) : parameters1 === "h" ? (
                      <BoomEngineRpm
                        xAxis={engrpmG.xAxisDataengrpm}
                        yAxis={engrpmG.yAxisDataengrpm}
                        Yname="Engine RPM"
                        Xname="Time"
                      />
                    ) : parameters1 === "i" ? (
                      <BoomEngineRpm
                        xAxis={strokesperminG.xAxisDatastroke}
                        yAxis={strokesperminG.yAxisDatastroke}
                        Yname="Strokes / min"
                        Xname="Time"
                      />
                    ) : parameters1 === "j" ? (
                      <BoomEngineRpm
                        xAxis={hydoilpressG.xAxisDatahydoil}
                        yAxis={hydoilpressG.yAxisDatahydoil}
                        Yname="Hyd. Oil Pressure"
                        Xname="Time"
                      />
                    ) : parameters1 === "k" ? (
                      <BoomEngineRpm
                        xAxis={hydoiltempG.xAxisDatahydoiltemp}
                        yAxis={hydoiltempG.yAxisDatahydoiltemp}
                        Yname="Hyd. Oil Temp"
                        Xname="Time"
                      />
                    ) : (
                      ""
                    )}
                  </div>
                </Grid>
              </Paper>
              <Paper elevation={4} sx={{ width: "100%" }}>
                <Grid item xs={12} sm={12} md={12} lg={12}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                      paddingLeft: "50px",
                      paddingRight: "50px",
                    }}
                  >
                    <FormControl variant="standard" sx={{ width: "15%", m: 1 }}>
                      <Select
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.35rem",
                        }}
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={parameters2}
                        placeholder="select"
                        onChange={(e) => {
                          handleChangeParameters2(e.target.value);
                        }}
                      >
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"d"}
                        >
                          Speed
                        </MenuItem>

                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"g"}
                        >
                          PTO RPM
                        </MenuItem>
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"h"}
                        >
                          Eng RPM
                        </MenuItem>
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"i"}
                        >
                          No of Strokes Per Min
                        </MenuItem>
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"j"}
                        >
                          Hyd. Oil Pressure
                        </MenuItem>
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"k"}
                        >
                          Hyd. Oil Temperature
                        </MenuItem>
                      </Select>
                    </FormControl>

                    <Typography
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.6rem",
                        color: "#000",
                        fontWeight: 600,
                        paddingTop: 2,
                        letterSpacing: 1,
                      }}
                    >
                      {parameters2 === "d" && "Speed vs Time"}
                      {parameters2 === "g" && "PTO RPM vs Time"}
                      {parameters2 === "h" && "Engine RPM vs Time"}
                      {parameters2 === "i" && "No of Strokes Per Min vs Time"}
                      {parameters2 === "j" && "  Hyd. Oil Pressure vs Time"}
                      {parameters2 === "k" && "Hyd. Oil Temperature vs Time"}
                    </Typography>

                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        slotProps={{
                          textField: {
                            variant: "standard",
                            style: { width: "10%" },
                            InputProps: {
                              disableUnderline: true,
                            },
                            sx: {
                              "& .MuiInputBase-input": {
                                fontSize: "1rem !important",
                              },
                              "& .MuiInputBase-input": {
                                font: "unset !important",
                                fontSize: "1.4em !important",
                                fontFamily: "Times New Roman !important",
                              },
                              "& .MuiSvgIcon-root": {
                                width: "1em",
                                height: "1em",
                                color: "#000000",
                              },
                            },
                          },
                          layout: {
                            sx: {
                              [`.${pickersLayoutClasses.toolbar}`]: {
                                "& .MuiPickersLayout-toolbar": {
                                  fontSize: "1rem !important",
                                },
                              },
                              [`.${pickersLayoutClasses.contentWrapper}`]: {
                                "& .MuiPickersYear-yearButton ": {
                                  fontSize: "1rem !important ",
                                },
                                "& .MuiDayCalendar-weekDayLabel": {
                                  fontSize: "1rem !important ",
                                },
                                "& .MuiPickersDay-root": {
                                  fontSize: "1rem !important",
                                },
                                "& .MuiPickersDay-root:not(.Mui-selected)": {
                                  fontSize: "1rem !important",
                                },
                                "& .MuiPickersCalendarHeader-label": {
                                  fontSize: "1rem !important",
                                },

                                "& .MuiPickersDay-root.Mui-selected ": {
                                  fontSize: "1rem !important",
                                },
                              },
                            },
                          },
                        }}
                        value={parameteryear}
                        onChange={(date) => {
                          setParameterYear(date);
                          graphDetails(date);
                        }}
                        views={["day"]}
                        format={"DD-MM-YYYY"}
                        openTo="date"
                      />
                    </LocalizationProvider>
                  </div>

                  <div>
                    {parameters2 === "b" ? (
                      <BoomEngineRpm
                        xAxis={latG.xAxisDataL}
                        yAxis={latG.yAxisDataL}
                      />
                    ) : parameters2 === "c" ? (
                      <BoomEngineRpm
                        xAxis={lngG.xAxisDataLng}
                        yAxis={lngG.yAxisDataLng}
                      />
                    ) : parameters2 === "d" ? (
                      <BoomEngineRpm
                        xAxis={speedG.xAxisDataSpeed}
                        yAxis={speedG.yAxisDataSpeed}
                        Yname="Speed"
                        Xname="Time"
                      />
                    ) : parameters2 === "e" ? (
                      <BoomEngineRpm
                        xAxis={d1G.xAxisDatad1G}
                        yAxis={d1G.yAxisDatad1G}
                      />
                    ) : parameters2 === "f" ? (
                      <BoomEngineRpm
                        xAxis={gsmsignalG.xAxisDatagsmsignal}
                        yAxis={gsmsignalG.yAxisDatagsmsignal}
                      />
                    ) : parameters2 === "g" ? (
                      <BoomEngineRpm
                        xAxis={ptorpmG.xAxisDataptorpm}
                        yAxis={ptorpmG.yAxisDataptorpm}
                        Yname="PTO RPM"
                        Xname="Time"
                      />
                    ) : parameters2 === "h" ? (
                      <BoomEngineRpm
                        xAxis={engrpmG.xAxisDataengrpm}
                        yAxis={engrpmG.yAxisDataengrpm}
                        Yname="Eng RPM"
                        Xname="Time"
                      />
                    ) : parameters2 === "i" ? (
                      <BoomEngineRpm
                        xAxis={strokesperminG.xAxisDatastroke}
                        yAxis={strokesperminG.yAxisDatastroke}
                        Yname="Strokes / min"
                        Xname="Time"
                      />
                    ) : parameters2 === "j" ? (
                      <BoomEngineRpm
                        xAxis={hydoilpressG.xAxisDatahydoil}
                        yAxis={hydoilpressG.yAxisDatahydoil}
                        Yname="Hyd. Oil Pressure"
                        Xname="Time"
                      />
                    ) : parameters2 === "k" ? (
                      <BoomEngineRpm
                        xAxis={hydoiltempG.xAxisDatahydoiltemp}
                        yAxis={hydoiltempG.yAxisDatahydoiltemp}
                        Yname="Hyd. Oil Temp"
                        Xname="Time"
                      />
                    ) : (
                      ""
                    )}
                  </div>
                </Grid>
              </Paper>
              <Paper elevation={4} sx={{ width: "100%" }}>
                <Grid item xs={12} sm={12} md={12} lg={12}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",

                      paddingLeft: "50px",
                      paddingRight: "50px",
                    }}
                  >
                    <FormControl variant="standard" sx={{ width: "15%", m: 1 }}>
                      <Select
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.35rem",
                        }}
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={parameters3}
                        placeholder="select"
                        onChange={(e) => {
                          handleChangeParameters3(e.target.value);
                        }}
                      >
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"d"}
                        >
                          Speed
                        </MenuItem>

                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"g"}
                        >
                          PTO RPM
                        </MenuItem>
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"h"}
                        >
                          Eng RPM
                        </MenuItem>
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"i"}
                        >
                          No of Strokes Per Min
                        </MenuItem>
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"j"}
                        >
                          Hyd. Oil Pressure
                        </MenuItem>
                        <MenuItem
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.35rem",
                          }}
                          value={"k"}
                        >
                          Hyd. Oil Temperature
                        </MenuItem>
                      </Select>
                    </FormControl>
                    <Typography
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.6rem",
                        color: "#000",
                        fontWeight: 600,
                        paddingTop: 2,
                        letterSpacing: 1,
                      }}
                    >
                      {parameters3 === "d" && "Speed vs Time"}
                      {parameters3 === "g" && "PTO RPM vs Time"}
                      {parameters3 === "h" && "Engine RPM vs Time"}
                      {parameters3 === "i" && "No of Strokes Per Min vs Time"}
                      {parameters3 === "j" && "  Hyd. Oil Pressure vs Time"}
                      {parameters3 === "k" && "Hyd. Oil Temperature vs Time"}
                    </Typography>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        slotProps={{
                          textField: {
                            variant: "standard",
                            style: { width: "10%" },
                            InputProps: {
                              disableUnderline: true,
                            },
                            sx: {
                              "& .MuiInputBase-input": {
                                fontSize: "1rem !important",
                              },
                              "& .MuiInputBase-input": {
                                font: "unset !important",
                                fontSize: "1.4em !important",
                                fontFamily: "Times New Roman !important",
                              },
                              "& .MuiSvgIcon-root": {
                                width: "1em",
                                height: "1em",
                                color: "#000000",
                              },
                            },
                          },
                          layout: {
                            sx: {
                              [`.${pickersLayoutClasses.toolbar}`]: {
                                "& .MuiPickersLayout-toolbar": {
                                  fontSize: "1rem !important",
                                },
                              },
                              [`.${pickersLayoutClasses.contentWrapper}`]: {
                                "& .MuiPickersYear-yearButton ": {
                                  fontSize: "1rem !important ",
                                },
                                "& .MuiDayCalendar-weekDayLabel": {
                                  fontSize: "1rem !important ",
                                },
                                "& .MuiPickersDay-root": {
                                  fontSize: "1rem !important",
                                },
                                "& .MuiPickersDay-root:not(.Mui-selected)": {
                                  fontSize: "1rem !important",
                                },
                                "& .MuiPickersCalendarHeader-label": {
                                  fontSize: "1rem !important",
                                },

                                "& .MuiPickersDay-root.Mui-selected ": {
                                  fontSize: "1rem !important",
                                },
                              },
                            },
                          },
                        }}
                        value={parameteryear}
                        onChange={(date) => {
                          setParameterYear(date);
                          graphDetails(date);
                        }}
                        views={["day"]}
                        format={"DD-MM-YYYY"}
                        openTo="date"
                      />
                    </LocalizationProvider>
                  </div>

                  <div>
                    {parameters3 === "b" ? (
                      <BoomEngineRpm
                        xAxis={latG.xAxisDataL}
                        yAxis={latG.yAxisDataL}
                      />
                    ) : parameters3 === "c" ? (
                      <BoomEngineRpm
                        xAxis={lngG.xAxisDataLng}
                        yAxis={lngG.yAxisDataLng}
                      />
                    ) : parameters3 === "d" ? (
                      <BoomEngineRpm
                        xAxis={speedG.xAxisDataSpeed}
                        yAxis={speedG.yAxisDataSpeed}
                        Yname="Speed"
                        Xname="Time"
                      />
                    ) : parameters3 === "e" ? (
                      <BoomEngineRpm
                        xAxis={d1G.xAxisDatad1G}
                        yAxis={d1G.yAxisDatad1G}
                      />
                    ) : parameters3 === "f" ? (
                      <BoomEngineRpm
                        xAxis={gsmsignalG.xAxisDatagsmsignal}
                        yAxis={gsmsignalG.yAxisDatagsmsignal}
                      />
                    ) : parameters3 === "g" ? (
                      <BoomEngineRpm
                        xAxis={ptorpmG.xAxisDataptorpm}
                        yAxis={ptorpmG.yAxisDataptorpm}
                        Yname="PTO RPM"
                        Xname="Time"
                      />
                    ) : parameters3 === "h" ? (
                      <BoomEngineRpm
                        xAxis={engrpmG.xAxisDataengrpm}
                        yAxis={engrpmG.yAxisDataengrpm}
                        Yname="Engine RPM"
                        Xname="Time"
                      />
                    ) : parameters3 === "i" ? (
                      <BoomEngineRpm
                        xAxis={strokesperminG.xAxisDatastroke}
                        yAxis={strokesperminG.yAxisDatastroke}
                        Yname="Strokes / min"
                        Xname="Time"
                      />
                    ) : parameters3 === "j" ? (
                      <BoomEngineRpm
                        xAxis={hydoilpressG.xAxisDatahydoil}
                        yAxis={hydoilpressG.yAxisDatahydoil}
                        Yname="Hyd. Oil Pressure"
                        Xname="Time"
                      />
                    ) : parameters3 === "k" ? (
                      <BoomEngineRpm
                        xAxis={hydoiltempG.xAxisDatahydoiltemp}
                        yAxis={hydoiltempG.yAxisDatahydoiltemp}
                        Yname="Hyd. Oil temp"
                        Xname="Time"
                      />
                    ) : (
                      ""
                    )}
                  </div>
                </Grid>
              </Paper>
            </>
          )}

          <IconButton style={{ position: "fixed", top: 0, right: 0 }}>
            <CloseIcon onClick={handleClose} sx={{ color: "red" }} />
          </IconButton>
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
          <Grid item xs={12} sx={{ p: 1 }}>
            <AssetInfo
              webliveupdate={webliveupdate}
              itemDetils={item}
              navList={"Dashboard"}
            />
          </Grid>
          <Grid container spacing={2} sx={{ p: 1 }}>
            <Grid item xs={12} sm={6} md={8} lg={8}>
              <Paper elevation={4}>
                <Grid
                  item
                  xs={12}
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                  }}
                >
                  <Grid item xs={12} sm={3}>
                    <S36GaugeCard engTemp={enginerpm} ptoRpm={ptoRpmVal} />
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    sm={9}
                    sx={{ paddingLeft: { xs: 0, sm: "15px" } }}
                  >
                    <img
                      src={images[currentImageIndex]}
                      alt="boom pump"
                      style={{
                        width: "100%",
                        maxHeight: "670px",
                        display: "block",
                      }}
                    />
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={6} md={4} lg={4}>
              <Paper elevation={4} sx={{ height: 710 }}>
                <Tabs
                  style={{
                    "& .MuiTabs-indicator": {
                      color: `${selectedTheme.main}`,
                    },
                  }}
                  sx={{ width: "100%" }}
                  value={value}
                  onChange={handleChange}
                  textColor="#000"
                  indicatorColor="secondary"
                  aria-label="secondary tabs example"
                >
                  <Tab
                    sx={{
                      width: "33.3%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.3rem",
                      borderBottom: "1px solid #cccccc",
                    }}
                    value="engine"
                    label="Engine"
                  />
                  <Tab
                    sx={{
                      width: "33.3%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.3rem",
                      borderBottom: "1px solid #cccccc",
                    }}
                    value="boom"
                    label="Pump"
                  />
                  <Tab
                    sx={{
                      width: "33.3%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.3rem",
                      borderBottom: "1px solid #cccccc",
                    }}
                    value="map"
                    label="Location"
                  />
                </Tabs>
                {value !== "map" && (
                  <Grid sx={{ paddingLeft: 1, paddingRight: 1, mt: 1 }}>
                    <ToggleButtonGroup
                      sx={{
                        height: 45,

                        "& .Mui-selected ": {
                          backgroundColor: `${selectedTheme.main} !important`,
                          color: `white !important`,
                          fontFamily: "Times New Roman !important",
                          fontSize: "1.2rem !important",
                        },
                      }}
                      fullWidth
                      value={alignment}
                      exclusive
                      onChange={handleChangeAlignment}
                      aria-label="Platform"
                    >
                      <ToggleButton
                        fullWidth
                        value="total"
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.2rem",
                          letterSpacing: 1,
                        }}
                      >
                        Total
                      </ToggleButton>
                      <ToggleButton
                        fullWidth
                        value="year"
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.2rem",
                          letterSpacing: 1,
                        }}
                      >
                        Year
                      </ToggleButton>
                      <ToggleButton
                        fullWidth
                        value="month"
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.2rem",
                          letterSpacing: 1,
                        }}
                      >
                        Month
                      </ToggleButton>
                      <ToggleButton
                        fullWidth
                        value="today"
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.2rem",
                          letterSpacing: 1,
                        }}
                      >
                        Today
                      </ToggleButton>
                    </ToggleButtonGroup>
                  </Grid>
                )}
                {value === "engine" && (
                  <>
                    <TableContainer
                      component={Paper}
                      sx={{ padding: 1, maxHeight: 610 }}
                    >
                      {loading === true ? (
                        <CircularProgress
                          style={{
                            height: 100,
                            width: 100,
                            color: `${selectedTheme.main}`,
                            justifyContent: "center",
                          }}
                        />
                      ) : (
                        <Table>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                paddingLeft: "40px",
                                borderBottom: "1px solid #068052",
                                width: "50%",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <span>Ignition</span>
                              </div>
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                width: "50%",
                                borderBottom: "1px solid #068052",
                                padding: 0,
                              }}
                            >
                              {ignition === 1 ? (
                                <PowerSettingsNewIcon
                                  sx={{
                                    color: "#006852",

                                    "&.MuiSvgIcon-root": {
                                      width: "1.3em",
                                      height: "1.3em",
                                    },
                                  }}
                                />
                              ) : (
                                <PowerSettingsNewIcon
                                  sx={{
                                    color: "red",
                                    "&.MuiSvgIcon-root": {
                                      width: "1.3em",
                                      height: "1.3em",
                                    },
                                  }}
                                />
                              )}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                paddingLeft: "40px",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <span>Engine RPM</span>
                                <span
                                  style={{
                                    paddingLeft: "10px",
                                    alignItems: "center",
                                  }}
                                >
                                  <Icon
                                    onClick={(e) => {
                                      handleOpenMoadl("Engine RPM");
                                    }}
                                    icon="bi:info-circle-fill"
                                    style={{
                                      color: "#006852",
                                      cursor: "pointer",
                                    }}
                                  />
                                </span>
                              </div>
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                borderBottom: "1px solid #068052",
                                fontWeight: "bold",
                              }}
                            >
                              {enginerpm}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                paddingLeft: "40px",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <span>Eng.Oil Pressure</span>
                              </div>
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                fontWeight: "bold",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              {" "}
                              {engineOilpress}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                paddingLeft: "40px",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <span>Coolant Temp.</span>
                              </div>
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                fontWeight: "bold",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              {coolanttemp}
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                paddingLeft: "40px",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <span>Engine Run Hrs</span>
                                <span
                                  style={{
                                    paddingLeft: "10px",
                                    alignItems: "center",
                                  }}
                                >
                                  <Icon
                                    onClick={(e) => {
                                      handleOpenMoadl("Engine Run Hrs");
                                    }}
                                    icon="bi:info-circle-fill"
                                    style={{
                                      color: "#006852",
                                      cursor: "pointer",
                                    }}
                                  />
                                </span>
                              </div>
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                fontWeight: "bold",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              {alignment === "total"
                                ? enginerunhrs
                                : alignment === "year"
                                ? yearenginerunhrs
                                : alignment === "month"
                                ? monthenginerunhrs
                                : alignment === "today"
                                ? dayenginerunhrs
                                : ""}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                paddingLeft: "40px",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <span>Engine Idle Hrs</span>
                              </div>
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                fontWeight: "bold",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              {" "}
                              {alignment === "total"
                                ? engineIdlerunhrs
                                : alignment === "year"
                                ? yearEngineIdlerunhrs
                                : alignment === "month"
                                ? monthEngineIdlerunhrs
                                : alignment === "today"
                                ? dayEngineIdlerunhrs
                                : ""}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                paddingLeft: "40px",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <span>Fuel Consumption</span>
                                <span
                                  style={{
                                    paddingLeft: "10px",
                                    alignItems: "center",
                                  }}
                                >
                                  <Icon
                                    onClick={(e) => {
                                      handleOpenMoadl("Fuel Consumption");
                                    }}
                                    icon="bi:info-circle-fill"
                                    style={{
                                      color: "#006852",
                                      cursor: "pointer",
                                    }}
                                  />
                                </span>
                              </div>
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                fontWeight: "bold",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              {" "}
                              {alignment === "total"
                                ? totalfuelcons
                                : alignment === "year"
                                ? yearfuelcons
                                : alignment === "month"
                                ? monthfuelcons
                                : alignment === "today"
                                ? dayfuelcons
                                : ""}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                paddingLeft: "40px",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <span>Idle Fuel Consumption</span>
                                <span
                                  style={{
                                    paddingLeft: "10px",
                                    alignItems: "center",
                                  }}
                                >
                                  <Icon
                                    onClick={(e) => {
                                      handleOpenMoadl("Idle Fuel Consumption");
                                    }}
                                    icon="bi:info-circle-fill"
                                    style={{
                                      color: "#006852",
                                      cursor: "pointer",
                                    }}
                                  />
                                </span>
                              </div>
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                fontWeight: "bold",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              {alignment === "total"
                                ? totalIdlefuelcons
                                : alignment === "year"
                                ? yearIdlefuelcons
                                : alignment === "month"
                                ? monthIdlefuelcons
                                : alignment === "today"
                                ? dayIdlefuelcons
                                : ""}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                paddingLeft: "40px",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <span> Odo Meter</span>
                              </div>
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                fontWeight: "bold",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              {alignment === "total"
                                ? totalOdo
                                : alignment === "year"
                                ? yearOdo
                                : alignment === "month"
                                ? monthOdo
                                : alignment === "today"
                                ? dayOdo
                                : ""}
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                paddingLeft: "40px",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <span>Gear Position</span>
                              </div>
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                fontWeight: "bold",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              {" "}
                              {gear}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                paddingLeft: "40px",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <span>Battery Voltage</span>
                                {/* <span
                                style={{
                                  paddingLeft: "10px",
                                  alignItems: "center",
                                }}
                              >
                                <Icon
                                  onClick={(e) => {
                                    handleOpenMoadl("Coolant Temp");
                                  }}
                                  icon="bi:info-circle-fill"
                                  style={{ color: "#006852" }}
                                />
                              </span> */}
                              </div>
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                fontWeight: "bold",
                                borderBottom: "1px solid #068052",
                              }}
                            >
                              {batVoltVal}
                            </TableCell>
                          </TableRow>
                        </Table>
                      )}
                    </TableContainer>
                  </>
                )}{" "}
                {value === "boom" && (
                  <TableContainer
                    component={Paper}
                    sx={{ padding: 1, maxHeight: 610 }}
                  >
                    <Table>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>Filling Ratio</span>
                            <span style={{}}>
                              {/* <Icon
                              onClick={(e) => {
                                handleOpenMoadl("Filling Ratio");
                              }}
                              icon="bi:info-circle-fill"
                              style={{
                                color: "#006852",
                                cursor: "pointer",
                              }}
                            /> */}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          {fillingratio}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>No. of Strokes per min</span>
                            <span style={{}}>
                              <Icon
                                onClick={(e) => {
                                  handleOpenMoadl("No. of Strokes per min");
                                }}
                                icon="bi:info-circle-fill"
                                style={{
                                  color: "#006852",
                                  cursor: "pointer",
                                }}
                              />
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            borderBottom: "1px solid #068052",
                            width: "50%",
                            fontWeight: "bold",
                          }}
                        >
                          {totalStrokespermin}
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>Conc.Pumped/Hr.</span>
                            <span style={{}}></span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          {totalConcpumpedperHrs}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                            width: "50%",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>PTO RPM</span>
                            <span style={{}}>
                              <Icon
                                onClick={(e) => {
                                  handleOpenMoadl("PTO RPM");
                                }}
                                icon="bi:info-circle-fill"
                                style={{
                                  color: "#006852",
                                  cursor: "pointer",
                                }}
                              />
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            borderBottom: "1px solid #068052",
                            width: "50%",
                            fontWeight: "bold",
                          }}
                        >
                          {ptoRpmVal}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>Hydraulic Temp</span>
                            <span style={{}}>
                              <Icon
                                onClick={(e) => {
                                  handleOpenMoadl("Hydraulic Temp");
                                }}
                                icon="bi:info-circle-fill"
                                style={{
                                  color: "#006852",
                                  cursor: "pointer",
                                }}
                              />
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          {hydTempVal}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span> Hydraulic Press</span>
                            <span style={{}}>
                              <Icon
                                onClick={(e) => {
                                  handleOpenMoadl("Hydraulic Press");
                                }}
                                icon="bi:info-circle-fill"
                                style={{
                                  color: "#006852",
                                  cursor: "pointer",
                                }}
                              />
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          {hydPressVal}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span> PTO Run Hrs</span>
                            <span style={{}}>
                              <Icon
                                onClick={(e) => {
                                  handleOpenMoadl("PTO Run Hrs");
                                }}
                                icon="bi:info-circle-fill"
                                style={{
                                  color: "#006852",
                                  cursor: "pointer",
                                }}
                              />
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          {alignment === "total"
                            ? totalptoRunHrs
                            : alignment === "year"
                            ? yearptoRunHrs
                            : alignment === "month"
                            ? monthptoRunHrs
                            : alignment === "today"
                            ? dayptoRunHrs
                            : ""}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>Conc.Pump Hrs</span>
                            <span style={{}}>
                              <Icon
                                onClick={(e) => {
                                  handleOpenMoadl("Conc.Pump Hrs");
                                }}
                                icon="bi:info-circle-fill"
                                style={{
                                  color: "#006852",
                                  cursor: "pointer",
                                }}
                              />
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          {alignment === "total"
                            ? toatlConcpumpHrs
                            : alignment === "year"
                            ? yearConcpumpHrs
                            : alignment === "month"
                            ? monthConcpumpHrs
                            : alignment === "today"
                            ? dayConcpumpHrs
                            : ""}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>Water Pump Hours</span>
                            <span style={{}}>
                              <Icon
                                onClick={(e) => {
                                  handleOpenMoadl("Water Pump Hours");
                                }}
                                icon="bi:info-circle-fill"
                                style={{
                                  color: "#006852",
                                  cursor: "pointer",
                                }}
                              />
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          {" "}
                          {alignment === "total"
                            ? totalwaterpumpHrs
                            : alignment === "year"
                            ? yearwaterpumpHrs
                            : alignment === "month"
                            ? monthwaterpumpHrs
                            : alignment === "today"
                            ? daywaterpumpHrs
                            : ""}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>Cooler Hours</span>
                            <span style={{}}>
                              <Icon
                                onClick={(e) => {
                                  handleOpenMoadl("Cooler Hours");
                                }}
                                icon="bi:info-circle-fill"
                                style={{
                                  color: "#006852",
                                  cursor: "pointer",
                                }}
                              />
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          {" "}
                          {alignment === "total"
                            ? totalCoolerHrs
                            : alignment === "year"
                            ? yearCoolerHrs
                            : alignment === "month"
                            ? monthCoolerHrs
                            : alignment === "today"
                            ? dayCoolerHrs
                            : ""}
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>Boom Hours</span>
                            <span style={{}}>
                              <Icon
                                onClick={(e) => {
                                  handleOpenMoadl("Boom Hours");
                                }}
                                icon="bi:info-circle-fill"
                                style={{
                                  color: "#006852",
                                  cursor: "pointer",
                                }}
                              />
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          {alignment === "total"
                            ? totalboomhrs
                            : alignment === "year"
                            ? yearboomhrs
                            : alignment === "month"
                            ? monthboomhrs
                            : alignment === "today"
                            ? dayboomhrs
                            : ""}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>Outtrigger Hrs</span>
                            <span style={{}}>
                              <Icon
                                onClick={(e) => {
                                  handleOpenMoadl("Outtrigger Hrs");
                                }}
                                icon="bi:info-circle-fill"
                                style={{
                                  color: "#006852",
                                  cursor: "pointer",
                                }}
                              />
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          {" "}
                          {alignment === "total"
                            ? totalOuttrigger
                            : alignment === "year"
                            ? yearOuttrigger
                            : alignment === "month"
                            ? monthOuttrigger
                            : alignment === "today"
                            ? dayOuttrigger
                            : ""}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>Agitator Hrs</span>
                            <span style={{}}>
                              <Icon
                                onClick={(e) => {
                                  handleOpenMoadl("Agitator Hrs");
                                }}
                                icon="bi:info-circle-fill"
                                style={{
                                  color: "#006852",
                                  cursor: "pointer",
                                }}
                              />
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          {alignment === "total"
                            ? totalAgitator
                            : alignment === "year"
                            ? yearAgitator
                            : alignment === "month"
                            ? monthAgitator
                            : alignment === "today"
                            ? dayAgitator
                            : ""}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>Slewing Hrs</span>
                            <span style={{}}>
                              <Icon
                                onClick={(e) => {
                                  handleOpenMoadl("Slewing Hrs");
                                }}
                                icon="bi:info-circle-fill"
                                style={{
                                  color: "#006852",
                                  cursor: "pointer",
                                }}
                              />
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          {alignment === "total"
                            ? totalSlewinghrs
                            : alignment === "year"
                            ? yearSlewinghrs
                            : alignment === "month"
                            ? monthSlewinghrs
                            : alignment === "today"
                            ? daySlewinghrs
                            : ""}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>Conc.Pumped</span>
                            <span style={{}}>
                              <Icon
                                onClick={(e) => {
                                  handleOpenMoadl("Conc.Pumped");
                                }}
                                icon="bi:info-circle-fill"
                                style={{
                                  color: "#006852",
                                  cursor: "pointer",
                                }}
                              />
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            borderBottom: "1px solid #068052",
                            fontWeight: "bold",
                          }}
                        >
                          {alignment === "total"
                            ? toatlConcpumed
                            : alignment === "year"
                            ? yearConcpumed
                            : alignment === "month"
                            ? monthConcpumed
                            : alignment === "today"
                            ? dayConcpumed
                            : ""}
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            paddingLeft: "40px",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span> No.of Strokes</span>
                            <span style={{}}>
                              <Icon
                                onClick={(e) => {
                                  handleOpenMoadl("No.of Strokes");
                                }}
                                icon="bi:info-circle-fill"
                                style={{
                                  color: "#006852",
                                  cursor: "pointer",
                                }}
                              />
                            </span>
                          </div>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            borderBottom: "1px solid #068052",
                          }}
                        >
                          {alignment === "total"
                            ? totalStrokes
                            : alignment === "year"
                            ? yearStrokes
                            : alignment === "month"
                            ? monthStrokes
                            : alignment === "today"
                            ? dayStrokes
                            : ""}
                        </TableCell>
                      </TableRow>
                    </Table>
                  </TableContainer>
                )}
                {value === "map" && (
                  <Grid sx={{ paddingLeft: 1, paddingRight: 1, mt: 1 }}>
                    <DashboardMap height={660} border={10} />
                  </Grid>
                )}
              </Paper>
            </Grid>
          </Grid>
        </Grid>
        <Footer />
      </Grid>
    </React.Fragment>
  );
};

export default BoomPumpDash2;
