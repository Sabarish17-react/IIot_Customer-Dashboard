import React, { useEffect, useState } from "react";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
import { useDispatch, useSelector } from "react-redux";
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  Paper,
  Radio,
  RadioGroup,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import AssetInfo from "../../../../Components/Customer/AssetInfo";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import BarChartBoom from "../../../../Chart/BarChartBoom";
import BoomFuelChart from "../../../../Chart/BoomFuelChart";
import dayjs from "dayjs";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import axios from "axios";
import BoomFuelChartMonth from "../../../../Chart/BoomFuelChartMonth";
import { setLineJoin } from "pdf-lib";
import CircularProgress from "@mui/material/CircularProgress";
import { useLocation } from "react-router-dom";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";

const machineColumns = [
  { label: "  " },
  { label: "Kms Run" },
  { label: "Eng.Run Hrs" },
  { label: "Fuel Burnt (L)" },
  { label: "Cost/Km" },
  { label: "Fuel Burnt/Hr" },
  { label: "Tot. Amt Spent" },
];

const driveColumns = [
  { label: "  " },
  { label: "Kms Run" },
  { label: "Eng.Run Hrs" },
  { label: "Fuel Burnt (L)" },
  { label: "Cost/Km" },
  { label: "Fuel Burnt/Hr" },
  { label: "Tot. Amt Spent" },
];

const pumpColumns = [
  { label: "  " },
  { label: "Cum Pumped" },
  { label: "Eng.Run Hrs" },
  { label: "Fuel Burnt (L)" },
  { label: "Cost/Cum" },
  { label: "Fuel Burnt/Cum" },
  { label: "Tot. Amt Spent" },
];

const BoompumpFuel = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);

  const make = useSelector((state) => state.defaultAsset.make);
  const who = useSelector((state) => state.defaultAsset.who);
  const selectedTheme = getStyle(make);

  const [mode, setMode] = useState("machine mode");
  const [timeFrame, setTimeFrame] = useState("week");
  const [year, setYear] = useState(dayjs());
  const [month, setMonth] = useState(dayjs());
  const [overallDetais, setOverallDetails] = useState([]);
  const [labelgraphclick, setLabelGraphClick] = useState("Kms Run");
  const [kmsrungraphweek, setKmsrunGraphWeek] = useState({
    xaxis: [],
    yaxis: [],
  });
  const [engrunhrsgraphweek, setEngRunHrsGraphWeek] = useState({
    xaxis: [],
    yaxis: [],
  });
  const [fuelburntgraphweek, setFuelBruntGraphWeek] = useState({
    xaxis: [],
    yaxis: [],
  });
  const [costperkmgraphweek, setCostperKmGraphWeek] = useState({
    xaxis: [],
    yaxis: [],
  });
  const [fuelburntperhrgraphweek, setFuelBruntperHrGraphWeek] = useState({
    xaxis: [],
    yaxis: [],
  });
  const [totalgraphweek, setTotalGraphWeek] = useState({
    xaxis: [],
    yaxis: [],
  });
  const [kmsrungraphmonth, setKmsrunGraphMonth] = useState({
    xaxis: [],
    yaxis: [],
  });
  const [engrunhrsgraphmonth, setEngRunHrsGraphMonth] = useState({
    xaxis: [],
    yaxis: [],
  });
  const [costperkmgraphmonth, setCostperKmGraphMonth] = useState({
    xaxis: [],
    yaxis: [],
  });
  const [fuelburntperhrgraphmonth, setFuelBruntperHrGraphMonth] = useState({
    xaxis: [],
    yaxis: [],
  });
  const [fuelburntgraphmonth, setFuelBruntGraphMonth] = useState({
    xaxis: [],
    yaxis: [],
  });
  const [totalgraphmonth, setTotalGraphMonth] = useState({
    xaxis: [],
    yaxis: [],
  });

  const [kmsruntablemonth, setKmsrunTableMonth] = useState([]);
  const [engrunhrstablemonth, setEngRunHrsTableMonth] = useState([]);
  const [fuelburnttablemonth, setFuelBruntTableMonth] = useState([]);
  const [costperkmtablemonth, setCostperKmTableMonth] = useState([]);
  const [fuelburntperhtablemonth, setFuelBruntperHrTableMonth] = useState([]);
  const [totaltablemonth, setTotalTableMonth] = useState([]);
  const [loading, setLoading] = useState(false);
  const [webliveupdate, setWebliveUpdate] = useState("");

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const handleTimeFrameChange = (event, newTimeFrame, year) => {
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
    if (newTimeFrame !== null) {
      setTimeFrame(newTimeFrame);

      if (newTimeFrame === "year") {
        const payload = {
          json_type: mode,
          prod_code: assignedCode,
          mac_code: machCode,
          year: dayjs(year).format("YYYY"),
        };
        console.log(payload);
        axios
          .post(
            "https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/BCS__Fuel__Monthwise",
            JSON.stringify(payload),
            {
              headers: { "Content-Type": "application/x-www-form-urlencoded" },
            }
          )
          .then((response) => {
            console.log(response.data);

            if (JSON.parse(response.data).json_sts === "1") {
              let weekodoDetails = JSON.parse(response.data).data.map(
                (item) => ({
                  xaxis: item.d,
                  yaxis: item.eodo,
                })
              );
              setKmsrunGraphWeek(weekodoDetails);
              let weekengDetails = JSON.parse(response.data).data.map(
                (item) => ({
                  xaxis: item.d,
                  yaxis: item.eng,
                })
              );
              setEngRunHrsGraphWeek(weekengDetails);

              let weekfuelDetails = JSON.parse(response.data).data.map(
                (item) => ({
                  xaxis: item.d,
                  yaxis: item.fcons,
                })
              );
              setFuelBruntGraphWeek(weekfuelDetails);

              let weekcostDetails = JSON.parse(response.data).data.map(
                (item) => ({
                  xaxis: item.d,
                  yaxis: item.cost,
                })
              );
              setCostperKmGraphWeek(weekcostDetails);

              let weekfuelperkmDetails = JSON.parse(response.data).data.map(
                (item) => ({
                  xaxis: item.d,
                  yaxis: item.burnt,
                })
              );
              setFuelBruntperHrGraphWeek(weekfuelperkmDetails);

              let weekAmoumt = JSON.parse(response.data).data.map((item) => ({
                xaxis: item.d,
                yaxis: item.tot,
              }));
              setTotalGraphWeek(weekAmoumt);
            }
          });
      }
    }
  };

  const handleLabelClick = (label) => {
    // alert(label);
    setLabelGraphClick(label);
  };

  const modeDetails = () => {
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
    const payload = {
      json_type: mode,
      prod_code: assignedCode,
      mac_code: machCode,
    };
    console.log(payload);
    setLoading(true);
    axios
      .post(
        "https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/BCS__Fuel__Cons",
        JSON.stringify(payload),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);

        if (JSON.parse(response.data).json_sts === "1") {
          let details = JSON.parse(response.data).data.map((item) => ({
            name: item.name,
            kmsrun: item.eodo,
            engrunhrs: item.eng,
            fuelburnt: item.fcons,
            costperkm: item.cost,
            fuelburntperkm: item.burnt,
            total: item.tot,
          }));
          setOverallDetails(details);

          let weekodoDetails = JSON.parse(response.data).data1.map((item) => ({
            xaxis: item.d,
            yaxis: item.eodo,
          }));
          setKmsrunGraphWeek(weekodoDetails);
          let weekengDetails = JSON.parse(response.data).data1.map((item) => ({
            xaxis: item.d,
            yaxis: item.eng,
          }));
          setEngRunHrsGraphWeek(weekengDetails);

          let weekfuelDetails = JSON.parse(response.data).data1.map((item) => ({
            xaxis: item.d,
            yaxis: item.fcons,
          }));
          setFuelBruntGraphWeek(weekfuelDetails);

          let weekcostDetails = JSON.parse(response.data).data1.map((item) => ({
            xaxis: item.d,
            yaxis: item.cost,
          }));
          setCostperKmGraphWeek(weekcostDetails);

          let weekfuelperkmDetails = JSON.parse(response.data).data1.map(
            (item) => ({
              xaxis: item.d,
              yaxis: item.burnt,
            })
          );
          setFuelBruntperHrGraphWeek(weekfuelperkmDetails);

          let weekAmoumt = JSON.parse(response.data).data1.map((item) => ({
            xaxis: item.d,
            yaxis: item.tot,
          }));
          setTotalGraphWeek(weekAmoumt);
          setLoading(false);
        } else {
          setOverallDetails([]);
          alert(JSON.parse(response.data).error_msg);
        }
      });
  };

  const renderChart = () => {
    if (timeFrame === "week") {
      switch (labelgraphclick) {
        case "Kms Run":
          return renderBoomFuelChart(kmsrungraphweek, "Kms Run");
        case "Eng.Run Hrs":
          return renderBoomFuelChart(engrunhrsgraphweek, "Eng.Run Hrs");
        case "Fuel Burnt (L)":
          return renderBoomFuelChart(fuelburntgraphweek, "Fuel Burnt (L)");
        case "Cost/Km":
          return renderBoomFuelChart(costperkmgraphweek, "Cost/Km");
        case "Fuel Burnt/Hr":
          return renderBoomFuelChart(fuelburntperhrgraphweek, "Fuel Burnt/Hr");
        case "Tot. Amt Spent":
          return renderBoomFuelChart(totalgraphweek, "Tot. Amt Spent");
        case "Cum Pumped":
          return renderBoomFuelChart(kmsrungraphweek, "Cum Pumped");
        case "Cost/Cum":
          return renderBoomFuelChart(costperkmgraphweek, "Cost/Cum");
        case "Fuel Burnt/Cum":
          return renderBoomFuelChart(fuelburntperhrgraphweek, "Fuel Burnt/Cum");
        default:
          return null;
      }
    } else if (timeFrame === "year") {
      switch (labelgraphclick) {
        case "Kms Run":
          return renderBoomFuelChart(kmsrungraphweek, "Kms Run");
        case "Eng.Run Hrs":
          return renderBoomFuelChart(engrunhrsgraphweek, "Eng.Run Hrs");
        case "Fuel Burnt (L)":
          return renderBoomFuelChart(fuelburntgraphweek, "Fuel Burnt (L)");
        case "Cost/Km":
          return renderBoomFuelChart(costperkmgraphweek, "Cost/Km");
        case "Fuel Burnt/Hr":
          return renderBoomFuelChart(fuelburntperhrgraphweek, "Fuel Burnt/Hr");
        case "Tot. Amt Spent":
          return renderBoomFuelChart(totalgraphweek, "Tot. Amt Spent");
        case "Cum Pumped":
          return renderBoomFuelChart(kmsrungraphweek, "Cum Pumped");
        case "Cost/Cum":
          return renderBoomFuelChart(costperkmgraphweek, "Cost/Cum");
        case "Fuel Burnt/Cum":
          return renderBoomFuelChart(fuelburntperhrgraphweek, "Fuel Burnt/Cum");

        default:
          return null;
      }
    }
  };

  const renderBoomFuelChart = (data, yName) => {
    return (
      data.length > 0 && (
        <BoomFuelChart
          xAxis={data.map((item) => item.xaxis)}
          yAxis={data.map((item) => item.yaxis)}
          Yname={yName}
          Xname={timeFrame === "week" ? "Week" : "Year"}
          mode={mode}
        />
      )
    );
  };

  const monthWiseData = (month) => {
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
    const payload = {
      json_type: mode,
      prod_code: assignedCode,
      mac_code: machCode,
      year: dayjs(month).format("YYYY-MM"),
    };
    console.log(payload);
    axios
      .post(
        "https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/BCS__Fuel__Daywise",
        JSON.stringify(payload),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);

        if (JSON.parse(response.data).json_sts === "1") {
          let weekodoDetails = JSON.parse(response.data).data.map((item) => ({
            xaxis: item.d,
            yaxis: item.eodo,
          }));
          setKmsrunGraphMonth(weekodoDetails);
          setKmsrunTableMonth(weekodoDetails);
          let weekengDetails = JSON.parse(response.data).data.map((item) => ({
            xaxis: item.d,
            yaxis: item.eng,
          }));
          setEngRunHrsGraphMonth(weekengDetails);
          setEngRunHrsTableMonth(weekengDetails);

          let weekfuelDetails = JSON.parse(response.data).data.map((item) => ({
            xaxis: item.d,
            yaxis: item.fcons,
          }));
          setFuelBruntGraphMonth(weekfuelDetails);
          setFuelBruntTableMonth(weekfuelDetails);

          let weekcostDetails = JSON.parse(response.data).data.map((item) => ({
            xaxis: item.d,
            yaxis: item.cost,
          }));
          setCostperKmGraphMonth(weekcostDetails);
          setCostperKmTableMonth(weekcostDetails);

          let weekfuelperkmDetails = JSON.parse(response.data).data.map(
            (item) => ({
              xaxis: item.d,
              yaxis: item.burnt,
            })
          );
          setFuelBruntperHrGraphMonth(weekfuelperkmDetails);
          setFuelBruntperHrTableMonth(weekfuelperkmDetails);

          let weekAmoumt = JSON.parse(response.data).data.map((item) => ({
            xaxis: item.d,
            yaxis: item.tot,
          }));
          setTotalGraphMonth(weekAmoumt);
          setTotalTableMonth(weekAmoumt);
        }
      });
  };
  const renderChartMonth = () => {
    switch (labelgraphclick) {
      case "Kms Run":
        return renderBoomFuelChartMonth(kmsrungraphmonth, "Kms Run");
      case "Eng.Run Hrs":
        return renderBoomFuelChartMonth(engrunhrsgraphmonth, "Eng.Run Hrs");
      case "Fuel Burnt (L)":
        return renderBoomFuelChartMonth(fuelburntgraphmonth, "Fuel Burnt (L)");
      case "Cost/Km":
        return renderBoomFuelChartMonth(costperkmgraphmonth, "Cost/Km");
      case "Fuel Burnt/Hr":
        return renderBoomFuelChartMonth(
          fuelburntperhrgraphmonth,
          "Fuel Burnt/Hr"
        );
      case "Tot. Amt Spent":
        return renderBoomFuelChartMonth(totalgraphmonth, "Tot. Amt Spent");
      case "Cum Pumped":
        return renderBoomFuelChartMonth(kmsrungraphmonth, "Cum Pumped");
      case "Cost/Cum":
        return renderBoomFuelChartMonth(costperkmtablemonth, "Cost/Cum");
      case "Fuel Burnt/Cum":
        return renderBoomFuelChartMonth(
          fuelburntperhrgraphmonth,
          "Fuel Burnt/Cum"
        );
      default:
        return null;
    }
  };

  const renderBoomFuelChartMonth = (data, yName) => {
    return (
      data.length > 0 && (
        <BoomFuelChartMonth
          xAxis={data.map((item) => item.xaxis)}
          yAxis={data.map((item) => item.yaxis)}
          Yname={yName}
          Xname="Month"
        />
      )
    );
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

    setTimeFrame("week");
    modeDetails(); // Call modeDetails initially
    monthWiseData(dayjs()); // Call monthWiseData initially
  }, [mode, item, assignedCode]); // Add productCode, mode, and year as dependencies

  useEffect(() => {
    dispatch(
      setDefaultData({
        who: who,
        assignedCode: item.prod_code.toUpperCase(),
        make: item.mac_make,
      })
    );
    setWebliveUpdate(item.upd_on);
    if (timeFrame === "week") {
      modeDetails();
    } else if (timeFrame === "year") {
      setYear(dayjs());
      handleTimeFrameChange(null, "year", dayjs());
    }
  }, [timeFrame, assignedCode]); // Add timeFrame as a dependency to trigger the effect when it changes

  const renderTableData = (data) => {
    return data.map((item, index) => (
      <TableRow key={index}>
        <TableCell
          align="center"
          sx={{
            fontFamily: "Times New Roman",
            fontSize: "1.2rem",
            borderBottom: `1px solid ${selectedTheme.main}`,
          }}
        >
          {item.xaxis}
        </TableCell>
        <TableCell
          align="right"
          sx={{
            fontFamily: "Times New Roman",
            fontSize: "1.2rem",
            borderBottom: `1px solid ${selectedTheme.main}`,
          }}
        >
          {item.yaxis}
        </TableCell>
      </TableRow>
    ));
  };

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

  return (
    <React.Fragment>
      <Grid>
        {(who === "customer" || who === "Customer") && (
          <Customer_NavBar notification={true} item={item} whoNav={who} />
        )}
        {(who === "Oem" || who === "OEM" || who === "oem") && <Oem_Navbar />}
      </Grid>

      <Grid item container>
        <Grid
          item
          xs={12}
          md={12}
          lg={12}
          sx={{ paddingLeft: "1.3rem", paddingRight: "1.3rem" }}
        >
          <AssetInfo
            webliveupdate={webliveupdate}
            itemDetils={item}
            navList={"Fuel"}
          />
        </Grid>
        <Grid item container>
          <Grid
            item
            xs={12}
            md={12}
            lg={12}
            sx={{
              paddingLeft: "1.3rem",
              paddingRight: "1.3rem",
              marginTop: "1rem",
            }}
          >
            <Paper
              style={{
                backgroundColor: "#006852",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontFamily: "Times New Roman",
                fontSize: "1.5rem",
                textAlign: "center",
                color: "#fff",
                height: 45,
                letterSpacing: 1.2,
                textTransform: "capitalize",
              }}
            >
              Fuel Analytics -{" "}
              {mode === "machine mode"
                ? "Truck"
                : mode === "drive mode"
                ? "Drive Mode"
                : mode === "pump mode"
                ? "Pump Mode"
                : ""}
            </Paper>
          </Grid>
        </Grid>

        <Grid
          container
          item
          xs={12}
          sx={{
            paddingLeft: "1.3rem",
            paddingRight: "1.3rem",
            mt: 2,
          }}
        >
          <Paper
            elevation={4}
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
            }}
          >
            <Grid
              item
              container
              xs={12}
              md={7}
              lg={7}
              sx={{ textAlign: "left", paddingLeft: 10 }}
            >
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                sx={{
                  "& .MuiTypography-root": {
                    fontSize: "1.3rem",
                  },
                }}
                value={mode}
                onChange={(e) => setMode(e.target.value)}
              >
                <FormControlLabel
                  value="machine mode"
                  control={<Radio />}
                  label="Truck"
                />
                <FormControlLabel
                  value="drive mode"
                  control={<Radio />}
                  label="Drive Mode"
                />
                <FormControlLabel
                  value="pump mode"
                  control={<Radio />}
                  label="Pump Mode"
                />
              </RadioGroup>
            </Grid>
            <Grid
              item
              xs={12}
              md={4}
              lg={4}
              sx={{ textAlign: "right", paddingRight: "5rem" }}
            >
              <ToggleButtonGroup
                fullWidth
                sx={{
                  width: "60%",
                  height: 60,
                  pt: 1,
                  pb: 1,
                  "& .Mui-selected ": {
                    backgroundColor: `${selectedTheme.main} !important`,
                    color: `white !important`,
                    fontFamily: "Times New Roman !important",
                    fontSize: "1.2rem !important",
                  },
                }}
                value={timeFrame}
                exclusive
                onChange={handleTimeFrameChange}
              >
                <ToggleButton
                  value="week"
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.2rem",
                    letterSpacing: 1,
                  }}
                >
                  Week
                </ToggleButton>
                <ToggleButton
                  value="year"
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.2rem",
                    letterSpacing: 1,
                  }}
                >
                  Year
                </ToggleButton>
              </ToggleButtonGroup>
            </Grid>
            <Grid
              item
              xs={12}
              md={1}
              lg={1}
              sx={{ textAlign: "right", paddingRight: "5rem" }}
            >
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  slotProps={{
                    textField: {
                      variant: "standard",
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
                  value={year}
                  onChange={(date) => {
                    setYear(date);
                    if (timeFrame === "year") {
                      handleTimeFrameChange(null, "year", date);
                    }
                  }}
                  views={["year"]}
                  format="YYYY"
                  disabled={timeFrame === "week"}
                />
              </LocalizationProvider>
            </Grid>
          </Paper>
        </Grid>

        {/* <Grid
          item
          container
          justifyContent="center"
          xs={12}
          md={12}
          lg={12}
          sx={{
            paddingLeft: "1.3rem",
            paddingRight: "1.3rem",
            mt: 2,
          }}
        >
          <Grid itemxs={12} md={12} lg={12}>
            <Paper
              sx={{
                backgroundColor: "#006852",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: 45,
              }}
            >
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "Times New Roman",
                  fontSize: "1.5rem",
                  textTransform: "capitalize",
                  letterSpacing: 1,
                  color: "#fff",
                }}
              >
                {mode} - {labelgraphclick}
              </Typography>
            </Paper>
          </Grid>
        </Grid> */}

        <Grid
          container
          justifyContent="center"
          spacing={2}
          sx={{
            paddingLeft: "1.3rem",
            paddingRight: "1.3rem",
            paddingTop: "1rem",
          }}
        >
          <React.Fragment>
            <Grid item xs={12} md={6} lg={6}>
              <Paper elevation={4}>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        {mode === "machine mode" ? (
                          <>
                            {" "}
                            {machineColumns.map((item, id) => (
                              <TableCell
                                onClick={(e) => {
                                  handleLabelClick(item.label);
                                }}
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  color: "#000",
                                  borderBottom: `2px  solid ${selectedTheme.main}`,
                                  cursor: "pointer",
                                  ":hover": {
                                    backgroundColor: "#006852",
                                  },
                                }}
                              >
                                {item.label}
                              </TableCell>
                            ))}
                          </>
                        ) : mode === "drive mode" ? (
                          <>
                            {driveColumns.map((item, id) => (
                              <TableCell
                                onClick={(e) => {
                                  handleLabelClick(item.label);
                                }}
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",

                                  color: "#000",
                                  cursor: "pointer",
                                  ":hover": {
                                    backgroundColor: "#006852",
                                  },
                                  borderBottom: `2px  solid ${selectedTheme.main}`,
                                }}
                              >
                                {item.label}
                              </TableCell>
                            ))}
                          </>
                        ) : mode === "pump mode" ? (
                          <>
                            {" "}
                            {pumpColumns.map((item, id) => (
                              <TableCell
                                onClick={(e) => {
                                  handleLabelClick(item.label);
                                }}
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  color: "#000",
                                  cursor: "pointer",
                                  ":hover": {
                                    backgroundColor: "#006852",
                                  },
                                  borderBottom: `2px  solid ${selectedTheme.main}`,
                                }}
                              >
                                {item.label}
                              </TableCell>
                            ))}
                          </>
                        ) : (
                          ""
                        )}
                      </TableRow>
                    </TableHead>
                    {loading === true ? (
                      <TableBody>
                        <TableRow>
                          <TableCell align="center" colSpan={6}>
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
                        {overallDetais &&
                          overallDetais.map((item, index) => (
                            <TableRow key={index}>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  fontWeight: "bold",
                                  borderBottom: `2px  solid ${selectedTheme.main}`,
                                }}
                              >
                                {item.name}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: `1px  solid ${selectedTheme.main}`,
                                }}
                              >
                                {item.kmsrun}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: `1px  solid ${selectedTheme.main}`,
                                }}
                              >
                                {item.engrunhrs}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: `1px  solid ${selectedTheme.main}`,
                                }}
                              >
                                {item.fuelburnt}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: `1px  solid ${selectedTheme.main}`,
                                }}
                              >
                                {item.costperkm}
                              </TableCell>

                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: `1px  solid ${selectedTheme.main}`,
                                }}
                              >
                                {item.fuelburntperkm}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: `1px  solid ${selectedTheme.main}`,
                                }}
                              >
                                {item.total}
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    )}
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6} lg={6}>
              {loading === true ? (
                <CircularProgress
                  style={{
                    height: 100,
                    width: 100,
                    color: `${selectedTheme.main}`,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                />
              ) : (
                <Paper elevation={4}>{renderChart()}</Paper>
              )}
            </Grid>
          </React.Fragment>
        </Grid>
        {mode && (
          <Grid
            container
            item
            xs={12}
            sx={{
              paddingLeft: "1.3rem",
              paddingRight: "1.3rem",
              mt: 2,
            }}
          >
            <Paper
              elevation={3}
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-around",
                alignItems: "center",
                width: "100%",
              }}
            >
              <Grid
                item
                xs={12}
                md={10}
                lg={10}
                sx={{ textAlign: "center", paddingRight: "5rem" }}
              >
                <Typography
                  sx={{
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    textTransform: "capitalize",
                  }}
                >
                  Monthwise {labelgraphclick} Data -
                  {mode === "machine mode"
                    ? "Truck"
                    : mode === "drive mode"
                    ? "Drive Mode"
                    : mode === "pump mode"
                    ? "Pump Mode"
                    : ""}
                </Typography>
              </Grid>
              <Grid
                item
                xs={12}
                md={2}
                lg={2}
                sx={{ textAlign: "right", paddingRight: "5rem" }}
              >
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    slotProps={{
                      textField: {
                        variant: "standard",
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
                    value={month}
                    onChange={(month) => {
                      setMonth(month);
                      monthWiseData(month);
                    }}
                    openTo="month"
                    views={["year", "month"]}
                    format="MM/YYYY"
                  />
                </LocalizationProvider>
              </Grid>
            </Paper>
          </Grid>
        )}

        <Grid
          item
          container
          justifyContent="center"
          spacing={1}
          sx={{ paddingLeft: "1.3rem", paddingRight: "1.3rem" }}
        >
          <Grid item xs={12} md={2} lg={2} sx={{ mt: 2 }}>
            <Paper elevation={4}>
              <TableContainer sx={{ maxHeight: 450, overflow: "auto" }}>
                <Table stickyHeader>
                  <TableHead>
                    <TableRow>
                      <TableCell
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.4rem",
                          backgroundColor: "#006852",
                          color: "#fff",
                        }}
                      >
                        Date
                      </TableCell>
                      <TableCell
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.4rem",
                          backgroundColor: "#006852",
                          color: "#fff",
                        }}
                      >
                        {labelgraphclick}
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {labelgraphclick === "Kms Run" &&
                      renderTableData(kmsruntablemonth)}
                    {labelgraphclick === "Eng.Run Hrs" &&
                      renderTableData(engrunhrstablemonth)}
                    {labelgraphclick === "Fuel Burnt (L)" &&
                      renderTableData(fuelburnttablemonth)}
                    {labelgraphclick === "Cost/Km" &&
                      renderTableData(costperkmtablemonth)}
                    {labelgraphclick === "Fuel Burnt/Hr" &&
                      renderTableData(fuelburntperhtablemonth)}
                    {labelgraphclick === "Tot. Amt Spent" &&
                      renderTableData(totaltablemonth)}
                    {labelgraphclick === "Cum Pumped" &&
                      renderTableData(kmsruntablemonth)}
                    {labelgraphclick === "Cost/Cum" &&
                      renderTableData(costperkmtablemonth)}
                    {labelgraphclick === "Fuel Burnt/Cum" &&
                      renderTableData(fuelburntperhtablemonth)}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>

          <Grid
            item
            xs={12}
            md={10}
            lg={10}
            sx={{
              marginTop: "1rem",
              marginBottom: 10,
            }}
          >
            <Paper elevation={4}>{renderChartMonth()}</Paper>
          </Grid>
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

export default BoompumpFuel;
