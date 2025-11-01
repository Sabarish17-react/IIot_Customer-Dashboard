// MasterDetailTable.js
import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Collapse,
  IconButton,
  Typography,
  Grid,
  MenuItem,
  FormControl,
  Select,
  ToggleButtonGroup,
  ToggleButton,
  TextField,
  Button,
  InputLabel,
  Card,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { Weighthemes } from "../Themes/WeighThemes";
import WeighNavbar from "../Navbar/WeighNavbar";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import dayjs from "dayjs";
import SearchIcon from "@mui/icons-material/Search";
import axios from "axios";
import DetailTable from "./DetailTable";
import Papa from "papaparse";

const Weighdashboard = () => {
  const [expandedRow, setExpandedRow] = useState(null);
  const [from, setFrom] = useState(
    dayjs().startOf("month").format("YYYY-MM-DD")
  );

  const [to, setTo] = useState(dayjs().endOf("month").format("YYYY-MM-DD"));
  const [materialName, setMaterialName] = useState("All");
  const [materialListItem, setMaterialListItem] = useState([]);
  const [weightType, setWeightType] = useState("All");
  const [alignment, setAlignment] = React.useState("Inward");
  const [searchQuery, setSearchQuery] = useState("");
  const [infoData, setInfoData] = useState([]);

  const handleRowClick = (index) => {
    setExpandedRow((prevExpandedRow) =>
      prevExpandedRow === index ? null : index
    );
  };
  const handleChange = (event, newAlignment) => {
    setAlignment(newAlignment);
  };

  // const handleRowClick = (index) => {
  //   alert("clicked");
  //   setExpandedRow((prevExpandedRows) => {
  //     if (prevExpandedRows.includes(index)) {
  //       // If row is already expanded, remove it
  //       return prevExpandedRows.filter((rowIndex) => rowIndex !== index);
  //     } else {
  //       // If row is not expanded, add it to the list
  //       return [...prevExpandedRows, index];
  //     }
  //   });
  // };
  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleMaterialChange = () => {
    const payload = {
      json_type: "material list",
      from: dayjs(from).format("YYYY-MM-DD"),
      to: dayjs(to).format("YYYY-MM-DD"),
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

  const handleGetData = (from, to, weightType, materialName) => {
    console.log(from);
    console.log(to);
    console.log(weightType);
    console.log(materialName);
    const payload = {
      json_type: "available data",
      from: dayjs(from).format("YYYY-MM-DD"),
      to: dayjs(to).format("YYYY-MM-DD"),
      weigh_type: weightType,
      mat: materialName,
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

        let weighInfo = JsonData.data.map((item) => ({
          dateInfo: item.Date,
          count: item.Count,
          total: item.Total,
          subData: item.Data,
        }));
        setInfoData(weighInfo);
        console.log(weighInfo);
      });
  };

  const exportToCSV = () => {
    const csvData = [];
    // Push headers
    csvData.push([
      "Date Out",
      "Ticket",
      "Material Name",
      "Supplier/Customer",
      "Vechile No",
      "Net Weight",
      "Plant",
      "Load Time",
      "Empty Time",
    ]);

    // Push data rows
    infoData.forEach((row) => {
      row.subData.forEach((subRow) => {
        csvData.push([
          row.dateInfo,
          subRow.Ticket,
          subRow.Mat_Name,
          subRow.Supp_Name,
          subRow.Vehicle,
          subRow.Net_weight,
          subRow.Plant,
          subRow.Load_Tim,
          subRow.Empty_Tim,
        ]);
      });
    });
    console.log(csvData);
    // Convert data to CSV format
    const csv = Papa.unparse(csvData);

    // Create a Blob containing the CSV data
    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "weigh_data.csv";
    link.click();
  };

  useEffect(() => {
    handleMaterialChange(from, to);
  }, [from, to]);

  useEffect(() => {
    handleGetData(from, to, materialName, weightType);
  }, [from, to, materialName, weightType]);

  return (
    <React.Fragment>
      <WeighNavbar />
      <Card sx={{ height: "100%", width: "100%" }}>
        <Grid
          item
          xs={12}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "1rem",
          }}
        >
          <Grid item xs={6}>
            <Typography
              sx={{
                fontFamily: "Times New Roman",
                fontSize: "2rem",
                letterSpacing: 2,
                fontWeight: "bold",
              }}
            >
              Weigh Bridge
            </Typography>
          </Grid>
        </Grid>

        <Grid
          item
          xs={12}
          md={12}
          lg={12}
          sx={{
            marginTop: "1rem",
            marginLeft: "1.2rem",
            marginRight: "1.2rem",
          }}
        >
          <Grid item xs={12}>
            <Paper elevation={3}>
              <TableContainer>
                <Table>
                  <TableRow>
                    <TableCell
                      sx={{
                        width: "20%",
                        borderBottom: "none",
                        paddingLeft: "2rem",
                      }}
                    >
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={["DatePicker"]}>
                          <DatePicker
                            openTo="day"
                            views={["day", "month", "year"]}
                            format="YYYY-MM-DD"
                            slotProps={{
                              layout: {
                                sx: {
                                  [`.${pickersLayoutClasses.toolBar}`]: {
                                    "& .MuiInputBase-input-MuiOutlinedInput-input":
                                      {
                                        fontSize: "5rem !important",
                                        height: "5em !important",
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
                                        color: `${Weighthemes.bgColor.main} !important`,
                                      },
                                    "& .MuiInputBase-input-MuiOutlinedInput-input":
                                      {
                                        fontSize: "5rem !important",
                                        height: "5em !important",
                                      },
                                  },
                                },
                              },
                            }}
                            className="datepicker"
                            value={dayjs(from)}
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
                        width: "20%",
                        borderBottom: "none",
                      }}
                    >
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={["DatePicker"]}>
                          <DatePicker
                            openTo="day"
                            views={["day", "month", "year"]}
                            format="YYYY-MM-DD"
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
                            className="datepicker"
                            value={dayjs(to)}
                            onChange={(newValue) => {
                              setTo(newValue);
                            }}
                            label="Select to Date"
                          />
                        </DemoContainer>
                      </LocalizationProvider>
                    </TableCell>
                    <TableCell
                      sx={{
                        width: "20%",
                        borderBottom: "none",
                        paddingTop: "23px",
                      }}
                    >
                      <FormControl fullWidth variant="outlined">
                        <InputLabel id="material-select-label">
                          Select a Material
                        </InputLabel>
                        <Select
                          labelId="material-select-label"
                          value={materialName}
                          label=" Select a Material"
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
                    <TableCell
                      sx={{
                        width: "20%",
                        borderBottom: "none",
                        paddingTop: "23px",
                      }}
                    >
                      <FormControl fullWidth variant="outlined">
                        <InputLabel id="weight-select-label">
                          Select a weight type
                        </InputLabel>
                        <Select
                          labelId="weight-select-label"
                          label=" Select a weight type"
                          value={weightType}
                          onChange={(e) => {
                            setWeightType(e.target.value);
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
                      {/* <ToggleButtonGroup
                      sx={{ paddingTop: "0.5rem" }}
                      value={alignment}
                      exclusive
                      onChange={handleChange}
                      aria-label="Platform"
                    >
                      <ToggleButton
                        value="Inward"
                        style={{
                          backgroundColor:
                            alignment === "Inward"
                              ? `${Weighthemes.bgColor.main}`
                              : "white",
                          color: alignment === "Inward" ? "white" : "black",
                          width: 200,
                          height: "3.5rem",
                          fontSize: "1.1rem",
                        }}
                      >
                        Inward
                      </ToggleButton>
                      <ToggleButton
                        value="Outward"
                        style={{
                          backgroundColor:
                            alignment === "Outward"
                              ? `${Weighthemes.bgColor.main}`
                              : "white",
                          color: alignment === "Outward" ? "white" : "black",
                          width: 200,
                          height: "3.5rem",
                          fontSize: "1.1rem",
                        }}
                      >
                        Outward
                      </ToggleButton>
                    </ToggleButtonGroup> */}
                    </TableCell>

                    <TableCell
                      sx={{
                        borderBottom: "none",
                        paddingLeft: "80px",
                        paddingTop: "23px",
                      }}
                    >
                      <Button
                        variant="contained"
                        style={{
                          backgroundColor: `${Weighthemes.bgColor.main}`,
                          width: 150,
                          height: 50,
                        }}
                        onClick={(e) => {
                          handleGetData(from, to, weightType, materialName);
                        }}
                      >
                        Get Data
                      </Button>
                    </TableCell>
                    <TableCell
                      sx={{
                        borderBottom: "none",
                        paddingLeft: "80px",
                        paddingTop: "23px",
                      }}
                    >
                      <Button
                        variant="contained"
                        style={{
                          backgroundColor: `${Weighthemes.bgColor.main}`,
                          width: 150,
                          height: 50,
                        }}
                        onClick={exportToCSV}
                      >
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>
        </Grid>

        <Grid
          item
          xs={12}
          sx={{
            marginLeft: "1.2rem",
            marginRight: "1.2rem",
            marginTop: "1rem",
            marginBottom: "2rem",
          }}
        >
          <Paper elevation={3}>
            <TableContainer style={{ width: "100%" }}>
              <Table aria-label="collapsible table">
                <TableBody>
                  {infoData.map((row, index) => (
                    <React.Fragment key={row.id}>
                      <TableRow>
                        <TableCell
                          style={{
                            display: "flex",
                            justifyContent: "left",
                            alignItems: "center",
                          }}
                        >
                          <Grid xs={4}>
                            <IconButton
                              aria-label="expand row"
                              size="small"
                              onClick={(e) => {
                                // e.stopPropagation();
                                handleRowClick(index);
                              }}
                            >
                              {expandedRow === index ? (
                                <KeyboardArrowUpIcon />
                              ) : (
                                <KeyboardArrowDownIcon />
                              )}
                            </IconButton>
                          </Grid>
                          <Grid xs={4} sx={{ paddingLeft: "2rem" }}>
                            <Typography
                              sx={{ fontSize: "1.2rem", color: "#006852" }}
                            >
                              Date Out : {row.dateInfo} ( count = {row.count} ,
                              Net Total ={row.total})
                            </Typography>
                          </Grid>
                        </TableCell>
                        <TableCell align="right">
                          <TextField
                            sx={{
                              width: 300,
                              height: 30,
                              border: "1px solid #e6e6e6 ",
                              borderRadius: "2px",
                              textAlign: "center",
                            }}
                            variant="standard"
                            type="text"
                            placeholder="Search here..."
                            value={row.searchQuery}
                            onChange={(e) => {
                              handleSearchChange(e, index);
                            }}
                            autoComplete="off"
                            InputProps={{
                              disableUnderline: true,
                              style: {
                                fontFamily: "Times New Roman",
                                fontSize: "1.15rem",
                                paddingLeft: "2rem",
                                textAlign: "center",
                              },
                              endAdornment: (
                                <SearchIcon
                                  sx={{
                                    position: "absolute",
                                    pointerEvents: "none",
                                    right: "10px",
                                    top: "50%", // Position vertically in the middle
                                    transform: "translateY(-50%)", // Adjust this value to position the icon vertically
                                  }}
                                />
                              ),
                            }}
                          />
                        </TableCell>
                      </TableRow>
                      <Collapse
                        // in={expandedRow.includes(index)}
                        in={expandedRow === index}
                        timeout="auto"
                        unmountOnExit
                        style={{ width: 1 }}
                      >
                        <DetailTable
                          details={row.subData}
                          dateInfo={row.dateInfo}
                          searchQuery={searchQuery} // Pass the search query to DetailTable
                        />
                      </Collapse>
                    </React.Fragment>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Card>
    </React.Fragment>
  );
};

export default Weighdashboard;
