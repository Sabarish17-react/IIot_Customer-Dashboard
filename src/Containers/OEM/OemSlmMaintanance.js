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
  Button,
  InputAdornment,
  Drawer,
  Select,
  MenuItem,
  FormControl,
  RadioGroup,
  Radio,
  FormControlLabel,
  Divider,
  Modal,
} from "@mui/material";
import { getStyle } from "../../Utilities/DynamicTheme";
import { useDispatch, useSelector } from "react-redux";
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
import { useLocation } from "react-router-dom";
import UploadIcon from "@mui/icons-material/Upload"; // Import the upload icon
import AddIcon from "@mui/icons-material/Add"; // Import the upload icon
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import PersonIcon from "@mui/icons-material/Person";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import {
  resetAssignedCode,
  setDefaultData,
} from "../../App/Features/setDefaultAsset";
import { color } from "d3-color";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";

const formatToINR = (value) => {
  // Remove non-numeric characters
  const cleaned = value.replace(/[^0-9.]/g, "");

  // Convert to number and format
  const number = parseFloat(cleaned);

  // Format the number with commas for Indian rupee
  return !isNaN(number)
    ? number.toLocaleString("en-IN", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      })
    : "";
};

const OemSlmMaintanance = () => {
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
  const [serviceList, setServiceList] = useState([]);
  const who = useSelector((state) => state.defaultAsset.who);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const [checked, setChecked] = useState(false);
  const [gridOpen, setGridOpen] = useState(false);
  const [empName, setEmpName] = useState("");
  const [empNo, setEmpNo] = useState("");
  const [amount, setAmount] = useState("");
  const [remarksValue, setRemarksvalue] = useState("");
  const [fileName, setFileName] = useState(""); // State to manage the file name

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [show, setShow] = useState(false); // State to toggle between up and down arrow

  const [showSite, setShowSite] = useState(false); // State to toggle between up and down arrow
  const [showfollow, setShowFollowup] = useState(true);
  const [showEnquiry, setShowEnquiry] = useState(true);
  const [selectedEnquiryOption, setSelectedEnquiryOption] = useState("");
  const [customerOwner, setCustomerOwner] = useState([
    {
      name: "John Doe",
      mobile: "1234567890",
      email: "john@example.com",
      dob: "1990-01-01",
    },
  ]);

  const [siteInCharge, setSiteInCharge] = useState([
    {
      name: "Jane Smith",
      mobile: "0987654321",
      email: "jane@example.com",
      dob: "1985-05-15",
    },
  ]);
  // State to toggle between up and down arrow

  const [selectedOption, setSelectedOption] = useState(" ");
  const [remarks, setRemarks] = useState("");
  const [date, setDate] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [amountFollow, setAmountFollow] = useState("");
  const [serviceCallNo, setServiceCallNo] = useState("");
  const [quotation, setQuotation] = useState("");
  const [macslno, setMacSlNo] = useState("");

  const [openModal, setOpenModal] = useState(false);
  const [isSiteInCharge, setIsSiteInCharge] = useState(false);
  const [newMember, setNewMember] = useState({
    name: "",
    mobile: "",
    email: "",
    dob: "",
  });
  const serialNumbers = [85501, 80520, 80523, 80524, 80525, 80526];

  const dispatch = useDispatch();

  const location = useLocation();

  const { item } = location.state || {};

  // Function to handle input change
  const handleChangeAmount = (e) => {
    const value = e.target.value;

    // Format the input value
    const formattedValue = formatToINR(value);
    setAmount(formattedValue);
  };

  const handleCheckboxChange = (event) => {
    setChecked(event.target.checked);
  };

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

  const toogleTable = () => {
    setGridOpen(!gridOpen);
  };

  const handleInfoDetail = () => {
    alert("Clicked!");
  };

  // Function to handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name); // Update state with the file name
    }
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

    // const payload = {
    //   json_type: "get_next_due",
    //   mac: mac_Code,
    //   prod: productCode,
    // };
    // console.log(payload);
    // axios
    //   .post(url, payload, {
    //     headers: {
    //       "Content-Type": "application/text",
    //     },
    //   })
    //   .then((res) => {
    //     console.log(JSON.stringify(res.data));

    //     let nextDetails = JSON.parse(res.data).data.map((item) => ({
    //       partNo: item.part_no,
    //       desc: item.descp,
    //       qty: item.qty,
    //     }));
    //     setServiceList(nextDetails);
    //   });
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

  const url = `https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/${productCode}_maintenance`;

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
  }, [assignedCode, isInitialRender, selectedwarrenty]);
  useEffect(() => {
    setSelectedFilterOptionsOverdue([]);
    setFilterPopupOpenOverdue(false);
    setSelectedFilterOptions([]);
    handleOverallDetails("in_warranty");
    setTitle("Inwarranty");
  }, [assignedCode]);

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
  }, [title, assignedCode]);

  const textFieldStyles = {
    fontFamily: "Times New Roman",
    fontSize: "1.3rem",
    mt: 2,
    mb: 2,
    borderRadius: "10px",
    "& .MuiOutlinedInput-root": {
      borderRadius: "10px",
      "& fieldset": {
        borderColor: selectedTheme.main,
      },
      "&:hover fieldset": {
        borderColor: selectedTheme.main,
      },
      "&.Mui-focused fieldset": {
        borderColor: selectedTheme.main,
      },
    },
  };

  // Drawer component calls

  const handleDrawer = (macsl) => {
    setDrawerOpen(true);
    setMacSlNo(macsl);

    // const payload={
    //   json_type:"details",
    //   mac_sl:macslno,

    // }
    // console.log(payload)

    // axios
    // .post(
    //   "https://lic.schwingcloud.com/LicenseServer.svc/Cloud__Forgot__Password",
    //   JSON.stringify(params),
    //   {
    //     headers: { "Content-Type": "application/x-www-form-urlencoded" },
    //   }
    // )
    // .then((response) => {
    //   console.log(response.data);
    //   let jsonData = JSON.parse(response.data);
    //   if (jsonData.json_status === "1") {

    //   } else {

    //   }
    // });
  };
  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setSelectedEnquiryOption("");
    setSelectedOption(" ");
    setMacSlNo("");
  };

  const handleAddMember = () => {
    if (isSiteInCharge) {
      setSiteInCharge([...siteInCharge, newMember]);
    } else {
      setCustomerOwner([...customerOwner, newMember]);
    }
    handleCloseModal();
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setNewMember({ name: "", mobile: "", email: "", dob: "" });
  };

  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
    // Reset fields on option change
    setRemarks("");
    setDate("");
    setServiceId("");
  };
  const handleClickSerialNumber = (slno) => {
    alert(`Serial Number: ${slno}`);

    // const payload={
    //   json_type:"details",
    //   mac_sl:macslno,

    // }
    // console.log(payload)

    // axios
    // .post(
    //   "https://lic.schwingcloud.com/LicenseServer.svc/Cloud__Forgot__Password",
    //   JSON.stringify(params),
    //   {
    //     headers: { "Content-Type": "application/x-www-form-urlencoded" },
    //   }
    // )
    // .then((response) => {
    //   console.log(response.data);
    //   let jsonData = JSON.parse(response.data);
    //   if (jsonData.json_status === "1") {

    //   } else {

    //   }
    // });
  };
  const handleSubmitEnquiry = () => {};

  return (
    <React.Fragment>
      <Oem_Navbar notification={true} item={item} whoNav={who} />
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
        style={{ paddingLeft: "1.3rem", paddingRight: "1.4rem" }}
      >
        <Grid item xs={12} md={12} lg={12}>
          <Paper elevation={2}>
            <TableContainer sx={{ height: 140 }}>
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
                                ? "#C4DAD2"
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
                                ? "#C4DAD2"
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
                                ? "#C4DAD2"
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
                                ? "#C4DAD2"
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
                              backgroundColor: "#C4DAD2",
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
                              backgroundColor: "#C4DAD2",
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
                              backgroundColor: "#C4DAD2",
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
                              backgroundColor: "#C4DAD2",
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
                              backgroundColor: "#C4DAD2",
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
                              backgroundColor: "#C4DAD2",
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
                              backgroundColor: "#C4DAD2",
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
                              backgroundColor: "#C4DAD2",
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

      <Grid container spacing={1} sx={{ width: "100%" }}>
        {/* First Card */}
        <Grid item xs={12}>
          <Card
            elevation={5}
            style={{
              marginTop: "1rem",
              marginLeft: "1.3rem",
              marginRight: "1.3rem",
              marginBottom: 1,
            }}
          >
            <Grid container spacing={1} sx={{ padding: 1 }}>
              <Grid item xs={8}>
                <Typography
                  style={{
                    fontSize: "2rem",
                    fontFamily: "Times New Roman",
                    fontWeight: 500,
                    paddingTop: 5,
                    textAlign: "center",
                  }}
                >
                  {title}
                </Typography>
              </Grid>
              <Grid
                item
                xs={12}
                md={6}
                lg={3}
                sx={{ padding: 1, textAlign: "right" }}
              >
                <TextField
                  sx={{
                    width: "80%",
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
              </Grid>
              <Grid item xs={6} md={6} lg={0.5} sx={{ padding: 1 }}>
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
                      color: "#000000",
                      display: "flex",
                      justifyContent: "flex-end",
                      alignItems: "center",
                      cursor: "pointer",
                    }}
                    onClick={handleExcelDownload}
                  >
                    <Icon
                      icon="bxs:download"
                      color={selectedTheme.main}
                      width="35"
                      height="35"
                    />
                  </Typography>
                </Tooltip>
              </Grid>
              <Grid item xs={12} md={6} lg={0.5} sx={{ padding: 1 }}>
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
                      color: "#000000",
                      display: "flex",
                      justifyContent: "flex-end",
                      alignItems: "center",
                      cursor: "pointer",
                    }}
                    onClick={handlePopup}
                  >
                    <Icon
                      icon="mdi:table-filter"
                      color={selectedTheme.main}
                      width="40"
                      height="40"
                    />
                  </Typography>
                </Tooltip>
              </Grid>
            </Grid>
            <Grid item xs={12} md={12} lg={12}>
              <Paper elevation={4} sx={{ padding: 1.5 }}>
                <TableContainer
                  component={Paper}
                  style={{
                    maxHeight: 590, // Adjust height based on gridOpen state
                    overflow: "auto",
                  }}
                >
                  <Table aria-label="collapsible table" stickyHeader>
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
                            fontSize: "1.6rem", // Adjust font size based on gridOpen state
                            backgroundColor: `${selectedTheme.main}`,
                            borderBottom: "none",
                          }}
                        ></TableCell>
                        {columns.map(
                          (column) =>
                            visibleColumns.includes(column.label) && (
                              <TableCell
                                style={{
                                  fontSize: "1.5rem", // Adjust font size based on gridOpen state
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
                            fontSize: "1.4rem", // Adjust font size based on gridOpen state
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
                          <TableCell align="center" colSpan={10}>
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                              }}
                            >
                              <CircularProgress size={50} />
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
                                const lowerCaseQuery =
                                  searchQuery.toLowerCase();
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
                                        // onClick={(e) => {
                                        //   handleRowClick(index, row.macCode);
                                        // }}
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
                                        visibleColumns.includes(
                                          column.label
                                        ) && (
                                          <TableCell
                                            key={column.label}
                                            align={
                                              column.label === "Curr. HMR" ||
                                              column.label === "Due HMR" ||
                                              column.label ===
                                                "Last Serv. HMR" ||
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
                                                  width: "100%",
                                                  padding: "0 1rem", // Optional: Adds padding around the Box
                                                }}
                                              >
                                                <Box sx={{ flexGrow: 1 }}>
                                                  <LinearProgress
                                                    variant="determinate"
                                                    value={Math.min(
                                                      100,
                                                      parseFloat(
                                                        row[column.label]
                                                      )
                                                    )}
                                                    sx={{
                                                      height: 10,
                                                      width: "100%",
                                                      backgroundColor:
                                                        "#94b8aa", // Background color
                                                      "& .MuiLinearProgress-bar":
                                                        {
                                                          backgroundColor:
                                                            parseFloat(
                                                              row[column.label]
                                                            ) > 100
                                                              ? "red"
                                                              : "#5c8a78", // Color of the progress bar
                                                        },
                                                    }}
                                                  />
                                                </Box>
                                                <Typography
                                                  variant="body2"
                                                  color={
                                                    parseFloat(
                                                      row[column.label]
                                                    ) > 100
                                                      ? "#6A9C89"
                                                      : "#000000"
                                                  } // Adjust based on condition
                                                  sx={{ marginLeft: 1 }} // Optional: Adds space between progress bar and text
                                                >
                                                  {`${Math.round(
                                                    parseFloat(
                                                      row[column.label]
                                                    )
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
                                      //   onMouseEnter={(e) => {
                                      //     handleInfoDetail(row.macCode);
                                      //   }}
                                    >
                                      <IconButton
                                        onClick={(e) => {
                                          // handleInfoDetail(
                                          //   row.macCode,
                                          //   row["Mac. Type"],
                                          //   row["Mac.Sno"]
                                          // );
                                          handleDrawer(row["Mac.Sno"]);
                                        }}
                                      >
                                        <ManageHistoryIcon
                                          sx={{
                                            width: "1.2em",
                                            height: "1.2em",
                                            color: "#6A9C89",
                                            padding: 0,
                                          }}
                                        />
                                      </IconButton>
                                    </TableCell>
                                  </TableRow>
                                  <TableRow>
                                    <TableCell
                                      style={{
                                        paddingBottom: 0,
                                        paddingTop: 0,
                                      }}
                                      colSpan={11}
                                    >
                                      <Collapse
                                        in={expandedRow === index}
                                        timeout="auto"
                                        unmountOnExit
                                      >
                                        {/* Start of Card */}
                                        <Card
                                          sx={{
                                            padding: 1,
                                            width: "100%",
                                            backgroundColor:
                                              "rgb(242, 242, 242,0.2)", // Optional: a light background color for distinction
                                            mb: 2,
                                            mt: 1,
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
                                            container
                                            spacing={2}
                                            justifyContent="center"
                                            alignItems="flex-start"
                                            sx={{ mb: 2 }}
                                          >
                                            <Grid item xs={gridOpen ? 7 : 8}>
                                              <Paper
                                                elevation={2}
                                                sx={{
                                                  padding: 2,
                                                  width: "100%",
                                                  borderRadius: 2,
                                                }}
                                              >
                                                <Table
                                                  size="small"
                                                  aria-label="purchases"
                                                >
                                                  <TableHead
                                                    sx={{ height: 50 }}
                                                  >
                                                    <TableRow>
                                                      <TableCell
                                                        align="center"
                                                        sx={{
                                                          width: "10%",
                                                          fontFamily:
                                                            "Times New Roman",
                                                          fontSize: "1.6rem",
                                                          backgroundColor:
                                                            "#6A9C89",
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
                                                          backgroundColor:
                                                            "#6A9C89",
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
                                                          backgroundColor:
                                                            "#6A9C89",
                                                        }}
                                                      >
                                                        Quantity
                                                      </TableCell>
                                                      <TableCell
                                                        align="center"
                                                        sx={{
                                                          width: "10%",
                                                          fontFamily:
                                                            "Times New Roman",
                                                          fontSize: "1.6rem",
                                                          backgroundColor:
                                                            "#6A9C89",
                                                        }}
                                                      >
                                                        Actions
                                                      </TableCell>
                                                    </TableRow>
                                                  </TableHead>
                                                  <TableBody>
                                                    <TableRow>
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
                                                        8052365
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
                                                        Service related
                                                        Description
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
                                                        10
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
                                                        <Checkbox
                                                          sx={{
                                                            "& .MuiSvgIcon-root":
                                                              {
                                                                width: "1.3em",
                                                                height: "1.3em",
                                                                color:
                                                                  "#6A9C89",
                                                              },
                                                          }}
                                                          checked={checked}
                                                          onChange={
                                                            handleCheckboxChange
                                                          }
                                                          inputProps={{
                                                            "aria-label":
                                                              "Select",
                                                          }}
                                                        />
                                                      </TableCell>
                                                    </TableRow>
                                                  </TableBody>
                                                </Table>

                                                {/* Centering the "Service Done" Button */}
                                                <Grid
                                                  container
                                                  justifyContent="center"
                                                  alignItems="center"
                                                  sx={{ mt: 2 }}
                                                >
                                                  <Button
                                                    onClick={toogleTable}
                                                    variant="contained"
                                                    sx={{
                                                      backgroundColor:
                                                        "#6A9C89",
                                                      fontSize: "1.3rem",
                                                      fontFamily:
                                                        "Times New Roman",
                                                      textTransform:
                                                        "capitalize",
                                                    }}
                                                  >
                                                    Service Done
                                                  </Button>
                                                </Grid>
                                              </Paper>
                                            </Grid>

                                            {gridOpen === true && (
                                              <Grid item xs={5}>
                                                <Paper
                                                  elevation={2}
                                                  sx={{
                                                    padding: 2,
                                                    width: "100%",
                                                    borderRadius: 2,
                                                  }}
                                                >
                                                  <TableContainer>
                                                    <Table component={Paper}>
                                                      <TableRow>
                                                        <TableCell
                                                          sx={{
                                                            fontFamily:
                                                              "Times New Roman",
                                                            fontSize: "1.3rem",
                                                            backgroundColor:
                                                              "#6A9C89",
                                                            width: "40%",
                                                          }}
                                                        >
                                                          Call No.
                                                        </TableCell>
                                                        <TableCell
                                                          sx={{
                                                            fontFamily:
                                                              "Times New Roman",
                                                            fontSize: "1.3rem",
                                                            backgroundColor:
                                                              "#E9EFEC",
                                                            width: "60%",
                                                            borderBottom:
                                                              "2px solid #fff",
                                                            paddingLeft: 5,
                                                          }}
                                                        >
                                                          002369
                                                        </TableCell>
                                                      </TableRow>
                                                      <TableRow>
                                                        <TableCell
                                                          sx={{
                                                            fontFamily:
                                                              "Times New Roman",
                                                            fontSize: "1.3rem",
                                                            backgroundColor:
                                                              "#6A9C89",
                                                            width: "40%",
                                                          }}
                                                        >
                                                          Invoice No.
                                                        </TableCell>
                                                        <TableCell
                                                          sx={{
                                                            fontFamily:
                                                              "Times New Roman",
                                                            fontSize: "1.3rem",
                                                            backgroundColor:
                                                              "#E9EFEC",
                                                            width: "60%",
                                                            borderBottom:
                                                              "2px solid #fff",
                                                            paddingLeft: 5,
                                                          }}
                                                        >
                                                          852691
                                                        </TableCell>
                                                      </TableRow>
                                                      <TableRow>
                                                        <TableCell
                                                          sx={{
                                                            fontFamily:
                                                              "Times New Roman",
                                                            fontSize: "1.3rem",
                                                            backgroundColor:
                                                              "#6A9C89",
                                                            width: "40%",
                                                          }}
                                                        >
                                                          Invoice Date
                                                        </TableCell>
                                                        <TableCell
                                                          sx={{
                                                            fontFamily:
                                                              "Times New Roman",
                                                            fontSize: "1.3rem",
                                                            backgroundColor:
                                                              "#E9EFEC",
                                                            width: "60%",
                                                            borderBottom:
                                                              "2px solid #fff",
                                                            paddingLeft: 5,
                                                          }}
                                                        >
                                                          11-09-2024
                                                        </TableCell>
                                                      </TableRow>
                                                      <TableRow>
                                                        <TableCell
                                                          sx={{
                                                            fontFamily:
                                                              "Times New Roman",
                                                            fontSize: "1.3rem",
                                                            backgroundColor:
                                                              "#6A9C89",
                                                            width: "40%",
                                                          }}
                                                        >
                                                          Employee Name
                                                        </TableCell>
                                                        <TableCell
                                                          sx={{
                                                            backgroundColor:
                                                              "#E9EFEC",
                                                            width: "60%",
                                                            borderBottom:
                                                              "2px solid #fff",
                                                            paddingLeft: 5,
                                                          }}
                                                        >
                                                          <TextField
                                                            value={empName}
                                                            onChange={(e) =>
                                                              setEmpName(
                                                                e.target.value
                                                              )
                                                            } // Update the state on change
                                                            placeholder="Enter Employee Name..."
                                                            variant="standard" // You can choose between 'outlined', 'filled', or 'standard'
                                                            size="small" // Adjust size as needed
                                                            fullWidth // Ensures the input field takes up the full width of the cell
                                                            autoComplete="off"
                                                            inputProps={{
                                                              style: {
                                                                fontSize:
                                                                  "1.3rem",
                                                                fontFamily:
                                                                  "Times New Roman",
                                                              },
                                                            }}
                                                            InputProps={{
                                                              disableUnderline: true,
                                                            }}
                                                          />
                                                        </TableCell>
                                                      </TableRow>
                                                      <TableRow>
                                                        <TableCell
                                                          sx={{
                                                            fontFamily:
                                                              "Times New Roman",
                                                            fontSize: "1.3rem",
                                                            backgroundColor:
                                                              "#6A9C89",
                                                            width: "40%",
                                                          }}
                                                        >
                                                          Employee Number
                                                        </TableCell>
                                                        <TableCell
                                                          sx={{
                                                            backgroundColor:
                                                              "#E9EFEC",
                                                            width: "60%",
                                                            borderBottom:
                                                              "2px solid #fff",
                                                            paddingLeft: 5,
                                                          }}
                                                        >
                                                          <TextField
                                                            value={empNo}
                                                            onChange={(e) =>
                                                              setEmpNo(
                                                                e.target.value
                                                              )
                                                            } // Update the state on change
                                                            variant="standard" // You can choose between 'outlined', 'filled', or 'standard'
                                                            placeholder="Enter Employee Number"
                                                            size="small" // Adjust size as needed
                                                            fullWidth
                                                            autoComplete="off"
                                                            inputProps={{
                                                              style: {
                                                                fontSize:
                                                                  "1.3rem",
                                                                fontFamily:
                                                                  "Times New Roman",
                                                              },
                                                            }}
                                                            InputProps={{
                                                              disableUnderline: true,
                                                            }} // Ensures the input field takes up the full width of the cell
                                                          />
                                                        </TableCell>
                                                      </TableRow>
                                                      <TableRow>
                                                        <TableCell
                                                          sx={{
                                                            fontFamily:
                                                              "Times New Roman",
                                                            fontSize: "1.3rem",
                                                            backgroundColor:
                                                              "#6A9C89",
                                                            width: "40%",
                                                          }}
                                                        >
                                                          Amount
                                                        </TableCell>
                                                        <TableCell
                                                          sx={{
                                                            backgroundColor:
                                                              "#E9EFEC",
                                                            width: "60%",
                                                            borderBottom:
                                                              "2px solid #fff",
                                                            paddingLeft: 5,
                                                          }}
                                                        >
                                                          <TextField
                                                            value={amount}
                                                            onChange={
                                                              handleChangeAmount
                                                            } // Format value on change
                                                            variant="standard" // You can choose between 'outlined', 'filled', or 'standard'
                                                            placeholder="Enter Amount"
                                                            size="small" // Adjust size as needed
                                                            fullWidth
                                                            autoComplete="off"
                                                            inputProps={{
                                                              style: {
                                                                fontSize:
                                                                  "1.3rem",
                                                                fontFamily:
                                                                  "Times New Roman",
                                                              },
                                                            }}
                                                            InputProps={{
                                                              disableUnderline: true,
                                                              startAdornment: (
                                                                <InputAdornment
                                                                  position="start"
                                                                  style={{
                                                                    fontSize:
                                                                      "1.8rem",
                                                                  }}
                                                                >
                                                                  <InputAdornment position="start">
                                                                    <Typography
                                                                      style={{
                                                                        fontSize:
                                                                          "1.6rem",
                                                                      }}
                                                                    >
                                                                      ₹
                                                                    </Typography>
                                                                  </InputAdornment>
                                                                </InputAdornment>
                                                              ),
                                                            }}
                                                          />
                                                        </TableCell>
                                                      </TableRow>
                                                      <TableRow>
                                                        <TableCell
                                                          sx={{
                                                            fontFamily:
                                                              "Times New Roman",
                                                            fontSize: "1.3rem",
                                                            backgroundColor:
                                                              "#6A9C89",
                                                            width: "40%",
                                                          }}
                                                        >
                                                          Remarks
                                                        </TableCell>
                                                        <TableCell
                                                          sx={{
                                                            backgroundColor:
                                                              "#E9EFEC",
                                                            width: "60%",
                                                            paddingLeft: 5,
                                                          }}
                                                        >
                                                          <TextField
                                                            multiline
                                                            variant="standard"
                                                            fullWidth
                                                            autoComplete="off"
                                                            placeholder="Enter remarks here..."
                                                            value={remarksValue}
                                                            onChange={(e) =>
                                                              setRemarksvalue(
                                                                e.target.value
                                                              )
                                                            }
                                                            InputProps={{
                                                              disableUnderline: true,
                                                              style: {
                                                                fontFamily:
                                                                  "Times New Roman",
                                                                fontSize:
                                                                  "1.3rem",
                                                                minHeight:
                                                                  "3rem", // Minimum height
                                                                maxHeight:
                                                                  "10rem", // Maximum height
                                                                overflow:
                                                                  "auto", // Allows scrolling if content exceeds maxHeight
                                                              },
                                                            }}
                                                          />
                                                        </TableCell>
                                                      </TableRow>
                                                      <TableRow>
                                                        <TableCell
                                                          sx={{
                                                            fontFamily:
                                                              "Times New Roman",
                                                            fontSize: "1.3rem",
                                                            backgroundColor:
                                                              "#6A9C89",
                                                            width: "40%",
                                                          }}
                                                        >
                                                          <span
                                                            style={{
                                                              fontSize:
                                                                "1.3rem",
                                                            }}
                                                          >
                                                            File Upload
                                                          </span>
                                                          <span
                                                            style={{
                                                              fontSize:
                                                                "1.1rem",
                                                            }}
                                                          >
                                                            {" "}
                                                            (optional)
                                                          </span>
                                                        </TableCell>
                                                        <TableCell
                                                          sx={{
                                                            backgroundColor:
                                                              "#E9EFEC",
                                                            width: "60%",
                                                            paddingLeft: 1,
                                                          }}
                                                        >
                                                          <input
                                                            type="file"
                                                            id="file-upload"
                                                            style={{
                                                              display: "none",
                                                            }} // Hide the default file input
                                                            onChange={
                                                              handleFileChange
                                                            }
                                                          />
                                                          <label htmlFor="file-upload">
                                                            <Box
                                                              sx={{
                                                                display: "flex",
                                                                alignItems:
                                                                  "center", // Vertically align the icon and text
                                                              }}
                                                            >
                                                              <IconButton
                                                                component="span"
                                                                sx={{
                                                                  marginRight: 1,
                                                                }} // Space between the icon and the file name
                                                              >
                                                                <UploadIcon
                                                                  sx={{
                                                                    width:
                                                                      "1.3em",
                                                                    height:
                                                                      "1.3em",
                                                                    color:
                                                                      "#6A9C89",
                                                                  }}
                                                                />
                                                              </IconButton>
                                                              {fileName ? (
                                                                <Typography
                                                                  sx={{
                                                                    fontSize:
                                                                      "1.1rem",
                                                                    color:
                                                                      "#333",
                                                                    display:
                                                                      "inline-flex", // Ensure the text doesn't break to a new line
                                                                    alignItems:
                                                                      "center",
                                                                  }}
                                                                >
                                                                  {fileName}
                                                                </Typography>
                                                              ) : (
                                                                <Typography
                                                                  sx={{
                                                                    fontSize:
                                                                      "1.1rem",
                                                                    color:
                                                                      "#333",
                                                                    display:
                                                                      "inline-flex", // Ensure the text doesn't break to a new line
                                                                    alignItems:
                                                                      "center",
                                                                    cursor:
                                                                      "pointer",
                                                                  }}
                                                                >
                                                                  Choose File...
                                                                </Typography>
                                                              )}
                                                            </Box>
                                                          </label>
                                                        </TableCell>
                                                      </TableRow>
                                                    </Table>
                                                  </TableContainer>
                                                </Paper>
                                              </Grid>
                                            )}

                                            {gridOpen === true && (
                                              <Grid
                                                container
                                                item
                                                xs={12}
                                                justifyContent="center"
                                                alignItems="center"
                                              >
                                                <Button
                                                  variant="contained"
                                                  sx={{
                                                    backgroundColor: "#6A9C89",
                                                    fontSize: "1.3rem",
                                                    fontFamily:
                                                      "Times New Roman",
                                                    textTransform: "capitalize",
                                                  }}
                                                >
                                                  Submit
                                                </Button>
                                              </Grid>
                                            )}
                                          </Grid>
                                        </Card>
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

            {/* Drawer Component */}
            <Drawer
              anchor="right"
              open={drawerOpen}
              onClose={handleDrawerClose}
              PaperProps={{
                sx: {
                  width: {
                    xs: "99%", // Full width on small screens
                    sm: "99%", // 80% width on small to medium screens
                    md: "98%", // 60% width on medium screens
                    lg: "92%", // 50% width on large screens
                    xl: "92%", // 40% width on extra large screens
                  },
                },
              }}
            >
              <Box p={2}>
                <Grid item xs={12} sm={12} md={12} lg={12}>
                  <Grid
                    container
                    justifyContent="space-around"
                    alignItems="center"
                  >
                    <Grid item>
                      <Typography
                        sx={{
                          fontSize: "1.5rem",
                          fontFamily: "Times New Roman",
                          textAlign: "center",
                          fontWeight: "bold",
                          color: "#000",
                          letterSpacing: 1.5,
                        }}
                      >
                        Customer Follow-Up Schedule
                      </Typography>
                    </Grid>
                    <Grid item sx={{ marginRight: "10px" }}>
                      <Typography
                        sx={{
                          fontSize: "1.4rem",
                          fontFamily: "Times New Roman",
                          color: "#000",
                        }}
                      >
                        Mac. Slno: {macslno}
                      </Typography>
                    </Grid>
                  </Grid>
                  <hr
                    style={{
                      margin: "0px",
                      borderBottom: "2px solid #006852",
                    }}
                  />
                </Grid>

                <Grid
                  container
                  spacing={2}
                  justifyContent="center"
                  alignItems="flex-start" // or 'center', depending on your design
                  sx={{ mt: 1 }}
                >
                  <Grid container item xs={12} sm={12} md={7} lg={7}>
                    <Grid
                      container
                      spacing={2}
                      sx={{ mb: 2, justifyContent: "center" }}
                    >
                      <Grid item xs={4} sx={{ height: 100 }}>
                        <Paper
                          sx={{
                            padding: 1,
                            textAlign: "center",
                            border: "1px solid #C4DAD2",
                            borderRadius: "8px",
                            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                            height: "100%", // Ensure Paper fills the Grid item
                          }}
                        >
                          <Typography
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.3rem",
                              letterSpacing: 1.2,
                              color: "#404040",
                            }}
                          >
                            Current HMR
                          </Typography>
                          <Typography
                            variant="h5"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.6rem",
                              fontWeight: "bold",
                            }}
                          >
                            150
                          </Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={4} sx={{ height: 100 }}>
                        <Paper
                          sx={{
                            padding: 1,
                            textAlign: "center",
                            border: "1px solid #C4DAD2",
                            borderRadius: "8px",
                            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                            height: "100%",
                          }}
                        >
                          <Typography
                            variant="h6"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.3rem",
                              letterSpacing: 1.2,
                              color: "#404040",
                              padding: 0,
                            }}
                          >
                            Due HMR
                          </Typography>
                          <Typography
                            variant="h5"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.5rem",
                              fontWeight: "bold",
                            }}
                          >
                            5
                          </Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={4} sx={{ height: 100 }}>
                        <Paper
                          sx={{
                            padding: 1,
                            textAlign: "center",
                            border: "1px solid #C4DAD2",
                            borderRadius: "8px",
                            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                            height: "100%",
                          }}
                        >
                          <Typography
                            variant="h6"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.3rem",
                              letterSpacing: 1.2,
                              color: "#404040",
                            }}
                          >
                            Due in HMR
                          </Typography>
                          <Typography
                            variant="h5"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.5rem",
                              fontWeight: "bold",
                            }}
                          >
                            3 days
                          </Typography>
                        </Paper>
                      </Grid>
                    </Grid>

                    <Grid item xs={12} sm={12} md={12} lg={12}>
                      <Paper
                        sx={{
                          fontSize: "1.4rem",
                          fontFamily: "Times New Roman",
                          backgroundColor: "#6A9C89",
                          textAlign: "center",
                          padding: 1,
                          color: "#fff",
                        }}
                      >
                        Contact Info
                      </Paper>
                      <TableContainer>
                        <Table>
                          <TableHead>
                            <TableRow sx={{ backgroundColor: "#C4DAD2" }}>
                              <TableCell></TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                Mobile
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                Email
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                DOB
                              </TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {/* Customer / Owner */}
                            {customerOwner.map((row, index) => (
                              <TableRow key={index}>
                                <Tooltip title="Add Customer /Owner" arrow>
                                  <TableCell
                                    onClick={() => {
                                      setIsSiteInCharge(false);
                                      setOpenModal(true);
                                    }}
                                    sx={{
                                      fontSize: "1.4rem",
                                      fontFamily: "Times New Roman",
                                      fontWeight: "bold",
                                      cursor: "pointer",
                                      ":hover": {
                                        backgroundColor: "#f2f2f2",
                                      },
                                    }}
                                  >
                                    {index === 0 ? "Customer / Owner" : ""}
                                  </TableCell>
                                </Tooltip>

                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                  }}
                                >
                                  {row.name}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                  }}
                                >
                                  {row.mobile}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                  }}
                                >
                                  {row.email}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                  }}
                                >
                                  {row.dob}
                                </TableCell>
                              </TableRow>
                            ))}

                            {/* Site In-Charge */}
                            {siteInCharge.map((row, index) => (
                              <TableRow key={index}>
                                <Tooltip title="Add Site In Charge" arrow>
                                  <TableCell
                                    onClick={() => {
                                      setIsSiteInCharge(true);
                                      setOpenModal(true);
                                    }}
                                    sx={{
                                      fontSize: "1.4rem",
                                      fontFamily: "Times New Roman",
                                      fontWeight: "bold",
                                      cursor: "pointer",
                                      ":hover": {
                                        backgroundColor: "#f2f2f2",
                                      },
                                    }}
                                  >
                                    {index === 0 ? "Site In-Charge" : ""}
                                  </TableCell>
                                </Tooltip>

                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                  }}
                                >
                                  {row.name}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                  }}
                                >
                                  {row.mobile}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                  }}
                                >
                                  {row.email}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                  }}
                                >
                                  {row.dob}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>

                      {/* Modal for Adding Member */}
                      <Modal
                        open={openModal}
                        onClose={handleCloseModal}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Grid
                          container
                          sx={{
                            bgcolor: "white",
                            p: 4,
                            borderRadius: "10px",
                            width: "35%",
                            boxShadow: 24,
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Grid item xs={12}>
                            <Typography
                              variant="h6"
                              sx={{
                                mb: 3,
                                textAlign: "center",
                                fontSize: "1.8rem",
                                fontFamily: "Times New Roman",
                                fontWeight: "bold",
                                letterSpacing: 1.3,
                                color: "#6A9C89",
                              }}
                            >
                              Add{" "}
                              {isSiteInCharge
                                ? "Site In-Charge"
                                : "Customer / Owner"}
                            </Typography>
                          </Grid>

                          {[
                            {
                              label: "Name",
                              value: newMember.name,
                              key: "name",
                            },
                            {
                              label: "Mobile",
                              value: newMember.mobile,
                              key: "mobile",
                            },
                            {
                              label: "Email",
                              value: newMember.email,
                              key: "email",
                            },
                            {
                              label: "DOB",
                              value: newMember.dob,
                              key: "dob",
                              type: "date",
                            },
                          ].map((field) => (
                            <Grid item xs={12} key={field.key} sx={{ mb: 2 }}>
                              <TextField
                                label={field.label}
                                fullWidth
                                margin="normal"
                                value={field.value}
                                onChange={(e) =>
                                  setNewMember({
                                    ...newMember,
                                    [field.key]: e.target.value,
                                  })
                                }
                                type={field.type || "text"}
                                InputProps={{
                                  startAdornment: (
                                    <InputAdornment position="start">
                                      {field.key === "mobile" ? (
                                        <PhoneIcon sx={{ color: "#6A9C89" }} />
                                      ) : field.key === "email" ? (
                                        <EmailIcon sx={{ color: "#6A9C89" }} />
                                      ) : (
                                        <PersonIcon sx={{ color: "#6A9C89" }} />
                                      )}
                                    </InputAdornment>
                                  ),
                                }}
                                sx={{
                                  "& .MuiInputLabel-root": { color: "#6A9C89" },
                                  "& .MuiOutlinedInput-root": {
                                    "& fieldset": { borderColor: "#6A9C89" },
                                    "&:hover fieldset": {
                                      borderColor: "#4C8A7E",
                                    },
                                    "&.Mui-focused fieldset": {
                                      borderColor: "#4C8A7E",
                                    },
                                  },
                                }}
                              />
                            </Grid>
                          ))}

                          <Grid
                            container
                            justifyContent="center"
                            sx={{ mt: 2 }}
                          >
                            <Button
                              variant="contained"
                              onClick={handleAddMember}
                              sx={{
                                bgcolor: "#6A9C89",
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                color: "white",
                                "&:hover": {
                                  bgcolor: "#d0e2db",
                                },
                              }}
                            >
                              Add
                            </Button>
                          </Grid>
                        </Grid>
                      </Modal>
                    </Grid>
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={12} md={12} lg={12} sx={{ mt: 7 }}>
                        <Typography
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            backgroundColor: "#6A9C89",
                            textAlign: "center",
                            padding: 1,
                            color: "#fff",
                          }}
                        >
                          Follow Up
                        </Typography>
                      </Grid>
                      <Grid
                        item
                        xs={12}
                        sm={12}
                        md={12}
                        lg={12}
                        container
                        spacing={2}
                        alignItems="center"
                      >
                        <Grid item xs={12} sm={12} md={3} lg={3}>
                          <Typography
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              fontWeight: "bold",
                              color: "#a6a6a6",
                            }}
                          >
                            Follow Up Call
                          </Typography>
                          <Select
                            value={selectedOption}
                            onChange={handleOptionChange}
                            fullWidth
                            variant="outlined"
                            sx={{
                              mt: 2,
                              mb: 2,
                              fontFamily: "Times New Roman",
                              fontSize: "1.3rem",
                              borderRadius: "10px",
                              textAlign: "center",
                            }}
                          >
                            <MenuItem value=" " disabled>
                              Choose Response
                            </MenuItem>
                            <MenuItem
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                              }}
                              value="noResponse"
                            >
                              No Response
                            </MenuItem>
                            <MenuItem
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                              }}
                              value="serviceScheduled"
                            >
                              Service Scheduled
                            </MenuItem>
                            <MenuItem
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                              }}
                              value="postponed"
                            >
                              Postponed
                            </MenuItem>
                            <MenuItem
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                              }}
                              value="serviceDone"
                            >
                              Service Done
                            </MenuItem>
                          </Select>
                        </Grid>

                        {/* Input Fields based on Selection */}
                        <Grid
                          item
                          xs={12}
                          sm={12}
                          md={9}
                          lg={9}
                          container
                          spacing={2}
                          sx={{ mt: 2 }}
                        >
                          {selectedOption === "noResponse" && (
                            <Grid item xs={12} sm={12} md={12} lg={12}>
                              <Typography
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  fontWeight: "bold",
                                  color: "#a6a6a6",
                                }}
                              >
                                Remarks
                              </Typography>
                              <TextField
                                placeholder="Write Remarks..."
                                value={remarks}
                                onChange={(e) => setRemarks(e.target.value)}
                                fullWidth
                                multiline
                                rows={3}
                                maxRows={4}
                                sx={textFieldStyles}
                              />
                            </Grid>
                          )}

                          {selectedOption === "serviceScheduled" && (
                            <Grid
                              container
                              spacing={2}
                              sx={{ ml: 1, mr: 1, mb: 3 }}
                            >
                              <Grid item xs={12} sm={12} md={6} lg={6}>
                                <Typography
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    fontWeight: "bold",
                                    color: "#a6a6a6",
                                    mb: 1, // Add margin-bottom for spacing
                                  }}
                                >
                                  Choose Date
                                </Typography>
                                <LocalizationProvider
                                  dateAdapter={AdapterDayjs}
                                >
                                  <DatePicker
                                    slotProps={{
                                      textField: {
                                        sx: {
                                          ...textFieldStyles,
                                          width: "100%", // Ensure the DatePicker takes full width
                                        },
                                      },
                                      layout: {
                                        sx: {
                                          [`.${pickersLayoutClasses.toolbar}`]:
                                            {
                                              "& .MuiPickersLayout-toolbar": {
                                                fontSize: "1rem !important",
                                              },
                                            },
                                          [`.${pickersLayoutClasses.contentWrapper}`]:
                                            {
                                              "& .MuiPickersYear-yearButton, & .MuiPickersMonth-monthButton, & .MuiPickersDay-root, & .MuiPickersCalendarHeader-label":
                                                {
                                                  fontSize: "1rem !important",
                                                },
                                            },
                                        },
                                      },
                                    }}
                                    value={date}
                                    onChange={(newValue) => setDate(newValue)}
                                    renderInput={(params) => (
                                      <TextField
                                        {...params}
                                        fullWidth
                                        sx={textFieldStyles}
                                      />
                                    )}
                                  />
                                </LocalizationProvider>
                              </Grid>
                              <Grid item xs={12} sm={12} md={6} lg={6}>
                                <Typography
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    fontWeight: "bold",
                                    color: "#a6a6a6",
                                    mb: 1, // Add margin-bottom for spacing
                                  }}
                                >
                                  Service Call No
                                </Typography>
                                <TextField
                                  type="text"
                                  value={serviceCallNo}
                                  onChange={(e) =>
                                    setServiceCallNo(e.target.value)
                                  }
                                  fullWidth
                                  sx={textFieldStyles}
                                />
                              </Grid>
                            </Grid>
                          )}

                          {selectedOption === "postponed" && (
                            <Grid
                              container
                              spacing={2}
                              sx={{ ml: 1, mr: 1, mb: 3 }}
                            >
                              <Grid item xs={12} sm={12} md={6} lg={6}>
                                <Typography
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    fontWeight: "bold",
                                    color: "#a6a6a6",
                                  }}
                                >
                                  Choose Date
                                </Typography>
                                <LocalizationProvider
                                  dateAdapter={AdapterDayjs}
                                >
                                  <DatePicker
                                    slotProps={{
                                      textField: {
                                        sx: {
                                          ...textFieldStyles,
                                          width: "100%", // Ensure the DatePicker takes full width
                                        },
                                      },
                                      layout: {
                                        sx: {
                                          [`.${pickersLayoutClasses.toolbar}`]:
                                            {
                                              "& .MuiPickersLayout-toolbar": {
                                                fontSize: "1rem !important",
                                              },
                                            },
                                          [`.${pickersLayoutClasses.contentWrapper}`]:
                                            {
                                              "& .MuiPickersYear-yearButton, & .MuiPickersMonth-monthButton, & .MuiPickersDay-root, & .MuiPickersCalendarHeader-label":
                                                {
                                                  fontSize: "1rem !important",
                                                },
                                            },
                                        },
                                      },
                                    }}
                                    value={date}
                                    onChange={(newValue) => setDate(newValue)}
                                    renderInput={(params) => (
                                      <TextField
                                        {...params}
                                        fullWidth
                                        sx={textFieldStyles}
                                      />
                                    )}
                                  />
                                </LocalizationProvider>
                              </Grid>
                            </Grid>
                          )}

                          {selectedOption === "serviceDone" && (
                            <Grid
                              container
                              spacing={2}
                              sx={{ ml: 1, mr: 1, mb: 3 }}
                            >
                              <Grid item xs={12} sm={12} md={4} lg={4}>
                                <Typography
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    fontWeight: "bold",
                                    color: "#a6a6a6",
                                  }}
                                >
                                  Choose Date
                                </Typography>
                                <LocalizationProvider
                                  dateAdapter={AdapterDayjs}
                                >
                                  <DatePicker
                                    slotProps={{
                                      textField: {
                                        sx: {
                                          ...textFieldStyles,
                                          width: "100%", // Ensure the DatePicker takes full width
                                        },
                                      },
                                      layout: {
                                        sx: {
                                          [`.${pickersLayoutClasses.toolbar}`]:
                                            {
                                              "& .MuiPickersLayout-toolbar": {
                                                fontSize: "1rem !important",
                                              },
                                            },
                                          [`.${pickersLayoutClasses.contentWrapper}`]:
                                            {
                                              "& .MuiPickersYear-yearButton, & .MuiPickersMonth-monthButton, & .MuiPickersDay-root, & .MuiPickersCalendarHeader-label":
                                                {
                                                  fontSize: "1rem !important",
                                                },
                                            },
                                        },
                                      },
                                    }}
                                    value={date}
                                    onChange={(newValue) => setDate(newValue)}
                                    renderInput={(params) => (
                                      <TextField
                                        {...params}
                                        fullWidth
                                        sx={textFieldStyles}
                                      />
                                    )}
                                  />
                                </LocalizationProvider>
                              </Grid>
                              <Grid item xs={12} sm={12} md={4} lg={4}>
                                <Typography
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    fontWeight: "bold",
                                    color: "#a6a6a6",
                                  }}
                                >
                                  Service Call No
                                </Typography>
                                <TextField
                                  type="text"
                                  value={serviceCallNo}
                                  onChange={(e) =>
                                    setServiceCallNo(e.target.value)
                                  }
                                  fullWidth
                                  sx={textFieldStyles}
                                />
                              </Grid>
                              <Grid item xs={12} sm={12} md={4} lg={4}>
                                <Typography
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    fontWeight: "bold",
                                    color: "#a6a6a6",
                                  }}
                                >
                                  Amount
                                </Typography>
                                <TextField
                                  type="text"
                                  value={amountFollow}
                                  onChange={(e) =>
                                    setAmountFollow(e.target.value)
                                  }
                                  fullWidth
                                  sx={textFieldStyles}
                                />
                              </Grid>
                            </Grid>
                          )}
                        </Grid>
                      </Grid>

                      {[
                        "serviceScheduled",
                        "postponed",
                        "serviceDone",
                      ].includes(selectedOption) && (
                        <Grid item xs={12}>
                          <Typography
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.3rem",
                              fontWeight: "bold",
                              color: "#a6a6a6",
                            }}
                          >
                            Remarks
                          </Typography>
                          <TextField
                            placeholder="Write Remarks..."
                            value={remarks}
                            onChange={(e) => setRemarks(e.target.value)}
                            fullWidth
                            multiline
                            rows={3}
                            maxRows={4}
                            sx={textFieldStyles}
                          />
                        </Grid>
                      )}
                    </Grid>
                    {selectedOption !== "noResponse" &&
                      selectedOption !== "serviceDone" &&
                      selectedOption !== " " && (
                        <Grid container spacing={3}>
                          <Grid
                            item
                            xs={12}
                            sm={12}
                            md={12}
                            lg={12}
                            sx={{ mt: 4 }}
                          >
                            <Typography
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.5rem",
                                backgroundColor: "#6A9C89",
                                textAlign: "center",
                                py: 1,
                                color: "#fff",
                              }}
                            >
                              Parts Enquiry
                            </Typography>

                            <Grid
                              container
                              spacing={3}
                              sx={{ mt: 1, alignItems: "center" }}
                            >
                              <Grid
                                item
                                xs={12}
                                sx={{
                                  display: "flex",
                                  justifyContent: "center",
                                  alignItems: "center",
                                  gap: 4,
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  Parts Enquiry generated :
                                </Typography>
                                <FormControl>
                                  <RadioGroup
                                    aria-labelledby="enquiry-radio-group"
                                    value={selectedEnquiryOption}
                                    onChange={(e) =>
                                      setSelectedEnquiryOption(e.target.value)
                                    }
                                    row
                                  >
                                    {["Yes", "No", "NA"].map((option) => (
                                      <FormControlLabel
                                        key={option}
                                        value={option}
                                        control={
                                          <Radio
                                            sx={{
                                              color: "#6A9C89",
                                              "&.Mui-checked": {
                                                color: "#6A9C89",
                                              },
                                              "& .MuiSvgIcon-root": {
                                                width: "0.9em", // Adjust width
                                                height: "0.9em", // Adjust height
                                              },
                                            }}
                                          />
                                        }
                                        label={
                                          option.charAt(0).toUpperCase() +
                                          option.slice(1)
                                        }
                                        sx={{
                                          "& .MuiTypography-root": {
                                            fontSize: "1.3rem",
                                          },
                                        }}
                                      />
                                    ))}
                                  </RadioGroup>
                                </FormControl>
                              </Grid>

                              {selectedEnquiryOption === "Yes" && (
                                <>
                                  <Grid item xs={12} sm={6} md={4} lg={4}>
                                    <Typography
                                      sx={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.3rem",
                                        fontWeight: "bold",
                                        color: "#a6a6a6",
                                      }}
                                    >
                                      Quotation
                                    </Typography>
                                    <TextField
                                      placeholder="Write Quotation..."
                                      value={quotation}
                                      onChange={(e) =>
                                        setQuotation(e.target.value)
                                      }
                                      fullWidth
                                      sx={textFieldStyles}
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xs={12}
                                    sm={6}
                                    md={8}
                                    lg={8}
                                    sx={{ mt: 5 }}
                                  >
                                    <Typography
                                      sx={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.3rem",
                                        fontWeight: "bold",
                                        color: "#a6a6a6",
                                      }}
                                    >
                                      Remarks
                                    </Typography>
                                    <TextField
                                      placeholder="Write Remarks..."
                                      value={remarks}
                                      onChange={(e) =>
                                        setRemarks(e.target.value)
                                      }
                                      fullWidth
                                      multiline
                                      rows={3}
                                      sx={textFieldStyles}
                                    />
                                  </Grid>
                                </>
                              )}

                              {selectedEnquiryOption === "No" && (
                                <Grid item xs={12}>
                                  <Typography
                                    sx={{
                                      fontFamily: "Times New Roman",
                                      fontSize: "1.3rem",
                                    }}
                                  >
                                    Remarks
                                  </Typography>
                                  <TextField
                                    placeholder="Write Remarks..."
                                    value={remarks}
                                    onChange={(e) => setRemarks(e.target.value)}
                                    fullWidth
                                    multiline
                                    rows={3}
                                    sx={textFieldStyles}
                                  />
                                </Grid>
                              )}
                            </Grid>
                          </Grid>
                        </Grid>
                      )}
                    <Grid
                      item
                      xs={12}
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "center",
                      }}
                    >
                      <Button
                        variant="contained"
                        onClick={handleSubmitEnquiry}
                        sx={{
                          mt: 1,
                          backgroundColor: `${selectedTheme.main}`,
                          textTransform: "capitalize",
                          fontFamily: "Times New Roman",
                          fontSize: "1.3rem",
                          px: 4, // Added padding for a better button size
                        }}
                      >
                        Submit
                      </Button>
                    </Grid>
                  </Grid>

                  <Grid container item xs={12} sm={12} md={5} lg={5}>
                    <Grid
                      item
                      xs={12}
                      sm={12}
                      md={12}
                      lg={12}
                      sx={{ height: 365 }}
                    >
                      <Paper
                        sx={{
                          padding: 1,
                          textAlign: "center",
                          backgroundColor: "#6A9C89",
                          color: "white",
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.4rem",
                          }}
                        >
                          Machine Serial Number
                        </Typography>
                      </Paper>
                      <Grid
                        container
                        spacing={2}
                        justifyContent="center"
                        sx={{ mt: 1, l: 1, mr: 1 }}
                      >
                        {serialNumbers.map((slno) => (
                          <Grid item xs={6} sm={4} md={4} lg={4} key={slno}>
                            <Button
                              variant="contained"
                              sx={{
                                backgroundColor: "#eff5f3", // Custom button color
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                color: "#000",
                                padding: 2,
                                width: "100%", // Make button full width
                                "&:hover": {
                                  backgroundColor: "#eff5f3", // Darker on hover
                                },
                              }}
                              onClick={() => handleClickSerialNumber(slno)}
                            >
                              {slno}
                            </Button>
                          </Grid>
                        ))}
                      </Grid>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={12} sx={{ mt: 5 }}>
                      <Paper
                        sx={{
                          fontSize: "1.4rem",
                          fontFamily: "Times New Roman",
                          backgroundColor: "#6A9C89",
                          textAlign: "center",
                          letterSpacing: 1.5,
                          padding: 1,
                          color: "#fff",
                        }}
                      >
                        History
                      </Paper>
                      <TableContainer>
                        <Table>
                          <TableHead>
                            <TableRow sx={{ backgroundColor: "#C4DAD2" }}>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                }}
                              >
                                Date
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                }}
                              >
                                Follow Up Call
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                }}
                              >
                                Follow Up By
                              </TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {[
                              {
                                date: "2024-09-24 10:00 AM",
                                call: "No Response",
                                followUpBy: "John Doe",
                              },
                              {
                                date: "2024-09-25 02:30 PM",
                                call: "Service Scheduled",
                                followUpBy: "Jane Smith",
                              },
                              {
                                date: "2024-09-26 11:15 AM",
                                call: "Service Done",
                                followUpBy: "Alex Johnson",
                              },
                            ].map((row, index) => (
                              <TableRow key={index}>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.2rem",
                                  }}
                                >
                                  {row.date}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.2rem",
                                  }}
                                >
                                  {row.call}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.2rem",
                                  }}
                                >
                                  {row.followUpBy}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Grid>
                  </Grid>
                </Grid>
              </Box>
            </Drawer>
          </Card>
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

export default OemSlmMaintanance;
