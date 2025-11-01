import React, { useEffect, useState } from "react";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import {
  Box,
  Grid,
  LinearProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  ToggleButton,
  ToggleButtonGroup,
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
import { lightGreen } from "@mui/material/colors";
import { useLocation } from "react-router-dom";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";
const BoompumpHours = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const who = useSelector((state) => state.defaultAsset.who);
  const make = useSelector((state) => state.defaultAsset.make);

  const selectedTheme = getStyle(make);

  const [toggleChart, setToggleChart] = useState(true);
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
  const [yearData, setYearData] = useState([]);
  const [monthData, setMonthData] = useState([]);
  const [dayData, setDayData] = useState([]);
  const [infoHeading, setInfoheading] = useState("");
  const [assetInfo, setAssetInfo] = useState([]);
  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);
  const [loading3, setLoading3] = useState(false);
  const [loading4, setLoading4] = useState(false);
  const [textinfostartDate, setTextInfoStartDate] = useState("");
  const [textinfoendDate, setTextInfoEndDate] = useState("");
  const [selectedRow, setSelectedRow] = useState("Power take-offs");
  const [webliveupdate, setWebliveUpdate] = useState("");

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const getMonthWiseData = (value, st_date, end_date) => {
    setInfoheading(value);
    setSelectedRow(value);
    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    setWebliveUpdate(item.upd_on);
    const machCode = item.mac_code.toUpperCase();
    const assignedCode = item.prod_code.toUpperCase();

    const params = {
      json_type: "daywise boom hour",
      prod: assignedCode,
      mac: machCode,
      st_date: st_date,
      end_date: end_date,
      boom_hrs_list: value,
    };
    console.log(params);
    setLoading3(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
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
        let date = [];
        let hrs = [];
        let data = JsonData.data.map((item) => ({
          val1: item.date,
          val2: item.hrs,
        }));
        setMonthData(data);

        for (let x in JsonData.data) {
          date.push(JsonData.data[x].date);
          hrs.push(JsonData.data[x].hrs);
        }
        setMonDataMon(date);
        setMonDataHrs(hrs);
        setLoading3(false);
      });
  };

  const getYearWiData = (value, st_date, end_date) => {
    setInfoheading(value);
    setSelectedRow(value);

    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    setWebliveUpdate(item.upd_on);
    const machCode = item.mac_code.toUpperCase();
    const assignedCode = item.prod_code.toUpperCase();
    const params = {
      json_type: "monthwise boom hour",
      prod: assignedCode,
      mac: machCode,
      st_date: st_date,
      end_date: end_date,
      boom_hrs_list: value,
    };
    console.log(params);
    setLoading4(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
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
        let date = [];
        let hrs = [];
        let data = JsonData.data.map((item) => ({
          val1: item.date,
          val2: item.hrs,
        }));
        setMonthData(data);

        for (let x in JsonData.data) {
          date.push(JsonData.data[x].date);
          hrs.push(JsonData.data[x].hrs);
        }
        setYearDataMon(date);
        setYearDataHrs(hrs);
        setLoading4(false);
      });
  };

  const handleDateChange = (newDate) => {
    setDate(newDate);

    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    setWebliveUpdate(item.upd_on);
    const machCode = item.mac_code.toUpperCase();
    const assignedCode = item.prod_code.toUpperCase();

    const fromDate = newDate.startOf("day");
    const toDate = newDate.endOf("day");

    const formattedFromDate = fromDate.format("YYYY-MM-DD");
    const formattedToDate = toDate.format("YYYY-MM-DD");

    console.log("Date range:", formattedFromDate, formattedToDate);

    const params = {
      json_type: "consolided boom hours",
      prod: assignedCode,
      mac: machCode,
      st_date: formattedFromDate,
      end_date: formattedToDate,
    };
    console.log(params);
    setLoading1(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
        JSON.stringify(params),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));

        if (JSON.parse(response.data).json_sts === "1") {
          let infoDetatils = JSON.parse(response.data).data.map((item) => ({
            pto_hr: item.pto_hr,
            cp_hr: item.cp_hr,
            boom_hr: item.boom_hr,
            slew_hr: item.slew_hr,
            outting_hr: item.outting_hr,
            wtr_pump_hr: item.wtr_pump_hr,
            agg_hr: item.agg_hr,
            cooler_hr: item.cooler_hr,
            eng_hr: item.eng_hr,
          }));
          setAssetInfo(infoDetatils);
          console.log(infoDetatils);
        } else {
          setAssetInfo("Error At Server");
        }
        setLoading1(false);
      });
  };

  const handleMonthChange = (newMonth) => {
    setMonth(newMonth);
    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    setWebliveUpdate(item.upd_on);
    const machCode = item.mac_code.toUpperCase();
    const assignedCode = item.prod_code.toUpperCase();

    const fromDate = newMonth.startOf("month");

    const currentDate = dayjs();

    const toDate = currentDate.isBefore(newMonth.endOf("month"))
      ? currentDate
      : newMonth.endOf("month");

    const formattedFromDate = fromDate.format("YYYY-MM-DD");
    const formattedToDate = toDate.format("YYYY-MM-DD");
    console.log("Month range:", formattedFromDate, formattedToDate);
    setTextInfoEndDate(formattedToDate);
    setTextInfoStartDate(formattedFromDate);
    const params = {
      json_type: "consolided boom hours",
      prod: assignedCode,
      mac: machCode,
      st_date: formattedFromDate,
      end_date: formattedToDate,
    };
    console.log(params);
    setLoading1(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
        JSON.stringify(params),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        if (JSON.parse(response.data).json_sts === "1") {
          let infoDetatils = JSON.parse(response.data).data.map((item) => ({
            pto_hr: item.pto_hr,
            cp_hr: item.cp_hr,
            boom_hr: item.boom_hr,
            slew_hr: item.slew_hr,
            outting_hr: item.outting_hr,
            wtr_pump_hr: item.wtr_pump_hr,
            agg_hr: item.agg_hr,
            cooler_hr: item.cooler_hr,
            eng_hr: item.eng_hr,
          }));
          setAssetInfo(infoDetatils);
          console.log(infoDetatils);
          getMonthWiseData(
            "Power take-offs",
            formattedFromDate,
            formattedToDate
          );
          console.log("Power take-offs", formattedFromDate, formattedToDate);
        } else {
          setAssetInfo("Error At Server");
        }
        setLoading1(false);
      });
  };

  const handleYearChange = (newYear) => {
    setYear(newYear);

    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    setWebliveUpdate(item.upd_on);
    const machCode = item.mac_code.toUpperCase();
    const assignedCode = item.prod_code.toUpperCase();

    const fromDate = newYear.startOf("year");
    const currentDate = dayjs();

    const toDate = currentDate.isBefore(newYear.endOf("year"))
      ? currentDate
      : newYear.endOf("year");

    const formattedFromDate = fromDate.format("YYYY-MM-DD");
    const formattedToDate = toDate.format("YYYY-MM-DD");
    setTextInfoEndDate(formattedToDate);
    setTextInfoStartDate(formattedFromDate);

    console.log("Year range:", formattedFromDate, formattedToDate);
    const params = {
      json_type: "consolided boom hours",
      prod: assignedCode,
      mac: machCode,
      st_date: formattedFromDate,
      end_date: formattedToDate,
    };
    console.log(params);
    setLoading1(true);
    axios
      .post(
        `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${assignedCode}_run_hrs`,
        JSON.stringify(params),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));

        if (JSON.parse(response.data).json_sts === "1") {
          let infoDetatils = JSON.parse(response.data).data.map((item) => ({
            pto_hr: item.pto_hr,
            cp_hr: item.cp_hr,
            boom_hr: item.boom_hr,
            slew_hr: item.slew_hr,
            outting_hr: item.outting_hr,
            wtr_pump_hr: item.wtr_pump_hr,
            agg_hr: item.agg_hr,
            cooler_hr: item.cooler_hr,
            eng_hr: item.eng_hr,
          }));
          setAssetInfo(infoDetatils);
          console.log(infoDetatils);
          getYearWiData("Power take-offs", formattedFromDate, formattedToDate);
        } else {
          setAssetInfo("Power take-offs");
        }
        setLoading1(false);
      });
  };

  useEffect(() => {
    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    setWebliveUpdate(item.upd_on);

    setMonDataHrs([]);
    setMonDataMon([]);
    setYearDataHrs([]);
    setYearDataMon([]);

    if (toggleMY === "date") {
      handleDateChange(date);
      setDate(dayjs());
      setSelectedRow("");
      setInfoheading("");
    } else if (toggleMY === "month") {
      handleMonthChange(month);
      setMonth(dayjs());
    } else if (toggleMY === "year") {
      handleYearChange(year);
      setYear(dayjs());
    }
  }, [toggleMY, assignedCode, item]);

  useEffect(() => {
    if (item) {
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
    }
  }, [item]);
  const ProgressBars = ({ data }) => (
    <React.Fragment>
      {data.map(({ value, label }, index) => (
        <Box
          key={index}
          sx={{
            display: "flex",
            alignItems: "center",
            mt: index === 0 ? 0 : 3,
          }}
        >
          <Box sx={{ width: "80%", mr: 1, ml: 2 }}>
            <LinearProgress
              sx={{
                height: 20,

                "& .MuiLinearProgress-barColorPrimary": {
                  backgroundColor: `${selectedTheme.main}`,
                },
                "&.MuiLinearProgress-root": {
                  backgroundColor: `${selectedTheme.light}`,
                },
              }}
              variant="determinate"
              value={(value / 24) * 100}
            />
          </Box>
          <Box
            sx={{
              minWidth: 35,
              fontFamily: "Times New Roman",
              fontSize: "1.5rem",
              paddingLeft: 10,
            }}
          >
            {value} Hrs
          </Box>
          <Box
            sx={{
              minWidth: 35,
              pl: 5,
              fontFamily: "Times New Roman",
              fontSize: "1.2rem",
            }}
          >
            {label}
          </Box>
        </Box>
      ))}
    </React.Fragment>
  );

  return (
    <React.Fragment>
      <Grid>
        {(who === "customer" || who === "Customer") && (
          <Customer_NavBar notification={true} item={item} whoNav={who} />
        )}
        {(who === "Oem" || who === "OEM" || who === "oem") && <Oem_Navbar />}

        <Grid item xs={12} md={12} lg={12} sx={{ pl: 1, pr: 1 }}>
          <AssetInfo
            webliveupdate={webliveupdate}
            itemDetils={item}
            navList={"Hours"}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ pl: 1, pr: 1, pt: 2 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={4} sx={{ padding: 1 }}>
            <Typography
              sx={{
                textAlign: "center",
                fontFamily: "Times New Roman",
                fontSize: "1.6rem",
                letterSpacing: 1,
              }}
            >
              Hours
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
              <TableContainer>
                <Table>
                  <TableBody>
                    {assetInfo &&
                      assetInfo.map((item, index) => (
                        <React.Fragment>
                          <TableRow
                            onClick={() => {
                              toggleMY === "month"
                                ? getMonthWiseData(
                                    "Engine Run Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  )
                                : getYearWiData(
                                    "Engine Run Hours",
                                    textinfostartDate,
                                    textinfoendDate,
                                    index
                                  );
                              // getTodayData("Engine Run Hours ");
                            }}
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                selectedRow === "Engine Run Hours"
                                  ? `${selectedTheme.light} !important`
                                  : "inherit",
                              "&:hover": {
                                backgroundColor: `${selectedTheme.light} !important`,
                              },
                            }}
                          >
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              Engine Run Hours
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.5rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              {item.eng_hr}
                            </TableCell>
                          </TableRow>
                          <TableRow
                            onClick={() => {
                              toggleMY === "month"
                                ? getMonthWiseData(
                                    "Power take-offs",
                                    textinfostartDate,
                                    textinfoendDate,
                                    index
                                  )
                                : getYearWiData(
                                    "Power take-offs ",
                                    textinfostartDate,
                                    textinfoendDate,
                                    index
                                  );
                            }}
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                selectedRow === "Power take-offs"
                                  ? `${selectedTheme.light} !important`
                                  : "inherit",
                              "&:hover": {
                                backgroundColor: `${selectedTheme.light} !important`,
                              },
                            }}
                          >
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              PTO Hours
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.5rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              {item.pto_hr}
                            </TableCell>
                          </TableRow>
                          <TableRow
                            onClick={() => {
                              toggleMY === "month"
                                ? getMonthWiseData(
                                    "Concrete Pump Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  )
                                : getYearWiData(
                                    "Concrete Pump Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  );
                            }}
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                selectedRow === "Concrete Pump Hours"
                                  ? `${selectedTheme.light} !important`
                                  : "inherit",
                              "&:hover": {
                                backgroundColor: `${selectedTheme.light} !important`,
                              },
                            }}
                          >
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              Concrete Pump Hours
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.5rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              {item.cp_hr}
                            </TableCell>
                          </TableRow>
                          <TableRow
                            onClick={() => {
                              toggleMY === "month"
                                ? getMonthWiseData(
                                    "Boom Operating Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  )
                                : getYearWiData(
                                    "Boom Operating Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  );
                            }}
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                selectedRow === "Boom Operating Hours"
                                  ? `${selectedTheme.light} !important`
                                  : "inherit",
                              "&:hover": {
                                backgroundColor: `${selectedTheme.light} !important`,
                              },
                            }}
                          >
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              Boom Operating Hours
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.5rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              {item.boom_hr}
                            </TableCell>
                          </TableRow>
                          <TableRow
                            onClick={() => {
                              toggleMY === "month"
                                ? getMonthWiseData(
                                    "Slewing Operating Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  )
                                : getYearWiData(
                                    "Slewing Operating Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  );
                            }}
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                selectedRow === "Slewing Operating Hours"
                                  ? `${selectedTheme.light} !important`
                                  : "inherit",
                              "&:hover": {
                                backgroundColor: `${selectedTheme.light} !important`,
                              },
                            }}
                          >
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              Slewing Operating Hours
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.5rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              {item.slew_hr}
                            </TableCell>
                          </TableRow>
                          <TableRow
                            onClick={() => {
                              toggleMY === "month"
                                ? getMonthWiseData(
                                    "OutTrigger Operating Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  )
                                : getYearWiData(
                                    "OutTrigger Operating Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  );
                            }}
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                selectedRow === "OutTrigger Operating Hours"
                                  ? `${selectedTheme.light} !important`
                                  : "inherit",
                              "&:hover": {
                                backgroundColor: `${selectedTheme.light} !important`,
                              },
                            }}
                          >
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              OutTrigger Operating Hours
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.5rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              {item.outting_hr}
                            </TableCell>
                          </TableRow>
                          <TableRow
                            onClick={() => {
                              toggleMY === "month"
                                ? getMonthWiseData(
                                    "Water Pump Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  )
                                : getYearWiData(
                                    "Water Pump Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  );
                            }}
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                selectedRow === "Water Pump Hours"
                                  ? `${selectedTheme.light} !important`
                                  : "inherit",
                              "&:hover": {
                                backgroundColor: `${selectedTheme.light} !important`,
                              },
                            }}
                          >
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              Water Pump Hours
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.5rem",
                                lineHeight: 1,

                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              {item.wtr_pump_hr}
                            </TableCell>
                          </TableRow>
                          <TableRow
                            onClick={() => {
                              toggleMY === "month"
                                ? getMonthWiseData(
                                    "Aggitator Run Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  )
                                : getYearWiData(
                                    "Aggitator Run Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  );
                            }}
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                selectedRow === "Aggitator Run Hours"
                                  ? `${selectedTheme.light} !important`
                                  : "inherit",
                              "&:hover": {
                                backgroundColor: `${selectedTheme.light} !important`,
                              },
                            }}
                          >
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              Aggitator Run Hours
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.5rem",

                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              {item.agg_hr}
                            </TableCell>
                          </TableRow>
                          <TableRow
                            onClick={() => {
                              toggleMY === "month"
                                ? getMonthWiseData(
                                    "Cooler Run Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  )
                                : getYearWiData(
                                    "Cooler Run Hours",
                                    textinfostartDate,
                                    textinfoendDate
                                  );
                            }}
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                selectedRow === "Cooler Run Hours"
                                  ? `${selectedTheme.light} !important`
                                  : "inherit",
                              "&:hover": {
                                backgroundColor: `${selectedTheme.light} !important`,
                              },
                            }}
                          >
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              Cooler Run Hours
                            </TableCell>
                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.5rem",
                                lineHeight: 1,
                                borderBottom: `2px solid ${selectedTheme.main}`,
                              }}
                            >
                              {item.cooler_hr}
                            </TableCell>
                          </TableRow>
                        </React.Fragment>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={9}>
          <Paper elevation={4}>
            <Grid
              xs={12}
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-evenly",
                alignItems: "center",
                alignContent: "center",
                gap: 2,
              }}
            >
              <Grid item sx={{ width: "65%" }}>
                <Typography
                  sx={{
                    textAlign: "left",
                    fontFamily: "Times New Roman",
                    fontSize: "1.6rem",
                    letterSpacing: 1,
                    pl: 5,
                  }}
                >
                  {infoHeading}
                </Typography>
              </Grid>

              <Grid
                item
                sx={{
                  width: "15%",
                  alignContent: "center",
                  alignItems: "center",
                  pl: 3,
                }}
              >
                {" "}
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

              <Grid item sx={{ width: "20%", pl: 10 }}>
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
                      views={["day", "month", "year"]}
                      value={date}
                      onChange={handleDateChange}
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
                      views={["month", "year"]}
                      value={month}
                      onYearChange={handleMonthChange}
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
                      onChange={handleYearChange}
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
                  <ProgressBars
                    data={[
                      { value: assetInfo[0].eng_hr },
                      { value: assetInfo[0].pto_hr },
                      { value: assetInfo[0].cp_hr },
                      { value: assetInfo[0].boom_hr },
                      { value: assetInfo[0].slew_hr },
                      {
                        value: assetInfo[0].outting_hr,
                      },
                      { value: assetInfo[0].wtr_pump_hr },
                      { value: assetInfo[0].agg_hr },
                      { value: assetInfo[0].cooler_hr },
                    ]}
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
                    xAxis={monDataMon}
                    yAxis={monDataHrs}
                    nameX="Date"
                    nameY="Hours"
                    interval={0}
                    rotate={30}
                    width="100%"
                    height="520"
                    yr={`${dayjs(month).format("MMMM  YYYY")}`}
                    Ygap={80}
                    Xgap={60}
                  />
                )}
              </React.Fragment>
            )}
            {toggleMY === "year" && (
              <React.Fragment>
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
                  <BarChartBoom
                    xAxis={yearDataMon}
                    yAxis={yearDataHrs}
                    nameX="Month"
                    nameY="Hours"
                    interval={0}
                    rotate={0}
                    width="100%"
                    height="520"
                    yr={year ? dayjs(year).format("YYYY") : ""}
                    Ygap={70}
                    Xgap={50}
                  />
                )}
              </React.Fragment>
            )}
          </Paper>
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

export default BoompumpHours;
