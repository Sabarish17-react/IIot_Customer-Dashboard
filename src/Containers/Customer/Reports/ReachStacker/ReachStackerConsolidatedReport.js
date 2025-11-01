import {
  Box,
  Button,
  FormControl,
  Grid,
  MenuItem,
  Modal,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip,
} from "@mui/material";
import CircularProgress from "@mui/joy/CircularProgress";
import Radio from "@mui/joy/Radio";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import axios from "axios";
import dayjs from "dayjs";
import React from "react";
import { useState } from "react";
import jsPDF from "jspdf";
import imgwhite from "../../../../Images/download__1_-removebg-preview.png";
import { useEffect } from "react";
import Papa from "papaparse";
import { useDispatch, useSelector } from "react-redux";
import MachineNameSelection from "../../Dashboard/MachineNameSelection";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { DateSelectBtn } from "../../../../Styles/Styles";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import CloseIcon from "@mui/icons-material/Close";
import { useLocation } from "react-router-dom";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";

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

const ReachStackerConsolidatedReport = () => {
  const [from, setFrom] = useState(dayjs());
  const [to, setTo] = useState(null);
  const [open, setOpen] = useState(false);
  const [downloadButtonOpen, SetDownloadButtonOpen] = useState(false);
  const [consolidatedReportDetails, setConsolidatedReportDetails] =
    useState("");
  const [machineTypeSlNo, setMachineTypeSlNo] = useState([]);
  const currentMonth = dayjs(from).startOf("year");
  const maxDays = currentMonth.endOf("year");
  const [selected, setSelected] = useState("Custom");
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [toggled, setToggled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(14);
  const equipCode = useSelector((state) => state.defaultAsset.equipCode);
  const machcode = useSelector((state) => state.defaultAsset.machCode);
  const prodCode = useSelector((state) => state.defaultAsset.productCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [selectedValue, setSelectedValue] = React.useState("a");
  const [enableCalender, setEnableCalender] = useState(false);

  const who = useSelector((state) => state.defaultAsset.who);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const [itemList, setItemList] = useState("");
  const [changeItem, setChangeItem] = useState("");

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access i

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };
  const handleClose = () => setModalOpen(false);

  const handleCalenderOpen = (id) => {
    setModalOpen(true);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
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

  const getDataFromLocalStorage = () => {
    const data = localStorage.getItem("rowsData");

    // Log the raw data retrieved from localStorage
    console.log("Raw data from localStorage:", data);

    if (!data) {
      console.warn("No data found in localStorage for key 'rowsData'");
      return [];
    }

    try {
      const parsedData = JSON.parse(data);

      // Log the parsed data to verify it's correct
      console.log("Parsed data from localStorage:", parsedData);

      return parsedData;
    } catch (error) {
      console.error("Failed to parse JSON from localStorage:", error);
      return [];
    }
  };

  useEffect(() => {
    const storedData = getDataFromLocalStorage();
    // Log the storedData to ensure it's correct before setting it to state
    console.log("Stored data to set in state:", storedData);
    if (storedData.length > 0) {
      setItemList(storedData);
    }
  }, []);

  const changeMachine = (value) => {
    console.log(value);
    setChangeItem(value);
  };

  const url =
    "https://customer-api.xcmgindia.com/RestServiceImpl.svc/P019_reports";

  var date = new Date();
  var thisMonth = "" + date.getMonth();
  var thisDate = "" + date.getDate();
  var thisDay = "" + date.getDay();
  var thisYear = "" + date.getFullYear();

  const selectFrom = (date) => {
    setFromDate(date);
  };

  const selectTo = (date) => {
    setToDate(date);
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

  const handlePdfRender = () => {
    if (selectedValue === "a") {
      var MprodCode = item.prod_code.toUpperCase();
      var MmacCode = item.mac_code.toUpperCase();
      setLoading(true);
      const params = {
        prod: MprodCode,
        mac: MmacCode,
        json_type: "day",
        st_date: dayjs(fromDate).format("YYYY-MM-DD"),
        end_date: dayjs(toDate).format("YYYY-MM-DD"),
        r_id: "p019_consol",
      };
      axios

        .post(url, params, {
          headers: {
            "Content-Type": "application/text",
          },
        })
        .then((res) => {
          const JsonData = JSON.parse(res.data);
          console.log(JsonData);
          const rowData = JsonData.data[0].rowData;
          setConsolidatedReportDetails(rowData);
          setMachineTypeSlNo(JsonData);

          setLoading(false);
          setModalOpen(false);
        })
        .catch((error) => {
          console.error("Error: ", error);
        });
      setOpen(true);
      SetDownloadButtonOpen(true);
    } else {
      var MprodCode = item.prod_code.toUpperCase();
      var MmacCode = item.mac_code.toUpperCase();
      setLoading(true);
      const params = {
        prod: MprodCode,
        mac: MmacCode,
        json_type: "year",
        st_date: dayjs(currentMonth).format("YYYY-MM-DD"),
        r_id: "p019_consol",
      };
      axios

        .post(url, params, {
          headers: {
            "Content-Type": "application/text",
          },
        })
        .then((res) => {
          const JsonData = JSON.parse(res.data);
          console.log(JsonData);
          const rowData = JsonData.data[0].rowData;
          setConsolidatedReportDetails(rowData);
          setMachineTypeSlNo(JsonData);
          setLoading(false);
          setModalOpen(false);
        })
        .catch((error) => {
          console.error("Error: ", error);
        });
      setOpen(true);
      SetDownloadButtonOpen(true);
    }
  };

  const convertToCSV = () => {
    if (selectedValue === "a") {
      //Run Hours	Idle Hours	Working Hours	Moves	20 Feet Moves	40 Feet Moves	Avg.Moves/Hr	Avg.time/Moves	Fuel Cons(L)	Fuel Cons Rate(L/Hrs)	Avg. Moves(L/Moves)	Moved Load
      const csvData = [];
      const header = [
        "Machine Type",
        "Machine Sl.no",
        "Date",
        "Run Hours",
        "Idle Hours",
        "Working Hours",
        "Moves",
        "20 Feet Moves",
        "40 Feet Moves",
        "Avg.Moves/Hr",
        "Avg.time/Moves",
        "Fuel Cons(L)",
        "Fuel Cons Rate(L/Hrs)",
        "Avg.Moves(L/Moves)",
        "Moved Load",
      ];
      csvData.push(header);

      consolidatedReportDetails &&
        consolidatedReportDetails.forEach((item, index) => {
          const rowData = [
            machineTypeSlNo.mac_type,
            machineTypeSlNo.mac_sl,
            item.Dat_0,
            item.Dat_1,
            item.Dat_2,
            item.Dat_3,
            item.Dat_4,
            item.Dat_5,
            item.Dat_6,
            item.Dat_7,
            item.Dat_8,
            item.Dat_9,
            item.Dat_10,
            item.Dat_11,
            item.Dat_12,
          ];
          csvData.push(rowData);
        });

      const csv = Papa.unparse(csvData);
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = machineTypeSlNo.mac_sl;
      a.click();
      URL.revokeObjectURL(url);
    } else {
      const csvData = [];
      const header = [
        "Machine Type",
        "Machine Sl.no",
        "Month",
        "Run Hours",
        "Idle Hours",
        "Working Hours",
        "Moves",
        "20 Feet Moves",
        "40 Feet Moves",
        "Avg.Moves/Hr",
        "Avg.time/Moves",
        "Fuel Cons(L)",
        "Fuel Cons Rate(L/Hrs)",
        "Avg.Moves(L/Moves)",
        "Moved Load",
      ];
      csvData.push(header);

      consolidatedReportDetails &&
        consolidatedReportDetails.forEach((item, index) => {
          const rowData = [
            machineTypeSlNo.mac_type,
            machineTypeSlNo.mac_sl,
            item.Dat_0,
            item.Dat_1,
            item.Dat_2,
            item.Dat_3,
            item.Dat_4,
            item.Dat_5,
            item.Dat_6,
            item.Dat_7,
            item.Dat_8,
            item.Dat_9,
            item.Dat_10,
            item.Dat_11,
            item.Dat_12,
          ];
          csvData.push(rowData);
        });

      const csv = Papa.unparse(csvData);
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = machineTypeSlNo.mac_sl;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <Grid>
      <>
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
                    <CloseIcon
                      style={{ color: `${selectedTheme.fontColor}` }}
                    />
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
                    {selectedValue === "b" ? (
                      <DateSelectBtn
                        disabled
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handleCurrentWeek}
                      >
                        Current Week
                      </DateSelectBtn>
                    ) : (
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handleCurrentWeek}
                      >
                        Current Week
                      </DateSelectBtn>
                    )}
                    {selectedValue === "b" ? (
                      <DateSelectBtn
                        disabled
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handlePrevWeek}
                      >
                        Previous Week
                      </DateSelectBtn>
                    ) : (
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handlePrevWeek}
                      >
                        Previous Week
                      </DateSelectBtn>
                    )}
                    {selectedValue === "b" ? (
                      <DateSelectBtn
                        disabled
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handleLastSeven}
                      >
                        Last 7 days
                      </DateSelectBtn>
                    ) : (
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handleLastSeven}
                      >
                        Last 7 days
                      </DateSelectBtn>
                    )}
                    {selectedValue === "b" ? (
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handleCurrentYear}
                      >
                        Current Year
                      </DateSelectBtn>
                    ) : (
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handleCurrentMonth}
                      >
                        Current Month
                      </DateSelectBtn>
                    )}
                    {selectedValue === "b" ? (
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handlePrevYear}
                      >
                        Previous Year
                      </DateSelectBtn>
                    ) : (
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handlePreviousMonth}
                      >
                        Previous Month
                      </DateSelectBtn>
                    )}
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
                      <Box sx={{ display: "flex", gap: 5, mt: 1 }}>
                        <Radio
                          checked={selectedValue === "a"}
                          onChange={handleChange}
                          value="a"
                          name="radio-buttons"
                          slotProps={{ input: { "aria-label": "A" } }}
                          label="Day"
                          size="lg"
                        />

                        <Radio
                          checked={selectedValue === "b"}
                          onChange={handleChange}
                          value="b"
                          name="radio-buttons"
                          slotProps={{ input: { "aria-label": "B" } }}
                          label="Month"
                          size="lg"
                        />
                      </Box>
                    </Grid>
                    {selectedValue === "a" ? (
                      <Grid>
                        <Grid sx={{ fontSize: 20, mt: 6 }}>From:</Grid>
                        <Grid sx={{ width: "90%" }}>
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            {enableCalender === true ? (
                              <DatePicker
                                slotProps={{
                                  layout: {
                                    sx: {
                                      [`.${pickersLayoutClasses.contentWrapper}`]:
                                        {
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
                                value={dayjs(fromDate)}
                                onChange={selectFrom}
                              />
                            ) : (
                              <DatePicker
                                disabled
                                slotProps={{
                                  layout: {
                                    sx: {
                                      [`.${pickersLayoutClasses.contentWrapper}`]:
                                        {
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
                                value={dayjs(fromDate)}
                                onChange={selectFrom}
                              />
                            )}
                          </LocalizationProvider>
                        </Grid>
                      </Grid>
                    ) : (
                      ""
                    )}
                    {selectedValue === "a" ? (
                      <Grid style={{ marginTop: 5 }}>
                        <Grid sx={{ fontSize: 20, mb: 1 }}>To:</Grid>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          {enableCalender === true ? (
                            <DatePicker
                              slotProps={{
                                layout: {
                                  sx: {
                                    [`.${pickersLayoutClasses.contentWrapper}`]:
                                      {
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
                              value={dayjs(toDate)}
                              onChange={selectTo}
                            />
                          ) : (
                            <DatePicker
                              disabled
                              slotProps={{
                                layout: {
                                  sx: {
                                    [`.${pickersLayoutClasses.contentWrapper}`]:
                                      {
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
                              value={dayjs(toDate)}
                              onChange={selectTo}
                            />
                          )}
                        </LocalizationProvider>
                      </Grid>
                    ) : (
                      ""
                    )}
                    {selectedValue === "b" ? (
                      <Grid sx={{ width: "90%", mt: "28%" }}>
                        <Grid sx={{ fontSize: 20, mb: 1 }}>Year</Grid>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          {enableCalender === true ? (
                            <DatePicker
                              slotProps={{
                                layout: {
                                  sx: {
                                    [`.${pickersLayoutClasses.contentWrapper}`]:
                                      {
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
                              format="YYYY"
                              openTo="year"
                              views={["year"]}
                              value={dayjs(currentMonth)}
                              onChange={setFrom}
                            />
                          ) : (
                            <DatePicker
                              disabled
                              slotProps={{
                                layout: {
                                  sx: {
                                    [`.${pickersLayoutClasses.contentWrapper}`]:
                                      {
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
                              format="YYYY"
                              openTo="year"
                              views={["year"]}
                              value={dayjs(currentMonth)}
                              onChange={setFrom}
                            />
                          )}
                        </LocalizationProvider>
                      </Grid>
                    ) : (
                      ""
                    )}
                  </Grid>

                  <Grid
                    item
                    xs={12}
                    sx={{
                      height: 170,
                      display: "flex",
                      justitifyContent: "space-around",
                      alignItems: "center",
                      mt: selectedValue === "a" ? 1 : 7.2,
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
                          handlePdfRender();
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
      </>
      <Grid item xs={12} sx={{ fontSize: 25, height: "100%" }}>
        <Paper>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell
                    colSpan={6}
                    sx={{
                      textAlign: "center",
                      fontSize: "2rem",
                      fontWeight: "bold",
                      borderBottom: "2px solid black",
                      fontFamily: "Times New Roman",
                    }}
                  >
                    Consolidated Report
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell sx={{ width: "30%", borderBottom: "none" }}>
                    <FormControl sx={{ paddingTop: "8px" }} fullWidth>
                      <Select
                        displayEmpty
                        value={changeItem}
                        onChange={(e) => changeMachine(e.target.value)}
                      >
                        <MenuItem disabled value="">
                          <em>Select Machine Name</em>
                        </MenuItem>
                        {itemList &&
                          itemList.map((item, key) => (
                            <MenuItem key={key} value={item.mac_code}>
                              {item.mac_name}
                            </MenuItem>
                          ))}
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ width: "10%", borderBottom: "none", pb: 1 }}
                  >
                    <Button
                      sx={{
                        minWidth: 128.23,
                        textTransform: "capitalize",
                        fontSize: "1.5rem",
                        color: selectedTheme.fontColor,
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                      }}
                    >
                      {selectedValue === "a" ? "Day" : "Month"}
                    </Button>
                  </TableCell>
                  {selectedValue === "a" ? (
                    <TableCell
                      sx={{
                        width: "25%",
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

                                  [`.${pickersLayoutClasses.contentWrapper}`]: {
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
                            value={dayjs(fromDate)}
                            onChange={selectFrom}
                            label="Select From Date"
                          />
                        </DemoContainer>
                      </LocalizationProvider>
                    </TableCell>
                  ) : (
                    <TableCell
                      sx={{
                        width: "25%",
                        borderBottom: "none",
                      }}
                    >
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={["DatePicker"]}>
                          <DatePicker
                            disabled
                            format="YYYY"
                            openTo="year"
                            views={["year"]}
                            slotProps={{
                              layout: {
                                sx: {
                                  [`.${pickersLayoutClasses.toolBar}`]: {
                                    "& .MuiInputBase-input-MuiOutlinedInput-input":
                                      {
                                        fontSize: "5rem !important",
                                      },
                                  },

                                  [`.${pickersLayoutClasses.contentWrapper}`]: {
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
                            value={dayjs(currentMonth)}
                            onChange={setFrom}
                            label="Select From Date"
                          />
                        </DemoContainer>
                      </LocalizationProvider>
                    </TableCell>
                  )}

                  {selectedValue === "a" ? (
                    <TableCell
                      sx={{
                        width: "25%",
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
                                        color: "GrayText",
                                      },
                                  },
                                },
                              },
                            }}
                            className="datepicker"
                            value={dayjs(toDate)}
                            onChange={selectTo}
                            label="Select to Date"
                          />
                        </DemoContainer>
                      </LocalizationProvider>
                    </TableCell>
                  ) : (
                    <TableCell
                      sx={{
                        width: "25%",
                        borderBottom: "none",
                      }}
                    >
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={["DatePicker"]}>
                          <DatePicker
                            disabled
                            format="YYYY"
                            openTo="year"
                            views={["year"]}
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
                                        color: "GrayText",
                                      },
                                  },
                                },
                              },
                            }}
                            className="datepicker"
                            value={dayjs(maxDays)}
                            label="Select to Date"
                          />
                        </DemoContainer>
                      </LocalizationProvider>
                    </TableCell>
                  )}

                  <TableCell
                    align="center"
                    sx={{ width: "20%", borderBottom: "none" }}
                  >
                    <Tooltip title="View Calender">
                      <CalendarMonthIcon
                        onClick={handleCalenderOpen}
                        sx={{
                          width: "50px",
                          height: "50px",
                          color: selectedTheme.main,
                          mt: 1,
                          cursor: "pointer",
                        }}
                      />
                    </Tooltip>
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ width: "20%", borderBottom: "none" }}
                  >
                    {downloadButtonOpen === true ? (
                      <Button
                        sx={{
                          textTransform: "capitalize",
                          fontSize: "1.5rem",
                          color: selectedTheme.fontColor,
                          fontFamily: "Times New Roman",
                          backgroundColor: selectedTheme.main,
                          whiteSpace: "nowrap",
                          "&:hover": {
                            backgroundColor: selectedTheme.hover,
                          },
                        }}
                        onClick={convertToCSV}
                      >
                        Excel Download
                      </Button>
                    ) : (
                      <Button
                        disabled
                        sx={{
                          textTransform: "capitalize",
                          fontSize: "1.5rem",
                          color: selectedTheme.fontColor,
                          fontFamily: "Times New Roman",
                          backgroundColor: selectedTheme.main,
                          whiteSpace: "nowrap",
                          "&:hover": {
                            backgroundColor: selectedTheme.hover,
                          },
                        }}
                      >
                        Excel Download
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
        {open === true ? (
          <Grid
            component={Paper}
            elevation={3}
            item
            container
            xs={12}
            sx={{ height: "100%", marginTop: "2.5rem", borderRadius: 1 }}
            className="center"
          >
            <TableContainer
              sx={{
                "&::-webkit-scrollbar": {
                  width: "12px",
                  height: "15px",
                },
                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: "#cccccc",
                  borderRadius: "8px",
                },
                "&::-webkit-scrollbar-track": {
                  backgroundColor: "#eee",
                  borderRadius: "10px",
                },
              }}
            >
              <Table>
                <TableHead>
                  <TableRow>
                    {selectedValue === "a" ? (
                      <TableCell
                        sx={{
                          position: "sticky",
                          left: 0,
                          zIndex: 2,
                          textAlign: "center",
                          fontSize: "1.2rem",
                          fontWeight: "bold",
                          borderBottom: "2px solid black",
                          fontFamily: "Times New Roman",
                          backgroundColor: selectedTheme.main,
                          whiteSpace: "nowrap",
                          borderRight: "1px solid white",
                        }}
                      >
                        Date
                      </TableCell>
                    ) : (
                      <TableCell
                        sx={{
                          position: "sticky",
                          left: 0,
                          zIndex: 2,
                          textAlign: "center",
                          fontSize: "1.2rem",
                          fontWeight: "bold",
                          borderBottom: "2px solid black",
                          fontFamily: "Times New Roman",
                          backgroundColor: selectedTheme.main,
                          whiteSpace: "nowrap",
                          borderRight: "1px solid white",
                        }}
                      >
                        Month
                      </TableCell>
                    )}

                    <TableCell
                      sx={{
                        zIndex: 1,
                        textAlign: "center",
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        borderBottom: "2px solid black",
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                        whiteSpace: "nowrap",
                        borderRight: "1px solid white",
                      }}
                    >
                      Run Hours
                    </TableCell>
                    <TableCell
                      sx={{
                        zIndex: 1,
                        textAlign: "center",
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        borderBottom: "2px solid black",
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                        whiteSpace: "nowrap",
                        borderRight: "1px solid white",
                      }}
                    >
                      Idle Hours
                    </TableCell>
                    <TableCell
                      sx={{
                        zIndex: 1,
                        textAlign: "center",
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        borderBottom: "2px solid black",
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                        whiteSpace: "nowrap",
                        borderRight: "1px solid white",
                      }}
                    >
                      Working Hours
                    </TableCell>
                    <TableCell
                      sx={{
                        zIndex: 1,
                        textAlign: "center",
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        borderBottom: "2px solid black",
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                        whiteSpace: "nowrap",
                        borderRight: "1px solid white",
                      }}
                    >
                      Moves
                    </TableCell>
                    <TableCell
                      sx={{
                        zIndex: 1,
                        textAlign: "center",
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        borderBottom: "2px solid black",
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                        whiteSpace: "nowrap",
                        borderRight: "1px solid white",
                      }}
                    >
                      20 Feet Moves
                    </TableCell>
                    <TableCell
                      sx={{
                        zIndex: 1,
                        textAlign: "center",
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        borderBottom: "2px solid black",
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                        whiteSpace: "nowrap",
                        borderRight: "1px solid white",
                      }}
                    >
                      40 Feet Moves
                    </TableCell>
                    <TableCell
                      sx={{
                        zIndex: 1,
                        textAlign: "center",
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        borderBottom: "2px solid black",
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                        whiteSpace: "nowrap",
                        borderRight: "1px solid white",
                      }}
                    >
                      Avg.Moves/Hr
                    </TableCell>
                    <TableCell
                      sx={{
                        zIndex: 1,
                        textAlign: "center",
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        borderBottom: "2px solid black",
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                        whiteSpace: "nowrap",
                        borderRight: "1px solid white",
                      }}
                    >
                      Avg.time/Moves(min)
                    </TableCell>
                    <TableCell
                      sx={{
                        zIndex: 1,
                        textAlign: "center",
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        borderBottom: "2px solid black",
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                        whiteSpace: "nowrap",
                        borderRight: "1px solid white",
                      }}
                    >
                      Fuel Cons(L)
                    </TableCell>
                    <TableCell
                      sx={{
                        zIndex: 1,
                        textAlign: "center",
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        borderBottom: "2px solid black",
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                        whiteSpace: "nowrap",
                        borderRight: "1px solid white",
                      }}
                    >
                      Fuel Cons Rate(L/Hrs)
                    </TableCell>
                    <TableCell
                      sx={{
                        zIndex: 1,
                        textAlign: "center",
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        borderBottom: "2px solid black",
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                        whiteSpace: "nowrap",
                        borderRight: "1px solid white",
                      }}
                    >
                      Avg. Moves(L/Moves)
                    </TableCell>
                    <TableCell
                      sx={{
                        zIndex: 1,
                        textAlign: "center",
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        borderBottom: "2px solid black",
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                        whiteSpace: "nowrap",
                      }}
                    >
                      Moved Load
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {consolidatedReportDetails &&
                    consolidatedReportDetails
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((item, index) => (
                        <TableRow key={index}>
                          <TableCell
                            sx={{
                              position: "sticky",
                              left: 0,
                              zIndex: 2,
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                              backgroundColor: selectedTheme.light,
                              whiteSpace: "nowrap",
                            }}
                          >
                            {item.Dat_0}
                          </TableCell>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                            }}
                          >
                            {item.Dat_1}
                          </TableCell>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                            }}
                          >
                            {item.Dat_2}
                          </TableCell>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                            }}
                          >
                            {item.Dat_3}
                          </TableCell>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                            }}
                          >
                            {item.Dat_4}
                          </TableCell>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                            }}
                          >
                            {item.Dat_5}
                          </TableCell>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                            }}
                          >
                            {item.Dat_6}
                          </TableCell>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                            }}
                          >
                            {item.Dat_7}
                          </TableCell>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                            }}
                          >
                            {item.Dat_8}
                          </TableCell>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                            }}
                          >
                            {item.Dat_9}
                          </TableCell>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                            }}
                          >
                            {item.Dat_10}
                          </TableCell>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                            }}
                          >
                            {item.Dat_11}
                          </TableCell>
                          <TableCell
                            sx={{
                              textAlign: "center",
                              fontSize: "1.2rem",
                              borderBottom: "1px solid black",
                              fontFamily: "Times New Roman",
                              padding: 1,
                            }}
                          >
                            {item.Dat_12}
                          </TableCell>
                        </TableRow>
                      ))}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              rowsPerPageOptions={[14, 15]}
              component="div"
              count={consolidatedReportDetails.length}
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
          </Grid>
        ) : (
          ""
        )}
      </Grid>
    </Grid>
  );
};

export default ReachStackerConsolidatedReport;
