import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Popover,
  Select,
  Snackbar,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tabs,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import Customer_NavBar from "../../Components/NavBars/Customer_NavBar";
import Oem_Navbar from "../../Components/NavBars/Oem_Navbar";
import { setDefaultData } from "../../App/Features/setDefaultAsset";
import { Pending } from "@mui/icons-material";
import { Icon } from "@iconify/react/dist/iconify.js";
import { getStyle } from "../../Utilities/DynamicTheme";
import axios from "axios";
import * as XLSX from "xlsx";
import FileOpenIcon from "@mui/icons-material/FileOpen";
import RefreshIcon from "@mui/icons-material/Refresh";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import SearchIcon from "@mui/icons-material/Search";
import SaveAsIcon from "@mui/icons-material/SaveAs";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { OrbitProgress } from "react-loading-indicators";

const OemSapDetails = () => {
  const who = useSelector((state) => state.defaultAsset.who);
  const make = useSelector((state) => state.defaultAsset.make);
  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const dispatch = useDispatch();
  const location = useLocation();
  const item = location.state?.item; // Safely access item
  const selectedTheme = getStyle(make);
  const [value, setValue] = React.useState(0);
  const [pendingdetails, setPendingdetails] = useState([]);
  const [historydetails, setHistoryDetails] = useState([]);
  const [filteredDataExcel, setFilteredDataExcel] = useState([]);
  const [loadingExcel, setLoadingExcel] = useState(false);
  const [typeError, setTypeError] = useState(null);
  const [pendingpage, setPendingpage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(7); // Number of rows per page
  const [historypage, setHistorypage] = useState(0);
  const [rowsPerPageHistory, setRowsPerPageHistory] = useState(10);
  const [editValues, setEditValues] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [searchTermHistory, setSearchTermHistory] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);
  const [anchorElHistory, setAnchorElHistory] = useState(null);
  const [visibleColumns, setVisibleColumns] = useState({
    imei: false,
    type: true,
    sl: true,
    cn: true,
    dn: false,
    sim: false,
    idate: false,
    adate: false,
    edate: false,
    sap: true,
    cdate: true,
    wdate: true,
  });

  const [visibleColumnsHistory, setVisibleColumnsHistory] = useState({
    imei: true,
    type: true,
    sl: true,
    cn: true,
    dn: false,
    sim: false,
    idate: true,
    adate: true,
    edate: true,
    sap: true,
    cdate: true,
    wdate: true,
  });

  const [updatedRowCount, setUpdatedRowCount] = useState(0);
  const [updatedExcelRows, setUpdatedExcelRows] = useState([]);
  const [editedRowIds, setEditedRowIds] = useState(new Set());
  const [openErr, setOpenErr] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [errorStatus, setErrorStatus] = useState(null);
  const [selectedProductCode, setSelectedProductCode] = useState(productCode);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: "imei", label: "IMEI" },
    { key: "type", label: "Machine Type" },
    { key: "sl", label: "Machine Serial No" },
    { key: "cn", label: "Customer Name" },
    { key: "dn", label: "Dealer Name" },
    { key: "sim", label: "SIM" },
    { key: "idate", label: "Installation Date" },
    { key: "adate", label: "Activation Date" },
    { key: "edate", label: "Expiry Date" },
    { key: "sap", label: "Customer SAP No" },
    { key: "cdate", label: "Commissioning Date" },
    { key: "wdate", label: "Warrenty End Date" },
  ];

  // Handle opening the popover
  const handleFilterClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  // Handle opening the popover
  const handleFilterClickHistory = (event) => {
    setAnchorElHistory(event.currentTarget);
  };

  // Handle closing the popover
  const handleClosePopover = () => {
    setAnchorEl(null);
  };

  const handleClosePopoverHistory = () => {
    setAnchorElHistory(null);
  };

  const open = Boolean(anchorEl);
  const openHistory = Boolean(anchorElHistory);
  // Toggle column visibility
  const toggleColumnVisibility = (column) => {
    setVisibleColumns((prevState) => ({
      ...prevState,
      [column]: !prevState[column],
    }));
  };

  // Toggle History column visibility
  const toggleHistoryColumnVisibility = (column) => {
    setVisibleColumnsHistory((prevState) => ({
      ...prevState,
      [column]: !prevState[column],
    }));
  };

  // Reset visibility of all columns
  const resetVisibility = () => {
    setVisibleColumns({
      imei: false,
      type: true,
      sl: true,
      cn: true,
      dn: false,
      sim: false,
      idate: false,
      adate: false,
      edate: false,
      sap: true,
      cdate: true,
      wdate: true,
    });

    setVisibleColumnsHistory({
      imei: true,
      type: true,
      sl: true,
      cn: true,
      dn: false,
      sim: false,
      idate: true,
      adate: true,
      edate: true,
      sap: true,
      cdate: true,
      wdate: true,
    });
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // Pending Detail Pagination
  const handleChangePage = (event, newPage) => {
    setPendingpage(newPage);
  };
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPendingpage(0); // Reset to first page
  };

  // Pending Detail Pagination
  const handleChangePageHistory = (event, newPage) => {
    setHistorypage(newPage);
  };
  const handleChangeRowsPerPageHistory = (event) => {
    setRowsPerPageHistory(parseInt(event.target.value, 10));
    setHistorypage(0); // Reset to first page
  };

  // Fetch Details Pending and History Data

  const fetchOverallDetails = (prod) => {
    const url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/Get__BasicMachine__Data`;
    const payload = {
      json_type: "get machines",
      user_id: userId,
      prod_code: prod,
    };

    console.log(payload);
    // setLoading(true);
    axios
      .post(url, payload, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        console.log(JSON.stringify(res.data));

        const JsonData = JSON.parse(res.data);
        if (JsonData.json_status === "1") {
          const penDetails = JsonData.data.filter(
            (item) => !item.sap || !item.cdate || !item.wdate // Check if any are empty
          );
          setPendingdetails(penDetails);
          console.log(penDetails);

          const hisDetails = JsonData.data.filter(
            (item) => item.sap && item.cdate && item.wdate // All must be present for history
          );
          setHistoryDetails(hisDetails);
          console.log(hisDetails);
          // setLoading(false);
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error); // Error handling
        // setLoading(false);
      });
  };

  useEffect(() => {
    fetchOverallDetails(selectedProductCode);
    setUpdatedRowCount(0);
  }, [value]);

  useEffect(() => {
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
  }, [item]);

  // Handle file change (Excel)

  // const handleFileChange = (event) => {
  //   setLoadingExcel(true);
  //   const files = event.target.files;
  //   if (files.length === 0) {
  //     alert("No file selected.");
  //     setLoadingExcel(false);
  //     return;
  //   }

  //   const selectedFile = files[0];
  //   const reader = new FileReader();

  //   reader.onload = (e) => {
  //     const fileData = e.target.result;
  //     const workbook = XLSX.read(fileData, { type: "binary" });
  //     const worksheetName = workbook.SheetNames[0];
  //     const worksheet = workbook.Sheets[worksheetName];
  //     const data = XLSX.utils.sheet_to_json(worksheet, { raw: true });

  //     let updatedCount = 0;
  //     const newUpdatedRows = []; // New array to hold updated rows from Excel

  //     const updatedPendingDetails = pendingdetails.map((pendingRow) => {
  //       const formattedMachineSINo = `${pendingRow.type.replace(/\s/g, "")}-${
  //         pendingRow.sl
  //       }`;

  //       const matchedRow = data.find(
  //         (excelRow) =>
  //           excelRow["Machine Sl No"]?.toString().trim().toLowerCase() ===
  //           formattedMachineSINo.trim().toLowerCase()
  //       );

  //       console.log(matchedRow);

  //       if (matchedRow) {
  //         updatedCount++;
  //         newUpdatedRows.push({
  //           id: pendingRow.id, // Assuming you want to keep the same id
  //           tid: pendingRow.tid,
  //           sap: matchedRow["Customer ID"]?.toString().trim() || pendingRow.sap,
  //           wdate:
  //             convertExcelDateToJSDate(matchedRow["Warranty End Date"]) ||
  //             pendingRow.wdate,
  //           cdate:
  //             convertExcelDateToJSDate(matchedRow["Installation Date"]) ||
  //             pendingRow.cdate,
  //           c: pendingRow.c,
  //         }); // Add to updated rows

  //         return {
  //           ...pendingRow,
  //           sap: matchedRow["Customer ID"]?.toString().trim() || pendingRow.sap,
  //           wdate:
  //             convertExcelDateToJSDate(matchedRow["Warranty End Date"]) ||
  //             pendingRow.wdate,
  //           cdate:
  //             convertExcelDateToJSDate(matchedRow["Installation Date"]) ||
  //             pendingRow.cdate,
  //         };
  //       } else {
  //         return pendingRow;
  //       }
  //     });

  //     setPendingdetails(updatedPendingDetails);
  //     setUpdatedExcelRows(newUpdatedRows); // Save updated rows from Excel
  //     console.log(newUpdatedRows);
  //     setUpdatedRowCount(updatedCount);
  //     setLoadingExcel(false);
  //   };

  //   reader.readAsBinaryString(selectedFile);
  // };

  const handleFileChange = (event) => {
    setLoadingExcel(true);
    const files = event.target.files;

    if (files.length === 0) {
      console.log("No file selected.");
      alert("No file selected.");
      setLoadingExcel(false);
      return;
    }

    const selectedFile = files[0];
    console.log("Selected file:", selectedFile.name);

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const fileData = e.target.result;
        console.log("File data loaded.");

        const workbook = XLSX.read(fileData, { type: "binary" });
        const worksheetName = workbook.SheetNames[0];
        console.log("Worksheet name:", worksheetName);

        const worksheet = workbook.Sheets[worksheetName];
        const data = XLSX.utils.sheet_to_json(worksheet, { raw: true });
        console.log("Data extracted from Excel:", data);

        let updatedCount = 0;
        const newUpdatedRows = [];

        // Create a lookup for Machine Sl No from the Excel data
        const excelLookup = {};
        data.forEach((excelRow) => {
          console.log("Processing Excel row:", excelRow);

          const excelMachineSlNo = excelRow["Machine Sl No"]
            ?.toString()
            .split("-");

          if (excelMachineSlNo.length >= 2) {
            let firstFourDigits = excelMachineSlNo[0].slice(0, 4);
            let lastValue = excelMachineSlNo[excelMachineSlNo.length - 1]
              .replace(/RLM|NSV|SV|NS|IV|SVBS/g, "") // Remove unwanted patterns
              .replace(/\/.*/, "") // Remove anything after "/"
              .trim(); // Trim any leftover spaces

            const formattedExcelMachineSlNo = `${firstFourDigits}${lastValue}`
              .toLowerCase()
              .trim();

            console.log(
              "Formatted Excel Machine Sl No:",
              formattedExcelMachineSlNo
            );

            if (formattedExcelMachineSlNo) {
              excelLookup[formattedExcelMachineSlNo] = excelRow;
            }
          }
        });

        console.log("Excel Lookup Table:", excelLookup);

        const updatedPendingDetails = pendingdetails.map((pendingRow) => {
          console.log("Processing Pending Row:", pendingRow);

          // Clean and format pendingRow.type and pendingRow.sl
          const cleanedType = pendingRow.type.replace(/\s+/g, "").slice(0, 4); // Remove all spaces and take first 4 characters
          const cleanedSl = pendingRow.sl.toString().replace(/\s+/g, ""); // Remove spaces from sl

          // Combine the cleaned type and sl for comparison
          const formattedMachineSINo = `${cleanedType}${cleanedSl}`
            .replace(/RLM|NSV|SV|NS|IV|SVBS/g, "") // Remove unwanted patterns
            .replace(/\/.*/, "") // Remove anything after "/"
            .toLowerCase()
            .trim();

          console.log("Formatted API Machine Serial No:", formattedMachineSINo);

          // Use the lookup to find a match in the Excel data
          const matchedRow = excelLookup[formattedMachineSINo];
          // console.log(
          //   "Matched Excel Row for Formatted API Machine Serial No:",
          //   matchedRow
          // );

          if (matchedRow) {
            updatedCount++;
            console.log("Updating row:", pendingRow.id);

            newUpdatedRows.push({
              id: pendingRow.id,
              tid: pendingRow.tid,
              sap:
                matchedRow["Customer ID"]?.toString().trim() || pendingRow.sap,
              wdate:
                convertExcelDateToJSDate(matchedRow["Warranty End Date"]) ||
                pendingRow.wdate,
              cdate:
                convertExcelDateToJSDate(matchedRow["Installation Date"]) ||
                pendingRow.cdate,
              c: pendingRow.c,
            });

            return {
              ...pendingRow,
              sap:
                matchedRow["Customer ID"]?.toString().trim() || pendingRow.sap,
              wdate:
                convertExcelDateToJSDate(matchedRow["Warranty End Date"]) ||
                pendingRow.wdate,
              cdate:
                convertExcelDateToJSDate(matchedRow["Installation Date"]) ||
                pendingRow.cdate,
            };
          } else {
            console.log(
              "No matching Excel row found for Formatted API Machine Serial No:",
              formattedMachineSINo
            );
          }

          return pendingRow;
        });

        console.log("Updated Pending Details:", updatedPendingDetails);
        console.log("Newly Updated Rows:", newUpdatedRows);
        console.log("Total Updated Rows Count:", updatedCount);

        setPendingdetails(updatedPendingDetails);
        setUpdatedExcelRows(newUpdatedRows);
        setUpdatedRowCount(updatedCount);
      } catch (error) {
        console.error("Error reading the Excel file:", error);
        alert(
          "An error occurred while reading the Excel file. Please check the file format."
        );
      } finally {
        setLoadingExcel(false);
        console.log("File processing completed.");
      }
    };

    reader.readAsBinaryString(selectedFile);
  };

  // Helper function to convert Excel date to JavaScript Date using Day.js
  const convertExcelDateToJSDate = (excelDate) => {
    // Check if the input is a number
    if (typeof excelDate === "number") {
      // Calculate the JavaScript date using Day.js
      const date = dayjs((excelDate - 25569) * 86400 * 1000); // Convert to milliseconds

      // Check if the date is valid
      if (date.isValid()) {
        return date; // Return the Day.js object
      } else {
        console.error("Invalid date created from Excel date:", excelDate);
        return null; // Return null for invalid dates
      }
    }

    // Return the original input if not a number
    console.warn("Expected a number but got:", excelDate);
    return excelDate;
  };

  const handleEditChange = (event, rowId, field) => {
    const { value } = event.target;
    setEditValues((prev) => ({
      ...prev,
      [rowId]: {
        ...prev[rowId],
        [field]: value,
      },
    }));

    // Update the set of edited row IDs
    setEditedRowIds((prev) => {
      const newEditedRowIds = new Set(prev);
      newEditedRowIds.add(rowId);
      setUpdatedRowCount(newEditedRowIds.size);
      return newEditedRowIds;
    });
  };

  // const handleSave = () => {
  //   const updatedData = pendingdetails.map((row) => {
  //     return {
  //       id: row.id, // Ensure you have an id for each row
  //       tid: row.tid, // Assuming you have a `tid` field in your data
  //       cdate: editValues[row.imei]?.cdate || row.cdate || "",
  //       wdate: editValues[row.imei]?.wdate || row.wdate || "",
  //       sap: editValues[row.imei]?.sap || row.sap || "",
  //       c: row.c, // Add any additional fields as necessary
  //     };
  //   });

  //   const payload = {
  //     json_type: "update data",
  //     prod_code: "P005",
  //     upd_by: "LOGU K",
  //     user_id: "2468",
  //     data: updatedData,
  //   };

  //   console.log(JSON.stringify(payload)); // Here you can send the payload to your API
  //   // You might call your API function here to send the payload
  // };

  const handleSave = () => {
    const url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/Get__BasicMachine__Data`;
    const updatedData = [];

    // Loop through each original item to check for updates
    pendingdetails.forEach((row) => {
      const editedValuesForRow = editValues[row.imei]; // Get edited values based on imei

      // Find if the edited values exist and have changed
      if (editedValuesForRow) {
        const updatedItem = {
          id: row.id,
          tid: row.tid,
          cdate: editedValuesForRow.cdate || row.cdate || "",
          wdate: editedValuesForRow.wdate || row.wdate || "",
          sap: editedValuesForRow.sap || row.sap || "",
          c: row.c,
        };

        // Check if any values have changed compared to the original
        const hasChanges = Object.keys(updatedItem).some(
          (key) => updatedItem[key] !== row[key]
        );

        // If there are changes, push the updated item to the updatedData array
        if (hasChanges) {
          updatedData.push(updatedItem);
        }
      }
    });

    // Merge updatedData with updatedExcelRows
    const finalUpdatedData = [...updatedData, ...updatedExcelRows];

    // Log total rows to be saved
    console.log(`Total rows to save: ${finalUpdatedData.length}`);

    if (finalUpdatedData.length > 0) {
      const payload = {
        json_type: "update data",
        prod_code: "P005",
        upd_by: "LOGU K",
        user_id: "2468",
        data: finalUpdatedData,
      };

      console.log(JSON.stringify(payload));
      setLoadingExcel(true);
      axios
        .post(url, payload, {
          headers: {
            "Content-Type": "application/text",
          },
        })
        .then((res) => {
          console.log(JSON.stringify(res.data));
          if (JSON.parse(res.data).json_status === "1") {
            setErrorStatus("success");
            setOpenErr(true);
            setErrorMsg(JSON.parse(res.data).error_msg);
            fetchOverallDetails(selectedProductCode);
            setLoadingExcel(false);
            setUpdatedRowCount(0);
          } else {
            setErrorStatus("error");
            setOpenErr(true);
            setErrorMsg(JSON.parse(res.data).error_msg);
            setLoadingExcel(false);
          }
        });
    } else {
      alert("No changes to save.");
    }
  };

  const handleCloseErr = () => {
    setOpenErr(false);
  };

  const columnsExcel = [
    { key: "imei", label: "IMEI" },
    { key: "type", label: "Machine Type" },
    { key: "sl", label: "Machine Serial No" },
    { key: "cn", label: "Customer Name" },
    { key: "dn", label: "Dealer Name" },
    { key: "sim", label: "SIM" },
    { key: "idate", label: "Installation Date" },
    { key: "adate", label: "Activation Date" },
    { key: "edate", label: "Expiry Date" },
    { key: "sap", label: "Customer SAP No" },
    { key: "cdate", label: "Commissioning Date" },
    { key: "wdate", label: "Warrenty End Date" },
  ];

  const handleDownloadExcel = () => {
    // Map the history details to include only the necessary fields
    const dataToExport = historydetails.map((row) => {
      return {
        IMEI: row.imei,
        "Machine Type": row.type,
        "Machine Serial No": row.sl,
        "Customer Name": row.cn,
        "Dealer Name": row.dn,
        SIM: row.sim !== "" ? row.sim : "-", // Fallback for empty SIM
        "Installation Date": row.idate,
        "Activation Date": row.adate,
        "Expiry Date": row.edate,
        "Customer SAP No": row.sap,
        "Commissioning Date": row.cdate,
        "Warrenty End Date": row.wdate,
      };
    });

    // Convert mapped data to a worksheet with the specified headers
    const worksheet = XLSX.utils.json_to_sheet(dataToExport, {
      header: columnsExcel.map((col) => col.label), // Use the labels from columnsExcel
    });

    // Create a new workbook and append the worksheet
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "History Data");

    // Trigger the download of the Excel file
    XLSX.writeFile(workbook, "HistoryData.xlsx");
  };
  const productDropDownList =
    JSON.parse(localStorage.getItem("combinedListData")) || [];
  const handleProductChange = (event) => {
    const productCode = event.target.value;
    setSelectedProductCode(productCode);
    fetchOverallDetails(productCode);
  };
  return (
    <React.Fragment>
      <Grid>
        {(who === "customer" || who === "Customer") && (
          <Customer_NavBar
            notification={true}
            assignedCode={assignedCode}
            item={item}
            whoNav={who}
          />
        )}
        {(who === "Oem" || who === "OEM" || who === "oem") && (
          <Oem_Navbar assignedCode={assignedCode} item={item} whoNav={who} />
        )}
      </Grid>
      <Grid
        container
        alignItems="center"
        spacing={2}
        sx={{ borderBottom: "1px solid #bfbfbf" }}
      >
        <Grid
          item
          xs={12}
          sx={{ display: "flex", alignItems: "center", height: 82 }}
        >
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="responsive tabs example"
            sx={{
              flexGrow: 1, // Makes the Tabs take up available space
              bgcolor: "transparent",
              position: "relative",
              zIndex: 1,
              "& .MuiTabs-indicator": {
                height: "5px",
                backgroundColor: selectedTheme.main,
                transition: "left 0.3s ease",
                borderRadius: 50,
              },
            }}
          >
            {["Pending", "History"].map((label, index) => (
              <Tab
                key={label}
                icon={
                  index === 0 ? (
                    <Icon
                      icon="mdi:receipt-text-pending"
                      width="1.2em"
                      height="1.2em"
                      style={{ color: "black" }}
                    />
                  ) : index === 1 ? (
                    <Icon
                      icon="ant-design:schedule-outlined"
                      width="1.2em"
                      height="1.2em"
                      style={{ color: "black" }}
                    />
                  ) : (
                    ""
                  )
                }
                iconPosition="start"
                label={label}
                sx={{
                  fontSize: { xs: "1.2rem", md: "1.4rem" },
                  textTransform: "capitalize",
                  fontFamily: "sans-serif",
                  letterSpacing: 1.1,
                  borderRadius: "8px",
                  mx: 1,
                  ml: index > 0 ? 5 : 2,
                  color: value === index ? "#fff" : "#333",
                }}
              />
            ))}
          </Tabs>
        </Grid>
      </Grid>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClosePopover}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <div
          style={{
            fontFamily: "Times New Roman",
            fontSize: "1.3rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 10,
          }}
        >
          {columns.map(({ key, label }) => (
            <div key={key}>
              <Checkbox
                sx={{
                  "& .MuiSvgIcon-root": {
                    width: "1.2em",
                    height: "1.2em",
                  },
                }}
                checked={visibleColumns[key]}
                onChange={() => toggleColumnVisibility(key)}
              />
              <label style={{ marginLeft: "1rem" }}>{label}</label>
            </div>
          ))}
        </div>
      </Popover>

      <Popover
        open={openHistory}
        anchorEl={anchorElHistory}
        onClose={handleClosePopoverHistory}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <div
          style={{
            fontFamily: "Times New Roman",
            fontSize: "1.3rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 10,
          }}
        >
          {columns.map(({ key, label }) => (
            <div key={key}>
              <Checkbox
                sx={{
                  "& .MuiSvgIcon-root": {
                    width: "1.2em",
                    height: "1.2em",
                  },
                }}
                checked={visibleColumnsHistory[key]}
                onChange={() => toggleHistoryColumnVisibility(key)}
              />
              <label style={{ marginLeft: "1rem" }}>{label}</label>
            </div>
          ))}
        </div>
      </Popover>

      {loadingExcel && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(255, 255, 255, 0.5)", // Optional: Add a semi-transparent background
            zIndex: 1, // Ensure it's above the blurred content
          }}
        >
          <OrbitProgress
            variant="spokes"
            color="#588d7a"
            size="large"
            text="Uploading.."
            textColor="#000"
          />
        </div>
      )}

      {errorMsg && (
        <Snackbar
          open={openErr}
          autoHideDuration={5000}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          onClose={handleCloseErr}
          sx={{
            width: 500,
            position: "absolute",
            float: "center",
            top: "10%",
          }}
        >
          <Alert
            severity={errorStatus}
            onClose={handleCloseErr}
            variant="filled"
            sx={{
              width: "100%",
              fontSize: "1.2rem",
              textTransform: "capitalize",
            }}
          >
            {`${errorMsg}`}
          </Alert>
        </Snackbar>
      )}

      {value === 0 && (
        <>
          <Grid
            item
            xs={12}
            sx={{
              display: "flex",
              justifyContent: "center",
              mt: 2,
              px: { xs: 2, md: 0 },
              ml: 1,
              mr: 1,
            }}
          >
            <Paper elevation={2} sx={{ width: "100%", padding: 2 }}>
              <Grid container sx={{ mb: 1 }}>
                {/* Left-aligned Select item */}
                <Grid
                  item
                  xs={8}
                  sx={{ display: "flex", justifyContent: "flex-start" }}
                >
                  <FormControl
                    sx={{ minWidth: 200, padding: 0 }}
                    variant="outlined"
                  >
                    <Select
                      sx={{
                        height: 50,
                        fontFamily: "Times New Roman",
                        fontSize: "1.4rem",
                      }}
                      labelId="product-select-label"
                      value={selectedProductCode}
                      onChange={handleProductChange}
                    >
                      {productDropDownList
                        .filter((product) => product.product !== "Add Product")
                        .map((product) => (
                          <MenuItem
                            key={product.prod_code}
                            value={product.prod_code}
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                            }}
                          >
                            {product.product}
                          </MenuItem>
                        ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* Right-aligned elements */}
                <Grid item xs={4}>
                  <Grid container justifyContent="flex-end">
                    <Paper
                      elevation={1}
                      sx={{
                        alignItems: "center",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "ceter",
                        width: "100%",
                        maxWidth: 600,
                        // padding: "4px 8px",
                        borderRadius: 2,
                        border: "1px solid #ddd",
                        gap: 2,
                      }}
                    >
                      <TextField
                        placeholder="Search"
                        variant="standard"
                        size="small"
                        autoComplete="off"
                        onChange={(e) => {
                          setSearchTerm(e.target.value.toLowerCase());
                          setPendingpage(0);
                        }} // Set the search term state here
                        sx={{
                          flexGrow: 1,
                          "& .MuiInputBase-root": {
                            paddingLeft: 4,
                            paddingRight: 1,
                          },
                          borderRight: "1px solid #ddd",
                        }}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="start">
                              <SearchIcon
                                sx={{ width: "1.2em", height: "1.2em" }}
                              />
                            </InputAdornment>
                          ),
                          sx: {
                            fontFamily: "Times New Roman",
                            fontSize: "1.4rem",
                          },

                          disableUnderline: true,
                        }}
                      />

                      <Tooltip
                        title={
                          <Typography
                            sx={{
                              fontSize: "1rem",
                              fontFamily: "Times New Roman",
                            }}
                          >
                            Updated Count
                          </Typography>
                        }
                      >
                        <Typography sx={{ fontWeight: "bold" }}>
                          {updatedRowCount}
                        </Typography>
                      </Tooltip>
                      <Tooltip
                        title={
                          <Typography
                            sx={{
                              fontSize: "1rem",
                              fontFamily: "Times New Roman",
                            }}
                          >
                            Click to Filter Table
                          </Typography>
                        }
                      >
                        <IconButton
                          sx={{
                            borderLeft: "1px solid #ddd",
                            borderRadius: 0,
                            padding: "8px",
                          }}
                        >
                          <FilterAltIcon
                            onClick={handleFilterClick}
                            sx={{ width: "1.5em", height: "1.5em" }}
                          />
                        </IconButton>
                      </Tooltip>

                      <Tooltip
                        title={
                          <Typography
                            sx={{
                              fontSize: "1rem",
                              fontFamily: "Times New Roman",
                            }}
                          >
                            Click to Refresh Table
                          </Typography>
                        }
                      >
                        <IconButton
                          sx={{
                            borderLeft: "1px solid #ddd",
                            borderRadius: 0,
                          }}
                        >
                          <RefreshIcon
                            onClick={resetVisibility}
                            sx={{ width: "1.5em", height: "1.5em" }}
                          />
                        </IconButton>
                      </Tooltip>
                      <Tooltip
                        title={
                          <Typography
                            sx={{
                              fontSize: "1rem",
                              fontFamily: "Times New Roman",
                            }}
                          >
                            Click to Browse Files
                          </Typography>
                        }
                      >
                        <IconButton
                          sx={{
                            borderLeft: "1px solid #ddd",
                            borderRadius: 0,
                            padding: "8px", // Optional: Add padding for better click area
                          }}
                          onClick={() =>
                            document.getElementById("fileInput").click()
                          } // Trigger file input on button click
                        >
                          <input
                            style={{ display: "none" }}
                            type="file"
                            id="fileInput"
                            accept="*"
                            onChange={handleFileChange}
                            multiple
                          />
                          <FileOpenIcon
                            sx={{ width: "1.5em", height: "1.5em" }}
                          />
                        </IconButton>
                      </Tooltip>
                      <Tooltip
                        title={
                          <Typography
                            sx={{
                              fontSize: "1rem",
                              fontFamily: "Times New Roman",
                            }}
                          >
                            Click to Save Changes
                          </Typography>
                        }
                      >
                        <IconButton
                          sx={{
                            borderLeft: "1px solid #ddd",
                            borderRadius: 0,
                          }}
                          onClick={() => {
                            handleSave();
                          }}
                        >
                          <SaveAsIcon
                            sx={{ width: "1.5em", height: "1.5em" }}
                          />
                        </IconButton>
                      </Tooltip>
                    </Paper>
                  </Grid>
                </Grid>
              </Grid>

              <TableContainer
                sx={{ maxWidth: "100%", overflowX: "auto", height: 650 }}
              >
                <Table
                  stickyHeader
                  sx={{
                    minWidth: "max-content",
                    overflow: "auto",
                  }}
                >
                  <TableHead>
                    <TableRow>
                      {[
                        { key: "imei", label: "IMEI" },
                        { key: "type", label: "Mac.type" },
                        { key: "sl", label: "Mac.sl" },
                        { key: "cn", label: "Customer Name" },
                        { key: "dn", label: "Dealer Name" },
                        { key: "sim", label: "SIM" },
                        { key: "idate", label: "Installation Date" },
                        { key: "adate", label: "Activation Date" },
                        { key: "edate", label: "Expiry Date" },
                        { key: "sap", label: "Customer SAP No" },
                        { key: "cdate", label: "Commissioning Date" },
                        { key: "wdate", label: "Warrenty End Date" },
                      ].map(
                        ({ key, label }) =>
                          visibleColumns[key] && (
                            <TableCell
                              key={key}
                              sx={{
                                fontSize: { xs: "1rem", md: "1.3rem" },
                                fontFamily: "Times New Roman",
                                backgroundColor: "#C4DAD2",
                                textAlign: "center",
                                fontWeight: "bold",
                                cursor: "pointer",
                              }}
                              onClick={() => toggleColumnVisibility(key)}
                            >
                              {label}
                            </TableCell>
                          )
                      )}
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {pendingdetails && pendingdetails.length > 0 ? (
                      // Filter the pendingdetails based on the search term
                      pendingdetails
                        .filter((row) => {
                          return Object.keys(visibleColumns).some(
                            (key) =>
                              visibleColumns[key] &&
                              row[key]
                                ?.toString()
                                .toLowerCase()
                                .includes(searchTerm.toLowerCase()) // Ensure case-insensitive search
                          );
                        })
                        .slice(
                          pendingpage * rowsPerPage,
                          pendingpage * rowsPerPage + rowsPerPage
                        ) // Pagination
                        .map((row) => (
                          <TableRow key={row.imei} hover>
                            {visibleColumns.imei && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.imei}
                              </TableCell>
                            )}
                            {visibleColumns.type && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.type}
                              </TableCell>
                            )}
                            {visibleColumns.sl && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.sl}
                              </TableCell>
                            )}
                            {visibleColumns.cn && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.cn}
                              </TableCell>
                            )}
                            {visibleColumns.dn && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.dn}
                              </TableCell>
                            )}
                            {visibleColumns.sim && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.sim !== "" ? row.sim : "-"}
                              </TableCell>
                            )}
                            {visibleColumns.idate && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.idate}
                              </TableCell>
                            )}
                            {visibleColumns.adate && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "center",
                                }}
                              >
                                {row.adate}
                              </TableCell>
                            )}
                            {visibleColumns.edate && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.edate}
                              </TableCell>
                            )}
                            {visibleColumns.sap && (
                              <TableCell align="center">
                                <TextField
                                  value={
                                    editValues[row.imei]?.sap || row.sap || ""
                                  }
                                  onChange={(e) => {
                                    if (row.sap === "") {
                                      handleEditChange(e, row.imei, "sap");
                                    }
                                  }}
                                  autoComplete="off"
                                  placeholder="Enter SAP number"
                                  variant="outlined"
                                  size="small"
                                  sx={{ width: "100%" }}
                                />
                              </TableCell>
                            )}
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                              {visibleColumns.cdate && (
                                <TableCell align="center">
                                  <DatePicker
                                    sx={{
                                      "& .MuiInputBase-input.MuiOutlinedInput-input":
                                        {
                                          height: "1.5em !important",
                                          padding: "10px !important",
                                        },
                                      "& .MuiInputBase-input": {
                                        opacity: 1,
                                        "-webkit-text-fill-color":
                                          "rgba(0, 0, 0) !important",
                                      },
                                    }}
                                    value={
                                      editValues[row.imei]?.cdate
                                        ? dayjs(editValues[row.imei].cdate)
                                        : dayjs(row.cdate) || null
                                    }
                                    onChange={(newValue) => {
                                      if (newValue && newValue.isValid()) {
                                        // Check if newValue is valid
                                        handleEditChange(
                                          {
                                            target: {
                                              value:
                                                newValue.format("YYYY-MM-DD"),
                                            },
                                          }, // Format as needed
                                          row.imei,
                                          "cdate"
                                        );
                                      }
                                    }}
                                    disabled={row.cdate !== ""}
                                    renderInput={(params) => (
                                      <TextField
                                        {...params}
                                        autoComplete="off"
                                        variant="outlined"
                                        size="small"
                                        sx={{
                                          width: "100%",
                                          "& .MuiInputBase-input.MuiOutlinedInput-input":
                                            {
                                              height: "0.5em !important",
                                              padding: "0px !important",
                                            },
                                        }}
                                      />
                                    )}
                                  />
                                </TableCell>
                              )}
                              {visibleColumns.wdate && (
                                <TableCell align="center">
                                  <DatePicker
                                    sx={{
                                      "& .MuiInputBase-input.MuiOutlinedInput-input":
                                        {
                                          height: "1.5em !important",
                                          padding: "10px !important",
                                        },
                                      "& .MuiInputBase-input": {
                                        opacity: 1,
                                        "-webkit-text-fill-color":
                                          "rgba(0, 0, 0) !important",
                                      },
                                    }}
                                    value={
                                      editValues[row.imei]?.wdate
                                        ? dayjs(editValues[row.imei].wdate)
                                        : dayjs(row.wdate) || null
                                    }
                                    onChange={(newValue) => {
                                      if (newValue && newValue.isValid()) {
                                        // Check if newValue is valid
                                        handleEditChange(
                                          {
                                            target: {
                                              value:
                                                newValue.format("YYYY-MM-DD"),
                                            },
                                          }, // Format as needed
                                          row.imei,
                                          "wdate"
                                        );
                                      }
                                    }}
                                    disabled={row.wdate !== ""}
                                    renderInput={(params) => (
                                      <TextField
                                        {...params}
                                        autoComplete="off"
                                        variant="outlined"
                                        size="small"
                                        sx={{
                                          width: "100%",
                                          "& .MuiInputBase-input.MuiOutlinedInput-input":
                                            {
                                              height: "0.5em !important",
                                              padding: "0px !important",
                                            },
                                        }}
                                      />
                                    )}
                                  />
                                </TableCell>
                              )}
                            </LocalizationProvider>
                          </TableRow>
                        ))
                    ) : (
                      <TableRow>
                        <TableCell
                          colSpan={
                            Object.keys(visibleColumns).filter(
                              (key) => visibleColumns[key]
                            ).length
                          }
                          align="center"
                        >
                          No records found
                        </TableCell>
                      </TableRow>
                    )}
                    {/* Check if there are no filtered results */}
                    {pendingdetails &&
                      pendingdetails.length > 0 &&
                      // Get the filtered results
                      pendingdetails.filter((row) => {
                        return Object.keys(visibleColumns).some(
                          (key) =>
                            visibleColumns[key] &&
                            row[key]
                              ?.toString()
                              .toLowerCase()
                              .includes(searchTerm.toLowerCase())
                        );
                      }).length === 0 && (
                        <TableRow>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.3rem",
                              color: "red",
                            }}
                            colSpan={
                              Object.keys(visibleColumns).filter(
                                (key) => visibleColumns[key]
                              ).length
                            }
                            align="center"
                          >
                            No records match your search criteria
                          </TableCell>
                        </TableRow>
                      )}
                  </TableBody>
                </Table>
              </TableContainer>

              <Grid
                container
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  padding: 1,
                }}
              >
                <Grid
                  container
                  spacing={1}
                  item
                  xs={12}
                  md="auto"
                  justifyContent="center"
                  alignItems="center"
                >
                  <Grid>
                    <TablePagination
                      rowsPerPageOptions={[7, 20, 30]}
                      component="div"
                      showFirstButton
                      showLastButton
                      count={pendingdetails.length}
                      rowsPerPage={rowsPerPage}
                      page={pendingpage}
                      onPageChange={handleChangePage}
                      onRowsPerPageChange={handleChangeRowsPerPage}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        "& .MuiTablePagination-toolbar": {
                          fontSize: "1.2rem",
                        },
                        "& .MuiTablePagination-input": {
                          fontSize: "1rem",
                        },
                      }}
                    />
                  </Grid>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </>
      )}

      {value === 1 && (
        <>
          <Grid
            item
            xs={12}
            sx={{
              display: "flex",
              justifyContent: "center",
              mt: 2,
              px: { xs: 2, md: 0 }, // Adjust padding for smaller screens
              ml: 1,
              mr: 1,
            }}
          >
            <Paper elevation={2} sx={{ width: "100%", padding: 2 }}>
              <Grid container justifyContent="flex-end" sx={{ mb: 1 }}>
                <Paper
                  elevation={1}
                  sx={{
                    alignItems: "center",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "ceter",
                    width: "90%",
                    maxWidth: 500,
                    // padding: "4px 8px",
                    borderRadius: 2,
                    border: "1px solid #ddd",
                    gap: 2,
                  }}
                >
                  <TextField
                    placeholder="Search"
                    variant="standard"
                    size="small"
                    autoComplete="off"
                    onChange={(e) => {
                      setSearchTermHistory(e.target.value.toLowerCase());
                      setHistorypage(0);
                    }}
                    sx={{
                      flexGrow: 1,
                      "& .MuiInputBase-root": {
                        paddingLeft: 4,
                        paddingRight: 1,
                      },
                    }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon
                            sx={{ width: "1.2em", height: "1.2em" }}
                          />
                        </InputAdornment>
                      ),
                      sx: {
                        fontFamily: "Times New Roman",
                        fontSize: "1.4rem",
                      },

                      disableUnderline: true,
                    }}
                  />

                  <Tooltip
                    title={
                      <Typography
                        sx={{ fontSize: "1rem", fontFamily: "Times New Roman" }}
                      >
                        Click to Filter Table
                      </Typography>
                    }
                  >
                    <IconButton
                      sx={{
                        borderLeft: "1px solid #ddd",
                        borderRadius: 0,
                        padding: "8px",
                      }}
                    >
                      <FilterAltIcon
                        onClick={handleFilterClickHistory}
                        sx={{ width: "1.5em", height: "1.5em" }}
                      />
                    </IconButton>
                  </Tooltip>

                  <Tooltip
                    title={
                      <Typography
                        sx={{ fontSize: "1rem", fontFamily: "Times New Roman" }}
                      >
                        Click to Refresh Table
                      </Typography>
                    }
                  >
                    <IconButton
                      sx={{
                        borderLeft: "1px solid #ddd",
                        borderRadius: 0,
                      }}
                    >
                      <RefreshIcon
                        onClick={resetVisibility}
                        sx={{ width: "1.5em", height: "1.5em" }}
                      />
                    </IconButton>
                  </Tooltip>

                  <Tooltip
                    title={
                      <Typography
                        sx={{ fontSize: "1rem", fontFamily: "Times New Roman" }}
                      >
                        Click to Download Excel
                      </Typography>
                    }
                  >
                    <IconButton
                      sx={{
                        borderLeft: "1px solid #ddd",
                        borderRadius: 0,
                      }}
                      onClick={() => {
                        handleDownloadExcel();
                      }}
                    >
                      <Icon
                        icon="tabler:download"
                        width="1.2em"
                        height="1.2em"
                        style={{ color: "black" }}
                      />
                    </IconButton>
                  </Tooltip>
                </Paper>
              </Grid>
              <TableContainer
                sx={{ maxWidth: "100%", overflowX: "auto", height: 670 }}
              >
                <Table
                  stickyHeader
                  sx={{
                    minWidth: "max-content",
                    overflow: "auto",
                  }}
                >
                  <TableHead>
                    <TableRow>
                      {[
                        { key: "imei", label: "IMEI" },
                        { key: "type", label: "Mac.type" },
                        { key: "sl", label: "Mac.sl" },
                        { key: "cn", label: "Customer Name" },
                        { key: "dn", label: "Dealer Name" },
                        { key: "sim", label: "SIM" },
                        { key: "idate", label: "Inst Date" },
                        { key: "adate", label: "Act Date" },
                        { key: "edate", label: "Exp Date" },
                        { key: "sap", label: "Customer SAP No" },
                        { key: "cdate", label: "Commissioning Date" },
                        { key: "wdate", label: "Warrenty End Date" },
                      ].map(
                        ({ key, label }) =>
                          visibleColumnsHistory[key] && (
                            <TableCell
                              key={key}
                              sx={{
                                fontSize: { xs: "1rem", md: "1.3rem" },
                                fontFamily: "Times New Roman",
                                backgroundColor: "#C4DAD2",
                                textAlign: "center",
                                fontWeight: "bold",
                                cursor: "pointer",
                              }}
                              onClick={() => toggleHistoryColumnVisibility(key)}
                            >
                              {label}
                            </TableCell>
                          )
                      )}
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {historydetails && historydetails.length > 0 ? (
                      // Filter the details based on the search term
                      historydetails
                        .filter((row) => {
                          // Check if any of the visible columns match the search term
                          return Object.keys(visibleColumnsHistory).some(
                            (key) =>
                              visibleColumnsHistory[key] &&
                              row[key]
                                ?.toString()
                                .toLowerCase()
                                .includes(searchTermHistory)
                          );
                        })
                        .slice(
                          historypage * rowsPerPageHistory,
                          historypage * rowsPerPageHistory + rowsPerPageHistory
                        )
                        .map((row) => (
                          <TableRow key={row.imei}>
                            {visibleColumnsHistory.imei && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.imei}
                              </TableCell>
                            )}
                            {visibleColumnsHistory.type && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.type}
                              </TableCell>
                            )}
                            {visibleColumnsHistory.sl && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.sl}
                              </TableCell>
                            )}
                            {visibleColumnsHistory.cn && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.cn}
                              </TableCell>
                            )}
                            {visibleColumnsHistory.dn && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.dn}
                              </TableCell>
                            )}
                            {visibleColumnsHistory.sim && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.sim !== "" ? row.sim : "-"}
                              </TableCell>
                            )}
                            {visibleColumnsHistory.idate && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.idate}
                              </TableCell>
                            )}
                            {visibleColumnsHistory.adate && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "center",
                                }}
                              >
                                {row.adate}
                              </TableCell>
                            )}
                            {visibleColumnsHistory.edate && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "left",
                                }}
                              >
                                {row.edate}
                              </TableCell>
                            )}
                            {visibleColumnsHistory.sap && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "center",
                                }}
                              >
                                {row.sap}
                              </TableCell>
                            )}
                            {visibleColumnsHistory.cdate && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "center",
                                }}
                              >
                                {row.cdate}
                              </TableCell>
                            )}
                            {visibleColumnsHistory.wdate && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  textAlign: "center",
                                }}
                              >
                                {row.wdate}
                              </TableCell>
                            )}
                          </TableRow>
                        ))
                    ) : (
                      <TableRow>
                        <TableCell
                          colSpan={
                            Object.keys(visibleColumnsHistory).filter(
                              (key) => visibleColumnsHistory[key]
                            ).length
                          }
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                          }}
                        >
                          No records found
                        </TableCell>
                      </TableRow>
                    )}
                    {/* Check if there are no filtered results */}
                    {historydetails &&
                      historydetails.length > 0 &&
                      // Get the filtered results
                      historydetails.filter((row) => {
                        return Object.keys(visibleColumnsHistory).some(
                          (key) =>
                            visibleColumnsHistory[key] &&
                            row[key]
                              ?.toString()
                              .toLowerCase()
                              .includes(searchTermHistory.toLowerCase())
                        );
                      }).length === 0 && (
                        <TableRow>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.3rem",
                              color: "red",
                            }}
                            colSpan={
                              Object.keys(visibleColumnsHistory).filter(
                                (key) => visibleColumnsHistory[key]
                              ).length
                            }
                            align="center"
                          >
                            No records match your search criteria
                          </TableCell>
                        </TableRow>
                      )}
                  </TableBody>
                </Table>
              </TableContainer>

              <Grid
                container
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                }}
              >
                <Grid item xs={12} md="auto">
                  <TablePagination
                    rowsPerPageOptions={[10, 20, 25]}
                    component="div"
                    showFirstButton
                    showLastButton
                    count={historydetails.length}
                    rowsPerPage={rowsPerPageHistory}
                    page={historypage}
                    onPageChange={handleChangePageHistory}
                    onRowsPerPageChange={handleChangeRowsPerPageHistory}
                    sx={{ display: "flex", justifyContent: "center" }}
                  />
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </>
      )}
    </React.Fragment>
  );
};

export default OemSapDetails;
