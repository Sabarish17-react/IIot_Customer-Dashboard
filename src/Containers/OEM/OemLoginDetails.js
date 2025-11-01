import React, { useEffect, useState } from "react";
import {
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Box,
  Paper,
  Typography,
  TextField,
  RadioGroup,
  Radio,
  FormControlLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Popover,
  TableFooter,
  FormControl,
  FormGroup,
  Checkbox,
  DialogActions,
  Tooltip,
} from "@mui/material";
import Oem_Navbar from "../../Components/NavBars/Oem_Navbar";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { setDefaultData } from "../../App/Features/setDefaultAsset";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import axios from "axios";
import { getStyle } from "../../Utilities/DynamicTheme";
import dayjs from "dayjs";
import { Icon } from "@iconify/react";
import Papa from "papaparse"; // Import PapaParse
import SearchIcon from "@mui/icons-material/Search"; // Import the search icon
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import DownloadForOfflineIcon from "@mui/icons-material/DownloadForOffline";

// Filter ranges
const mobileRanges = [
  { label: "0-10", value: "0-10" },
  { label: "10-50", value: "10-50" },
  { label: "50-100", value: "50-100" },
  { label: "100-200", value: "100-200" },
  { label: "200-500", value: "200-500" },
];

const websiteRanges = [
  { label: "0-10", value: "0-10" },
  { label: "10-50", value: "10-50" },
  { label: "50-100", value: "50-100" },
  { label: "100-200", value: "100-200" },
  { label: "200-500", value: "200-500" },
];
const accessrange = [
  { label: "M", value: "M" },
  { label: "W", value: "W" },
];

export default function ResponsiveTables() {
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const who = useSelector((state) => state.defaultAsset.who);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const dispatch = useDispatch();
  const location = useLocation();
  const item = location.state?.item; // Safely access item
  const [selectedOption, setSelectedOption] = useState("peopleVisited");
  const [data, setData] = useState([]);
  const [dataEmp, setDataEmp] = useState([]);
  const [datauserIdLog, setDataUserIdLog] = useState([]);
  const make = useSelector((state) => state.defaultAsset.make);
  const [selectedfromDate, setSelectedFromDate] = useState(
    dayjs().startOf("month")
  ); // Start of the current month
  const [selectedtoDate, setSelectedToDate] = useState(dayjs()); // Current date
  const [selectedfromDateFirst, setSelectedFromDateFirst] = useState(
    dayjs().startOf("month")
  ); // Start of the current month
  const [selectedtoDateFirst, setSelectedToDateFirst] = useState(dayjs()); // Current date
  const [exceldata, setExcelData] = useState("");
  const [seletedWho, setSelectedWho] = useState("OEM");
  const [openMobFilter, setOpenMobFilter] = useState(false);
  const [openWebFilter, setOpenWebFilter] = useState(false);
  const [openAccessFilter, setOpenAccessFilter] = useState(false);
  const [selectedMobRanges, setSelectedMobRanges] = useState([]);
  const [selectedWebRanges, setSelectedWebRanges] = useState([]);
  const [selectedAccessRanges, setSelectedAccessRanges] = useState([]);

  const [filterText, setFilterText] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);
  const [initialMobRanges, setInitialMobRanges] = useState([]);
  const [initialWebRanges, setInitialWebRanges] = useState([]);
  const [anchorElmob, setAnchorElMob] = useState(null);
  const [anchorElWeb, setAnchorElWeb] = useState(null);
  const [anchorElAccess, setAnchorElAccess] = useState(null);
  const [selectedCell, setSelectedCell] = useState({
    rowId: null,
    column: null,
  });

  const handleCellClick = (rowId, column) => {
    setSelectedCell({ rowId, column });
  };

  const handleChange = (event) => {
    setSelectedOption(event.target.value);
    setSelectedRowIndex(null);
    employeeBasedLog(selectedfromDateFirst, selectedtoDateFirst, seletedWho);
  };

  React.useEffect(() => {
    if (item) {
      dispatch(
        setDefaultData({
          productCode: "",
          assignedCode: "",
          make: "",
          updatedOn: "",
          who: who,
        })
      );
    }
  }, [item, dispatch, who]);

  // Handle row click
  const handleRowClick = (index, u_id) => {
    setSelectedRowIndex(selectedRowIndex === index ? null : index);
    const params = {
      json_type: "detailed log",
      user_id: userId,
      start: dayjs(selectedfromDate).format("YYYY-MM-DD"),
      end: dayjs(selectedtoDate).format("YYYY-MM-DD"),
      who: seletedWho,
      emp_no: u_id,
    };
    console.log(params);

    axios
      .post(
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/Customer__Dashboard__Log",
        JSON.stringify(params),
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((res) => {
        const dataLogUserid = JSON.parse(res.data);
        setDataUserIdLog(dataLogUserid.data);
      });
  };

  const datewiselog = () => {
    const params = {
      json_type: "datewise log",
      user_id: userId,
      start: dayjs(selectedfromDateFirst).format("YYYY-MM-DD"),
      end: dayjs(selectedtoDateFirst).format("YYYY-MM-DD"),
    };
    console.log(params);

    axios
      .post(
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/Customer__Dashboard__Log",
        JSON.stringify(params),
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((res) => {
        const dataLog = JSON.parse(res.data);
        setData(dataLog.data);
      });
  };

  const employeeBasedLog = (formattedFromDate, formattedToDate, seletedWho) => {
    const params = {
      json_type: "emp based log",
      user_id: userId,
      start: formattedFromDate.format("YYYY-MM-DD"),
      end: formattedToDate.format("YYYY-MM-DD"),
      who: seletedWho,
    };
    console.log(params);

    axios
      .post(
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/Customer__Dashboard__Log",
        JSON.stringify(params),
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((res) => {
        const dataLogEmp = JSON.parse(res.data);
        setDataEmp(dataLogEmp.data);
      });
  };

  const handleExcelDownload = () => {
    const params = {
      json_type: "overall log",
      user_id: "2468",
      start: dayjs(selectedfromDate).format("YYYY-MM-DD"),
      end: dayjs(selectedtoDate).format("YYYY-MM-DD"),
    };
    console.log(params);

    axios
      .post(
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/Customer__Dashboard__Log",
        JSON.stringify(params),
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((res) => {
        const dataLogExcel = JSON.parse(res.data);
        setExcelData(dataLogExcel.data);
        handleCSVDownload(dataLogExcel.data); // Pass data to handleCSVDownload
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  };

  const convertToCSVFilteredData = (excelData, filename) => {
    const csvData = [];
    // Default header
    const header = ["Name", "Access", "Login Time", "LogOut Time", "Duration"];

    csvData.push(header);

    excelData.forEach((item) => {
      // Base row data
      const rowData = [item.n, item.a, item.t_in, item.t_out, item.diff]; // Adjust based on item properties
      csvData.push(rowData);
    });

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename; // Filename for download
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCSVDownload = (excelData) => {
    convertToCSVFilteredData(excelData, "Overall_View_Data.csv"); // Corrected filename
  };

  useEffect(() => {
    datewiselog();
  }, [selectedtoDateFirst]);

  useEffect(() => {
    employeeBasedLog(selectedfromDateFirst, selectedtoDateFirst, seletedWho);
  }, [selectedtoDateFirst]);

  const totalmobileOem =
    selectedOption === "peopleVisited"
      ? data.reduce((total, row) => total + (parseFloat(row.mob_o) || 0), 0)
      : data.reduce((total, row) => total + (parseFloat(row.cmob_o) || 0), 0);
  const totalmobileDealer =
    selectedOption === "peopleVisited"
      ? data.reduce((total, row) => total + (parseFloat(row.mob_d) || 0), 0)
      : data.reduce((total, row) => total + (parseFloat(row.cmob_d) || 0), 0);
  const totalmobileCustomer =
    selectedOption === "peopleVisited"
      ? data.reduce((total, row) => total + (parseFloat(row.mob_c) || 0), 0)
      : data.reduce((total, row) => total + (parseFloat(row.cmob_c) || 0), 0);
  const totalwebOem =
    selectedOption === "peopleVisited"
      ? data.reduce((total, row) => total + (parseFloat(row.web_o) || 0), 0)
      : data.reduce((total, row) => total + (parseFloat(row.cweb_o) || 0), 0);
  const totalwebDealer =
    selectedOption === "peopleVisited"
      ? data.reduce((total, row) => total + (parseFloat(row.web_d) || 0), 0)
      : data.reduce((total, row) => total + (parseFloat(row.cweb_d) || 0), 0);
  const totalwebCustomer =
    selectedOption === "peopleVisited"
      ? data.reduce((total, row) => total + (parseFloat(row.web_c) || 0), 0)
      : data.reduce((total, row) => total + (parseFloat(row.cweb_c) || 0), 0);

  // Open popover
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  // Close popover
  const handleClose = () => {
    setAnchorEl(null);
  };

  // Handle filter text change
  const handleFilterTextChange = (event) => {
    setFilterText(event.target.value);
  };

  // Apply filter
  const handleApplyFilter = () => {
    handleClose();
  };

  // Determine if popover is open
  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  // Apply filters for name, mobile, and website together
  const filteredData = dataEmp
    .filter((item) =>
      item.u_name.toLowerCase().includes(filterText.toLowerCase())
    )
    .filter((item) => {
      // Apply mobile filter
      if (selectedMobRanges.length > 0) {
        const mobile = parseInt(item.mob); // Assuming mobile is a number
        return selectedMobRanges.some((range) => {
          const [min, max] = range.split("-").map(Number);
          return mobile >= min && mobile <= max;
        });
      }
      return true; // If no mobile range selected, include all
    })
    .filter((item) => {
      // Apply website filter
      if (selectedWebRanges.length > 0) {
        const website = parseInt(item.web); // Assuming website is a number
        return selectedWebRanges.some((range) => {
          const [min, max] = range.split("-").map(Number);
          return website >= min && website <= max;
        });
      }
      return true; // If no website range selected, include all
    });

  // Apply filters for name, mobile, and website together
  const filteredDataAccess = datauserIdLog.filter((item) => {
    // Apply mobile filter
    if (selectedAccessRanges.length > 0) {
      const mobile = item.a; // Assuming item.a holds the mobile range, "M" or "W"
      return selectedAccessRanges.includes(mobile); // Check if the mobile matches selected ranges
    }
    return true; // If no access range is selected, include all
  });

  // Handle checkbox selection for mobile filter
  const handleMobileRangeChange = (event) => {
    const value = event.target.value;
    setSelectedMobRanges((prev) =>
      prev.includes(value)
        ? prev.filter((range) => range !== value)
        : [...prev, value]
    );
  };

  // Handle checkbox selection for website filter
  const handleWebsiteRangeChange = (event) => {
    const value = event.target.value;
    setSelectedWebRanges((prev) =>
      prev.includes(value)
        ? prev.filter((range) => range !== value)
        : [...prev, value]
    );
  };

  const handleAccessRangeChange = (event) => {
    const value = event.target.value;
    setSelectedAccessRanges((prev) =>
      prev.includes(value)
        ? prev.filter((range) => range !== value)
        : [...prev, value]
    );
  };

  // Open mobile filter popover
  const handleOpenMobFilter = (event) => {
    setAnchorElMob(event.currentTarget);
    setOpenMobFilter(true);
  };

  // Open website filter popover
  const handleOpenWebFilter = (event) => {
    setAnchorElWeb(event.currentTarget);
    setOpenWebFilter(true);
  };

  const handleOpenAccessFilter = (event) => {
    setAnchorElAccess(event.currentTarget);
    setOpenAccessFilter(true);
  };

  // Close mobile filter popover
  const handleCloseMobFilter = () => {
    setOpenMobFilter(false);
  };

  // Close website filter popover
  const handleCloseWebFilter = () => {
    setOpenWebFilter(false);
  };

  // Reset mobile filter selections
  const handleResetMobFilter = () => {
    setSelectedMobRanges([]);
  };

  // Reset website filter selections
  const handleResetWebFilter = () => {
    setSelectedWebRanges([]);
  };

  // Apply mobile filter and close popover
  const handleApplyMobFilter = () => {
    setOpenMobFilter(false);
  };

  // Apply website filter and close popover
  const handleApplyWebFilter = () => {
    setOpenWebFilter(false);
  };

  // Reset Access filter selections
  const handleResetAccessFilter = () => {
    setSelectedAccessRanges([]);
  };

  // Apply Access filter and close popover
  const handleCloseAccessFilter = () => {
    setOpenAccessFilter(false);
  };

  // Apply Access filter and close popover
  const handleApplyAccessFilter = () => {
    setOpenAccessFilter(false);
  };

  const handleExceldownloadEmplog = () => {
    // Ensure filteredData is an array of objects with appropriate keys
    const dataToExport = filteredData.map((item) => ({
      Name: item.u_name,
      Mobile: item.mob,
      Website: item.web,
    }));

    // Convert table data to CSV format using papaparse
    const csv = Papa.unparse(dataToExport, {
      header: true,
    });

    // Create a Blob with the CSV data
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

    // Create a link element and trigger a download
    const link = document.createElement("a");
    if (link.download !== undefined) {
      // feature detection
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", "table-data.csv"); // Name of the file to be downloaded
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };
  const handleExceldownloadAccess = () => {
    // Prepare the data to export
    const dataToExport = filteredDataAccess.map((item) => ({
      Access: item.a,
      "Login Time": item.t_in,
      "Logout Time": item.t_out,
      Duration: item.diff,
    }));

    // Convert table data to CSV format using papaparse
    const csv = Papa.unparse(dataToExport, {
      header: true,
    });

    // Create a Blob with the CSV data
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

    // Create a link element and trigger a download
    const link = document.createElement("a");
    if (link.download !== undefined) {
      // feature detection
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", "access-data.csv"); // Name of the file to be downloaded
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };
  return (
    <React.Fragment>
      <Oem_Navbar assignedCode={assignedCode} item={item} whoNav={who} />

      <Paper
        elevation={4}
        sx={{
          ml: { xs: 1, sm: 2, md: 3 }, // Responsive margin left
          mr: { xs: 1, sm: 2, md: 3 }, // Responsive margin right
          alignItems: "center",
          justifyContent: "center",
          mt: 1,
          p: { xs: 1, sm: 2, md: 3, lg: 1 }, // Responsive padding
        }}
      >
        <Grid
          container
          spacing={2}
          alignItems="center"
          sx={{ flexWrap: "wrap" }}
        >
          {/* Date Picker Section */}
          <Grid
            item
            xs={12}
            sm={6}
            md={3} // Increased for larger screens
            lg={3} // Adjusted for larger screens
            sx={{
              display: "flex",
              flexDirection: "column", // Stack elements vertically
              alignItems: "flex-start",
              gap: 1,
              px: 1, // Responsive padding
            }}
          >
            <Typography variant="h6" gutterBottom>
              From :
            </Typography>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                views={["day"]}
                format="DD-MM-YYYY"
                value={selectedfromDateFirst}
                onChange={(newValue) => setSelectedFromDateFirst(newValue)}
                slotProps={{
                  textField: {
                    variant: "standard",
                    InputProps: {
                      disableUnderline: true,
                    },
                    inputProps: {
                      style: {
                        fontSize: "1.3rem", // Adjusted font size
                        width: "50%", // Full width for better responsiveness
                      },
                    },
                  },
                }}
                renderInput={(params) => <TextField {...params} />}
              />
            </LocalizationProvider>
          </Grid>

          <Grid
            item
            xs={12}
            sm={6}
            md={3} // Increased for larger screens
            lg={3} // Adjusted for larger screens
            sx={{
              display: "flex",
              flexDirection: "column", // Stack elements vertically
              alignItems: "flex-start",
              gap: 1,
              px: 1, // Responsive padding
            }}
          >
            <Typography variant="h6" gutterBottom>
              To :
            </Typography>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                views={["day"]}
                format="DD-MM-YYYY"
                value={selectedtoDateFirst}
                maxDate={dayjs()}
                onChange={(newValue) => setSelectedToDateFirst(newValue)}
                slotProps={{
                  textField: {
                    variant: "standard",
                    InputProps: {
                      disableUnderline: true,
                    },
                    inputProps: {
                      style: {
                        fontSize: "1.3rem", // Adjusted font size
                        width: "50%", // Full width for better responsiveness
                      },
                    },
                  },
                }}
                renderInput={(params) => <TextField {...params} />}
              />
            </LocalizationProvider>
          </Grid>

          {/* Radio Group Section */}
          <Grid
            item
            xs={12}
            sm={12}
            md={3} // Increased for larger screens
            lg={3} // Adjusted for larger screens
            sx={{
              display: "flex",
              flexDirection: "column", // Stack elements vertically
              alignItems: "flex-start",
              gap: 2,
              px: 1, // Responsive padding
            }}
          >
            <RadioGroup row value={selectedOption} onChange={handleChange}>
              <FormControlLabel
                value="peopleVisited"
                control={
                  <Radio
                    sx={{
                      color: "#6A9C89", // Unchecked color
                      "&.Mui-checked": {
                        color: "#6A9C89", // Checked color
                      },
                    }}
                  />
                }
                label="No. of Users Visited"
                sx={{
                  "& .MuiTypography-root": { fontSize: "1.3rem" }, // Adjusted font size
                }}
              />
              <FormControlLabel
                value="peopleLoggedIn"
                control={
                  <Radio
                    sx={{
                      color: "#6A9C89", // Unchecked color
                      "&.Mui-checked": {
                        color: "#6A9C89", // Checked color
                      },
                    }}
                  />
                }
                label="No. of Users Logged In"
                sx={{
                  "& .MuiTypography-root": { fontSize: "1.3rem" }, // Adjusted font size
                }}
              />
            </RadioGroup>
          </Grid>

          {/* Button Section */}
          <Grid
            item
            xs={12}
            sm={6}
            md={2} // Adjusted for larger screens
            lg={2} // Adjusted for larger screens
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Tooltip
              title={
                <Typography sx={{ fontSize: "0.9rem" }}>
                  Click to download Excel
                </Typography>
              }
            >
              <Button
                variant="contained"
                onClick={() => handleExcelDownload()}
                endIcon={
                  <Icon
                    icon="material-symbols:download-2-rounded"
                    width="1.4em"
                    height="1.4em"
                  />
                }
                sx={{
                  fontSize: "1.2em", // Adjusted font size
                  textTransform: "capitalize",
                  width: "100%", // Full width for better responsiveness
                  maxWidth: 200, // Max width for larger screens
                  height: 40,
                  mb: 1,
                  backgroundColor: "#006852",
                  ":hover": {
                    backgroundColor: "#6A9C89",
                  },
                }}
              >
                Overall Log
              </Button>
            </Tooltip>
          </Grid>

          {/* Icon Section */}
          <Grid
            item
            xs={12}
            sm={6}
            md={1} // Adjusted for larger screens
            lg={1} // Adjusted for larger screens
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 2,
              px: 1, // Responsive padding
              cursor: "pointer",
            }}
          >
            <Tooltip
              title={
                <Typography sx={{ fontSize: "0.9rem" }}>
                  Click to back
                </Typography>
              }
            >
              <Icon
                icon="fontisto:spinner-refresh"
                width="2em"
                height="2em"
                color="#6A9C89"
                onClick={() => {
                  setSelectedRowIndex(null);
                }}
              />
            </Tooltip>
          </Grid>
        </Grid>
      </Paper>

      <Box
        sx={{
          maxWidth: "100%", // Ensure the Box takes full width
          overflowX: "auto", // Allow horizontal scrolling if necessary
          ml: "1rem",
          mr: "1rem",
          mt: 2,
        }}
      >
        <Grid container spacing={2} sx={{ mb: 1 }}>
          {/* Main Tables */}
          <Grid
            item
            xs={12}
            sm={12}
            md={selectedRowIndex === null ? 6 : 6} // Adjust width based on row selection
            lg={selectedRowIndex === null ? 6 : 3.5} // Adjust width based on row selection
          >
            <Paper elevation={3}>
              <Box sx={{ padding: 2 }}>
                <TableContainer sx={{ height: 700 }}>
                  <Table
                    stickyHeader
                    sx={{
                      borderCollapse: "separate",
                      borderSpacing: "2px 2px",
                    }}
                  >
                    <TableHead>
                      <TableRow>
                        <TableCell
                          colSpan={2}
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            backgroundColor: "#6A9C89",
                            padding: 1,
                          }}
                        >
                          Date
                        </TableCell>
                        <TableCell
                          onClick={() => {
                            setSelectedWho("OEM");
                            setSelectedRowIndex(null);
                            const formattedFromDate = dayjs().startOf("month");
                            const formattedToDate = dayjs();
                            employeeBasedLog(
                              formattedFromDate,
                              formattedToDate,
                              "OEM"
                            );
                          }}
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            backgroundColor:
                              seletedWho === "OEM" ? "#00b38c" : "#6A9C89",
                            padding: 1,
                            cursor: "pointer",
                            ":hover": {
                              backgroundColor: "#b3ffee",
                              opacity: 0.7,
                            },
                          }}
                        >
                          OEM
                        </TableCell>
                        <TableCell
                          onClick={() => {
                            setSelectedWho("Dealer");
                            setSelectedRowIndex(null);
                            const formattedFromDate = dayjs().startOf("month");
                            const formattedToDate = dayjs();
                            employeeBasedLog(
                              formattedFromDate,
                              formattedToDate,
                              "Dealer"
                            );
                          }}
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            backgroundColor:
                              seletedWho === "Dealer" ? "#00b38c" : "#6A9C89",
                            padding: 1,
                            cursor: "pointer",
                            ":hover": {
                              backgroundColor: "#b3ffee",
                              opacity: 0.7,
                            },
                          }}
                        >
                          Dealer
                        </TableCell>
                        <TableCell
                          onClick={() => {
                            setSelectedWho("Customer");
                            setSelectedRowIndex(null);
                            const formattedFromDate = dayjs().startOf("month");
                            const formattedToDate = dayjs();
                            employeeBasedLog(
                              formattedFromDate,
                              formattedToDate,
                              "Customer"
                            );
                          }}
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            backgroundColor:
                              seletedWho === "Customer" ? "#00b38c" : "#6A9C89",
                            padding: 1,
                            cursor: "pointer",
                            ":hover": {
                              backgroundColor: "#b3ffee",
                              opacity: 0.7,
                            },
                          }}
                        >
                          Customer
                        </TableCell>
                      </TableRow>
                    </TableHead>

                    <TableBody>
                      {selectedOption === "peopleVisited" ? (
                        <>
                          {data.map((row, index) => (
                            <React.Fragment key={index}>
                              <TableRow sx={{ backgroundColor: "#C4DAD2" }}>
                                <TableCell
                                  align="center"
                                  rowSpan={2}
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    backgroundColor: "#6A9C89", // Use similar color scheme
                                    padding: 1,
                                  }}
                                >
                                  {row.d}
                                </TableCell>
                                <TableCell
                                  align="left"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingLeft: 2,
                                  }}
                                >
                                  Mobile
                                </TableCell>
                                <TableCell
                                  onClick={() => {
                                    // Convert and set dates
                                    const formattedDate = dayjs(
                                      row.d,
                                      "MMM-DD"
                                    );

                                    if (!formattedDate.isValid()) {
                                      console.error(
                                        "Invalid date format:",
                                        row.d
                                      );
                                      return;
                                    }

                                    setSelectedFromDate(formattedDate);
                                    setSelectedToDate(formattedDate);
                                    setSelectedWho("OEM");
                                    employeeBasedLog(
                                      formattedDate,
                                      formattedDate,
                                      "OEM"
                                    );
                                    handleCellClick(index, "mob_o"); // Set the selected cell ID
                                  }}
                                  align="right"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingRight: 5,
                                    cursor: "pointer",
                                    backgroundColor:
                                      selectedCell.rowId === index &&
                                      selectedCell.column === "mob_o"
                                        ? "#00b38c"
                                        : "inherit", // Highlight if selected
                                  }}
                                >
                                  {row.mob_o}
                                </TableCell>
                                <TableCell
                                  onClick={() => {
                                    // Convert and set dates
                                    const formattedDate = dayjs(
                                      row.d,
                                      "MMM-DD"
                                    );

                                    if (!formattedDate.isValid()) {
                                      console.error(
                                        "Invalid date format:",
                                        row.d
                                      );
                                      return;
                                    }

                                    setSelectedFromDate(formattedDate);
                                    setSelectedToDate(formattedDate);
                                    setSelectedWho("Dealer");
                                    employeeBasedLog(
                                      formattedDate,
                                      formattedDate,
                                      "Dealer"
                                    );
                                    handleCellClick(index, "mob_d");
                                  }}
                                  align="right"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingRight: 5,
                                    cursor: "pointer",
                                    backgroundColor:
                                      selectedCell.rowId === index &&
                                      selectedCell.column === "mob_d"
                                        ? "#00b38c"
                                        : "inherit", // Highlight if selected
                                  }}
                                >
                                  {row.mob_d}
                                </TableCell>
                                <TableCell
                                  onClick={() => {
                                    // Convert and set dates
                                    const formattedDate = dayjs(
                                      row.d,
                                      "MMM-DD"
                                    );

                                    if (!formattedDate.isValid()) {
                                      console.error(
                                        "Invalid date format:",
                                        row.d
                                      );
                                      return;
                                    }
                                    setSelectedFromDate(formattedDate);
                                    setSelectedToDate(formattedDate);
                                    setSelectedWho("Customer");
                                    employeeBasedLog(
                                      formattedDate,
                                      formattedDate,
                                      "Customer"
                                    );
                                    handleCellClick(index, "mob_c");
                                  }}
                                  align="right"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingRight: 5,
                                    cursor: "pointer",
                                    backgroundColor:
                                      selectedCell.rowId === index &&
                                      selectedCell.column === "mob_c"
                                        ? "#00b38c"
                                        : "inherit", // Highlight if selected
                                  }}
                                >
                                  {row.mob_c}
                                </TableCell>
                              </TableRow>
                              {/* Second Data Row for Web */}
                              <TableRow sx={{ backgroundColor: "#E9EFEC" }}>
                                <TableCell
                                  align="left"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingLeft: 2,
                                  }}
                                >
                                  Web
                                </TableCell>

                                {/* Web OEM */}
                                <TableCell
                                  onClick={() => {
                                    const formattedDate = dayjs(
                                      row.d,
                                      "MMM-DD"
                                    );
                                    if (!formattedDate.isValid()) {
                                      console.error(
                                        "Invalid date format:",
                                        row.d
                                      );
                                      return;
                                    }
                                    setSelectedFromDate(formattedDate);
                                    setSelectedToDate(formattedDate);
                                    setSelectedWho("OEM");
                                    employeeBasedLog(
                                      formattedDate,
                                      formattedDate,
                                      "OEM"
                                    );
                                    handleCellClick(index, "web_o");
                                  }}
                                  align="right"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingRight: 5,
                                    cursor: "pointer",
                                    backgroundColor:
                                      selectedCell.rowId === index &&
                                      selectedCell.column === "web_o"
                                        ? "#00b38c"
                                        : "transparent", // Highlight if selected
                                  }}
                                >
                                  {row.web_o}
                                </TableCell>

                                {/* Web Dealer */}
                                <TableCell
                                  onClick={() => {
                                    const formattedDate = dayjs(
                                      row.d,
                                      "MMM-DD"
                                    );
                                    if (!formattedDate.isValid()) {
                                      console.error(
                                        "Invalid date format:",
                                        row.d
                                      );
                                      return;
                                    }
                                    setSelectedFromDate(formattedDate);
                                    setSelectedToDate(formattedDate);
                                    setSelectedWho("Dealer");
                                    employeeBasedLog(
                                      formattedDate,
                                      formattedDate,
                                      "Dealer"
                                    );
                                    handleCellClick(index, "web_d");
                                  }}
                                  align="right"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingRight: 5,
                                    cursor: "pointer",
                                    backgroundColor:
                                      selectedCell.rowId === index &&
                                      selectedCell.column === "web_d"
                                        ? "#00b38c"
                                        : "transparent", // Highlight if selected
                                  }}
                                >
                                  {row.web_d}
                                </TableCell>

                                {/* Web Customer */}
                                <TableCell
                                  onClick={() => {
                                    const formattedDate = dayjs(
                                      row.d,
                                      "MMM-DD"
                                    );
                                    if (!formattedDate.isValid()) {
                                      console.error(
                                        "Invalid date format:",
                                        row.d
                                      );
                                      return;
                                    }
                                    setSelectedFromDate(formattedDate);
                                    setSelectedToDate(formattedDate);
                                    setSelectedWho("Customer");
                                    employeeBasedLog(
                                      formattedDate,
                                      formattedDate,
                                      "Customer"
                                    );
                                    handleCellClick(index, "web_c");
                                  }}
                                  align="right"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingRight: 5,
                                    cursor: "pointer",
                                    backgroundColor:
                                      selectedCell.rowId === index &&
                                      selectedCell.column === "web_c"
                                        ? "#00b38c"
                                        : "transparent", // Highlight if selected
                                  }}
                                >
                                  {row.web_c}
                                </TableCell>
                              </TableRow>
                            </React.Fragment>
                          ))}
                        </>
                      ) : (
                        <>
                          {data.map((row, index) => (
                            <React.Fragment key={index}>
                              <TableRow sx={{ backgroundColor: "#C4DAD2" }}>
                                <TableCell
                                  align="center"
                                  rowSpan={2}
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    backgroundColor: "#6A9C89", // Use similar color scheme
                                    padding: 1,
                                  }}
                                >
                                  {row.d}
                                </TableCell>
                                <TableCell
                                  align="left"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingLeft: 2,
                                  }}
                                >
                                  Mobile
                                </TableCell>
                                <TableCell
                                  onClick={() => {
                                    // Convert and set dates
                                    const formattedDate = dayjs(
                                      row.d,
                                      "MMM-DD"
                                    );

                                    if (!formattedDate.isValid()) {
                                      console.error(
                                        "Invalid date format:",
                                        row.d
                                      );
                                      return;
                                    }

                                    setSelectedFromDate(formattedDate);
                                    setSelectedToDate(formattedDate);
                                    setSelectedWho("OEM");
                                    employeeBasedLog(
                                      formattedDate,
                                      formattedDate,
                                      "OEM"
                                    );
                                    handleCellClick(index, "cmob_o"); // Set the selected cell ID
                                  }}
                                  align="right"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingRight: 5,
                                    cursor: "pointer",
                                    backgroundColor:
                                      selectedCell.rowId === index &&
                                      selectedCell.column === "cmob_o"
                                        ? "#00b38c"
                                        : "transparent", // Highlight if selected
                                  }}
                                >
                                  {row.cmob_o}
                                </TableCell>
                                <TableCell
                                  onClick={() => {
                                    // Convert and set dates
                                    const formattedDate = dayjs(
                                      row.d,
                                      "MMM-DD"
                                    );

                                    if (!formattedDate.isValid()) {
                                      console.error(
                                        "Invalid date format:",
                                        row.d
                                      );
                                      return;
                                    }

                                    setSelectedFromDate(formattedDate);
                                    setSelectedToDate(formattedDate);
                                    setSelectedWho("Dealer");
                                    employeeBasedLog(
                                      formattedDate,
                                      formattedDate,
                                      "Dealer"
                                    );
                                    handleCellClick(index, "cmob_d");
                                  }}
                                  align="right"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingRight: 5,
                                    cursor: "pointer",
                                    backgroundColor:
                                      selectedCell.rowId === index &&
                                      selectedCell.column === "cmob_d"
                                        ? "#00b38c"
                                        : "transparent", // Highlight if selected
                                  }}
                                >
                                  {row.cmob_d}
                                </TableCell>
                                <TableCell
                                  onClick={() => {
                                    // Convert and set dates
                                    const formattedDate = dayjs(
                                      row.d,
                                      "MMM-DD"
                                    );

                                    if (!formattedDate.isValid()) {
                                      console.error(
                                        "Invalid date format:",
                                        row.d
                                      );
                                      return;
                                    }

                                    setSelectedFromDate(formattedDate);
                                    setSelectedToDate(formattedDate);
                                    setSelectedWho("Customer");
                                    employeeBasedLog(
                                      formattedDate,
                                      formattedDate,
                                      "Customer"
                                    );
                                    handleCellClick(index, "cmob_c");
                                  }}
                                  align="right"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingRight: 5,
                                    cursor: "pointer",
                                    backgroundColor:
                                      selectedCell.rowId === index &&
                                      selectedCell.column === "cmob_c"
                                        ? "#00b38c"
                                        : "transparent", // Highlight if selected
                                  }}
                                >
                                  {row.cmob_c}
                                </TableCell>
                              </TableRow>

                              {/* Second Data Row for Web */}
                              <TableRow sx={{ backgroundColor: "#E9EFEC" }}>
                                <TableCell
                                  align="left"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingLeft: 2,
                                  }}
                                >
                                  Web
                                </TableCell>
                                <TableCell
                                  onClick={() => {
                                    // Convert and set dates
                                    const formattedDate = dayjs(
                                      row.d,
                                      "MMM-DD"
                                    );

                                    if (!formattedDate.isValid()) {
                                      console.error(
                                        "Invalid date format:",
                                        row.d
                                      );
                                      return;
                                    }

                                    setSelectedFromDate(formattedDate);
                                    setSelectedToDate(formattedDate);
                                    setSelectedWho("OEM");
                                    employeeBasedLog(
                                      formattedDate,
                                      formattedDate,
                                      "OEM"
                                    );
                                    handleCellClick(index, "cweb_o");
                                  }}
                                  align="right"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingRight: 5,
                                    cursor: "pointer",
                                    backgroundColor:
                                      selectedCell.rowId === index &&
                                      selectedCell.column === "cweb_o"
                                        ? "#00b38c"
                                        : "transparent", // Highlight if selected
                                  }}
                                >
                                  {row.cweb_o}
                                </TableCell>
                                <TableCell
                                  onClick={() => {
                                    // Convert and set dates
                                    const formattedDate = dayjs(
                                      row.d,
                                      "MMM-DD"
                                    );

                                    if (!formattedDate.isValid()) {
                                      console.error(
                                        "Invalid date format:",
                                        row.d
                                      );
                                      return;
                                    }

                                    setSelectedFromDate(formattedDate);
                                    setSelectedToDate(formattedDate);
                                    setSelectedWho("Dealer");
                                    employeeBasedLog(
                                      formattedDate,
                                      formattedDate,
                                      "Dealer"
                                    );
                                    handleCellClick(index, "cweb_d");
                                  }}
                                  align="right"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingRight: 5,
                                    cursor: "pointer",
                                    backgroundColor:
                                      selectedCell.rowId === index &&
                                      selectedCell.column === "cweb_d"
                                        ? "#00b38c"
                                        : "transparent", // Highlight if selected
                                  }}
                                >
                                  {row.cweb_d}
                                </TableCell>
                                <TableCell
                                  onClick={() => {
                                    // Convert and set dates
                                    const formattedDate = dayjs(
                                      row.d,
                                      "MMM-DD"
                                    );

                                    if (!formattedDate.isValid()) {
                                      console.error(
                                        "Invalid date format:",
                                        row.d
                                      );
                                      return;
                                    }

                                    setSelectedFromDate(formattedDate);
                                    setSelectedToDate(formattedDate);
                                    setSelectedWho("Customer");
                                    employeeBasedLog(
                                      formattedDate,
                                      formattedDate,
                                      "Customer"
                                    );
                                    handleCellClick(index, "cweb_c");
                                  }}
                                  align="right"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    padding: 1,
                                    paddingRight: 5,
                                    cursor: "pointer",
                                    backgroundColor:
                                      selectedCell.rowId === index &&
                                      selectedCell.column === "cweb_c"
                                        ? "#00b38c"
                                        : "transparent", // Highlight if selected
                                  }}
                                >
                                  {row.cweb_c}
                                </TableCell>
                              </TableRow>
                            </React.Fragment>
                          ))}
                        </>
                      )}
                    </TableBody>
                    {/* Total Row */}

                    <TableFooter
                      sx={{
                        position: "sticky",
                        bottom: 0,
                      }}
                    >
                      <TableRow
                        sx={{
                          backgroundColor: "#6A9C89",
                        }}
                      >
                        <TableCell
                          rowSpan={2}
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            backgroundColor: "#6A9C89", // Total background color
                            padding: 1,
                          }}
                        >
                          Total
                        </TableCell>
                        <TableCell
                          align="left"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            padding: 1,
                            paddingLeft: 2,
                            fontWeight: "bold",
                          }}
                        >
                          Mobile
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            padding: 1,
                            paddingRight: 5,
                          }}
                        >
                          {totalmobileOem}
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            padding: 1,
                            paddingRight: 5,
                          }}
                        >
                          {totalmobileDealer}
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            padding: 1,
                            paddingRight: 5,
                          }}
                        >
                          {totalmobileCustomer}
                        </TableCell>
                      </TableRow>
                      <TableRow sx={{ backgroundColor: "#6A9C89" }}>
                        <TableCell
                          align="left"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            padding: 1,
                            paddingLeft: 2,
                            fontWeight: "bold",
                          }}
                        >
                          Web
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            padding: 1,
                            paddingRight: 5,
                          }}
                        >
                          {totalwebOem}
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            padding: 1,
                            paddingRight: 5,
                          }}
                        >
                          {totalwebDealer}
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            fontWeight: "bold",
                            padding: 1,
                            paddingRight: 5,
                          }}
                        >
                          {totalwebCustomer}
                        </TableCell>
                      </TableRow>
                    </TableFooter>
                  </Table>
                </TableContainer>
              </Box>
            </Paper>
          </Grid>

          <Grid
            item
            xs={12}
            sm={12}
            md={selectedRowIndex === null ? 6 : 6} // Adjust width based on row selection
            lg={selectedRowIndex === null ? 6 : 4.1} // Adjust width based on row selection
          >
            <Paper elevation={2}>
              <Box sx={{ padding: 2 }}>
                <TableContainer sx={{ height: 660 }}>
                  <Table
                    stickyHeader
                    sx={{
                      borderCollapse: "separate",
                      borderSpacing: "2px 2px",
                    }}
                  >
                    <TableHead>
                      <TableRow>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            backgroundColor: "#6A9C89",
                            padding: 0,
                          }}
                        >
                          Name
                          <IconButton
                            onClick={handleClick}
                            sx={{ marginLeft: 1 }}
                          >
                            <SearchIcon />
                          </IconButton>
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            backgroundColor: "#6A9C89",
                            padding: 0,
                          }}
                        >
                          Mobile
                          <IconButton
                            onClick={handleOpenMobFilter}
                            sx={{ marginLeft: 1 }}
                          >
                            <FilterAltIcon />
                          </IconButton>
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            backgroundColor: "#6A9C89",
                            padding: 0,
                          }}
                        >
                          Website
                          <IconButton
                            onClick={handleOpenWebFilter}
                            sx={{ marginLeft: 1 }}
                          >
                            <FilterAltIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    </TableHead>

                    <TableBody>
                      {filteredData.length === 0 ? (
                        <TableRow>
                          <TableCell
                            colSpan={3} // Adjust this number based on the number of columns in your table
                            align="center"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.3rem",
                              padding: 2,
                            }}
                          >
                            <p>
                              No data available for selected - {seletedWho} on{" "}
                              {selectedfromDate
                                ? selectedfromDate.format("MMM-DD")
                                : "Unknown date"}
                            </p>
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredData.map((item, index) => (
                          <React.Fragment key={index}>
                            <TableRow
                              sx={{
                                cursor: "pointer",
                                ":hover": {
                                  backgroundColor: "#e6e6e6",
                                },
                                backgroundColor:
                                  selectedRowIndex === index
                                    ? "#C4DAD2"
                                    : "inherit", // Highlight selected row
                              }}
                              onClick={() => handleRowClick(index, item.u_id)}
                            >
                              <TableCell
                                align="left"
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  padding: 1.5,
                                  paddingLeft: 5,
                                  textTransform: "capitalize",
                                  // backgroundColor: "#E9EFEC",
                                }}
                              >
                                {item.u_name}
                              </TableCell>
                              <TableCell
                                align="center"
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  padding: 1.5,
                                  paddingLeft: 5,
                                  backgroundColor: "#C4DAD2",
                                }}
                              >
                                {item.mob}
                              </TableCell>
                              <TableCell
                                align="center"
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  padding: 1.5,
                                  paddingLeft: 5,
                                  backgroundColor: "#d3dfd9",
                                }}
                              >
                                {item.web}
                              </TableCell>
                            </TableRow>
                          </React.Fragment>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
              <Grid container justifyContent="flex-start">
                <Tooltip title={<Typography>Excel Download</Typography>}>
                  <Button
                    onClick={handleExceldownloadEmplog}
                    sx={{ padding: 0 }}
                  >
                    <DownloadForOfflineIcon
                      sx={{
                        color: "#6A9C89",
                        width: "1.5em",
                        height: "1.5em",
                        padding: 0,
                        mb: 1,
                      }}
                    />
                  </Button>
                </Tooltip>
              </Grid>
            </Paper>
          </Grid>

          {/* Conditional Third Table */}
          {selectedRowIndex !== null && (
            <Grid
              item
              xs={12}
              sm={12}
              md={6} // Fixed width for the third table
              lg={4.4} // Fixed width for the third table
            >
              <Paper elevation={2}>
                <Box sx={{ padding: 2 }}>
                  <TableContainer sx={{ height: 660 }}>
                    <Table
                      stickyHeader
                      sx={{
                        borderCollapse: "separate",
                        borderSpacing: "2px 2px",
                      }}
                    >
                      <TableHead>
                        <TableRow>
                          <TableCell
                            align="center"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.5rem",
                              backgroundColor: "#6A9C89",
                              padding: 1,
                            }}
                          >
                            Access
                            <IconButton
                              onClick={handleOpenAccessFilter}
                              sx={{ marginLeft: 1, padding: 0 }}
                            >
                              <FilterAltIcon />
                            </IconButton>
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.5rem",
                              backgroundColor: "#6A9C89",
                              padding: 1,
                            }}
                          >
                            Login Time
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.5rem",
                              backgroundColor: "#6A9C89",
                              padding: 1,
                            }}
                          >
                            Logout Time
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.5rem",
                              backgroundColor: "#6A9C89",
                              padding: 1,
                            }}
                          >
                            Dur(hrs)
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredDataAccess.length === 0 ? (
                          <TableRow>
                            <TableCell
                              colSpan={4}
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                              }}
                            >
                              No data available
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredDataAccess.map((item, index) => (
                            <React.Fragment key={index}>
                              <TableRow>
                                <TableCell
                                  align="center"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  {item.a}
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  {item.t_in}
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  {item.t_out}
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  {item.diff}
                                </TableCell>
                              </TableRow>
                            </React.Fragment>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
                <Grid container justifyContent="flex-start">
                  <Tooltip title={<Typography>Excel Download</Typography>}>
                    <Button
                      onClick={handleExceldownloadAccess}
                      sx={{ padding: 0 }}
                    >
                      <DownloadForOfflineIcon
                        sx={{
                          color: "#6A9C89",
                          width: "1.5em",
                          height: "1.5em",
                          padding: 0,
                          mb: 1,
                        }}
                      />
                    </Button>
                  </Tooltip>
                </Grid>
              </Paper>
            </Grid>
          )}
        </Grid>
      </Box>
      {/* Popover for filtering */}
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: 2,
          }}
        >
          <TextField
            autoFocus
            margin="dense"
            id="name"
            type="text"
            fullWidth
            autoComplete="off"
            variant="standard"
            value={filterText}
            onChange={handleFilterTextChange}
            placeholder="Search Name..."
            inputProps={{
              style: {
                fontFamily: "Times New Roman",
                fontSize: "1.2rem",
              },
            }}
          />
          <Button
            variant="contained"
            sx={{
              marginTop: 2,
              fontFamily: "Times New Roman",
              fontSize: "1.2rem",
              textTransform: "capitalize",
              color: "#fff",
              cursor: "pointer",
              backgroundColor: "#6A9C89",
            }}
            onClick={handleApplyFilter}
          >
            Apply Filter
          </Button>
        </Box>
      </Popover>

      {/* Mobile Filter Popover */}
      <Popover
        open={openMobFilter}
        anchorEl={anchorElmob}
        onClose={handleCloseMobFilter}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <Box sx={{ padding: 2 }}>
          <DialogTitle>Select Mobile Range</DialogTitle>
          <DialogContent>
            <FormControl component="fieldset">
              <FormGroup>
                {mobileRanges.map((range) => (
                  <FormControlLabel
                    key={range.value}
                    control={
                      <Checkbox
                        sx={{
                          "& .MuiSvgIcon-root": {
                            width: "1.3em",
                            height: "1.3em",
                            color: "#6A9C89",
                          },
                        }}
                        checked={selectedMobRanges.includes(range.value)}
                        onChange={handleMobileRangeChange}
                        value={range.value}
                      />
                    }
                    label={range.label}
                    sx={{
                      "& .MuiTypography-root": {
                        fontSize: "1.2rem", // Adjust the size to your preference
                      },
                    }}
                  />
                ))}
              </FormGroup>
            </FormControl>
          </DialogContent>
          <DialogActions>
            <Button
              variant="contained"
              sx={{ backgroundColor: "#6A9C89" }}
              onClick={handleResetMobFilter}
            >
              Reset
            </Button>
            <Button
              variant="contained"
              sx={{ backgroundColor: "#6A9C89" }}
              onClick={handleCloseMobFilter}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              sx={{ backgroundColor: "#6A9C89" }}
              onClick={handleApplyMobFilter}
            >
              Apply
            </Button>
          </DialogActions>
        </Box>
      </Popover>

      {/* Website Filter Popover */}
      <Popover
        open={openWebFilter}
        anchorEl={anchorElWeb}
        onClose={handleCloseWebFilter}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <Box sx={{ padding: 2 }}>
          <DialogTitle>Select Website Range</DialogTitle>
          <DialogContent>
            <FormControl component="fieldset">
              <FormGroup>
                {websiteRanges.map((range) => (
                  <FormControlLabel
                    key={range.value}
                    control={
                      <Checkbox
                        sx={{
                          "& .MuiSvgIcon-root": {
                            width: "1.3em",
                            height: "1.3em",
                            color: "#6A9C89",
                          },
                        }}
                        checked={selectedWebRanges.includes(range.value)}
                        onChange={handleWebsiteRangeChange}
                        value={range.value}
                      />
                    }
                    label={range.label}
                    sx={{
                      "& .MuiTypography-root": {
                        fontSize: "1.2rem", // Adjust the size to your preference
                      },
                    }}
                  />
                ))}
              </FormGroup>
            </FormControl>
          </DialogContent>
          <DialogActions>
            <Button
              variant="contained"
              sx={{ backgroundColor: "#6A9C89" }}
              onClick={handleResetWebFilter}
            >
              Reset
            </Button>
            <Button
              variant="contained"
              sx={{ backgroundColor: "#6A9C89" }}
              onClick={handleCloseWebFilter}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              sx={{ backgroundColor: "#6A9C89" }}
              onClick={handleApplyWebFilter}
            >
              Apply
            </Button>
          </DialogActions>
        </Box>
      </Popover>
      {/* Access Filter Popover */}
      <Popover
        sx={{ width: "100%", height: "80%" }}
        open={openAccessFilter}
        anchorEl={anchorElAccess}
        onClose={handleCloseAccessFilter}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <Box sx={{ padding: 1 }}>
          <DialogTitle>Select Access </DialogTitle>
          <DialogContent>
            <FormControl component="fieldset">
              <FormGroup>
                {accessrange.map((range) => (
                  <FormControlLabel
                    key={range.value}
                    control={
                      <Checkbox
                        sx={{
                          "& .MuiSvgIcon-root": {
                            width: "1.3em",
                            height: "1.3em",
                            color: "#6A9C89",
                          },
                        }}
                        checked={selectedAccessRanges.includes(range.value)}
                        onChange={handleAccessRangeChange}
                        value={range.value}
                      />
                    }
                    label={range.label}
                    sx={{
                      "& .MuiTypography-root": {
                        fontSize: "1.2rem", // Adjust the size to your preference
                      },
                    }}
                  />
                ))}
              </FormGroup>
            </FormControl>
          </DialogContent>
          <DialogActions>
            {/* <Button
              variant="contained"
              sx={{ backgroundColor: "#6A9C89" }}
              onClick={handleResetAccessFilter}
            >
              Reset
            </Button>
            <Button
              variant="contained"
              sx={{ backgroundColor: "#6A9C89" }}
              onClick={handleCloseAccessFilter}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              sx={{ backgroundColor: "#6A9C89" }}
              onClick={handleApplyAccessFilter}
            >
              Apply
            </Button> */}
          </DialogActions>
        </Box>
      </Popover>
    </React.Fragment>
  );
}
