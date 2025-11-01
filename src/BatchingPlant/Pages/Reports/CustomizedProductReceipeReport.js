import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useTheme } from "@mui/material/styles";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/joy/CircularProgress";
import Grid from "@mui/material/Grid";
import { ReportSelectorTablePaper, SelectorGrid } from "../../Styles/Styles";
import { themes } from "../../Theme/themes";
import axios from "axios";
import dayjs from "dayjs";
import { pickersLayoutClasses } from "@mui/x-date-pickers";
import CloseIcon from "@mui/icons-material/Close";
import Context from "../../Container/MonthContext";
import { fetchPlants } from "../../../App/Features/PlantDropdownSlice";
import { useDispatch, useSelector } from "react-redux";
import { Helmet, HelmetProvider } from "react-helmet-async";
import {
  Autocomplete,
  Box,
  Modal,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import { getStyle } from "../../../Utilities/DynamicTheme";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { DateSelectBtn } from "../../../Styles/Styles";
import PDFGenerator from "../../PDF/CustomizedProductReceipeReport/CustomizedProductReceipe";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 650,
  height: 500,
  bgcolor: "background.paper",
  borderRadius: `10px`,
  boxShadow: 24,
};

const CustomizedProductReceipeReport = () => {
  const [from, setFrom] = useState(new Date());
  const [to, setTo] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(false);
  const [reportData, setReportData] = useState([]);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [orderId, setOrderID] = useState("");
  const [orderIdList, setOrderIdList] = useState([]);
  const inputs = useSelector((state) => state.fetchAllPlants.data);
  const plantOne = useSelector((state) => state.fetchAllPlants.plant);
  const g_code = useSelector((state) => state.fetchAllPlants.gCode);
  const pName = useSelector((state) => state.fetchAllPlants.pName);
  const initialPlant = { name: pName, mCode: plantOne, gCode: g_code };
  const [plantName, setPlantName] = useState({
    name: "",
    mCode: "",
    gCode: "",
  });
  const [selected, setSelected] = useState("Custom");
  const [toggled, setToggled] = useState(false);
  const [enableCalender, setEnableCalender] = useState(false);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [recIdList, setRecIdList] = useState([]);
  const [recId, setRecId] = useState("");
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make);

  const dispatch = useDispatch();

  const maxDays = dayjs(from).subtract(-30, "day");

  const handlePlantChange = (event) => {
    const { value } = event.target;
    const selectedItem = inputs.find((item) => item.name === value);
    setPlantName({
      name: selectedItem.name,
      mCode: selectedItem.m_code,
      gCode: selectedItem.g_code,
    });
  };

  const handleOrderList = () => {
    const payload = {
      json_type: "oderid list",
      g_code: plantName.gCode || initialPlant.gCode,
      m_code: plantName.mCode || initialPlant.mCode,
      cust_f: sessionStorage.getItem("custFname"),
      user_id: userId,
    };
    console.log(payload);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_masters",
        payload,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        let details = JSON.parse(response.data);

        if (details.json_sts === "1") {
          setOrderIdList(details.data); // Update orderIdList state with fetched data
          console.log(details.data);
        }
      });
  };

  const getRecipeList = (toDate) => {
    setRecId("");
    const params = {
      json_type: "recipeid name list",
      m_code: plantName.mCode || initialPlant.mCode, // Use initialPlant.mCode if plantName.mCode is null or empty
      g_code: plantName.gCode || initialPlant.gCode,
      cust_f: sessionStorage.getItem("custFname"),
      // user_id: userId,
    };
    console.log(params);
    setLoading(true);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_masters",
        params,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        const JsonData = JSON.parse(response.data);
        console.log(JsonData);
        const data = [];
        for (let i in JsonData.data) {
          data.push(JsonData.data[i]);
        }
        console.log(data);
        setRecIdList(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };
  useEffect(() => {
    getRecipeList();
  }, []);

  const getProductionReportData = () => {
    const params = {
      json_type: "customized prodrecipe report",
      m_code: plantName.mCode || initialPlant.mCode,
      g_code: plantName.gCode || initialPlant.gCode,
      start: dayjs(from).format("YYYY-MM-DD"),
      end: dayjs(to).format("YYYY-MM-DD"),
      order_id: orderId,
      recipe_id: recId,
      cust_f: sessionStorage.getItem("custFname"),
      user_id: userId,
    };
    setLoading(true);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_reports",
        params,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        const resp = JSON.parse(response.data);
        // console.log(resp);
        setReportData(resp);
        // console.log("data---------" + reportData);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  const loadPdf = async () => {
    setProgress(true);
    const iframe = document.createElement("iframe");
    iframe.width = 1000;
    iframe.height = 765;
    iframe.style.position = "absolute";
    iframe.style.top = 0;
    iframe.style.left = 0;
    iframe.style.bottom = 0;
    iframe.style.right = 0;
    iframe.style.borderRadius = "10px";
    iframe.src = pdfUrl;
    iframe.src = pdfUrl;
    const oldIframe = document.querySelector("iframe");
    if (oldIframe) {
      oldIframe.remove();
    }
    const pdfContainer = document.getElementById("pdf-container");
    pdfContainer.appendChild(iframe);
    setProgress(false);
    setModalOpen(false);
  };

  async function handleDownloadPDF() {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "Schwing_ProductionReport.pdf";
    link.textContent = "Schwing_ProductionReport";
    link.click();
  }

  useEffect(() => {
    dispatch(fetchPlants());
  }, []);

  useEffect(() => {
    getProductionReportData();
  }, [plantName.name, to]);

  useEffect(() => {
    handleOrderList();
  }, []);

  var date = new Date();
  var thisMonth = "" + date.getMonth();
  var thisDate = "" + date.getDate();
  var thisDay = "" + date.getDay();
  var thisYear = "" + date.getFullYear();

  const selectFrom = (date) => {
    setFrom(date);
  };

  const selectTo = (date) => {
    setTo(date);
  };

  const handleCurrentWeek = () => {
    setSelected("CurrentWeek");
    setToggled(true);
    setEnableCalender(false);
  };
  const handleLastSeven = () => {
    setSelected("LastSeven");
    setToggled(true);
    setEnableCalender(false);
  };
  const handlePrevWeek = () => {
    setSelected("LastWeek");
    setToggled(true);
    setEnableCalender(false);
  };
  const handleCurrentMonth = () => {
    setSelected("CurrentMonth");
    setToggled(true);
    setEnableCalender(false);
  };
  const handlePreviousMonth = () => {
    setSelected("PreviousMonth");
    setToggled(true);
    setEnableCalender(false);
  };
  const handleCurrentYear = () => {
    setSelected("CurrentYear");
    setToggled(true);
    setEnableCalender(false);
  };
  const handlePrevYear = () => {
    setSelected("PreviousYear");
    setToggled(true);
    setEnableCalender(false);
  };
  const handleCustom = () => {
    setSelected("Custom");
    setToggled(true);
    setEnableCalender(true);
  };

  if (selected === "CurrentWeek" && toggled === true) {
    selectFrom(
      new Date(thisYear, thisMonth, thisDate - thisDay, "00", "00", "00", "00")
    );
    selectTo(new Date(thisYear, thisMonth, thisDate, "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected === "LastWeek" && toggled === true) {
    // Assuming a week starts from Sunday (0) to Saturday (6)
    const lastSunday = new Date(
      thisYear,
      thisMonth,
      thisDate - thisDay - 7,
      "00",
      "00",
      "00",
      "00"
    );
    const lastSaturday = new Date(
      thisYear,
      thisMonth,
      thisDate - thisDay - 1,
      "23",
      "59",
      "59",
      "00"
    );

    selectFrom(lastSunday);
    selectTo(lastSaturday);
    setToggled(false);
  } else if (selected === "LastSeven" && toggled === true) {
    selectFrom(
      new Date(thisYear, thisMonth, thisDate - 6, "00", "00", "00", "00")
    );
    selectTo(new Date(thisYear, thisMonth, thisDate, "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected === "LastThree" && toggled === true) {
    selectFrom(
      new Date(thisYear, thisMonth, thisDate - 2, "00", "00", "00", "00")
    );
    selectTo(new Date(thisYear, thisMonth, thisDate, "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected === "CurrentMonth" && toggled === true) {
    selectFrom(new Date(thisYear, thisMonth, "01", "00", "00", "00", "00"));
    selectTo(new Date(thisYear, thisMonth, thisDate));
    setToggled(false);
  } else if (selected === "PreviousMonth" && toggled === true) {
    selectFrom(new Date(thisYear, thisMonth - 1, "01", "00", "00", "00", "00"));
    selectTo(new Date(thisYear, thisMonth, "0", "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected === "CurrentYear" && toggled === true) {
    setFrom(new Date(thisYear, "01", "00", "00", "00", "00"));
    setTo(new Date(thisYear, "0", "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected === "PreviousYear" && toggled === true) {
    setFrom(new Date(thisYear - 1, "01", "00", "00", "00", "00"));
    setTo(new Date(thisYear, "0", "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected === "Custom" && toggled === true) {
    setToggled(false);
  }
  const handleClose = () => setModalOpen(false);
  const handleCalenderOpen = (id) => {
    if (orderId && recId) {
      // check if setOrderId is not empty
      setModalOpen(true);
    } else {
      alert("Select Order Id Or Receipe Id");
    }
  };

  return (
    <React.Fragment>
      <Modal open={modalOpen} onClose={handleClose}>
        <Box sx={style}>
          <Grid container sx={{ width: "100%", height: "100%" }}>
            <Grid
              item
              xs={12}
              sx={{
                backgroundColor: `${selectedTheme.main}`,
                borderTopLeftRadius: `5px`,
                borderTopRightRadius: `5px`,
                color: `${selectedTheme.fontColor}`,
                fontSize: 20,
                height: 60,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Grid item xs={11} textAlign={"center"}>
                Generate
              </Grid>
              <Grid item xs={1}>
                <Button
                  sx={{
                    borderRadius: "20px",
                    minWidth: "10px",
                    "&:hover": { backgroundColor: `${selectedTheme.hover}` },
                  }}
                  onClick={() => {
                    handleClose();
                  }}
                >
                  <CloseIcon style={{ color: `${selectedTheme.fontColor}` }} />
                </Button>
              </Grid>
            </Grid>
            <Grid
              item
              xs={12}
              sx={{
                mt: 0.8,
                mb: 0.8,
                pl: 1,
                pr: 1,
                display: "flex",
                justifyContent: "space-around",
              }}
            >
              <Grid item={6}>
                <FormControl>
                  <DateSelectBtn
                    fontcolor={selectedTheme.fontColor}
                    bgcolor={selectedTheme.main}
                    hover={selectedTheme.hover}
                    onClick={handleCurrentWeek}
                  >
                    Current Week
                  </DateSelectBtn>
                  <DateSelectBtn
                    fontcolor={selectedTheme.fontColor}
                    bgcolor={selectedTheme.main}
                    hover={selectedTheme.hover}
                    onClick={handlePrevWeek}
                  >
                    Previous Week
                  </DateSelectBtn>
                  <DateSelectBtn
                    fontcolor={selectedTheme.fontColor}
                    bgcolor={selectedTheme.main}
                    hover={selectedTheme.hover}
                    onClick={handleLastSeven}
                  >
                    Last 7 days
                  </DateSelectBtn>
                  <DateSelectBtn
                    fontcolor={selectedTheme.fontColor}
                    bgcolor={selectedTheme.main}
                    hover={selectedTheme.hover}
                    onClick={handleCurrentMonth}
                  >
                    Current Month
                  </DateSelectBtn>
                  <DateSelectBtn
                    fontcolor={selectedTheme.fontColor}
                    bgcolor={selectedTheme.main}
                    hover={selectedTheme.hover}
                    onClick={handlePreviousMonth}
                  >
                    Previous Month
                  </DateSelectBtn>
                  <DateSelectBtn
                    fontcolor={selectedTheme.fontColor}
                    bgcolor={selectedTheme.main}
                    hover={selectedTheme.hover}
                    onClick={handleCustom}
                  >
                    Custom
                  </DateSelectBtn>
                </FormControl>
              </Grid>
              <Grid item xs={6}>
                <Grid item xs={12} style={{ position: "relative" }}>
                  <Grid>
                    <Grid sx={{ fontSize: 20, mt: 6 }}>From:</Grid>
                    <Grid sx={{ width: "90%" }}>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        {enableCalender === true ? (
                          <DatePicker
                            slotProps={{
                              layout: {
                                sx: {
                                  [`.${pickersLayoutClasses.contentWrapper}`]: {
                                    "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                      {
                                        fontSize: "1.1rem",
                                      },
                                    "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                      {
                                        fontSize: "1rem",
                                      },
                                    "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                      {
                                        fontSize: "1rem",
                                        fontWeight: "bold",
                                        color: `${selectedTheme.main}`,
                                      },
                                  },
                                },
                              },
                            }}
                            format="YYYY/MM/DD"
                            value={dayjs(from)}
                            onChange={selectFrom}
                          />
                        ) : (
                          <DatePicker
                            disabled
                            slotProps={{
                              layout: {
                                sx: {
                                  [`.${pickersLayoutClasses.contentWrapper}`]: {
                                    "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                      {
                                        fontSize: "1.1rem",
                                      },
                                    "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                      {
                                        fontSize: "1rem",
                                      },
                                    "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                      {
                                        fontSize: "1rem",
                                        fontWeight: "bold",
                                        color: `${selectedTheme.main}`,
                                      },
                                  },
                                },
                              },
                            }}
                            format="YYYY/MM/DD"
                            value={dayjs(from)}
                            onChange={selectFrom}
                          />
                        )}
                      </LocalizationProvider>
                    </Grid>
                  </Grid>
                  <Grid style={{ marginTop: 5 }}>
                    <Grid sx={{ fontSize: 20, mb: 1 }}>To:</Grid>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      {enableCalender === true ? (
                        <DatePicker
                          slotProps={{
                            layout: {
                              sx: {
                                [`.${pickersLayoutClasses.contentWrapper}`]: {
                                  "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                    {
                                      fontSize: "1.1rem",
                                    },
                                  "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                    {
                                      fontSize: "1rem",
                                    },
                                  "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                    {
                                      fontSize: "1rem",
                                      fontWeight: "bold",
                                      color: `${selectedTheme.main}`,
                                    },
                                },
                              },
                            },
                          }}
                          format="YYYY/MM/DD"
                          value={dayjs(to)}
                          onChange={selectTo}
                        />
                      ) : (
                        <DatePicker
                          disabled
                          slotProps={{
                            layout: {
                              sx: {
                                [`.${pickersLayoutClasses.contentWrapper}`]: {
                                  "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                    {
                                      fontSize: "1.1rem",
                                    },
                                  "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                    {
                                      fontSize: "1rem",
                                    },
                                  "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                    {
                                      fontSize: "1rem",
                                      fontWeight: "bold",
                                      color: `${selectedTheme.main}`,
                                    },
                                },
                              },
                            },
                          }}
                          format="YYYY/MM/DD"
                          value={dayjs(to)}
                          onChange={selectTo}
                        />
                      )}
                    </LocalizationProvider>
                  </Grid>
                </Grid>
                <Grid
                  item
                  xs={12}
                  sx={{
                    height: 170,
                    display: "flex",
                    justitifyContent: "space-around",
                    alignItems: "center",
                    mt: 1,
                  }}
                >
                  <Grid item xs={6}>
                    <DateSelectBtn
                      fontcolor={selectedTheme.fontColor}
                      bgcolor={selectedTheme.main}
                      hover={selectedTheme.hover}
                      sx={{ width: 125 }}
                      onClick={handleClose}
                    >
                      Cancel
                    </DateSelectBtn>
                  </Grid>
                  <Grid item xs={6}>
                    <DateSelectBtn
                      fontcolor={selectedTheme.fontColor}
                      bgcolor={selectedTheme.main}
                      hover={selectedTheme.hover}
                      sx={{ width: 125 }}
                      onClick={() => {
                        loadPdf();
                      }}
                    >
                      {loading === true ? <CircularProgress /> : "View Pdf"}
                    </DateSelectBtn>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </Modal>
      <HelmetProvider>
        <Context.Provider value={{ pdfUrlCh: pdfUrl, setPdfUrlCh: setPdfUrl }}>
          <Helmet>
            <title>Batching Plant - Production Report</title>
          </Helmet>
          <SelectorGrid item xs={12} sx={{ height: "100%" }}>
            {loading ? (
              <Grid sx={{ width: "100%", height: 900 }} className="center">
                <CircularProgress
                  color="neutral"
                  thickness={3}
                  value={66}
                  variant="plain"
                  sx={{ "--CircularProgress-size": "200px", opacity: 0.6 }}
                >
                  Loading
                </CircularProgress>
              </Grid>
            ) : (
              <Grid item xs={12} sx={{ fontSize: 25 }}>
                <ReportSelectorTablePaper elevation={3}>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell
                            colSpan={7}
                            sx={{
                              textAlign: "center",
                              fontSize: "1.5rem",
                              fontWeight: "bold",
                              borderBottom: `2px solid ${themes.bgColor.main}`,
                            }}
                          >
                            Product Receipe Report
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell
                            sx={{ width: "20%", borderBottom: "none" }}
                          >
                            <FormControl sx={{ paddingTop: "8px" }} fullWidth>
                              <Select
                                displayEmpty
                                value={
                                  plantName.name
                                    ? plantName.name
                                    : initialPlant.name
                                }
                                onChange={handlePlantChange}
                              >
                                <MenuItem disabled value="">
                                  <em>Select Plant Name</em>
                                </MenuItem>
                                {inputs &&
                                  inputs.map((item, key) => (
                                    <MenuItem key={key} value={item.name}>
                                      {item.name}
                                    </MenuItem>
                                  ))}
                              </Select>
                            </FormControl>
                          </TableCell>
                          <TableCell
                            sx={{
                              width: "20%",
                              borderBottom: "none",
                            }}
                          >
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                              <DemoContainer components={["DatePicker"]}>
                                <DatePicker
                                  disabled
                                  openTo="day"
                                  format="YYYY/MM/DD"
                                  slotProps={{
                                    layout: {
                                      sx: {
                                        [`.${pickersLayoutClasses.toolBar}`]: {
                                          "& .MuiInputBase-input-MuiOutlinedInput-input":
                                            {
                                              fontSize: "5rem !important",
                                            },
                                        },

                                        [`.${pickersLayoutClasses.contentWrapper}`]:
                                          {
                                            "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                              {
                                                fontSize: "1rem !important",
                                              },
                                            "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                              {
                                                fontSize: "1rem !important",
                                              },
                                            "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                              {
                                                fontSize: "1rem !important",
                                                fontWeight: "bold !important",
                                                color: "GrayText",
                                              },
                                            "& .MuiInputBase-input-MuiOutlinedInput-input":
                                              {
                                                fontSize: "5rem !important",
                                              },
                                          },
                                      },
                                    },
                                  }}
                                  className="datepicker"
                                  value={dayjs(from)}
                                  onChange={selectFrom}
                                  label="Select From Date"
                                />
                              </DemoContainer>
                            </LocalizationProvider>
                          </TableCell>
                          <TableCell
                            sx={{
                              width: "20%",
                              borderBottom: "none",
                            }}
                          >
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                              <DemoContainer components={["DatePicker"]}>
                                <DatePicker
                                  disabled
                                  openTo="day"
                                  format="YYYY/MM/DD"
                                  slotProps={{
                                    layout: {
                                      sx: {
                                        [`.${pickersLayoutClasses.contentWrapper}`]:
                                          {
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
                                                color: "GrayText",
                                              },
                                          },
                                      },
                                    },
                                  }}
                                  className="datepicker"
                                  value={dayjs(to)}
                                  onChange={selectTo}
                                  label="Select to Date"
                                />
                              </DemoContainer>
                            </LocalizationProvider>
                          </TableCell>
                          <TableCell
                            sx={{ width: "20%", borderBottom: "none" }}
                          >
                            <FormControl sx={{ paddingTop: "8px" }} fullWidth>
                              <Autocomplete
                                options={orderIdList || []}
                                getOptionLabel={(option) =>
                                  option.orderid.toString()
                                }
                                value={
                                  orderIdList.find(
                                    (item) => item.orderid === orderId
                                  ) || null
                                }
                                onChange={(event, newValue) => {
                                  setOrderID(newValue ? newValue.orderid : "");
                                }}
                                renderInput={(params) => (
                                  <TextField
                                    {...params}
                                    label="Select Order ID"
                                    variant="outlined"
                                  />
                                )}
                              />
                            </FormControl>
                          </TableCell>
                          <TableCell
                            sx={{ width: "20%", borderBottom: "none" }}
                          >
                            <FormControl sx={{ paddingTop: "8px" }} fullWidth>
                              <Autocomplete
                                value={recId}
                                onChange={(event, newValue) => {
                                  setRecId(newValue);
                                  // console.log(newValue);
                                }}
                                options={recIdList.map(
                                  (item) => item.recipe_id
                                )}
                                renderInput={(params) => (
                                  <TextField
                                    {...params}
                                    label="Select Recipe ID"
                                    variant="outlined"
                                  />
                                )}
                                sx={{
                                  "& .MuiAutocomplete-listbox": {
                                    height: 350,
                                  },
                                }}
                                getOptionLabel={(option) => option || ""}
                                isOptionEqualToValue={(option, value) =>
                                  option === value
                                }
                              />
                            </FormControl>
                          </TableCell>
                          <TableCell
                            sx={{ width: "10%", borderBottom: "none" }}
                          >
                            <Tooltip
                              title={
                                <Typography sx={{ fontSize: "1.1rem" }}>
                                  View Calender
                                </Typography>
                              }
                            >
                              <CalendarMonthIcon
                                onClick={handleCalenderOpen}
                                sx={{
                                  width: "50px",
                                  height: "50px",
                                  color: "#003366",
                                  mt: 1,
                                  cursor: "pointer",
                                }}
                              />
                            </Tooltip>
                          </TableCell>
                          <TableCell
                            sx={{ width: "10%", borderBottom: "none" }}
                          >
                            <Button
                              sx={{
                                textTransform: "capitalize",
                                fontSize: "1.5rem",
                                color: "white",
                                fontFamily: `${themes.font.family}`,
                                backgroundColor: `${themes.main.color1}`,
                                "&:hover": {
                                  backgroundColor: `${themes.bgColor.hover}`,
                                },
                              }}
                              onClick={() => {
                                handleDownloadPDF();
                              }}
                              disabled={!orderId || !recId} // This line will disable the button if orderId is empty
                            >
                              Download
                            </Button>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                  <Grid
                    item
                    xs={12}
                    sx={{ height: "100%", marginTop: "1rem" }}
                    className="center"
                  >
                    <div
                      id="pdf-container"
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        marginLeft: "26%",
                      }}
                    ></div>
                  </Grid>
                  <PDFGenerator
                    reportData={reportData}
                    from={from}
                    to={to}
                    plantName={
                      plantName.name ? plantName.name : initialPlant.name
                    }
                  />
                </ReportSelectorTablePaper>
              </Grid>
            )}
          </SelectorGrid>
        </Context.Provider>
      </HelmetProvider>
    </React.Fragment>
  );
};

export default CustomizedProductReceipeReport;
