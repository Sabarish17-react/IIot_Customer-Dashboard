import React, { useEffect, useState } from "react";
import Oem_Navbar from "../../Components/NavBars/Oem_Navbar";
import {
  Card,
  Grid,
  Paper,
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  TextField,
  Tooltip,
  Popover,
  Checkbox,
  IconButton,
  TableBody,
  TablePagination,
  CircularProgress,
  Rating,
} from "@mui/material";
import { getStyle } from "../../Utilities/DynamicTheme";
import { useSelector } from "react-redux";
import { Icon, InlineIcon } from "@iconify/react";
import CloseIcon from "@mui/icons-material/Close";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import axios from "axios";
import dayjs from "dayjs";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import Papa from "papaparse";
import LinearProgress from "@mui/material/LinearProgress";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import ManageHistoryIcon from "@mui/icons-material/ManageHistory";
import Brightness1Icon from "@mui/icons-material/Brightness1";

const OemConcpumpMaintanance = () => {
  const columns = [
    { label: "Mac. Type" },
    { label: "Mac.Sno" },
    { label: "Dealer Name" },
    { label: "Customer Name" },
    { label: "Service Type" },
    { label: "Curr. HMR" },
    {
      label: "Due HMR",
    },
    {
      label: "Due In",
      icon: (
        <FilterAltIcon
          style={{
            marginLeft: 10,
            fontSize: 28,
            marginTop: 0,
            padding: 0,
            cursor: "pointer",
          }}
        />
      ),
    },
    {
      label: "Overdue",
      icon: (
        <FilterAltIcon
          style={{
            marginLeft: 10,
            fontSize: 28,
            marginTop: 0,
            padding: 0,
            cursor: "pointer",
          }}
        />
      ),
    },
    { label: "Last Serv. HMR" },
    { label: "Last Serv. Date" },
    { label: "State" },
    { label: "Location" },
    { label: "Service Name" },
    { label: "Percentage" },
    { label: "Level" },
  ];
  const initiallyVisibleColumns = [
    "Mac. Type",
    "Mac.Sno",
    "Customer Name",
    "Curr. HMR",
    "Due HMR",
    "Last Serv. HMR",
    "State",
    "Percentage",
  ];
  const [title, setTitle] = useState("Due For Maintenance");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleColumns, setVisibleColumns] = useState(initiallyVisibleColumns);
  const [anchorEl, setAnchorEl] = useState(null);
  const [anchorElDue, setAnchorElDue] = useState(null);
  const [anchorOver, setAnchorOver] = useState(null);
  const [open, setOpen] = useState(false);
  const [selectedFilterOptions, setSelectedFilterOptions] = useState([]);
  const [selectedFilterOptionsOverdue, setSelectedFilterOptionsOverdue] =
    useState([]);
  const [filterPopupOpen, setFilterPopupOpen] = useState(false);
  const [filterPopupOpenOverdue, setFilterPopupOpenOverdue] = useState(false);
  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make);
  const [isInitialRender, setIsInitialRender] = useState(true);
  const [totalCount, setTotalCount] = useState([]);
  const [rows, setRows] = useState([]);
  const [expandedRow, setExpandedRow] = useState(null);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(8);
  const [loading, setLoading] = useState(false);
  const [warrentyDetails, setWarrentyDetails] = useState([]);
  const [selectedwarrenty, setSelectedWarrenty] = useState("Inwarranty");

  const who = useSelector((state) => state.defaultAsset.who);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const filterOptions = [
    { label: "0-20", min: 0.0, max: 20.99 },
    { label: "21-50", min: 21.0, max: 50.99 },
    { label: "51-70", min: 51.0, max: 70.99 },
    { label: "71-100", min: 71.0, max: 100.99 },
    { label: "101-120", min: 101.0, max: 120.99 },
    { label: "121-150", min: 121.0, max: 150.99 },
  ];

  const filterOptionsOverdue = [
    { label: "0-20", min: 0.0, max: 20.99 },
    { label: "21-50", min: 21.0, max: 50.99 },
    { label: "51-70", min: 51.0, max: 70.99 },
    { label: "71-100", min: 71.0, max: 100.99 },
    { label: "101-120", min: 101.0, max: 120.99 },
    { label: "121-150", min: 121.0, max: 150.99 },
    { label: "151-200", min: 151.0, max: 200.99 },
    { label: "201-250", min: 201.0, max: 250.99 },
  ];

  const handleInfoDetail = () => {
    alert("Clicked!");
  };

  const handleFilterIconClick = (event) => {
    setAnchorElDue(event.currentTarget);
    console.log(event.currentTarget);
    setFilterPopupOpen(true);
  };

  const handleFilterIconClickOverdue = (event) => {
    setAnchorOver(event.currentTarget);
    console.log(event.currentTarget);
    setFilterPopupOpenOverdue(true);
  };
  const handleCloseFilterPopup = () => {
    setFilterPopupOpen(false);
    setFilterPopupOpenOverdue(false);
  };
  const handleFilterOptionToggle = (option) => {
    const isOptionSelected = selectedFilterOptions.some(
      (selectedOption) =>
        selectedOption.min === option.min && selectedOption.max === option.max
    );

    if (isOptionSelected) {
      setSelectedFilterOptions((prevOptions) =>
        prevOptions.filter(
          (selectedOption) =>
            selectedOption.min !== option.min ||
            selectedOption.max !== option.max
        )
      );
    } else {
      setSelectedFilterOptions((prevOptions) => [...prevOptions, option]);
    }
  };

  const handleFilterOptionToggleOverdue = (option) => {
    const isOptionSelected = selectedFilterOptionsOverdue.some(
      (selectedOption) =>
        selectedOption.min === option.min && selectedOption.max === option.max
    );

    if (isOptionSelected) {
      setSelectedFilterOptionsOverdue((prevOptions) =>
        prevOptions.filter(
          (selectedOption) =>
            selectedOption.min !== option.min ||
            selectedOption.max !== option.max
        )
      );
    } else {
      setSelectedFilterOptionsOverdue((prevOptions) => [
        ...prevOptions,
        option,
      ]);
    }
  };

  const handlePopup = (event) => {
    setAnchorEl(event.currentTarget);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setAnchorEl(null);
  };
  const handleColumnToggle = (columnName) => {
    const updatedColumns = visibleColumns.includes(columnName)
      ? visibleColumns.filter((col) => col !== columnName)
      : [...visibleColumns, columnName];
    setVisibleColumns(updatedColumns);
  };

  const handleRowClick = (index, mac_Code) => {
    setExpandedRow((prevExpandedRow) =>
      prevExpandedRow === index ? null : index
    );
  };

  const url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_maintenance`;

  const getOverViewCount = () => {
    const payload = {
      json_type: "get_overview_count",
      prod: productCode,
      cust_code: custCode,
      login_type: who,
    };
    console.log(payload);

    axios
      .post(url, payload, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        console.log(JSON.stringify(res.data));
        const JsonData = JSON.parse(res.data);
        if (JsonData.json_sts === "1") {
          if (selectedwarrenty === "Inwarranty") {
            const viewCount = JsonData.data.map((item) => ({
              inW_count: item.inW_count,
              outW_count: item.outW_count,
              due_in_25: item.due_in_25,
              due_in_50: item.due_in_50,
              due_in_75: item.due_in_75,
              due: item.due,
              over_inW_25: item.over_inW_25,
              over_inW_50: item.over_inW_50,
              inW_done: item.inW_done,
              inW_skip: item.inW_skip,
            }));
            setWarrentyDetails(viewCount);
            console.log(viewCount);
          } else {
            const viewCount = JsonData.data.map((item) => ({
              inW_count: item.inW_count,
              outW_count: item.outW_count,
              outW_done: item.outW_done,
              outW_skip: item.outW_skip,
              due_out_25: item.due_out_25,
              due_out_50: item.due_out_50,
              due_out_75: item.due_out_75,
              out_due: item.out_due,
              over_outW_25: item.over_outW_25,
              over_outW_50: item.over_outW_50,
            }));
            setWarrentyDetails(viewCount);
            console.log(viewCount);
          }
        }
      });
  };

  const handleOverallDetails = (name) => {
    setRows([]);
    setPage(0);
    setSearchQuery("");
    setExpandedRow(null);

    const payload = {
      json_type: "get_overview_details",
      prod: productCode,
      value: name,
      cust_code: custCode,
      login_type: who,
    };
    console.log(payload);
    setLoading(true);
    axios
      .post(url, payload, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        console.log(JSON.stringify(res.data));

        let details = JSON.parse(res.data).data.map((item) => {
          // Calculate percentage
          const currHMR = parseFloat(item.curn_hmr);
          const dueHMR = parseFloat(item.next_due);
          const percentage = dueHMR !== 0 ? (currHMR / dueHMR) * 100 : 0;

          return {
            "Mac. Type": item.mac_type,
            "Mac.Sno": item.mac_slno,
            "Dealer Name": item.dealer,
            "Customer Name": item.cust_name,
            "Service Type": item.service_type,
            "Curr. HMR": item.curn_hmr,
            "Due HMR": item.next_due,
            "Due In": parseFloat(item.next_due - item.curn_hmr).toFixed(2),
            Overdue: parseFloat(item.curn_hmr - item.next_due).toFixed(2),
            "Last Serv. HMR": item.last_service,
            "Last Serv. Date": dayjs(item.last_service_date).format(
              "DD-MM-YYYY"
            ),
            State: item.state,
            Location: item.add,
            macCode: item.code,
            Percentage: percentage.toFixed(2) + "%", // Rounded to 2 decimal places
            Level: item.lvl,
          };
        });
        setRows(details);
        console.log(details);
        setLoading(false);
      });
  };

  const filteredData = rows.filter((row) => {
    const dueMaintenance = parseFloat(row["Due In"]);
    const overdueMaintenance = parseFloat(row["Overdue"]);

    // Check if the due maintenance falls within any of the selected filter options
    const dueMaintenanceRange =
      selectedFilterOptions.length === 0 ||
      selectedFilterOptions.some(
        (option) => dueMaintenance >= option.min && dueMaintenance <= option.max
      );

    // Check if the overdue maintenance falls within any of the selected filter options for overdue maintenance
    const overdueMaintenanceRange =
      selectedFilterOptionsOverdue.length === 0 ||
      selectedFilterOptionsOverdue.some(
        (option) =>
          option &&
          option.min !== undefined &&
          option.max !== undefined &&
          overdueMaintenance >= option.min &&
          overdueMaintenance <= option.max
      );

    // Return true if both due maintenance and overdue maintenance are within selected filter options
    return dueMaintenanceRange && overdueMaintenanceRange;
  });

  const convertToCSVFilteredData = (filteredData, filename) => {
    const csvData = [];
    const header = [
      "Mac. Type",
      "Mac.Sno",
      "Dealer Name",
      "Service Type",
      "Curr. HMR",
      "Due HMR",
      "Last Serv. HMR",
      "Last Serv. Date",
      "State",
      "Location",
    ];
    csvData.push(header);

    filteredData.forEach((item) => {
      const rowData = [
        item["Mac. Type"],
        item["Mac.Sno"],
        item["Dealer Name"],
        item["Service Type"],
        item["Curr. HMR"],
        item["Due HMR"],
        item["Last Serv. HMR"],
        item["Last Serv. Date"],
        item.State,
        item.Location,
      ];
      csvData.push(rowData);
    });

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename; // You can change the filename here
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExcelDownload = () => {
    convertToCSVFilteredData(filteredData, `${title} Data.csv`);
  };

  useEffect(() => {
    if (!isInitialRender) {
      getOverViewCount();
    } else {
      setIsInitialRender(false);
    }
  }, [productCode, isInitialRender, selectedwarrenty]);
  useEffect(() => {
    setSelectedFilterOptionsOverdue([]);
    setFilterPopupOpenOverdue(false);
    setSelectedFilterOptions([]);
    handleOverallDetails("in_warranty");
    setTitle("Inwarranty");
  }, [productCode]);

  useEffect(() => {
    if (
      title === "Inwarranty" ||
      title === "Inwarranty Due in 75 hrs" ||
      title === "Inwarranty Due in 50 hrs" ||
      title === "Inwarranty Due in 25 hrs" ||
      title === "Outwarranty Due in 75 hrs" ||
      title === "Outwarranty Due in 50 hrs" ||
      title === "Outwarranty Due in 25 hrs"
    ) {
      setVisibleColumns(initiallyVisibleColumns.concat("Due In"));
    } else if (
      title === "Outwarranty" ||
      title === "Inwarranty Overdue in 50 hrs" ||
      title === "Inwarranty Overdue in 25 hrs" ||
      title === "Outwarranty Overdue in 50 hrs" ||
      title === "Outwarranty Overdue in 25 hrs"
    ) {
      setVisibleColumns(initiallyVisibleColumns.concat("Overdue"));
    } else if (
      title === "Inwarranty Mainatance Done" ||
      title === "Outwarranty Maintanance Done" ||
      title === "Inwarranty Current Maintanance" ||
      title === "Outwarranty Current Maintanance" ||
      title === "Inwarranty Skipped Mainatanance" ||
      title === "OutWarranty skipped Maintanance"
    ) {
      setVisibleColumns(initiallyVisibleColumns);
    }
  }, [title, productCode]);

  return (
    <React.Fragment>
      <Oem_Navbar />
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      >
        <Paper
          style={{ width: "350px", maxHeight: "500px", overflowY: "auto" }}
        >
          {columns.map((column) => (
            <div
              key={column.label}
              style={{
                fontFamily: "Times New Roman",
                fontSize: "1.34rem",
                marginBottom: "10px",
              }}
            >
              <Checkbox
                style={{
                  marginRight: "30px",
                  marginBottom: "1px",
                }}
                checked={visibleColumns.includes(column.label)}
                onChange={() => handleColumnToggle(column.label)}
              />
              {column.label}
            </div>
          ))}
          <IconButton
            onClick={handleClose}
            sx={{ position: "absolute", color: "red", right: 2, top: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Paper>
      </Popover>
      <Popover
        open={filterPopupOpen}
        anchorEl={anchorElDue}
        onClose={handleCloseFilterPopup}
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
      >
        <Paper
          style={{ width: "250px", maxHeight: "600px", overflowY: "auto" }}
        >
          {filterOptions.map((column) => (
            <div
              key={column.label}
              style={{
                fontFamily: "Times New Roman",
                fontSize: "1.34rem",
                marginBottom: "10px",
              }}
            >
              <Checkbox
                style={{
                  marginRight: "10px",
                  marginBottom: "2px",
                  marginLeft: "5px",
                }}
                checked={selectedFilterOptions.some(
                  (selectedOption) =>
                    selectedOption.min === column.min &&
                    selectedOption.max === column.max
                )}
                onChange={() => {
                  handleFilterOptionToggle(column);
                  // setPage(0);
                }}
              />
              {column.label}
            </div>
          ))}
          <IconButton
            onClick={handleCloseFilterPopup}
            sx={{ position: "absolute", color: "red", right: 2, top: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Paper>
      </Popover>

      <Popover
        open={filterPopupOpenOverdue}
        anchorEl={anchorOver}
        onClose={handleCloseFilterPopup}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      >
        <Paper
          style={{
            width: "250px",
            maxHeight: "600px",
            overflowY: "auto",
          }}
        >
          {filterOptionsOverdue.map((column) => (
            <div
              key={column.label}
              style={{
                fontFamily: "Times New Roman",
                fontSize: "1.34rem",
                marginBottom: "10px",
              }}
            >
              <Checkbox
                style={{
                  marginRight: "10px",
                  marginBottom: "2px",
                  marginLeft: "5px",
                }}
                checked={selectedFilterOptionsOverdue.some(
                  (selectedOption) =>
                    selectedOption.min === column.min &&
                    selectedOption.max === column.max
                )}
                onChange={() => {
                  handleFilterOptionToggleOverdue(column);
                  // setPage(0);
                }}
              />
              {column.label}
            </div>
          ))}
          <IconButton
            onClick={handleCloseFilterPopup}
            sx={{ position: "absolute", color: "red", right: 2, top: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Paper>
      </Popover>

      <Grid
        container
        direction="row"
        justifyContent="center"
        spacing={1}
        item
        xs={12}
        style={{ paddingLeft: "1rem", paddingRight: "1rem" }}
      >
        <Grid item xs={12} md={12} lg={12}>
          <Paper elevation={4}>
            <TableContainer sx={{ height: 150 }}>
              <Table>
                <TableRow>
                  <TableCell
                    sx={{
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",
                      textAlign: "center",
                      borderRight: `2px solid ${selectedTheme.main}`,
                      fontWeight: "normal",
                      borderBottom: "none",
                      width: "16.6%",
                      cursor: "pointer",
                      padding: 0,
                      lineHeight: 0,
                    }}
                  >
                    <Table>
                      <TableRow>
                        <TableCell
                          colSpan={2}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.4rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            letterSpacing: 1.5,
                          }}
                        >
                          Machines
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          onClick={() => {
                            setSelectedWarrenty("Inwarranty");
                            handleOverallDetails("in_warranty");
                            setTitle("Inwarranty");
                          }}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            width: "50%",
                            backgroundColor:
                              selectedwarrenty === "Inwarranty"
                                ? selectedTheme.light
                                : "#e6e6e6",
                            color:
                              selectedwarrenty === "Inwarranty"
                                ? "black"
                                : "#cccccc",
                          }}
                        >
                          In warranty
                        </TableCell>
                        <TableCell
                          onClick={() => {
                            setSelectedWarrenty("Outwarranty");
                            handleOverallDetails("out_warranty");
                            setTitle("Outwarranty");
                          }}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.4rem",
                            textAlign: "center",
                            padding: 2,
                            lineHeight: 0.5,
                            width: "50%",
                            borderBottom: "none",
                            backgroundColor:
                              selectedwarrenty === "Outwarranty"
                                ? selectedTheme.light
                                : "#e6e6e6",
                            color:
                              selectedwarrenty === "Outwarranty"
                                ? "black"
                                : "#cccccc",
                          }}
                        >
                          Out warranty
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          onClick={() => {
                            setSelectedWarrenty("Inwarranty");
                            handleOverallDetails("in_warranty");
                            setTitle("Inwarranty");
                          }}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.8rem",
                            textAlign: "center",
                            fontWeight: "bold",
                            borderBottom: "none",
                            whiteSpace: "nowrap",
                            padding: 2,
                            lineHeight: 0.5,
                            backgroundColor:
                              selectedwarrenty === "Inwarranty"
                                ? selectedTheme.light
                                : "#e6e6e6",
                            color:
                              selectedwarrenty === "Inwarranty"
                                ? "black"
                                : "#cccccc",
                          }}
                        >
                          {warrentyDetails &&
                            warrentyDetails[0] &&
                            warrentyDetails[0].inW_count}
                        </TableCell>
                        <TableCell
                          onClick={() => {
                            setSelectedWarrenty("Outwarranty");
                            handleOverallDetails("out_warranty");
                            setTitle("Outwarranty");
                          }}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.8rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            fontWeight: "bold",
                            backgroundColor:
                              selectedwarrenty === "Outwarranty"
                                ? selectedTheme.light
                                : "#e6e6e6",
                            color:
                              selectedwarrenty === "Outwarranty"
                                ? "black"
                                : "#cccccc",
                          }}
                        >
                          {warrentyDetails &&
                            warrentyDetails[0] &&
                            warrentyDetails[0].outW_count}
                        </TableCell>
                      </TableRow>
                    </Table>
                  </TableCell>
                  <TableCell
                    sx={{
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",
                      textAlign: "center",
                      borderRight: `2px solid ${selectedTheme.main}`,
                      fontWeight: "normal",
                      borderBottom: "none",
                      width: "16.6%",
                      padding: 0,
                      lineHeight: 0,
                    }}
                  >
                    <Table>
                      <TableRow>
                        <TableCell
                          colSpan={3}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.4rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            letterSpacing: 1.5,
                          }}
                        >
                          Due In
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          onClick={(e) => {
                            if (selectedwarrenty === "Inwarranty") {
                              handleOverallDetails("in_75");
                              setTitle("Inwarranty Due in 75 hrs");
                            } else {
                              handleOverallDetails("out_75");
                              setTitle("Outwarranty Due in 75 hrs");
                            }
                          }}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            width: "33.3%",
                            cursor: "pointer",

                            "&:hover": {
                              backgroundColor: `${selectedTheme.light}`,
                            },
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.8rem",
                              textAlign: "center",
                            }}
                          >
                            75
                          </span>
                          <span
                            style={{
                              fontFamily: "Times New Roman",
                              fontSize: "1rem",
                              textAlign: "center",
                            }}
                          >
                            hrs
                          </span>
                        </TableCell>
                        <TableCell
                          onClick={(e) => {
                            if (selectedwarrenty === "Inwarranty") {
                              handleOverallDetails("in_50");
                              setTitle("Inwarranty Due in 50 hrs");
                            } else {
                              handleOverallDetails("out_50");
                              setTitle("Outwarranty Due in 50 hrs");
                            }
                          }}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            width: "33.3%",
                            cursor: "pointer",
                            "&:hover": {
                              backgroundColor: `${selectedTheme.light}`,
                            },
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.8rem",
                              textAlign: "center",
                            }}
                          >
                            50
                          </span>
                          <span
                            style={{
                              fontFamily: "Times New Roman",
                              fontSize: "1rem",
                              textAlign: "center",
                            }}
                          >
                            hrs
                          </span>
                        </TableCell>
                        <TableCell
                          onClick={(e) => {
                            if (selectedwarrenty === "Inwarranty") {
                              handleOverallDetails("in_25");
                              setTitle("Inwarranty Due in 25 hrs");
                            } else {
                              handleOverallDetails("out_25");
                              setTitle("Outwarranty Due in 25 hrs");
                            }
                          }}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            width: "33.3%",
                            cursor: "pointer",
                            "&:hover": {
                              backgroundColor: `${selectedTheme.light}`,
                            },
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.8rem",
                              textAlign: "center",
                            }}
                          >
                            25
                          </span>
                          <span
                            style={{
                              fontFamily: "Times New Roman",
                              fontSize: "1rem",
                              textAlign: "center",
                            }}
                          >
                            hrs
                          </span>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          onClick={(e) => {
                            if (selectedwarrenty === "Inwarranty") {
                              handleOverallDetails("in_75");
                              setTitle("Inwarranty Due in 75 hrs");
                            } else {
                              handleOverallDetails("out_75");
                              setTitle("Outwarranty Due in 75 hrs");
                            }
                          }}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.8rem",
                            textAlign: "center",
                            fontWeight: "bold",
                            borderBottom: "none",
                            whiteSpace: "nowrap",
                            padding: 2,
                            lineHeight: 0.5,
                            width: "33.3%",
                          }}
                        >
                          {selectedwarrenty === "Inwarranty" ? (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].due_in_75}
                            </>
                          ) : (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].due_out_75}
                            </>
                          )}
                        </TableCell>
                        <TableCell
                          onClick={(e) => {
                            if (selectedwarrenty === "Inwarranty") {
                              handleOverallDetails("in_50");
                              setTitle("Inwarranty Due in 50 hrs");
                            } else {
                              handleOverallDetails("out_50");
                              setTitle("Outwarranty Due in 50 hrs");
                            }
                          }}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.8rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            fontWeight: "bold",
                            width: "33.3%",
                          }}
                        >
                          {selectedwarrenty === "Inwarranty" ? (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].due_in_50}
                            </>
                          ) : (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].due_out_50}
                            </>
                          )}
                        </TableCell>
                        <TableCell
                          onClick={(e) => {
                            if (selectedwarrenty === "Inwarranty") {
                              handleOverallDetails("in_25");
                              setTitle("Inwarranty Due in 25 hrs");
                            } else {
                              handleOverallDetails("out_25");
                              setTitle("Outwarranty Due in 25 hrs");
                            }
                          }}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.8rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            fontWeight: "bold",
                            width: "33.3%",
                          }}
                        >
                          {selectedwarrenty === "Inwarranty" ? (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].due_in_25}
                            </>
                          ) : (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].due_out_25}
                            </>
                          )}
                        </TableCell>
                      </TableRow>
                    </Table>
                  </TableCell>
                  <TableCell
                    sx={{
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",
                      textAlign: "center",
                      borderRight: `2px solid ${selectedTheme.main}`,
                      fontWeight: "normal",
                      borderBottom: "none",
                      width: "16.6%",
                      cursor: "pointer",
                      padding: 0,
                      lineHeight: 0,
                    }}
                  >
                    <Table>
                      <TableRow>
                        <TableCell
                          onClick={(e) => {
                            if (selectedwarrenty === "Inwarranty") {
                              handleOverallDetails("in_due");
                              setTitle("Inwarranty Current Maintanance");
                            } else {
                              handleOverallDetails("out_due");
                              setTitle("Outwarranty Current Maintanance");
                            }
                          }}
                          colSpan={2}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.4rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            letterSpacing: 1.5,
                            "&:hover": {
                              backgroundColor: `${selectedTheme.light}`,
                            },
                          }}
                        >
                          Current Maintanance
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.8rem",
                            textAlign: "center",
                            fontWeight: "bold",
                            borderBottom: "none",
                            whiteSpace: "nowrap",
                            padding: 2,
                            lineHeight: 0.5,
                          }}
                        ></TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "2.4rem",
                            textAlign: "center",
                            fontWeight: "bold",
                            borderBottom: "none",
                            whiteSpace: "nowrap",
                            padding: 2,
                            lineHeight: 0.5,
                          }}
                        >
                          {selectedwarrenty === "Inwarranty" ? (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].due}
                            </>
                          ) : (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].out_due}
                            </>
                          )}
                        </TableCell>
                      </TableRow>
                    </Table>
                  </TableCell>
                  <TableCell
                    sx={{
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",
                      textAlign: "center",
                      borderRight: `2px solid ${selectedTheme.main}`,
                      fontWeight: "normal",
                      borderBottom: "none",
                      width: "16.6%",
                      cursor: "pointer",
                      padding: 0,
                      lineHeight: 0,
                    }}
                  >
                    <Table>
                      <TableRow>
                        <TableCell
                          colSpan={3}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.4rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            letterSpacing: 1.5,
                          }}
                        >
                          Overdue
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          onClick={(e) => {
                            if (selectedwarrenty === "Inwarranty") {
                              handleOverallDetails("ov_in_50");
                              setTitle("Inwarranty Overdue in 50 hrs");
                            } else {
                              handleOverallDetails("ov_out_50");
                              setTitle("Outwarranty Overdue in 50 hrs");
                            }
                          }}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            width: "50%",
                            "&:hover": {
                              backgroundColor: `${selectedTheme.light}`,
                            },
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.8rem",
                              textAlign: "center",
                            }}
                          >
                            50
                          </span>
                          <span
                            style={{
                              fontFamily: "Times New Roman",
                              fontSize: "1rem",
                              textAlign: "center",
                            }}
                          >
                            hrs
                          </span>
                        </TableCell>

                        <TableCell
                          onClick={(e) => {
                            if (selectedwarrenty === "Inwarranty") {
                              handleOverallDetails("ov_in_25");
                              setTitle("Inwarranty Overdue in 25 hrs");
                            } else {
                              handleOverallDetails("ov_out_25");
                              setTitle("Outwarranty Overdue in 25 hrs");
                            }
                          }}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            width: "50%",
                            "&:hover": {
                              backgroundColor: `${selectedTheme.light}`,
                            },
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.8rem",
                              textAlign: "center",
                            }}
                          >
                            25
                          </span>
                          <span
                            style={{
                              fontFamily: "Times New Roman",
                              fontSize: "1rem",
                              textAlign: "center",
                            }}
                          >
                            hrs
                          </span>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.8rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            fontWeight: "bold",
                          }}
                        >
                          {selectedwarrenty === "Inwarranty" ? (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].over_inW_50}
                            </>
                          ) : (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].over_outW_50}
                            </>
                          )}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.8rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            fontWeight: "bold",
                          }}
                        >
                          {selectedwarrenty === "Inwarranty" ? (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].over_inW_25}
                            </>
                          ) : (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].over_outW_25}
                            </>
                          )}
                        </TableCell>
                      </TableRow>
                    </Table>
                  </TableCell>
                  <TableCell
                    sx={{
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",
                      textAlign: "center",
                      borderRight: `2px solid ${selectedTheme.main}`,
                      fontWeight: "normal",
                      borderBottom: "none",
                      width: "16.6%",
                      cursor: "pointer",
                      padding: 0,
                      lineHeight: 0,
                    }}
                  >
                    <Table>
                      <TableRow>
                        <TableCell
                          onClick={(e) => {
                            if (selectedwarrenty === "Inwarranty") {
                              handleOverallDetails("inW_done");
                              setTitle("Inwarranty Maintanance Done ");
                            } else {
                              handleOverallDetails("outW_done");
                              setTitle("Outwarranty Maintanance Done");
                            }
                          }}
                          colSpan={2}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.4rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            letterSpacing: 1.5,
                            "&:hover": {
                              backgroundColor: `${selectedTheme.light}`,
                            },
                          }}
                        >
                          Maintanance Done
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.8rem",
                            textAlign: "center",
                            fontWeight: "bold",
                            borderBottom: "none",
                            whiteSpace: "nowrap",
                            padding: 2,
                            lineHeight: 0.5,
                          }}
                        ></TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "2.4rem",
                            textAlign: "center",
                            fontWeight: "bold",
                            borderBottom: "none",
                            whiteSpace: "nowrap",
                            padding: 2,
                            lineHeight: 0.5,
                          }}
                        >
                          {selectedwarrenty === "Inwarranty" ? (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].inW_done}
                            </>
                          ) : (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].outW_done}
                            </>
                          )}
                        </TableCell>
                      </TableRow>
                    </Table>
                  </TableCell>
                  <TableCell
                    sx={{
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",
                      textAlign: "center",
                      fontWeight: "normal",
                      borderBottom: "none",
                      width: "16.6%",
                      cursor: "pointer",
                      padding: 0,
                      lineHeight: 0,
                    }}
                  >
                    <Table>
                      <TableRow>
                        <TableCell
                          onClick={(e) => {
                            if (selectedwarrenty === "Inwarranty") {
                              handleOverallDetails("inW_skip");
                              setTitle("Inwarranty Skipped Mainatanance ");
                            } else {
                              handleOverallDetails("outW_skip");
                              setTitle("Outwarranty  Skipped Mainatanance");
                            }
                          }}
                          colSpan={2}
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.4rem",
                            textAlign: "center",
                            borderBottom: "none",
                            padding: 2,
                            lineHeight: 0.5,
                            letterSpacing: 1.5,
                            "&:hover": {
                              backgroundColor: `${selectedTheme.light}`,
                            },
                          }}
                        >
                          Skiped Maintanance
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.8rem",
                            textAlign: "center",
                            fontWeight: "bold",
                            borderBottom: "none",
                            whiteSpace: "nowrap",
                            padding: 2,
                            lineHeight: 0.5,
                          }}
                        ></TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "2.4rem",
                            textAlign: "center",
                            fontWeight: "bold",
                            borderBottom: "none",
                            whiteSpace: "nowrap",
                            padding: 2,
                            lineHeight: 0.5,
                          }}
                        >
                          {selectedwarrenty === "Inwarranty" ? (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].inW_skip}
                            </>
                          ) : (
                            <>
                              {warrentyDetails &&
                                warrentyDetails[0] &&
                                warrentyDetails[0].outW_skip}
                            </>
                          )}
                        </TableCell>
                      </TableRow>
                    </Table>
                  </TableCell>
                </TableRow>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>

      <Card
        elevation={5}
        style={{
          marginTop: "1rem",
          marginLeft: "1.3rem",
          marginRight: "1.3rem",
          marginBottom: 100,
        }}
      >
        <Grid container justifyContent="center" item xs={12}>
          <Grid container justifyContent="center" item spacing={1} xs={12}>
            <Grid
              item
              xs={12}
              md={12}
              lg={6}
              sx={{
                borderBottom: "3px solid #003366",
                textAlign: "center",
                padding: 0,
              }}
            >
              <Typography
                style={{
                  fontSize: "2rem",
                  fontFamily: "Times New Roman",
                  fontWeight: 500,
                  paddingTop: 5,
                }}
              >
                {title}
              </Typography>
            </Grid>

            <Grid
              item
              xs={12}
              md={12}
              lg={5}
              sx={{
                borderBottom: "3px solid #003366",
              }}
            >
              <Typography
                style={{
                  textAlign: "right",
                  fontFamily: "Times New Roman",
                  fontWeight: 600,
                  padding: 1,
                  color: "#000000",
                  display: "flex",
                  justifyContent: "right",
                  alignItems: "center",
                  paddingTop: 8,
                }}
              >
                <TextField
                  sx={{
                    width: 350,
                    height: 40,
                    border: `1px solid ${selectedTheme.main}`,
                    borderRadius: "20px",
                  }}
                  variant="standard"
                  type="text"
                  placeholder="Search Here...."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPage(0);
                  }}
                  autoComplete="off"
                  InputProps={{
                    disableUnderline: true,
                    style: {
                      fontFamily: "Times New Roman",
                      fontSize: "1.15rem",
                      paddingLeft: "2rem",
                    },
                  }}
                />
              </Typography>
            </Grid>
            <Grid
              item
              xs={12}
              md={12}
              lg={0.5}
              sx={{
                borderBottom: "3px solid #003366",
                textAlign: "right",
              }}
            >
              <Tooltip
                title={
                  <Typography style={{ fontSize: "1rem" }}>
                    Excel Download
                  </Typography>
                }
              >
                <Typography
                  style={{
                    textAlign: "right",
                    fontFamily: "Times New Roman",
                    fontWeight: 600,
                    padding: 1,
                    color: "#000000",
                    paddingRight: 30,
                    display: "flex",
                    justifyContent: "right",
                    alignItems: "center",
                    paddingTop: 8,
                  }}
                >
                  <Icon
                    icon="bxs:download"
                    color={selectedTheme.main}
                    width="35"
                    height="35"
                    onClick={handleExcelDownload}
                    style={{
                      cursor: "pointer",
                    }}
                  />
                </Typography>
              </Tooltip>
            </Grid>
            <Grid
              item
              xs={12}
              md={12}
              lg={0.5}
              sx={{
                borderBottom: "3px solid #003366",
                textAlign: "right",
              }}
            >
              <Tooltip
                title={
                  <Typography style={{ fontSize: "1rem" }}>
                    Filter Table Columns
                  </Typography>
                }
              >
                <Typography
                  style={{
                    textAlign: "right",
                    fontFamily: "Times New Roman",
                    fontSize: "2.5rem",
                    fontWeight: 600,
                    padding: 1,
                    color: "#000000",
                    paddingRight: 30,
                    display: "flex",
                    justifyContent: "right",
                    alignItems: "center",
                    paddingTop: 8,
                  }}
                >
                  <Icon
                    icon="mdi:table-filter"
                    color={selectedTheme.main}
                    width="40"
                    height="40"
                    onClick={handlePopup}
                    style={{
                      cursor: "pointer",
                    }}
                  />
                </Typography>
              </Tooltip>
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} md={12} lg={12}>
          <Paper elevation={4} sx={{ padding: 1.5 }}>
            <TableContainer
              component={Paper}
              style={{ height: 600, overflow: "auto" }}
            >
              <Table aria-label="collapsible table">
                <style>
                  {`
            ::-webkit-scrollbar {
              width: 5px; /* Adjust the scrollbar width as needed */
            }

            ::-webkit-scrollbar-thumb {
              background-color: #ffffff; /* Color of the scrollbar thumb */
              border-radius: 5px; /* Rounded corners of the thumb */
            }

            ::-webkit-scrollbar-track {
              background-color: #ffffff; /* Color of the scrollbar track */
            }
          `}
                </style>
                <TableHead>
                  <TableRow>
                    <TableCell
                      align="center"
                      style={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.6rem",
                        backgroundColor: `${selectedTheme.main}`,
                        borderBottom: "none",
                      }}
                    ></TableCell>
                    {columns.map(
                      (column) =>
                        visibleColumns.includes(column.label) && (
                          <TableCell
                            style={{
                              fontSize: "1.5rem",
                              fontFamily: "Times New Roman",
                              color: `${selectedTheme.fontColor}`,
                              backgroundColor: `${selectedTheme.main}`,
                              width: column.width,
                              cursor: "pointer", // Add cursor style to indicate it's clickable
                            }}
                            key={column.label}
                            align={column.align}
                            onClick={(event) => {
                              if (column.label === "Due In") {
                                handleFilterIconClick(event);
                              } else if (column.label === "Overdue") {
                                handleFilterIconClickOverdue(event);
                              }
                            }}
                          >
                            {column.label === "Due In" ||
                            column.label === "Overdue" ? (
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                }}
                              >
                                {column.label}
                                {column.icon}
                              </div>
                            ) : (
                              column.label
                            )}
                          </TableCell>
                        )
                    )}
                    <TableCell
                      align="center"
                      style={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.4rem",
                        backgroundColor: `${selectedTheme.main}`,
                        borderBottom: "none",
                        color: "#fff",
                      }}
                    >
                      History
                    </TableCell>
                  </TableRow>
                </TableHead>

                {loading === true ? (
                  <TableBody>
                    <TableRow>
                      <TableCell align="center" colSpan={11}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <CircularProgress size={100} />
                        </Box>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                ) : (
                  <>
                    {filteredData.length === 0 ? (
                      // Display "No data available" message
                      <TableBody>
                        <TableRow>
                          <TableCell
                            align="center"
                            colSpan={12}
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "2rem",
                              color: "red",
                              letterSpacing: 1.5,
                            }}
                          >
                            No Data available
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    ) : (
                      <TableBody>
                        {filteredData
                          .filter((item) => {
                            const lowerCaseQuery = searchQuery.toLowerCase();
                            // Check if any column value contains the search query
                            return Object.values(item).some(
                              (value) =>
                                typeof value === "string" &&
                                value.toLowerCase().includes(lowerCaseQuery)
                            );
                          })
                          .slice(
                            page * rowsPerPage, // Start index
                            page * rowsPerPage + rowsPerPage // End index
                          )
                          .map((row, index) => (
                            <React.Fragment key={row.index}>
                              <TableRow>
                                <TableCell
                                  sx={{
                                    borderBottom: `2px solid ${selectedTheme.main}`,
                                  }}
                                >
                                  <IconButton
                                    aria-label="expand row"
                                    size="small"
                                    disabled
                                    onClick={(e) => {
                                      // e.stopPropagation();
                                      handleRowClick(index, row.macCode);
                                    }}
                                  >
                                    {expandedRow === index ? (
                                      <KeyboardArrowUpIcon />
                                    ) : (
                                      <KeyboardArrowDownIcon />
                                    )}
                                  </IconButton>
                                </TableCell>
                                {columns.map(
                                  (column) =>
                                    visibleColumns.includes(column.label) && (
                                      <TableCell
                                        key={column.label}
                                        align={
                                          column.label === "Curr. HMR" ||
                                          column.label === "Due HMR" ||
                                          column.label === "Last Serv. HMR" ||
                                          column.label === "Service Type" ||
                                          column.label === "Overdue" ||
                                          column.label === "Due In" ||
                                          column.label === "Level"
                                            ? "center"
                                            : "left"
                                        }
                                        sx={{
                                          fontFamily: "Times New Roman",
                                          fontSize: "1.3rem",
                                          borderBottom: `2px solid ${selectedTheme.main}`,
                                          padding: 0,
                                        }}
                                      >
                                        {column.label === "Percentage" ? (
                                          <Box
                                            sx={{
                                              display: "flex",
                                              alignItems: "center",
                                            }}
                                          >
                                            <LinearProgress
                                              variant="determinate"
                                              value={Math.min(
                                                100,
                                                parseFloat(row[column.label])
                                              )}
                                              sx={{
                                                height: 10,
                                                width: "100%",
                                                backgroundColor:
                                                  parseFloat(
                                                    row[column.label]
                                                  ) > 100
                                                    ? "primary"
                                                    : "primary",
                                              }}
                                            />
                                            <Typography
                                              variant="body2"
                                              color="text.secondary"
                                            >
                                              {`${Math.round(
                                                parseFloat(row[column.label])
                                              )}%`}
                                            </Typography>
                                          </Box>
                                        ) : column.label === "Level" ? (
                                          <Rating
                                            value={row["Level"]}
                                            icon={
                                              <Brightness1Icon
                                                sx={{
                                                  width: "0.5em",
                                                  height: "0.5em",
                                                  color: "green", // Color for active dots
                                                  padding: 0,
                                                }}
                                              />
                                            }
                                            emptyIcon={
                                              <Brightness1Icon
                                                sx={{
                                                  width: "0.5em",
                                                  height: "0.5em",
                                                  color: "#cccccc",
                                                }}
                                              />
                                            } // Use custom icon for empty dots as well
                                            max={3} // Maximum number of dots to display4
                                            readOnly
                                          />
                                        ) : (
                                          // Render text for other columns
                                          row[column.label]
                                        )}
                                      </TableCell>
                                    )
                                )}

                                <TableCell
                                  align="center"
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.4rem",
                                    borderBottom: `2px solid ${selectedTheme.main}`,
                                    padding: 0,
                                  }}
                                  // onMouseEnter={(e) => {
                                  //   handleInfoDetail(row.macCode);
                                  // }}
                                >
                                  <IconButton
                                    disabled
                                    onClick={(e) => {
                                      handleInfoDetail(
                                        row.macCode,
                                        row["Mac. Type"],
                                        row["Mac.Sno"]
                                      );
                                    }}
                                  >
                                    <ManageHistoryIcon
                                      sx={{
                                        width: "1.2em",
                                        height: "1.2em",
                                        color: "#003366",
                                        padding: 0,
                                      }}
                                    />
                                  </IconButton>
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell
                                  style={{ paddingBottom: 0, paddingTop: 0 }}
                                  colSpan={11}
                                >
                                  <Collapse
                                    in={expandedRow === index}
                                    timeout="auto"
                                    unmountOnExit
                                  >
                                    <Box
                                      sx={{
                                        margin: 1,
                                      }}
                                    >
                                      <Typography
                                        sx={{
                                          fontFamily: "Times New Roman",
                                          fontSize: "1.8rem",
                                          fontWeight: 600,
                                        }}
                                        gutterBottom
                                        textAlign="center"
                                        letterSpacing={2}
                                      >
                                        Next Service Details
                                      </Typography>
                                      <Grid
                                        item
                                        xs={12}
                                        sx={{
                                          display: "flex",
                                          justifyContent: "center",
                                          alignItems: "center",
                                          mb: 5,
                                        }}
                                      >
                                        <Paper
                                          elevation={4}
                                          sx={{ padding: 2, width: "70%" }}
                                        >
                                          <Table
                                            size="small"
                                            aria-label="purchases"
                                          >
                                            <TableHead sx={{ height: 50 }}>
                                              <TableRow>
                                                <TableCell
                                                  align="center"
                                                  sx={{
                                                    width: "10%",
                                                    fontFamily:
                                                      "Times New Roman",
                                                    fontSize: "1.6rem",
                                                    backgroundColor: `${selectedTheme.light}`,
                                                  }}
                                                >
                                                  Part No
                                                </TableCell>
                                                <TableCell
                                                  align="center"
                                                  sx={{
                                                    width: "30%",
                                                    fontFamily:
                                                      "Times New Roman",
                                                    fontSize: "1.6rem",
                                                    backgroundColor: `${selectedTheme.light}`,
                                                  }}
                                                >
                                                  Description
                                                </TableCell>
                                                <TableCell
                                                  align="center"
                                                  sx={{
                                                    width: "10%",
                                                    fontFamily:
                                                      "Times New Roman",
                                                    fontSize: "1.6rem",
                                                    backgroundColor: `${selectedTheme.light}`,
                                                  }}
                                                >
                                                  Quantity
                                                </TableCell>
                                              </TableRow>
                                            </TableHead>
                                            {/* <TableBody>
                                        {serviceList.map((serviceListRow) => (
                                          <TableRow key={serviceListRow.partNo}>
                                            <TableCell
                                              align="center"
                                              component="th"
                                              scope="row"
                                              sx={{
                                                width: "10%",
                                                fontFamily: "Times New Roman",
                                                fontSize: "1.3rem",
                                                borderBottom: `2px solid ${selectedTheme.main}`,
                                                lineHeight: 1.5,
                                              }}
                                            >
                                              {serviceListRow.partNo}
                                            </TableCell>
                                            <TableCell
                                              align="center"
                                              sx={{
                                                width: "30%",
                                                fontFamily: "Times New Roman",
                                                fontSize: "1.3rem",
                                                borderBottom: `2px solid ${selectedTheme.main}`,
                                                lineHeight: 1.5,
                                              }}
                                            >
                                              {serviceListRow.desc}
                                            </TableCell>
                                            <TableCell
                                              align="center"
                                              sx={{
                                                width: "10%",
                                                fontFamily: "Times New Roman",
                                                fontSize: "1.4rem",
                                                borderBottom: `2px solid ${selectedTheme.main}`,
                                                lineHeight: 1.5,
                                              }}
                                            >
                                              {serviceListRow.qty}
                                            </TableCell>
                                          </TableRow>
                                        ))}
                                      </TableBody> */}
                                          </Table>
                                        </Paper>
                                      </Grid>
                                    </Box>
                                  </Collapse>
                                </TableCell>
                              </TableRow>
                            </React.Fragment>
                          ))}
                      </TableBody>
                    )}
                  </>
                )}
              </Table>
            </TableContainer>
            <TablePagination
              rowsPerPageOptions={[8, 16, 24]}
              component="div"
              count={filteredData.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </Paper>
        </Grid>
      </Card>
    </React.Fragment>
  );
};

export default OemConcpumpMaintanance;
