import React, { useEffect, useState } from "react";
import Oem_Navbar from "../../Components/NavBars/Oem_Navbar";
import {
  Autocomplete,
  Button,
  Card,
  CardContent,
  Checkbox,
  FormControl,
  Grid,
  IconButton,
  InputAdornment,
  Modal,
  Paper,
  Popover,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
  TablePagination,
  CircularProgress,
} from "@mui/material";
import { getStyle } from "../../Utilities/DynamicTheme";
import { useDispatch, useSelector } from "react-redux";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import ManageHistoryIcon from "@mui/icons-material/ManageHistory";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import { Icon, InlineIcon } from "@iconify/react";
import Papa from "papaparse";
import dayjs from "dayjs";
import LinearProgress from "@mui/material/LinearProgress";
import CommentIcon from "@mui/icons-material/Comment";
import EditNoteIcon from "@mui/icons-material/EditNote";
import { setDashPattern } from "pdf-lib";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../App/Features/setDefaultAsset";
import { useLocation } from "react-router-dom";

const initiallyVisibleColumns = [
  "Mac. Type",
  "Mac.Sno",
  "Dealer Name",
  "Service Type",
  "Curr. HMR",
  "Due HMR",
  "Last Serv. HMR",
  "Last Serv. Date",
  "State",
  "Percentage",
];

export const OemMaintanance = () => {
  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make);
  const [expandedRow, setExpandedRow] = useState(null);
  const [open, setOpen] = useState(false);
  const [openHistory, setOpenHistory] = useState(false);
  const [filterPopupOpen, setFilterPopupOpen] = useState(false);
  const [filterPopupOpenOverdue, setFilterPopupOpenOverdue] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [anchorElDue, setAnchorElDue] = useState(null);
  const [selectedFilterOptions, setSelectedFilterOptions] = useState([]);
  const [selectedFilterOptionsOverdue, setSelectedFilterOptionsOverdue] =
    useState([]);
  const [totalCount, setTotalCount] = useState([]);
  const [visibleColumns, setVisibleColumns] = useState(initiallyVisibleColumns);
  const [isInitialRender, setIsInitialRender] = useState(true);
  const [rows, setRows] = useState([]);
  const [title, setTitle] = useState("Due For Maintenance");
  const [serviceList, setServiceList] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [historyList, setHistoryList] = useState([]);
  const [historyMactype, setHistoryMacType] = useState("");
  const [historyMacslno, setHistoryMacslno] = useState([]);
  const [openRemark, setOpenRemark] = useState(false);
  const [desc, setDesc] = useState("");
  const [editModal, setEditModal] = useState(false);
  const [rowIndex, setRowIndex] = useState("");
  const [hmr, setHmr] = useState("");
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [remarks, setRemarks] = useState("");
  const [enggList, setEnggList] = useState([]);
  const [enggName, setEnggName] = useState("");
  const [editremarks, setEditRemarks] = useState("");
  const [servname, setServName] = useState("");
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(8);
  const [loading, setLoading] = useState(false);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const who = useSelector((state) => state.defaultAsset.who);

  const dispatch = useDispatch();

  const location = useLocation();

  const { item } = location.state || {};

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

  const handleFilterIconClick = (event) => {
    setAnchorEl(event.currentTarget);
    setFilterPopupOpen(true);
  };

  const handleFilterIconClickOverdue = (event) => {
    setAnchorEl(event.currentTarget);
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

  const handleFilterOptionToggleOverdue = (event, option) => {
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

  const handleRemarksDetail = (remark) => {
    setOpenRemark(true);
    setDesc(remark);
  };

  const promptClose = () => {
    setOpenRemark(false);
    setEditModal(false);
  };
  const handlePopup = (event) => {
    setAnchorEl(event.currentTarget);

    setOpen(true);
  };

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "85%",
    height: 820,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };
  const styleRemarks = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "50%",
    height: "fit-content",
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };
  const styleEdit = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "70%",
    height: "fit-content",
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };

  const columns = [
    { label: "Mac. Type" },
    { label: "Mac.Sno" },
    { label: "Dealer Name" },
    { label: "Service Type" },
    { label: "Curr. HMR" },
    { label: "Due HMR" },
    { label: "Last Serv. HMR" },
    { label: "Last Serv. Date" },
    { label: "State" },
    { label: "Location" },
    { label: "Service Name" },
    { label: "Percentage" },
  ];

  const historyColumns = [
    { label: "Service" },
    { label: "Service HMR" },
    { label: "Date" },
    { label: "Service Type" },
    { label: "Amount" },
    { label: "Service Engineer" },
    { label: "Remarks" },
    { label: "Edit" },
  ];

  const handleDate = () => {};

  const handleCreateNotes = (serv) => {
    setEditModal(true);
    setServName(serv);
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
        })
      );
    }
  }, [item, who, dispatch]);

  useEffect(() => {
    if (item && who === "OEM") {
      dispatch(
        setDefaultData({
          productCode: item.prodcode.toUpperCase(),
          assignedCode: item.assignedCode,
          make: make,
          updatedOn: item.upd_on,
          who: who,
        })
      );
    }
  }, [item, who, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(resetAssignedCode());
    };
  }, [dispatch]);

  const handleRowClick = (index, mac_Code) => {
    setExpandedRow((prevExpandedRow) =>
      prevExpandedRow === index ? null : index
    );

    const payload = {
      json_type: "get_next_due",
      mac: mac_Code,
      prod: productCode,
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

        let nextDetails = JSON.parse(res.data).data.map((item) => ({
          partNo: item.part_no,
          desc: item.descp,
          qty: item.qty,
        }));
        setServiceList(nextDetails);
      });
  };

  const handleInfoDetail = (macCode, macType, macsl) => {
    setOpenHistory(true);
    setHistoryList([]);
    setHistoryMacType(macType);
    setHistoryMacslno(macsl);

    const payload = {
      json_type: "get_maintenance_history",
      mac: macCode,
      prod: productCode,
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

        let historyDetails = JSON.parse(res.data).data.map((item) => ({
          mac_code: item.mac_code,
          ser_name: item.ser_name,
          date: item.date,
          serv_hmr: item.hmr,
          serv_type: item.service_type,
          amount: item.amount,
          serv_engg: item.name,
          remark: item.remark,
        }));
        setHistoryList(historyDetails);
      });
  };
  const handleClose = () => {
    setOpenHistory(false);
    setOpen(false);
    setAnchorEl(null);
  };

  const handleColumnToggle = (columnName) => {
    const updatedColumns = visibleColumns.includes(columnName)
      ? visibleColumns.filter((col) => col !== columnName)
      : [...visibleColumns, columnName];
    setVisibleColumns(updatedColumns);
  };
  const url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_maintenance`;

  const getOverViewCount = () => {
    const payload = {
      json_type: "get_overview_count",
      prod: productCode,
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
        let viewCount = JsonData.data.map((item) => ({
          Overdue: item.Overdue,
          Due_to_maintenance: item.Due_to_maintenance,
          Due_done: item.Due_done,
          total: item.total,
        }));
        setTotalCount(viewCount);
      });
  };

  const getOverViewDetails = (name, title) => {
    setRows([]);
    setExpandedRow(null);
    const payload = {
      json_type: "get_overview_details",
      prod: productCode,
      value: name,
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
          const currHMR = parseFloat(item.cur_HMR);
          const dueHMR = parseFloat(item.next_due);
          const percentage = (currHMR / dueHMR) * 100 || 0;

          return {
            "Mac. Type": item.mac_type,
            "Mac.Sno": item.mac_sl,
            "Dealer Name": item.dealer,
            "Service Type": item.service_type,
            "Curr. HMR": item.cur_HMR,
            "Due HMR": item.next_due,
            "Last Serv. HMR": item.last_s_HMR,
            "Last Serv. Date": dayjs(item.last_service).format("DD-MM-YYYY"),
            State: item.state,
            Location: item.add,
            macCode: item.code,
            Percentage: percentage.toFixed(2) + "%", // Rounded to 2 decimal places
          };
        });
        setRows(details);
        setLoading(false);
      });
  };

  // Combine the filtered rows from both "Due Maintenance" and "Overdue"
  const filteredData = rows.filter((row) => {
    // Filter based on "Run Hrs"
    const overdue = parseFloat(row["Due HMR"]);
    const currHMR = parseFloat(row["Curr. HMR"]);
    const dueMaintenance = overdue - currHMR;
    const dueMaintenanceRange =
      selectedFilterOptions.length === 0 ||
      selectedFilterOptions.some(
        (option) => dueMaintenance >= option.min && dueMaintenance <= option.max
      );

    const overdueMaintenance = currHMR - overdue;
    const overdueMaintenanceRange =
      selectedFilterOptionsOverdue.length === 0 ||
      selectedFilterOptionsOverdue.some(
        (option) =>
          overdueMaintenance >= option.min && overdueMaintenance <= option.max
      );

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
    // Check if it's not the initial render
    if (!isInitialRender) {
      getOverViewCount();
    } else {
      // It's the initial render, set isInitialRender to false
      setIsInitialRender(false);
    }
  }, [assignedCode, isInitialRender]);

  useEffect(() => {
    getOverViewDetails("Due");
    setTitle("Due For Maintenanace");
    setPage(0);
  }, [assignedCode]);

  return (
    <React.Fragment>
      <Oem_Navbar notification={true} item={item} whoNav={who} />

      <Modal
        open={editModal}
        onClose={promptClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={styleEdit}>
          <Grid
            item
            xs={12}
            md={12}
            lg={12}
            sx={{
              borderBottom: ` 5px solid ${selectedTheme.main}`,
              padding: 0,
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              overflow: "auto",
            }}
          >
            <Grid item xs={12} md={10} lg={10}>
              <Typography
                sx={{
                  fontFamily: "Times New Roman",
                  fontSize: "1.8rem",
                  textAlign: "center",
                  mb: 1,
                  letterSpacing: 1.5,
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    paddingRight: "20px",
                  }}
                >
                  Edit Service Details -
                </span>
                <span
                  style={{
                    display: "inline-block",
                    verticalAlign: "middle",
                    fontSize: "1.6rem",
                    fontWeight: "bold",
                  }}
                >{`  ${servname}`}</span>
              </Typography>
            </Grid>
            <Grid item xs={12} md={2} lg={2}></Grid>
          </Grid>

          <Grid item xs={12} md={12} lg={12} sx={{ mt: 3 }}>
            <Table sx={{ width: "100%" }}>
              <TableRow>
                <TableCell
                  width={"25%"}
                  align="center"
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.6rem",
                    backgroundColor: "rgb(45, 89, 134,0.5)",
                    borderTop: "1px solid rgb(45, 89, 134,1)",
                  }}
                >
                  HMR
                </TableCell>
                <TableCell
                  align="center"
                  width={"25%"}
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.6rem",
                    borderBottom: "2px solid rgb(45, 89, 134,1)",
                    borderTop: "1px solid rgb(45, 89, 134,1)",
                  }}
                >
                  <TextField
                    variant="standard"
                    type="number"
                    value={hmr}
                    onChange={(e) => {
                      setHmr(e.target.value);
                    }}
                    InputProps={{ disableUnderline: true }}
                    inputProps={{
                      style: {
                        fontFamily: "Times New Roman",
                        fontSize: "1.4rem",
                      },
                    }}
                  />
                </TableCell>
                <TableCell
                  align="center"
                  width={"25%"}
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.6rem",
                    backgroundColor: "rgb(45, 89, 134,0.5)",
                    borderTop: "1px solid rgb(45, 89, 134,1)",
                  }}
                >
                  Date
                </TableCell>
                <TableCell
                  align="center"
                  width={"25%"}
                  sx={{
                    borderBottom: "2px solid rgb(45, 89, 134,1)",
                    borderTop: "1px solid rgb(45, 89, 134,1)",
                  }}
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
                      value={date}
                      onChange={(date) => setDate(date)}
                    />
                  </LocalizationProvider>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell
                  width={"25%"}
                  align="center"
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.6rem",
                    backgroundColor: "rgb(45, 89, 134,0.5)",
                  }}
                >
                  Amount
                </TableCell>
                <TableCell
                  align="center"
                  width={"25%"}
                  sx={{ borderBottom: "2px solid rgb(45, 89, 134,1)" }}
                >
                  <TextField
                    variant="standard"
                    type="number"
                    value={amount}
                    onChange={(e) => {
                      setAmount(e.target.value);
                    }}
                    InputProps={{
                      disableUnderline: true,

                      startAdornment: (
                        <span style={{ fontSize: "1.6rem" }}>₹</span>
                      ),
                    }}
                    inputProps={{
                      style: {
                        fontFamily: "Times New Roman",
                        fontSize: "1.4rem",
                      },
                    }}
                  />
                </TableCell>
                <TableCell
                  align="center"
                  width={"25%"}
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.6rem",
                    backgroundColor: "rgb(45, 89, 134,0.5)",
                  }}
                >
                  Employee
                </TableCell>
                <TableCell
                  align="center"
                  width={"25%"}
                  sx={{ borderBottom: "2px solid rgb(45, 89, 134,1)" }}
                >
                  <FormControl variant="standard" sx={{ width: "100%" }}>
                    <Autocomplete
                      sx={{ width: "100%" }}
                      id="Approver_1"
                      disableClearable
                      getOptionLabel={(enggName) => enggName.m_n || ""}
                      options={enggName}
                      ListboxProps={{
                        sx: { fontSize: "2rem" },
                      }}
                      onChange={(e) => {
                        setEnggName(e.target.value);
                      }}
                      renderInput={(params) => (
                        <TextField
                          style={{
                            fontSize: "2rem",
                            cursor: "pointer",
                            width: "100%",
                          }}
                          {...params}
                          variant="standard"
                          InputLabelProps={{
                            shrink: true,
                          }}
                          InputProps={{
                            ...params.InputProps,
                            disableUnderline: true,
                          }}
                        />
                      )}
                    />
                  </FormControl>
                </TableCell>
              </TableRow>
            </Table>
            <Table sx={{ width: "100%" }}>
              <TableRow>
                <TableCell
                  align="center"
                  width={"25%"}
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.6rem",
                    backgroundColor: "rgb(45, 89, 134,0.5)",
                  }}
                >
                  Remarks
                </TableCell>
                <TableCell
                  align="left"
                  width={"75%"}
                  sx={{ borderBottom: "2px solid rgb(45, 89, 134,1)" }}
                >
                  <TextField
                    sx={{ width: "100%" }}
                    variant="standard"
                    type="text"
                    autoComplete="off"
                    maxRows={3}
                    multiline
                    value={editremarks}
                    placeholder="Enter Remarks Here....."
                    onChange={(e) => {
                      setEditRemarks(
                        e.target.value.replace(/['" ` ! ; : ,]/g, "")
                      );
                    }}
                    InputProps={{ disableUnderline: true }}
                    inputProps={{
                      style: {
                        fontFamily: "Times New Roman",
                        fontSize: "1.4rem",
                        lineHeight: 1.5,
                        width: "100%",
                      },
                    }}
                  />
                </TableCell>
              </TableRow>
            </Table>
          </Grid>
          <Grid
            item
            xs={12}
            md={12}
            lg={12}
            sx={{
              mt: 2,
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <Grid>
              <Button
                variant="contained"
                sx={{
                  width: "100%",
                  height: "100%",
                  textTransform: "capitalize",
                  fontSize: "1.4rem",
                  fontFamily: "Times New Roman",
                  backgroundColor: "rgb(45, 89, 134)",
                  color: "#FFFFFF",
                }}
              >
                submit
              </Button>
            </Grid>
            <Grid sx={{ paddingLeft: "50px" }}>
              <Button
                onClick={promptClose}
                variant="contained"
                sx={{
                  width: "100%",
                  height: "100%",
                  textTransform: "capitalize",
                  fontSize: "1.4rem",
                  fontFamily: "Times New Roman",
                  backgroundColor: "red",
                  color: "#000000",
                }}
              >
                Close
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Modal>

      <Modal
        open={openRemark}
        onClose={promptClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={styleRemarks}>
          <Typography
            id="modal-modal-title"
            sx={{
              textAlignLast: "center",
              fontFamily: "Times New Roman",
              fontSize: "2.2rem",
              borderBottom: `2px solid ${selectedTheme.main}`,
              fontWeight: 700,
              letterSpacing: 1.5,
            }}
          >
            Remarks
          </Typography>

          <Typography
            id="modal-modal-description"
            sx={{ mt: 2, fontSize: "1.5rem", fontFamily: "Times New Roman" }}
          >
            {desc}
          </Typography>
        </Box>
      </Modal>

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
        anchorEl={anchorEl}
        onClose={handleCloseFilterPopup}
        anchorOrigin={{
          vertical: "bottom",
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
        anchorEl={anchorEl}
        onClose={handleCloseFilterPopup}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      >
        <Paper
          style={{ width: "250px", maxHeight: "600px", overflowY: "auto" }}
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

      <Modal
        open={openHistory}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Grid
            item
            xs={12}
            md={12}
            lg={12}
            sx={{
              borderBottom: ` 5px solid ${selectedTheme.main}`,
              padding: 0,
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              overflow: "auto",
            }}
          >
            <Grid item xs={12} md={10} lg={10}>
              <Typography
                sx={{
                  fontFamily: "Times New Roman",
                  fontSize: "1.8rem",
                  textAlign: "center",
                  mb: 1,
                  letterSpacing: 1.5,
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    paddingRight: "20px",
                  }}
                >
                  History Details -
                </span>
                <span
                  style={{
                    display: "inline-block",
                    verticalAlign: "middle",
                    fontSize: "1.4rem",
                  }}
                >{`  ${historyMactype} - ${historyMacslno}`}</span>
              </Typography>
            </Grid>
            <Grid item xs={12} md={2} lg={2}></Grid>
          </Grid>

          <Grid item xs={12} md={12} lg={12} sx={{ mt: 2 }}>
            <Paper elevation={4}>
              <TableContainer component={Paper} sx={{ height: 700 }}>
                <Table aria-label="collapsible table" stickyHeader>
                  <TableHead>
                    <TableRow>
                      {historyColumns.map((column, index) => (
                        <TableCell
                          align="center"
                          key={index.label}
                          style={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.6rem",
                            backgroundColor: `${selectedTheme.main}`,
                            borderBottom: "none",
                          }}
                        >
                          {column.label}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {historyList.map((historyListRow, index) => (
                      <TableRow key={(historyListRow, index)}>
                        <TableCell
                          align="center"
                          component="th"
                          scope="row"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            borderBottom: `2px solid ${selectedTheme.main}`,
                          }}
                        >
                          {historyListRow.ser_name}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            borderBottom: `2px solid ${selectedTheme.main}`,
                          }}
                        >
                          {historyListRow.serv_hmr}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            borderBottom: `2px solid ${selectedTheme.main}`,
                          }}
                        >
                          {historyListRow.date}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            borderBottom: `2px solid ${selectedTheme.main}`,
                          }}
                        >
                          {historyListRow.serv_type}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            borderBottom: `2px solid ${selectedTheme.main}`,
                          }}
                        >
                          {historyListRow.amount}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.4rem",
                            borderBottom: `2px solid ${selectedTheme.main}`,
                          }}
                        >
                          {historyListRow.serv_engg}
                        </TableCell>
                        <TableCell
                          onClick={() => {
                            handleRemarksDetail(historyListRow.remark);
                          }}
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.4rem",
                            borderBottom: `2px solid ${selectedTheme.main}`,
                          }}
                        >
                          <Tooltip
                            title={
                              <Typography style={{ fontSize: "1rem" }}>
                                Click here to read remarks
                              </Typography>
                            }
                          >
                            <IconButton>
                              <CommentIcon
                                onClick={() => {
                                  handleRemarksDetail(historyListRow.remark);
                                }}
                              />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.4rem",
                            borderBottom: `2px solid ${selectedTheme.main}`,
                          }}
                        >
                          <Tooltip
                            title={
                              <Typography style={{ fontSize: "1rem" }}>
                                Click here to Edit the Details...
                              </Typography>
                            }
                          >
                            <EditNoteIcon
                              sx={{
                                width: "1.5em",
                                height: "1.5em",
                                cursor: "pointer",
                              }}
                              onClick={(e) => {
                                handleCreateNotes(historyListRow.ser_name);
                              }}
                            />
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>
        </Box>
      </Modal>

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
            <TableContainer sx={{ padding: 1 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.5rem",
                        textAlign: "center",
                        borderRight: `2px solid ${selectedTheme.main}`,
                        fontWeight: "normal",
                        borderBottom: "none",
                        width: "20%",
                      }}
                    >
                      Total Machines
                    </TableCell>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.5rem",
                        textAlign: "center",
                        borderRight: `2px solid ${selectedTheme.main}`,
                        fontWeight: "normal",
                        borderBottom: "none",
                        width: "20%",
                        cursor: "pointer",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          paddingRight: "20px",
                        }}
                      >
                        Due For Maintenance
                      </span>
                      <span
                        style={{
                          display: "inline-block",
                          verticalAlign: "middle",
                          cursor: "pointer",
                        }}
                      >
                        <FilterAltIcon
                          titleAccess="Click to filter the Hmr reading"
                          onClick={(e) => {
                            handleFilterIconClick(e);
                          }}
                        />
                      </span>
                    </TableCell>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.5rem",
                        textAlign: "center",
                        borderRight: `2px solid ${selectedTheme.main}`,
                        fontWeight: "normal",
                        borderBottom: "none",
                        width: "20%",
                        cursor: "pointer",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          paddingRight: "20px",
                        }}
                      >
                        Overdue
                      </span>
                      <span
                        style={{
                          display: "inline-block",
                          verticalAlign: "middle",
                          cursor: "pointer",
                        }}
                      >
                        <FilterAltIcon
                          titleAccess="Click to filter the Hmr reading"
                          onClick={(e) => {
                            handleFilterIconClickOverdue(e);
                          }}
                        />
                      </span>
                    </TableCell>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.5rem",
                        textAlign: "center",
                        borderRight: `2px solid ${selectedTheme.main}`,
                        fontWeight: "normal",
                        borderBottom: "none",
                        width: "20%",
                        cursor: "pointer",
                      }}
                    >
                      Maintenance Done
                    </TableCell>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: "1.5rem",
                        textAlign: "center",
                        fontWeight: "normal",
                        borderBottom: "none",
                        width: "20%",
                      }}
                    >
                      Last Updated On
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {totalCount.map((row, index) => (
                    <TableRow>
                      <TableCell
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "2.2rem",
                          textAlign: "center",
                          fontWeight: 600,
                          borderRight: `2px solid ${selectedTheme.main}`,
                          borderBottom: "none",
                          width: "14%",
                          padding: 0,
                          cursor: "pointer",
                        }}
                      >
                        {row.total}
                      </TableCell>
                      <TableCell
                        onClick={(e) => {
                          getOverViewDetails("Due");
                          setTitle("Due For Maintenance");
                          setPage(0);
                        }}
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "2.2rem",
                          textAlign: "center",
                          fontWeight: 600,
                          borderRight: `2px solid ${selectedTheme.main}`,
                          borderBottom: "none",
                          width: "14%",
                          padding: 0,
                          cursor: "pointer",
                        }}
                      >
                        {row.Due_to_maintenance}
                      </TableCell>
                      <TableCell
                        onClick={(e) => {
                          getOverViewDetails("Overdue");
                          setTitle("Overdue");
                          setPage(0);
                        }}
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "2.2rem",
                          textAlign: "center",
                          fontWeight: 600,
                          borderRight: `2px solid ${selectedTheme.main}`,
                          borderBottom: "none",
                          width: "14%",
                          padding: 0,
                          cursor: "pointer",
                        }}
                      >
                        {row.Overdue}
                      </TableCell>
                      <TableCell
                        onClick={(e) => {
                          getOverViewDetails("maint");
                          setTitle("Maintanence Done");
                          setPage(0);
                        }}
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "2.2rem",
                          textAlign: "center",
                          fontWeight: 600,
                          borderRight: `2px solid ${selectedTheme.main}`,
                          borderBottom: "none",
                          width: "14%",
                          padding: 0,
                          cursor: "pointer",
                        }}
                      >
                        {row.Due_done}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.6rem",
                          textAlign: "center",
                          fontWeight: "normal",
                          borderBottom: "none",
                          width: "14%",
                          padding: 0,
                        }}
                      >
                        17-01-2024
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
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
              background-color: #f2f2f2; /* Color of the scrollbar thumb */
              border-radius: 5px; /* Rounded corners of the thumb */
            }

            ::-webkit-scrollbar-track {
              background-color: #f1f1f1; /* Color of the scrollbar track */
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
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              color: `${selectedTheme.fontColor}`,
                              backgroundColor: `${selectedTheme.main}`,
                              width: column.width,
                              cursor: "pointer", // Add cursor style to indicate it's clickable
                            }}
                            key={column.label}
                            align={column.align}
                          >
                            {column.label}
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
                    {filteredData && filteredData.length === 0 ? (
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
                                          column.label === "Service Type"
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
                                            <TableBody>
                                              {serviceList.map(
                                                (serviceListRow) => (
                                                  <TableRow
                                                    key={serviceListRow.partNo}
                                                  >
                                                    <TableCell
                                                      align="center"
                                                      component="th"
                                                      scope="row"
                                                      sx={{
                                                        width: "10%",
                                                        fontFamily:
                                                          "Times New Roman",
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
                                                        fontFamily:
                                                          "Times New Roman",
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
                                                        fontFamily:
                                                          "Times New Roman",
                                                        fontSize: "1.4rem",
                                                        borderBottom: `2px solid ${selectedTheme.main}`,
                                                        lineHeight: 1.5,
                                                      }}
                                                    >
                                                      {serviceListRow.qty}
                                                    </TableCell>
                                                  </TableRow>
                                                )
                                              )}
                                            </TableBody>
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
