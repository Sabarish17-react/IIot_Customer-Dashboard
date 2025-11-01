import {
  Button,
  CircularProgress,
  FormControl,
  Grid,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import dayjs from "dayjs";
import React, { useState } from "react";

import {
  Document,
  Page,
  View,
  Text,
  PDFViewer,
  Image,
} from "@react-pdf/renderer";
import imgwhite from "../Images/download__1_-removebg-preview.png";
import axios from "axios";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";

const styles = {
  page: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    margin: 0,
    paddingLeft: 20,
  },
};

const SlmFuelPerformanceReport = () => {
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);
  const [progress, setProgress] = useState(false);
  const currentMonth = dayjs(from).startOf("month");
  const maxDays = currentMonth.endOf("month");
  const [itemList, setItemList] = useState("");
  const [changeItem, setChangeItem] = useState("");
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const who = useSelector((state) => state.defaultAsset.who);

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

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

  return (
    <Grid>
      <Grid item xs={12} sx={{ fontSize: 25, height: "100%" }}>
        <Paper elevation={3}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell
                    colSpan={5}
                    sx={{
                      textAlign: "center",
                      fontSize: "2rem",
                      fontWeight: "bold",
                      borderBottom: "2px solid black",
                      fontFamily: "Times New Roman",
                    }}
                  >
                    Fuel Performance Report
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell sx={{ width: "25%", borderBottom: "none" }}>
                    <FormControl sx={{ paddingTop: "8px" }} fullWidth>
                      <Select displayEmpty>
                        <MenuItem disabled value="">
                          <em>Select Plant Name</em>
                        </MenuItem>

                        <MenuItem></MenuItem>
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "25%",
                      borderBottom: "none",
                    }}
                  >
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DemoContainer components={["DatePicker"]}>
                        <DatePicker
                          openTo="day"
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
                          value={from}
                          onChange={(newValue) => {
                            setFrom(newValue);
                          }}
                          label="Select From Date"
                        />
                      </DemoContainer>
                    </LocalizationProvider>
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "25%",
                      borderBottom: "none",
                    }}
                  >
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DemoContainer components={["DatePicker"]}>
                        <DatePicker
                          openTo="day"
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
                          value={to}
                          defaultValue={from}
                          minDate={from}
                          maxDate={maxDays}
                          onChange={(newValue) => {
                            setTo(newValue);
                          }}
                          label="Select to Date"
                        />
                      </DemoContainer>
                    </LocalizationProvider>
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ width: "10%", borderBottom: "none" }}
                  >
                    <Button
                      disabled={progress ? true : false}
                      sx={{
                        minWidth: 128.23,
                        textTransform: "capitalize",
                        fontSize: "1.5rem",
                        color: "white",
                        fontFamily: "Times New Roman",
                        backgroundColor: "#006852",
                        "&:hover": {
                          backgroundColor: "#009978",
                        },
                      }}
                    >
                      {progress ? (
                        <CircularProgress color="inherit" />
                      ) : (
                        "View Pdf"
                      )}
                    </Button>
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ width: "10%", borderBottom: "none" }}
                  >
                    <Button
                      disabled
                      sx={{
                        textTransform: "capitalize",
                        fontSize: "1.5rem",
                        color: "white",
                        fontFamily: "Times New Roman",
                        backgroundColor: "#006852",
                        whiteSpace: "nowrap",
                        "&:hover": {
                          backgroundColor: "#009978",
                        },
                      }}
                    >
                      Excel Download
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default SlmFuelPerformanceReport;
