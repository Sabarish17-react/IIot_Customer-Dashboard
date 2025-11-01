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
import React from "react";
import { useState } from "react";

const BoomFuelReport = () => {
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);
  const [progress, setProgress] = useState(false);
  const maxDays = dayjs(from).subtract(-29, "day");
  const [downloadButtonOpen, SetDownloadButtonOpen] = useState(false);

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
                          <em>Select Machine Name</em>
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
                          views={["day", "month", "year"]}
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
                          views={["day", "month", "year"]}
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
                    {downloadButtonOpen === true ? (
                      <Button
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
                    ) : (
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
                    )}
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

export default BoomFuelReport;
