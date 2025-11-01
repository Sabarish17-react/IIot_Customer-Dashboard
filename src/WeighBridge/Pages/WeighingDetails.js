import React from "react";
import WeighNavbar from "../Navbar/WeighNavbar";
import {
  Card,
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
  TablePagination,
  TableRow,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { useState } from "react";
import dayjs from "dayjs";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Weighthemes } from "../Themes/WeighThemes";
import axios from "axios";
import { useEffect } from "react";
import Weighbridgechart from "../Containers/Weighbridgechart";
const date = new Date();
const YEAR = date.getFullYear();

const WeighingDetails = () => {
  const [macSelect, setMacSelect] = useState("All");
  const [machineSelect, setMachineSelect] = useState("WB-101");
  const [materialName, setMaterialName] = useState("All");
  const [materialListItem, setMaterialListItem] = useState([]);
  const [month, setMonth] = useState(dayjs());
  const [year, setYear] = useState(dayjs());
  const [toggleMY, setToggleMY] = useState("year");
  const [rowsPerPage, setRowsPerPage] = useState(6);
  const [page, setPage] = useState(0);
  const [yearpage, setYearPage] = useState(0);
  const [totyearData, setTotyearData] = useState([]);
  const [monthData, setMonthData] = useState([]);
  const [monDatechart, setMonDateChart] = useState([]);
  const [moninnetweight, setMonInnetWeight] = useState([]);
  const [monoutnetweight, setMonthOutNetWeight] = useState([]);
  const [monthinward, setMonthInward] = useState([]);
  const [monthoutward, setMonthOutward] = useState([]);
  const [yearChart, setYearChart] = useState([]);
  const [yearInnetWeight, setyearInnetWeight] = useState([]);
  const [yearoutnetWeight, setYearOutnetWeight] = useState([]);
  const [yearoutward, setYearOutward] = useState([]);
  const [yearinward, setYearInward] = useState([]);
  const [pageweight, setPageWeight] = useState(0);
  const [yearpageweight, setYearPageWeight] = useState(0);

  const columnsData = [
    {
      label: toggleMY === "month" ? "Date" : "Month",
      align: "left",
      width: "30%",
    },
    {
      label: "Inward",
      align: "left",
      width: "30%",
    },
    {
      label: "Outward",
      align: "left",
      width: "30%",
    },
  ];

  const columnsDataWeight = [
    {
      label: toggleMY === "month" ? "Date" : "Month",
      align: "left",
      width: "30%",
    },
    {
      label: "Inward(t)",
      align: "left",
      width: "30%",
    },
    {
      label: "Outward(t)",
      align: "left",
      width: "30%",
    },
  ];

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    setYearPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
    setYearPage(0);
  };
  const handleChangePageWeight = (event, newPage) => {
    setPageWeight(newPage);
    setYearPageWeight(newPage);
  };

  const handleChangeRowsPerPageweight = (event) => {
    setRowsPerPage(+event.target.value);
    setPageWeight(0);
    setYearPageWeight(0);
  };

  const handleMonthChange = () => {
    const payload = {
      json_type: "consumption month",
      type: "month",
      month: dayjs(month).format("MMMM"),
      year: dayjs(year).format("YYYY"),
      mat: materialName,
      weigh_type: macSelect,
    };

    console.log(payload);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/weighbridge__dashboard",
        JSON.stringify(payload),
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((res) => {
        const JsonData = JSON.parse(res.data);
        console.log(JsonData);
        let date = [];
        let inward = [];
        let outward = [];
        let inwnetweight = [];
        let outnetweight = [];
        let monthwiseDetails = JsonData.data.map((item) => ({
          date: item.date,
          outnetweight: item.outnetweight,
          inwnetweight: item.inwnetweight,
          inward: item.inward,
          outward: item.outward,
        }));

        setMonthData(monthwiseDetails);
        console.log(monthwiseDetails);
        for (let x in JsonData.data) {
          date.push(JsonData.data[x].date);
          inward.push(JsonData.data[x].inward);
          outward.push(JsonData.data[x].outward);
          inwnetweight.push(JsonData.data[x].inwnetweight);
          outnetweight.push(JsonData.data[x].outnetweight);
        }
        setMonDateChart(date);
        setMonInnetWeight(inwnetweight);
        setMonthOutNetWeight(outnetweight);
        setMonthInward(inward);
        setMonthOutward(outward);
      });
  };
  const handleYearChange = () => {
    const payload = {
      json_type: "consumption year",
      year: dayjs(year).format("YYYY"),
      mat: materialName,
      weigh_type: macSelect,
    };

    console.log(payload);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/weighbridge__dashboard",
        JSON.stringify(payload),
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((res) => {
        const JsonData = JSON.parse(res.data);
        console.log(JsonData);
        let month = [];
        let yearinwnetweight = [];
        let yearoutnetweight = [];
        let yearinward = [];
        let yearoutward = [];

        let yearwiseDetails = JsonData.data.map((item) => ({
          month: item.month,
          outnetweight: item.outnetweight,
          inwnetweight: item.inwnetweight,
          inward: item.inward,
          outward: item.outward,
        }));

        setTotyearData(yearwiseDetails);
        console.log(yearwiseDetails);
        for (let x in JsonData.data) {
          month.push(JsonData.data[x].month);
          yearinwnetweight.push(JsonData.data[x].inwnetweight);
          yearoutnetweight.push(JsonData.data[x].outnetweight);
          yearinward.push(JsonData.data[x].inward);
          yearoutward.push(JsonData.data[x].outward);
        }
        setYearChart(month);
        setyearInnetWeight(yearinwnetweight);
        setYearOutnetWeight(yearoutnetweight);
        setYearInward(yearinward);
        setYearOutward(yearoutward);
      });
  };

  const handleMaterialChange = () => {
    console.log(toggleMY);
    const payload = {
      json_type: "material list",
      from: dayjs(month).startOf("month").format("YYYY-MM-DD"),
      to: dayjs(month).endOf("month").format("YYYY-MM-DD"),
    };

    console.log(payload);

    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/weighbridge__dashboard",
        JSON.stringify(payload),
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((res) => {
        const JsonData = JSON.parse(res.data);
        console.log(JsonData);

        let materialInfoList =
          JsonData &&
          JsonData.data.map((item) => ({
            material: item.name,
          }));

        setMaterialListItem(materialInfoList);
        console.log(materialInfoList);
      });
  };

  useEffect(() => {
    handleMaterialChange();
  }, [month, year]);

  useEffect(() => {
    if (toggleMY === "month") {
      handleMonthChange();
    } else if (toggleMY === "year") {
      handleYearChange();
    }
  }, [month, year, toggleMY, macSelect, materialName]);

  const emptyRows =
    toggleMY === "month"
      ? rowsPerPage -
        Math.min(rowsPerPage, monthData.length - page * rowsPerPage)
      : rowsPerPage -
        Math.min(rowsPerPage, totyearData.length - page * rowsPerPage);

  const emptyRows2 =
    toggleMY === "month"
      ? rowsPerPage -
        Math.min(rowsPerPage, monthData.length - pageweight * rowsPerPage)
      : rowsPerPage -
        Math.min(rowsPerPage, totyearData.length - pageweight * rowsPerPage);

  return (
    <React.Fragment>
      <Card sx={{ height: 1210, width: "100%" }}>
        <WeighNavbar />

        <Grid
          item
          xs={12}
          md={12}
          lg={12}
          style={{
            marginTop: "1rem",
            marginLeft: "1.3rem",
            marginRight: "1.3rem",
            marginBottom: "-2px",
          }}
        >
          <Paper elevation={3}>
            <Table size="small">
              <TableBody>
                <TableRow>
                  <TableCell
                    style={{
                      width: "20%",
                      borderBottom: "none",
                      borderRight: "3px solid #006852",
                      padding: "5px 0px 5px 22px",
                      fontWeight: "bold",
                      fontFamily: "Times New Roman",
                      fontSize: "1.4rem",
                    }}
                  >
                    Machine Selection
                  </TableCell>
                  <TableCell
                    style={{
                      width: "20%",
                      borderBottom: "none",
                      borderRight: "3px solid #006852",
                      padding: "5px 0px 5px 22px",
                      fontWeight: "bold",
                      fontFamily: "Times New Roman",
                      fontSize: "1.4rem",
                    }}
                  >
                    Material Type
                  </TableCell>
                  <TableCell
                    style={{
                      width: "20%",
                      borderBottom: "none",
                      borderRight: "3px solid #006852",
                      padding: "5px 0px 5px 22px",
                      fontWeight: "bold",
                      fontFamily: "Times New Roman",
                      fontSize: "1.4rem",
                    }}
                  >
                    Material Name
                  </TableCell>
                  <TableCell
                    rowSpan={2}
                    align="center"
                    style={{
                      width: "20%",
                      borderBottom: "none",
                      borderRight: "3px solid #006852",
                    }}
                  >
                    <Grid>
                      <ToggleButtonGroup
                        color="primary"
                        value={toggleMY}
                        onChange={(event) => {
                          setToggleMY(event.target.value);
                          if (event.target.value === "month") {
                            handleMonthChange();
                          } else {
                            handleYearChange();
                          }
                        }}
                        exclusive={true}
                        sx={{
                          height: 45,
                          "& .MuiToggleButton-root": {
                            backgroundColor: `${Weighthemes.main.color3}`,
                            border: `1px solid white`,
                            fontFamily: `${Weighthemes.font.family}`,
                            color: "black",
                            fontSize: "1.2rem",

                            "&:not(:first-of-type)": {
                              borderLeft: `1px solid white`,
                            },
                            "&:hover": {
                              backgroundColor: `${Weighthemes.main.color3}`,
                            },
                          },
                          "& .Mui-selected ": {
                            backgroundColor: `${Weighthemes.main.color1} !important`,
                            color: `white !important`,
                            fontFamily: `${Weighthemes.font.family} !important`,
                            fontSize: "1.2rem !important",
                          },
                        }}
                      >
                        <ToggleButton value="month">Month</ToggleButton>
                        <ToggleButton value="year">Year</ToggleButton>
                      </ToggleButtonGroup>
                    </Grid>
                  </TableCell>
                  <TableCell
                    rowSpan={2}
                    align="center"
                    sx={{ width: "20%", borderBottom: "none" }}
                  >
                    <Grid>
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
                            onYearChange={(newYear) => {
                              setMonth(newYear);
                              handleMonthChange();
                              console.log(dayjs(newYear).format("MMM"));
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
                                        color: `${Weighthemes.bgColor.main} !important`,
                                      },
                                  },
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
                                        color: `${Weighthemes.bgColor.main} !important`,
                                      },
                                  },
                                },
                              },
                            }}
                            views={["year"]}
                            value={year}
                            onChange={(newYear) => {
                              setYear(newYear);
                            }}
                          />
                        </LocalizationProvider>
                      )}
                    </Grid>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    align="center"
                    style={{
                      width: "20%",
                      borderBottom: "none",
                      borderRight: "3px solid #006852",
                    }}
                  >
                    <FormControl variant="standard" sx={{ width: 250 }}>
                      <Select
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.4rem",
                        }}
                        value={machineSelect}
                        disableUnderline
                        onChange={(e) => {
                          setMachineSelect(e.target.value);
                        }}
                      >
                        <MenuItem
                          style={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                          }}
                          value={"WB-101"}
                        >
                          WB -101
                        </MenuItem>
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell
                    align="center"
                    style={{
                      width: "20%",
                      borderBottom: "none",
                      borderRight: "3px solid #006852",
                    }}
                  >
                    <FormControl variant="standard" sx={{ width: 250 }}>
                      <Select
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.4rem",
                        }}
                        value={macSelect}
                        disableUnderline
                        onChange={(e) => {
                          setMacSelect(e.target.value);
                        }}
                      >
                        <MenuItem
                          value={"Inward"}
                          style={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                          }}
                        >
                          Inward
                        </MenuItem>
                        <MenuItem
                          style={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                          }}
                          value={"Outward"}
                        >
                          Outward
                        </MenuItem>
                        <MenuItem
                          style={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                          }}
                          value={"All"}
                        >
                          All
                        </MenuItem>
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell
                    align="center"
                    style={{
                      width: "20%",
                      borderBottom: "none",
                      borderRight: "3px solid #006852",
                    }}
                  >
                    <FormControl variant="standard" sx={{ width: 250 }}>
                      <Select
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.3rem",
                        }}
                        labelId="material-select-label"
                        value={materialName}
                        label=" Select a Material"
                        disableUnderline
                        onChange={(e) => {
                          setMaterialName(e.target.value);
                        }}
                      >
                        <MenuItem value={"All"}>All</MenuItem>
                        {materialListItem &&
                          materialListItem.map((item, key) => {
                            return (
                              <MenuItem key={key} value={item.material}>
                                {item.material}
                              </MenuItem>
                            );
                          })}
                      </Select>
                    </FormControl>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Paper>
        </Grid>

        <Grid
          item
          container
          xs={12}
          sx={{
            paddingLeft: "1.3rem",
            paddingRight: "1.3rem",
            marginTop: "1rem",
          }}
        >
          <Grid
            item
            xs={12}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Grid item xs={4}>
              <Paper elevation={3}>
                <TableContainer sx={{ height: 440 }}>
                  <Table
                    stickyHeader
                    aria-label="sticky table"
                    sx={{ padding: 1 }}
                  >
                    <TableHead>
                      <TableRow>
                        {columnsData.map((item) => (
                          <TableCell
                            key={item.label}
                            align={item.align}
                            style={{
                              width: item.width,
                              fontSize: "1.5rem",
                              fontFamily: "Times New Roman",
                              color: "#FFFFFF",
                              backgroundColor: "#006852",
                            }}
                          >
                            {item.label}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {toggleMY === "month" ? (
                        <React.Fragment>
                          {monthData &&
                            monthData
                              .slice(
                                page * rowsPerPage,
                                page * rowsPerPage + rowsPerPage
                              )
                              .map((item, id) => {
                                return (
                                  <TableRow>
                                    <TableCell
                                      style={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.2rem",
                                        borderBottom: "2px solid #006852",
                                      }}
                                    >
                                      {item.date}
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.2rem",
                                        borderBottom: "2px solid #006852",
                                      }}
                                    >
                                      {item.inward}
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.2rem",
                                        borderBottom: "2px solid #006852",
                                      }}
                                    >
                                      {item.outward}
                                    </TableCell>
                                  </TableRow>
                                );
                              })}
                        </React.Fragment>
                      ) : (
                        <React.Fragment>
                          {totyearData &&
                            totyearData
                              .slice(
                                yearpage * rowsPerPage,
                                yearpage * rowsPerPage + rowsPerPage
                              )
                              .map((item, id) => {
                                return (
                                  <TableRow>
                                    <TableCell
                                      style={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.2rem",
                                        borderBottom: "2px solid #006852",
                                      }}
                                    >
                                      {item.month}
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.2rem",
                                        borderBottom: "2px solid #006852",
                                      }}
                                    >
                                      {item.inward}
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.2rem",
                                        borderBottom: "2px solid #006852",
                                      }}
                                    >
                                      {item.outward}
                                    </TableCell>
                                  </TableRow>
                                );
                              })}
                        </React.Fragment>
                      )}

                      {emptyRows > 0 && (
                        <TableRow
                          style={{
                            height: 53 * emptyRows,
                          }}
                        >
                          <TableCell colSpan={6} />
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
                <TablePagination
                  rowsPerPageOptions={[6, 12, 20]}
                  component="div"
                  count={
                    toggleMY === "month" ? monthData.length : totyearData.length
                  }
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                />
              </Paper>
            </Grid>

            <Grid item xs={8}>
              <Paper elevation={3} sx={{ height: 490 }}>
                {toggleMY === "month" && (
                  <Weighbridgechart
                    seriesName={"value"}
                    xAxis={monDatechart}
                    inward={monthinward}
                    outward={monthoutward}
                    interval={0}
                    rotate={30}
                    width="100%"
                    height="490"
                    yr={`${dayjs(month).format("MMMM  YYYY")}`}
                    gap={50}
                  />
                )}
                {toggleMY === "year" && (
                  <Weighbridgechart
                    seriesName={"value"}
                    xAxis={yearChart}
                    inward={yearinward}
                    outward={yearoutward}
                    interval={0}
                    rotate={0}
                    width="100%"
                    height="450"
                    yr={year ? dayjs(year).format("YYYY") : YEAR}
                    gap={50}
                  />
                )}
              </Paper>
            </Grid>
          </Grid>
        </Grid>
        <Grid
          item
          container
          xs={12}
          sx={{
            paddingLeft: "1.3rem",
            paddingRight: "1.3rem",
            marginTop: "1rem",
          }}
        >
          <Grid
            item
            xs={12}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Grid item xs={4}>
              <Paper elevation={3}>
                <TableContainer sx={{ height: 440 }}>
                  <Table
                    stickyHeader
                    aria-label="sticky table"
                    sx={{ padding: 1 }}
                  >
                    <TableHead>
                      <TableRow>
                        {columnsDataWeight.map((item) => (
                          <TableCell
                            key={item.label}
                            align={item.align}
                            style={{
                              width: item.width,
                              fontSize: "1.5rem",
                              fontFamily: "Times New Roman",
                              color: "#FFFFFF",
                              backgroundColor: "#006852",
                            }}
                          >
                            {item.label}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {toggleMY === "month" ? (
                        <React.Fragment>
                          {monthData &&
                            monthData
                              .slice(
                                pageweight * rowsPerPage,
                                pageweight * rowsPerPage + rowsPerPage
                              )
                              .map((item, id) => {
                                return (
                                  <TableRow>
                                    <TableCell
                                      style={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.2rem",
                                        borderBottom: "2px solid #006852",
                                      }}
                                    >
                                      {item.date}
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.2rem",
                                        borderBottom: "2px solid #006852",
                                      }}
                                    >
                                      {item.inwnetweight}
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.2rem",
                                        borderBottom: "2px solid #006852",
                                      }}
                                    >
                                      {item.outnetweight}
                                    </TableCell>
                                  </TableRow>
                                );
                              })}
                        </React.Fragment>
                      ) : (
                        <React.Fragment>
                          {totyearData &&
                            totyearData
                              .slice(
                                yearpageweight * rowsPerPage,
                                yearpageweight * rowsPerPage + rowsPerPage
                              )
                              .map((item, id) => {
                                return (
                                  <TableRow>
                                    <TableCell
                                      style={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.2rem",
                                        borderBottom: "2px solid #006852",
                                      }}
                                    >
                                      {item.month}
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.2rem",
                                        borderBottom: "2px solid #006852",
                                      }}
                                    >
                                      {item.inwnetweight}
                                    </TableCell>
                                    <TableCell
                                      style={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.2rem",
                                        borderBottom: "2px solid #006852",
                                      }}
                                    >
                                      {item.outnetweight}
                                    </TableCell>
                                  </TableRow>
                                );
                              })}
                        </React.Fragment>
                      )}

                      {emptyRows2 > 0 && (
                        <TableRow
                          style={{
                            height: 53 * emptyRows,
                          }}
                        >
                          <TableCell colSpan={6} />
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
                <TablePagination
                  rowsPerPageOptions={[6, 12, 20]}
                  component="div"
                  count={
                    toggleMY === "month" ? monthData.length : totyearData.length
                  }
                  rowsPerPage={rowsPerPage}
                  page={pageweight}
                  onPageChange={handleChangePageWeight}
                  onRowsPerPageChange={handleChangeRowsPerPageweight}
                />
              </Paper>
            </Grid>

            <Grid item xs={8}>
              <Paper elevation={3} sx={{ height: 490 }}>
                {toggleMY === "month" && (
                  <Weighbridgechart
                    seriesName={"Netvalue"}
                    xAxis={monDatechart}
                    inward={moninnetweight}
                    outward={monoutnetweight}
                    interval={0}
                    rotate={30}
                    width="100%"
                    height="490"
                    yr={`${dayjs(month).format("MMMM  YYYY")}`}
                    gap={50}
                  />
                )}
                {toggleMY === "year" && (
                  <Weighbridgechart
                    seriesName={"Netvalue"}
                    xAxis={yearChart}
                    inward={yearInnetWeight}
                    outward={yearoutnetWeight}
                    interval={0}
                    rotate={0}
                    width="100%"
                    height="460"
                    yr={year ? dayjs(year).format("YYYY") : YEAR}
                    gap={70}
                  />
                )}
              </Paper>
            </Grid>
          </Grid>
        </Grid>
      </Card>
    </React.Fragment>
  );
};

export default WeighingDetails;
