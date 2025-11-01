import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { json, useLocation, useNavigate } from "react-router-dom";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../App/Features/setDefaultAsset";
import Customer_NavBar from "../../Components/NavBars/Customer_NavBar";
import Oem_Navbar from "../../Components/NavBars/Oem_Navbar";
import {
  Alert,
  AppBar,
  Autocomplete,
  Avatar,
  Backdrop,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Drawer,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Modal,
  Paper,
  Popover,
  Radio,
  RadioGroup,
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
import { Today, Upcoming, History, Construction } from "@mui/icons-material"; // Icons
import { getStyle } from "../../Utilities/DynamicTheme";
import axios from "axios";
import "../../App.css"; // Adjust the path as necessar
import CallIcon from "@mui/icons-material/Call";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import PersonIcon from "@mui/icons-material/Person";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CloseIcon from "@mui/icons-material/Close";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  BlinkBlur,
  Commet,
  FourSquare,
  OrbitProgress,
  ThreeDot,
} from "react-loading-indicators";

import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import FilterListIcon from "@mui/icons-material/FilterList";
import dayjs from "dayjs";
import { Icon } from "@iconify/react/dist/iconify.js";
import { lab } from "d3-color";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import * as XLSX from "xlsx";
import FileOpenIcon from "@mui/icons-material/FileOpen";
import Papa from "papaparse";
import { DateSelectBtn } from "../../Styles/Styles";
import SearchIcon from "@mui/icons-material/Search";
import { faL } from "@fortawesome/free-solid-svg-icons";
import LocationOnIcon from "@mui/icons-material/LocationOn"; // Location icon
import DashboardMap from "../../Components/Customer/Dashboard/DashboardMap";
import DownloadForOfflineIcon from "@mui/icons-material/DownloadForOffline";
import MaintananceChart from "./MaintananceChart";
import WifiCalling3Icon from "@mui/icons-material/WifiCalling3";
import CallEndIcon from "@mui/icons-material/CallEnd";
import { PlayArrow, Pause } from "@mui/icons-material";
import { motion } from "framer-motion";

const OemFollowUpCall = () => {
  const who = useSelector((state) => state.defaultAsset.who);
  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const userName = useSelector((state) => state.defaultCustomer.userName);

  console.log(userName);
  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item
  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make);
  const [sortDirection, setSortDirection] = useState("asc"); // New state for sorting
  const [sortDirectionOverdue, setSortDirectionOverdue] = useState("asc");
  const [sortDirectionScheduleToday, setSortDirectionScheduleToday] =
    useState("asc");
  const [sortDirectionScheduleUpcoming, setSortDirectionScheduleupcoming] =
    useState("asc");
  const [sortDirectionPostponedToday, setSortDirectionPostponedToday] =
    useState("asc");
  const [sortDirectionPostponedUpcoming, setSortDirectionPostponedupcoming] =
    useState("asc");
  const [rows, setRows] = useState([]);
  const [rowsoverDue, setRowsOverDue] = useState([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [historypage, setHistorypage] = useState(0);
  const [rowsPerPageHistory, setRowsPerPageHistory] = useState(9);
  const [pageoverdue, setPageOverdue] = useState(0);
  const [rowsPerPageOverdue, setRowsPerPageOverdue] = useState(5);
  const [pageScheduleToday, setPageScheduleToday] = useState(0);
  const [pageScheduleUpcoming, setPageScheduleUpcoming] = useState(0);
  const [pagePostponedToday, setPagePostponedToday] = useState(0);
  const [pagePostponedUpcoming, setPagePostponedUpcoming] = useState(0);
  const [rowsPerPageScheduleToday, setRowsPerPageScheduleToday] = useState(5);
  const [rowsPerPageScheduleUpcoming, setRowsPerPageScheduleUpcoming] =
    useState(5);
  const [rowsPerPagePostponedToday, setRowsPerPagePostponedToday] = useState(5);
  const [rowsPerPagePostponedUpcoming, setRowsPerPagePostponedUpcoming] =
    useState(5);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerOpenHistory, setDrawerOpenHistory] = useState(false);
  const [loadingDrawer, setLoadingDrawer] = useState(false);
  const [show, setShow] = useState(false); // State to toggle between up and down arrow

  const [showSite, setShowSite] = useState(false); // State to toggle between up and down arrow
  const [showfollow, setShowFollowup] = useState(true);
  const [showEnquiry, setShowEnquiry] = useState(true);
  const [selectedEnquiryOption, setSelectedEnquiryOption] = useState("");
  const [customerOwner, setCustomerOwner] = useState([]);
  const [siteInCharge, setSiteInCharge] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");
  const [remarks, setRemarks] = useState("");
  const [remarksEnquiry, setRemarksEnquiry] = useState("");
  const [date, setDate] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [amountFollow, setAmountFollow] = useState("");
  const [serviceCallNo, setServiceCallNo] = useState("");
  const [quotation, setQuotation] = useState("");
  const [mac, setMac] = useState("");
  const [selectProd, setSelectprod] = useState("");
  const [selectSerno, setSelectSerNo] = useState("");
  const [serviceSts, setServiceSts] = useState("");
  const [sortKey, setSortKey] = useState("due_in");
  const [openModal, setOpenModal] = useState(false);
  const [isSiteInCharge, setIsSiteInCharge] = useState(false);
  const [newMember, setNewMember] = useState({
    name: "",
    mobile: "",
    email: "",
    dob: "",
  });
  const [serialNumbers, setSerialNumber] = useState([]);
  const [showTableDueIn, setShowTableDueIn] = useState(true);
  const [showTableOverDueIn, setShowTableOverDueIn] = useState(true);
  const [showTableScheudleToday, setShowTableScheduleToday] = useState(false);
  const [showTableScheduleUpcoming, setShowTableScheduleUpcoming] =
    useState(true);
  const [showPostponedTableToday, setShowPostponedTableToday] = useState(true);
  const [showTablePostponedUpcoming, setShowPostponedUpcoming] = useState(true);
  const [value, setValue] = React.useState(0);
  const [openErr, setOpenErr] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [errorStatus, setErrorStatus] = useState(null);
  const [historyDataRows, setHistoryDataRows] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [filterTextRows, setFilterTextRows] = useState("");
  const [filterTextOverdue, setFilterTextOverdue] = useState("");
  const [filterTextToday, setFilterTextToday] = useState("");
  const [filterTextUpcoming, setFilterTextUpcoming] = useState("");
  const [filterTextPostponedToday, setFilterTextPostponedToday] = useState("");
  const [filterTextPostponedUpcoming, setFilterTextPostponedUpcoming] =
    useState("");
  const [currentTable, setCurrentTable] = useState("rows");
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [currentHmr, setCurrentHmr] = useState([]);
  const [selectedSlno, setSelctedSlno] = useState("");
  const [selectedCustCode, setSelectedCustCode] = useState("");
  const [openModalDialog, setOpenModalDialog] = useState(false);
  const [errorMessage, setErrorMessage] = useState(""); // New state for error message
  const [filteredDataExcel, setFilteredDataExcel] = useState([]);
  const [openTable, setOpenTable] = useState("current"); // State to track which table is open
  const [lastServiceData, setLastServiceData] = useState([]);
  const [currentMaintenanceData, setCurrentMaintenanceData] = useState([]);
  const [nextServiceData, setNextServiceData] = useState([]);
  const [lastDue, setLastDue] = useState(null);
  const [currentDue, setCurrentDue] = useState(null);
  const [nextDue, setNextDue] = useState(null);
  const [nextDueIn, setNextDueIn] = useState(null); // New state for due_in
  const [lastDueDone, setLastDueDone] = useState(null);
  const [rowsSchedule, setRowsSchedule] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [rowsPostponed, setRowsPostponed] = useState([]);
  const [selectedDate, setSelectedDate] = useState(
    dayjs().format("YYYY-MM-DD")
  ); // Set initial date to today
  const [selectedDateSchedule, setSelectedDateSchedule] = useState(
    dayjs().format("YYYY-MM-DD")
  );
  const [filterTodayTable, setFilterTodayTables] = useState([]);
  const [selectedHours, setSelectedHours] = useState("Due");
  const [fetchedData, setFetchedData] = useState([]);
  const [count, setCount] = useState("");
  const [notificationCounts, setNotificationCounts] = useState({});
  const [typeError, setTypeError] = useState(null);
  const fileInputRef = useRef(null);
  const [comparedetails, setCompareDetails] = useState([]);
  const [comparedSerialNumbers, setComparedSerialNumbers] = useState([]);
  const [loadingExcel, setLoadingExcel] = useState(false);
  const [loadingSubmitExcel, setLoadingSubmitExcel] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [openHistoryModal, setOpenHistoryModal] = useState(false);
  const [selectedProductCode, setSelectedProductCode] = useState(productCode);
  const futureDates = Array.from({ length: 7 }, (_, index) =>
    dayjs()
      .add(index + 1, "day")
      .format("DD")
  ); // Generates dates for tomorrow to next 7 days

  const [notificationCountsSchedule, setNotificationCountsSchedule] = useState({
    Backlogs: 0,
    Today: 0,
    // Initialize counts for future dates here, assuming futureDates is defined
    ...futureDates.reduce((acc, futureDate) => {
      acc[dayjs(futureDate).format("YYYY-MM-DD")] = 0; // Initialize to 0
      return acc;
    }, {}),
    More: 0,
  });

  const [notificationCountsPostponed, setNotificationCountsPostponed] =
    useState({
      Backlogs: 0,
      Today: 0,
      // Initialize counts for future dates here, assuming futureDates is defined
      ...futureDates.reduce((acc, futureDate) => {
        acc[dayjs(futureDate).format("YYYY-MM-DD")] = 0; // Initialize to 0
        return acc;
      }, {}),
      More: 0,
    });
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [selected, setSelected] = useState("Custom");
  const [toggled, setToggled] = useState(false);
  const [enableCalender, setEnableCalender] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [historyTabDet, setHistoryTabDet] = useState([]);
  const [openDrawerLocation, setOpenDrawerLocation] = useState(false);
  const [locationData, setLocationData] = useState({
    live: 0,
    lat: 0,
    lng: 0,
  });
  const [locationDetails, setLocationDetails] = useState({
    district: "",
    state: "",
    placeName: "", // Adding placeName field instead of region
  });

  const [drawerOpenHistoryDet, setDrawerOpenHistoryDet] = useState(false);
  const [selectedItemHistoryDet, setSelectedItemHistoryDet] = useState(null);
  const [macslnoLoc, setMacSlnoLoc] = useState("");
  const [pageSubmit, setPagetSubmit] = useState(0); // Current page
  const [rowsPerPagesubmit, setRowsPerPageSubmit] = useState(10); // Rows per page
  const [showModal, setShowModal] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0); // Elapsed time in seconds
  const [customernamecall, setCustomerNameCall] = useState("");
  const [selectedContact, setSelectedContact] = useState(null);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [requestId, setRequestId] = useState("");
  const [callId, setCallId] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [idToken, setIdToken] = useState(null);
  const [callStatus, setCallStatus] = useState(null); // 'initiating', 'success', 'error'
  const [isPlaying, setIsPlaying] = useState(false);

  // Sample names and numbers (This would be replaced with real data)
  const namesAndNumbers = [
    { name: "vijay P", number: "8825872930" },
    { name: "Gowthaman", number: "9884409315" },
    { name: "Nithish D", number: "6379856161" },
  ];

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };
  const callDetailsData = [
    {
      callId: "C001",
      initiatedBy: "John Doe",
      attendedBy: "Alice Smith",
      callDuration: "5m 30s",
      conferenceDetails: {
        isConferenceHeld: true,
        participants: ["John Doe", "Alice Smith", "Mark Taylor"],
      },
      disconnectedBy: "Alice Smith",
      isCallRecorded: true,
    },
    {
      callId: "C002",
      initiatedBy: "Mark Taylor",
      attendedBy: "James Wilson",
      callDuration: "10m 15s",
      conferenceDetails: {
        isConferenceHeld: false,
        participants: [],
      },
      disconnectedBy: "James Wilson",
      isCallRecorded: false,
    },
  ];

  const handleHistoryDetDrawer = (item) => {
    setSelectedItemHistoryDet(item);
    setDrawerOpenHistoryDet(true);
  };

  const handleCloseDrawerHistoryDet = () => {
    setDrawerOpenHistoryDet(false);
    setSelectedItemHistoryDet(null);
  };

  const toggleTablePart = (table) => {
    setOpenTable(openTable === table ? null : table); // Toggle the selected table
  };

  const fetchDetails = (productCode) => {
    setRows([]);
    setFilterTodayTables([]);
    setNotificationCounts({});
    const url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_maintenance`;

    const payload = {
      json_type: "get live maint list",
      user_id: userId,
      prod: productCode,
      pre: "100",
      post: "",
      login_type: who,
    };

    console.log(payload);
    setLoading(true);
    setErrorMessage(""); // Clear any previous error message

    axios
      .post(url, payload, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        console.log(JSON.stringify(res.data));
        const jsonData = JSON.parse(res.data);

        if (jsonData.json_sts !== "1") {
          alert(jsonData.error_msg);
          setErrorMessage(jsonData.error_msg);
          setLoading(false); // Stop loading
          return;
        }

        let details = jsonData.data.map((item) => ({
          m_type: item.m_type,
          m_sl: item.m_sl,
          hmr: item.hmr,
          due_in: item.due_in,
          due: item.due,
          mac: item.mac,
          c_code: item.c_code,
          dealer: item.dealer,
          c_name: item.c_name,
          region: item.region,
          state: item.state,
          loc: item.loc,
          prod: item.prod,
          ser_no: item.ser_no,
          opt: item.opt,
          ser_sts: item.ser_sts,
          date: dayjs(item.date),
          branch: item.branch,
          bcode: item.bcode,
        }));

        // Sort details: items with opt === "" should come first
        details.sort((a, b) => {
          if (a.opt === "" && b.opt !== "") return -1; // a comes first
          if (a.opt !== "" && b.opt === "") return 1; // b comes first
          return 0; // keep original order if both are the same
        });

        // Update the state with sorted data
        setRows(details);
        calculateNotificationCounts(details);
        // Initially filter for "Due" values
        filterDataToday("Due", details);

        // Set loading to false after 1 second
        setTimeout(() => {
          setLoading(false);
        }, 500);
      })
      .catch((error) => {
        console.error("Error fetching live maint list:", error);
        setLoading(false); // Ensure loading is set to false on error
        setErrorMessage("Error fetching data. Please try again later.");
      });
  };

  const calculateNotificationCounts = (data) => {
    const counts = {
      Backlogs: data.filter((row) => parseFloat(row.due_in) < -100).length,
      "-100 to -51": data.filter(
        (row) => parseFloat(row.due_in) < -50 && parseFloat(row.due_in) >= -100
      ).length,
      "-50 to -26": data.filter(
        (row) => parseFloat(row.due_in) < -25 && parseFloat(row.due_in) >= -50
      ).length,
      Due: data.filter(
        (row) => parseFloat(row.due_in) >= -25 && parseFloat(row.due_in) <= 25
      ).length,
      "26 to 50": data.filter(
        (row) => parseFloat(row.due_in) > 25 && parseFloat(row.due_in) <= 50
      ).length,
      "51 to 100": data.filter(
        (row) => parseFloat(row.due_in) > 50 && parseFloat(row.due_in) <= 100
      ).length,
    };

    setNotificationCounts(counts);
  };

  const toggleTableToday = (label) => {
    console.log(rows);
    if (!rows) return; // Prevent filtering if rows is undefined
    filterDataToday(label, rows);
    setPage(0);
  };

  const filterDataToday = (label, data) => {
    //alert("ss");
    let filteredData;
    try {
      switch (label) {
        case "Backlogs":
          filteredData = data.filter((row) => parseFloat(row.due_in) < -100);
          break;
        case "-100 to -51":
          filteredData = data.filter(
            (row) =>
              parseFloat(row.due_in) < -50 && parseFloat(row.due_in) >= -100
          );
          break;
        case "-50 to -26":
          filteredData = data.filter(
            (row) =>
              parseFloat(row.due_in) < -25 && parseFloat(row.due_in) >= -50
          );
          break;
        case "Due":
          filteredData = data.filter(
            (row) =>
              parseFloat(row.due_in) >= -25 && parseFloat(row.due_in) <= 25
          );
          break;
        case "26 to 50":
          filteredData = data.filter(
            (row) => parseFloat(row.due_in) > 25 && parseFloat(row.due_in) <= 50
          );
          break;
        case "51 to 100":
          filteredData = data.filter(
            (row) =>
              parseFloat(row.due_in) > 50 && parseFloat(row.due_in) <= 100
          );
          break;
        default:
          filteredData = data; // Default to show all data
          break;
      }
    } catch (err) {
      alert(err);
    }

    setFilterTodayTables(filteredData);
  };

  // schedule Details

  const fetchSchduleDetails = (selectedDateClick, productCode) => {
    setRowsSchedule([]);
    setNotificationCountsSchedule({
      Backlogs: 0,
      Today: 0,
      // Initialize counts for future dates here, assuming futureDates is defined
      ...futureDates.reduce((acc, futureDate) => {
        acc[dayjs(futureDate).format("YYYY-MM-DD")] = 0; // Initialize to 0
        return acc;
      }, {}),
      More: 0,
    });
    const url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_maintenance`;
    const payload = {
      json_type: "get option list",
      user_id: userId,
      prod: productCode,
      opt: "1",
      login_type: who,
    };

    console.log(payload);
    setLoading(true);
    setErrorMessage(""); // Clear previous error messages

    axios
      .post(url, payload, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        console.log(JSON.stringify(res.data));
        const jsonData = JSON.parse(res.data);

        if (jsonData.json_sts === "0") {
          setErrorStatus("error");
          setOpenErr(true);
          setErrorMsg(jsonData.error_msg);
          setLoading(false);
          return;
        }
        const details = jsonData.data;
        console.log(jsonData.data);
        setCompareDetails(details);

        const today = dayjs().startOf("day");
        const allSchedule = jsonData.data.map((item) => ({
          ...item,
          date: dayjs(item.date), // Convert to dayjs object
        }));
        const backlogsCount = allSchedule.filter((item) =>
          item.date.isBefore(today)
        ).length;
        const todayCount = allSchedule.filter((item) =>
          item.date.isSame(today, "day")
        ).length;
        // Generate future dates for display and logic
        const futureDatesLogic = Array.from(
          { length: 7 },
          (_, index) =>
            dayjs()
              .add(index + 1, "day")
              .format("YYYY-MM-DD") // For logic
        );

        // Calculate future counts
        const futureCounts = futureDatesLogic.reduce((acc, futureDate) => {
          const futureDay = dayjs(futureDate);
          acc[futureDay.format("DD")] = allSchedule.filter((row) =>
            row.date.isSame(futureDay, "day")
          ).length;
          return acc;
        }, {});
        // Determine the cutoff date for "More" count (day after the last future date)
        const lastFutureDate = dayjs().add(7, "day");
        const moreCount = allSchedule.filter(
          (item) => item.date.isAfter(lastFutureDate) // Count items after the last future date
        ).length;

        // Set the state with the calculated counts
        setNotificationCountsSchedule({
          Backlogs: backlogsCount,
          Today: todayCount,
          ...futureCounts,
          More: moreCount,
        });

        console.log({
          Backlogs: backlogsCount,
          Today: todayCount,
          ...futureCounts,
          More: moreCount,
        });

        // Filter based on selectedDate
        let filteredData;

        if (selectedDateClick === "Backlogs") {
          // Show all past items
          filteredData = allSchedule.filter((item) =>
            item.date.isBefore(today)
          );
        } else if (selectedDateClick === "More") {
          // Show all future items
          filteredData = allSchedule.filter((item) =>
            item.date.isAfter(lastFutureDate)
          );
        } else {
          // For today or any specific future date
          const selectedDay = dayjs(selectedDateClick);
          filteredData = allSchedule.filter(
            (item) => item.date.isSame(selectedDay, "day") // Filter by selected date
          );
        }

        // Set the state with filtered data

        setRowsSchedule(filteredData);

        console.log(filteredData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching live maint list:", error);
        setLoading(false);
        setErrorMessage("Error fetching data. Please try again later.");
      });
  };

  const toggleTableScheduleToday = (label) => {
    const today = dayjs(); // Get today's date as a dayjs object
    let newDate;

    switch (label) {
      case "Backlogs":
        setSelectedDateSchedule("Backlogs");
        fetchSchduleDetails("Backlogs", selectedProductCode);
        return;
      case "Today":
        newDate = today.format("YYYY-MM-DD"); // Set newDate to today's formatted date
        break;
      case "More":
        setSelectedDateSchedule("More");
        fetchSchduleDetails("More", selectedProductCode);
        return;
      default:
        // Assuming the label is in the format "DD"
        const day = parseInt(label, 10);
        // Directly create a new date with the same month and year as today
        newDate = today.date(day).format("YYYY-MM-DD"); // Adjust and format the date
    }

    setSelectedDateSchedule(newDate); // Update selected date
    // alert(newDate);
    fetchSchduleDetails(newDate, selectedProductCode); // Refetch data based on new selection
  };

  useEffect(() => {
    if (value === 1) {
      // Reset notification counts for scheduled details
      setNotificationCountsSchedule({
        Backlogs: 0,
        Today: 0,
        // Initialize counts for future dates
        ...futureDates.reduce((acc, futureDate) => {
          acc[dayjs(futureDate).format("YYYY-MM-DD")] = 0; // Initialize to 0 for future dates
          return acc;
        }, {}),
        More: 0,
      });

      // Reset schedule rows
      setRowsSchedule([]);

      // Check if selectedProductCode is valid before fetching
      if (selectedProductCode) {
        fetchSchduleDetails(dayjs().format("YYYY-MM-DD"), selectedProductCode);
      } else {
        console.warn(
          "No product code selected. Unable to fetch schedule details."
        );
      }

      // Reset filter text and pagination
      setFilterTextToday("");
      setPageScheduleToday(0);
    }
  }, [value, selectedProductCode]); // Add selectedProductCode to the dependencies

  // Customer Delay  Details

  const fetchPostponedDetails = (selectedDateClickPost, productCode) => {
    setRowsPostponed([]);
    setNotificationCountsPostponed({
      Backlogs: 0,
      Today: 0,
      // Initialize counts for future dates here, assuming futureDates is defined
      ...futureDates.reduce((acc, futureDate) => {
        acc[dayjs(futureDate).format("YYYY-MM-DD")] = 0; // Initialize to 0
        return acc;
      }, {}),
      More: 0,
    });
    const url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_maintenance`;
    const payload = {
      json_type: "get option list",
      user_id: userId,
      prod: productCode,
      opt: "2",
      login_type: who,
    };

    console.log(payload);
    setLoading(true);
    setErrorMessage("");

    axios
      .post(url, payload, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        console.log(JSON.stringify(res.data));
        const jsonData = JSON.parse(res.data);

        if (jsonData.json_sts !== "1") {
          setErrorMessage(jsonData.error_msg);
          setLoading(false);
          return;
        }

        const today = dayjs().startOf("day");
        const allSchedule = jsonData.data.map((item) => ({
          ...item,
          date: dayjs(item.date), // Convert to dayjs object
        }));

        const backlogsCount = allSchedule.filter((item) =>
          item.date.isBefore(today)
        ).length;
        const todayCount = allSchedule.filter((item) =>
          item.date.isSame(today, "day")
        ).length;
        // Generate future dates for display and logic
        const futureDatesLogic = Array.from(
          { length: 7 },
          (_, index) =>
            dayjs()
              .add(index + 1, "day")
              .format("YYYY-MM-DD") // For logic
        );

        // Calculate future counts
        const futureCounts = futureDatesLogic.reduce((acc, futureDate) => {
          const futureDay = dayjs(futureDate);
          acc[futureDay.format("DD")] = allSchedule.filter((row) =>
            row.date.isSame(futureDay, "day")
          ).length;
          return acc;
        }, {});

        // Determine the cutoff date for "More" count (day after the last future date)
        const lastFutureDate = dayjs().add(7, "day");
        const moreCount = allSchedule.filter(
          (item) => item.date.isAfter(lastFutureDate) // Count items after the last future date
        ).length;

        // Set the state with the calculated counts
        setNotificationCountsPostponed({
          Backlogs: backlogsCount,
          Today: todayCount,
          ...futureCounts,
          More: moreCount,
        });

        // Filter based on selectedDate
        let filteredData;

        if (selectedDateClickPost === "Backlogs") {
          // Show all past items
          filteredData = allSchedule.filter((item) =>
            item.date.isBefore(today)
          );
        } else if (selectedDateClickPost === "More") {
          // Show all future items
          filteredData = allSchedule.filter((item) =>
            item.date.isAfter(lastFutureDate)
          );
        } else {
          // For today or any specific future date
          const selectedDay = dayjs(selectedDateClickPost);
          filteredData = allSchedule.filter(
            (item) => item.date.isSame(selectedDay, "day") // Filter by selected date
          );
        }

        // Set the state with filtered data
        setRowsPostponed(filteredData);

        console.log(filteredData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching live maint list:", error);
        setLoading(false);
        setErrorMessage("Error fetching data. Please try again later.");
      });
  };

  const toggleTablePostponedToday = (label) => {
    const today = dayjs();

    let newDate;
    switch (label) {
      case "Backlogs":
        setSelectedDate("Backlogs");
        fetchPostponedDetails("Backlogs", selectedProductCode);
        return;
      case "Today":
        newDate = today.format("YYYY-MM-DD", selectedProductCode); // Set newDate to today's formatted date
        break;
      case "More":
        setSelectedDate("More");
        fetchPostponedDetails("More", selectedProductCode);
        return;
      default:
        // Assuming the label is in the format "DD"
        const day = parseInt(label, 10);
        // Directly create a new date with the same month and year as today
        newDate = today.date(day).format("YYYY-MM-DD"); // Adjust and format the date
    }

    setSelectedDate(newDate); // Update selected date
    // alert(newDate);
    fetchPostponedDetails(newDate, selectedProductCode); // Refetch data based on new selection
  };

  useEffect(() => {
    if (value === 2) {
      // Reset notification counts for postponed details
      setNotificationCountsPostponed({
        Backlogs: 0,
        Today: 0,
        ...futureDates.reduce((acc, futureDate) => {
          acc[dayjs(futureDate).format("YYYY-MM-DD")] = 0; // Initialize to 0 for future dates
          return acc;
        }, {}),
        More: 0,
      });

      // Fetch postponed details using today's date and the current product code
      if (selectedProductCode) {
        fetchPostponedDetails(
          dayjs().format("YYYY-MM-DD"),
          selectedProductCode
        );
      } else {
        console.warn(
          "No product code selected. Unable to fetch postponed details."
        );
      }

      // Reset filter text and pagination
      setFilterTextPostponedToday("");
      setPagePostponedToday(0);
    }
  }, [value, selectedProductCode]); // Add selectedProductCode to the dependencies

  // sorting
  const handleSort = () => {
    const newSortDirection = sortDirection === "asc" ? "desc" : "asc";

    // Create a copy of filterTodayTable to avoid direct mutation
    const sortedRows = [...filterTodayTable].sort((a, b) => {
      // First sort by a.opt
      if (a.opt === "" && b.opt !== "") return -1; // a comes first
      if (a.opt !== "" && b.opt === "") return 1; // b comes first

      // If both have the same `opt` value, sort by `due_in`
      const valueA = parseFloat(a.due_in) || 0; // Default to 0 if NaN
      const valueB = parseFloat(b.due_in) || 0; // Default to 0 if NaN

      return newSortDirection === "asc" ? valueA - valueB : valueB - valueA;
    });

    setPage(0);
    setFilterTodayTables(sortedRows);
    setSortDirection(newSortDirection);
  };

  const handleSortScheduleToday = () => {
    const newSortDirection =
      sortDirectionScheduleToday === "asc" ? "desc" : "asc";

    // Create a copy of todaySchedule to avoid direct mutation
    const sortedTodaySchedule = [...rowsSchedule].sort((a, b) => {
      const valueA = parseFloat(a.due_in) || 0; // Default to 0 if NaN
      const valueB = parseFloat(b.due_in) || 0; // Default to 0 if NaN

      return newSortDirection === "asc" ? valueA - valueB : valueB - valueA;
    });

    setPageScheduleToday(0);
    setRowsSchedule(sortedTodaySchedule);

    setSortDirectionScheduleToday(newSortDirection);
  };

  const handleSortPostponedToday = () => {
    const newSortDirection =
      sortDirectionPostponedToday === "asc" ? "desc" : "asc";

    // Create a copy of rowsPostponed to avoid direct mutation
    const sortedTodaySchedule = [...rowsPostponed].sort((a, b) => {
      const valueA = parseFloat(a.due_in) || 0; // Default to 0 if NaN
      const valueB = parseFloat(b.due_in) || 0; // Default to 0 if NaN

      // Sort based on the new direction
      return newSortDirection === "asc" ? valueA - valueB : valueB - valueA;
    });

    // Update state with sorted data
    setPagePostponedToday(0);
    setRowsPostponed(sortedTodaySchedule);

    // Update the sort direction state
    setSortDirectionPostponedToday(newSortDirection);
  };

  // Handle filter text change
  const handleFilterTextChange = (event) => {
    if (currentTable === "rows") {
      setFilterTextRows(event.target.value);
      setPage(0);
    } else if (currentTable === "ScheduleToday") {
      setFilterTextToday(event.target.value);
      setPageScheduleToday(0);
    } else if (currentTable === "PostponedToday") {
      setFilterTextPostponedToday(event.target.value);
      setPagePostponedToday(0);
    }
  };

  const handleFilterClick = (event, value) => {
    setAnchorEl(event.currentTarget);
    setCurrentTable(value);
  };
  const handleClose = () => {
    setAnchorEl(null);
    // setFilterTextRows("");
    // setFilterTextOverdue("");
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(0);
    setPagePostponedToday(0);
    setPageScheduleToday(0);
    setSelectedHours("Due");
    setSelectedDateSchedule(dayjs().format("YYYY-MM-DD"));
    setSelectedDate(dayjs().format("YYYY-MM-DD"));
  };

  // pagination
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset to the first page when rows per page changes
  };

  const handleChangePageScheduleToday = (event, newPage) => {
    setPageScheduleToday(newPage);
  };

  const handleChangeRowsPerPageScheduleToday = (event) => {
    setRowsPerPageScheduleToday(parseInt(event.target.value, 10));
    setPageScheduleToday(0); // Reset to the first page when rows per page changes
  };

  const handleChangePagePostponedToday = (event, newPage) => {
    setPagePostponedToday(newPage);
  };

  const handleChangeRowsPerPagePostponedToday = (event) => {
    setRowsPerPagePostponedToday(parseInt(event.target.value, 10));
    setPagePostponedToday(0); // Reset to the first page when rows per page changes
  };

  // Handle change in page
  const handleChangePageSubmit = (event, newPage) => {
    setPagetSubmit(newPage);
  };

  // Handle change in rows per page
  const handleChangeRowsPerPageSubmit = (event) => {
    setRowsPerPageSubmit(parseInt(event.target.value, 10));
    setPagetSubmit(0);
  };

  // Columns Table Header
  const tableColumns = [
    { label: "Mac. Type", key: "mac_type" },
    {
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          Mac.Sno
          <FilterListIcon
            onClick={(event) => handleFilterClick(event, "rows")}
            style={{ cursor: "pointer", marginLeft: "8px" }}
          />
        </div>
      ),
      key: "m_sl",
    },

    {
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          Customer Name
          <FilterListIcon
            onClick={(event) => handleFilterClick(event, "rows")}
            style={{ cursor: "pointer", marginLeft: "8px" }}
          />
        </div>
      ),
      key: "cust_name",
    },
    {
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          State
          <FilterListIcon
            onClick={(event) => handleFilterClick(event, "rows")}
            style={{ cursor: "pointer", marginLeft: "8px" }}
          />
        </div>
      ),
      key: "state",
    },
    {
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          Branch
          <FilterListIcon
            onClick={(event) => handleFilterClick(event, "rows")}
            style={{ cursor: "pointer", marginLeft: "8px" }}
          />
        </div>
      ),
      key: "branch",
    },
    { label: "Curr. HMR", key: "curn_hmr" },
    {
      label: "Due HMR",
      key: "next_due",
    },
    {
      label: (
        <span onClick={handleSort} style={{ cursor: "pointer" }}>
          Due In{" "}
          {sortDirection === "asc" ? (
            <ArrowUpwardIcon sx={{ color: "#000" }} />
          ) : (
            <ArrowDownwardIcon sx={{ color: "#000" }} />
          )}
        </span>
      ),
      key: "due_in",
    },
    {
      label: "Status",
      key: "opt",
    },

    {
      label: "Follow Up",
    },
  ];

  const tableColumnsSchedueToday = [
    { label: "Mac. Type", key: "mac_type" },

    {
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          Mac.Sno
          <FilterListIcon
            onClick={(event) => handleFilterClick(event, "ScheduleToday")}
            style={{ cursor: "pointer", marginLeft: "8px" }}
          />
        </div>
      ),
      key: "m_sl",
    },
    {
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          Customer Name
          <FilterListIcon
            onClick={(event) => handleFilterClick(event, "ScheduleToday")}
            style={{ cursor: "pointer", marginLeft: "8px" }}
          />
        </div>
      ),
      key: "cust_name",
    },
    {
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          State
          <FilterListIcon
            onClick={(event) => handleFilterClick(event, "ScheduleToday")}
            style={{ cursor: "pointer", marginLeft: "8px" }}
          />
        </div>
      ),
      key: "state",
    },
    {
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          Branch
          <FilterListIcon
            onClick={(event) => handleFilterClick(event, "ScheduleToday")}
            style={{ cursor: "pointer", marginLeft: "8px" }}
          />
        </div>
      ),
      key: "branch",
    },
    { label: "Curr. HMR", key: "curn_hmr" },
    {
      label: "Due HMR",
      key: "next_due",
    },
    {
      label: (
        <span onClick={handleSortScheduleToday} style={{ cursor: "pointer" }}>
          Due In{" "}
          {sortDirectionOverdue === "asc" ? (
            <ArrowUpwardIcon sx={{ color: "#000" }} />
          ) : (
            <ArrowDownwardIcon sx={{ color: "#000" }} />
          )}
        </span>
      ),
      key: "due_in",
    },
    {
      label: "Service Call No",
    },
    {
      label: "Follow Up",
    },
  ];

  const tableColumnsPostponedToday = [
    { label: "Mac. Type", key: "mac_type" },

    {
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          Mac.Sno
          <FilterListIcon
            onClick={(event) => handleFilterClick(event, "PostponedToday")}
            style={{ cursor: "pointer", marginLeft: "8px" }}
          />
        </div>
      ),
      key: "m_sl",
    },
    {
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          Customer Name
          <FilterListIcon
            onClick={(event) => handleFilterClick(event, "PostponedToday")}
            style={{ cursor: "pointer", marginLeft: "8px" }}
          />
        </div>
      ),
      key: "cust_name",
    },
    {
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          State
          <FilterListIcon
            onClick={(event) => handleFilterClick(event, "PostponedToday")}
            style={{ cursor: "pointer", marginLeft: "8px" }}
          />
        </div>
      ),
      key: "state",
    },
    {
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          Branch
          <FilterListIcon
            onClick={(event) => handleFilterClick(event, "PostponedToday")}
            style={{ cursor: "pointer", marginLeft: "8px" }}
          />
        </div>
      ),
      key: "branch",
    },
    { label: "Curr. HMR", key: "curn_hmr" },
    {
      label: "Due HMR",
      key: "next_due",
    },
    {
      label: (
        <span onClick={handleSortPostponedToday} style={{ cursor: "pointer" }}>
          Due In{}
          {sortDirectionOverdue === "asc" ? (
            <ArrowUpwardIcon sx={{ color: "#000" }} />
          ) : (
            <ArrowDownwardIcon sx={{ color: "#000" }} />
          )}
        </span>
      ),
      key: "due_in",
    },
    {
      label:
        selectedDate === "Backlogs" || selectedDateSchedule === "More"
          ? "Date"
          : "Service Call No",
    },
    {
      label: "Follow Up",
    },
  ];

  // Determine if popover is open
  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  // Filter

  const filteredDataTodaySchedule =
    rowsSchedule &&
    rowsSchedule.filter((item) => {
      const serialMatch = item.m_sl
        ? item.m_sl.toString().includes(filterTextToday)
        : false;
      const nameMatch = item.c_name
        .toLowerCase()
        .includes(filterTextToday.toLowerCase());
      const state = item.state
        .toLowerCase()
        .includes(filterTextToday.toLowerCase());
      const branch = item.branch
        .toLowerCase()
        .includes(filterTextToday.toLowerCase());
      return serialMatch || nameMatch || state || branch;
    });

  const filterPostponed = rowsPostponed.filter((item) => {
    const serialMatch = item.m_sl
      ? item.m_sl.toString().includes(filterTextPostponedToday)
      : false;
    const nameMatch = item.c_name
      .toLowerCase()
      .includes(filterTextPostponedToday.toLowerCase());
    const state = item.state
      .toLowerCase()
      .includes(filterTextToday.toLowerCase());
    const branch = item.branch
      .toLowerCase()
      .includes(filterTextToday.toLowerCase());
    return serialMatch || nameMatch || state || branch;
  });

  const paginatedRowsScheduleToday = filteredDataTodaySchedule.slice(
    pageScheduleToday * rowsPerPageScheduleToday,
    pageScheduleToday * rowsPerPageScheduleToday + rowsPerPageScheduleToday
  );

  const paginationRowsPostponed = filterPostponed.slice(
    pagePostponedToday * rowsPerPagePostponedToday,
    pagePostponedToday * rowsPerPagePostponedToday + rowsPerPagePostponedToday
  );

  //Drawer Component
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

  const formatCurrency = (value) => {
    if (!value) return "";
    // Remove non-numeric characters
    const numericValue = value.replace(/[^0-9]/g, "");
    // Convert to Indian currency format
    const amount = Number(numericValue).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
      minimumFractionDigits: 0,
    });
    return `₹ ${amount}`;
  };

  const handleChangeAmount = (e) => {
    const inputValue = e.target.value;
    // Extract numeric part for internal state
    const numericValue = inputValue.replace(/[^0-9]/g, "");
    setAmountFollow(numericValue);
  };

  // Drawer component calls
  const handleDrawer = (
    value,
    mac,
    c_code,
    prod,
    serNo,
    serSts,
    optSts,
    date,
    slno
  ) => {
    setDrawerOpen(true);
    setMac(mac);
    setSelectprod(prod);
    setSelectSerNo(serNo);
    setServiceSts(serSts);
    setSelctedSlno(slno);
    setSelectedCustCode(c_code);

    if (value === "Due") {
      const payload = {
        json_type: "get service information",
        cust_code: c_code,
        prod: prod,
        mac: mac,
        ser_no: serNo,
        ser_sts: serSts,
      };
      console.log(payload);
      setLoadingDrawer(true);
      axios
        .post(
          `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${selectedProductCode}_maintenance`,
          JSON.stringify(payload),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }
        )
        .then((response) => {
          let jsonData = JSON.parse(response.data);
          if (jsonData.json_sts === "1") {
            let customerOwner = [];
            let siteIncharge = [];
            setCustomerName(jsonData.cust_name);
            jsonData.data.forEach((item) => {
              if (item.flag === "c") {
                customerOwner.push({
                  flag: item.flag,
                  name: item.name,
                  mobile: item.mob,
                  email: item.mail,
                  dob: item.dob,
                });
              } else if (item.flag === "s") {
                siteIncharge.push({
                  flag: item.flag,
                  name: item.name,
                  mobile: item.mob,
                  email: item.mail,
                  dob: item.dob,
                });
              }
            });

            setCustomerOwner(customerOwner);
            setSiteInCharge(siteIncharge); // Make sure to define setSiteIncharge in your component

            let HistoryDetails = jsonData.data1.map((item) => ({
              date: item.upd_on,
              follow: item.opt,
              followUpBy: item.upd_by,
            }));
            setHistoryDataRows(HistoryDetails);

            if (jsonData.data2 && jsonData.data2.length > 0) {
              const currentDetails = jsonData.data2;

              setCurrentHmr(currentDetails);
              console.log(currentDetails);

              const firstDetail = currentDetails[0];

              const optionMapping = {
                0: "noResponse",
                1: "serviceScheduled",
                2: "postponed",
                3: "serviceDone",
              };
              const optonEnquiry = {
                0: "Yes",
                1: "No",
                2: "NA",
              };

              setSelectedOption(optionMapping[firstDetail.opt] || "");
              setDate(dayjs(firstDetail.date) || "");
              setServiceCallNo(firstDetail.call_no || "");
              setRemarks(firstDetail.rmk || "");
              setSelectedEnquiryOption(optonEnquiry[firstDetail.part] || "");
              setQuotation(firstDetail.q_no || "");
              setRemarksEnquiry(firstDetail.part_rmk || "");
              setAmountFollow(firstDetail.amt || "");
              // Clear any previous error messages
              setErrorMessage("");
            } else {
              console.log("No data available in data2");
            }
            // Map the data3 to corresponding service data
            const lastService =
              jsonData.data3.find((item) => item.lvl === "pre")?.data || [];
            const currentMaintenance =
              jsonData.data3.find((item) => item.lvl === "due")?.data || [];
            const nextService = jsonData.data3.find(
              (item) => item.lvl === "next"
            );

            setLastServiceData(lastService);
            setCurrentMaintenanceData(currentMaintenance);
            setNextServiceData(nextService?.data || []);

            // Get due values
            setLastDue(jsonData.data3.find((item) => item.lvl === "pre")?.due);
            setLastDueDone(
              jsonData.data3.find((item) => item.lvl === "pre")?.done
            );
            setCurrentDue(
              jsonData.data3.find((item) => item.lvl === "due")?.due
            );
            setNextDue(nextService?.due);
            setNextDueIn(nextService?.due_in); // Set due_in value
          } else {
            setErrorMessage(jsonData.error_msg || "An unknown error occurred.");
            setCustomerOwner([]);
            setIsSiteInCharge([]);
            setHistoryDataRows([]);
            setCurrentHmr([]);
          }
        })

        .catch((error) => {
          console.error("Error fetching service information:", error);
          // Handle error
        });
    } else {
      const payload = {
        json_type: "get service information",
        cust_code: c_code,
        prod: prod,
        mac: mac,
        ser_no: serNo,
        ser_sts: serSts,
      };
      console.log(payload);

      axios
        .post(
          `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${selectedProductCode}_maintenance`,
          JSON.stringify(payload),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }
        )
        .then((response) => {
          let jsonData = JSON.parse(response.data);
          if (jsonData.json_sts === "1") {
            let customerOwner = [];
            let siteIncharge = [];

            jsonData.data.forEach((item) => {
              if (item.flag === "c") {
                customerOwner.push({
                  flag: item.flag,
                  name: item.name,
                  mobile: item.mob,
                  email: item.mail,
                  dob: item.dob,
                });
              } else if (item.flag === "s") {
                siteIncharge.push({
                  flag: item.flag,
                  name: item.name,
                  mobile: item.mob,
                  email: item.mail,
                  dob: item.dob,
                });
              }
            });

            setCustomerOwner(customerOwner);
            setSiteInCharge(siteIncharge); // Make sure to define setSiteIncharge in your component

            let HistoryDetails = jsonData.data1.map((item) => ({
              date: item.upd_on,
              follow: item.opt,
              followUpBy: item.upd_by,
            }));
            setHistoryDataRows(HistoryDetails);

            if (jsonData.data2 && jsonData.data2.length > 0) {
              const currentDetails = jsonData.data2;

              setCurrentHmr(currentDetails);

              const firstDetail = currentDetails[0];

              const optionMapping = {
                0: "noResponse",
                1: "serviceScheduled",
                2: "postponed",
                3: "serviceDone",
              };
              const optonEnquiry = {
                0: "Yes",
                1: "No",
                2: "NA",
              };

              setSelectedOption(optionMapping[firstDetail.opt] || "");
              setDate(dayjs(firstDetail.date) || "");
              setServiceCallNo(firstDetail.call_no || "");
              setRemarks(firstDetail.rmk || "");
              setSelectedEnquiryOption(optonEnquiry[firstDetail.part] || "");
              setQuotation(firstDetail.q_no || "");
              setRemarksEnquiry(firstDetail.part_rmk || "");
              setAmountFollow(firstDetail.amt || "");
              // Clear any previous error messages
              setErrorMessage("");
            } else {
              console.log("No data available in data2");
            }
            // Map the data3 to corresponding service data
            const lastService =
              jsonData.data3.find((item) => item.lvl === "pre")?.data || [];
            const currentMaintenance =
              jsonData.data3.find((item) => item.lvl === "due")?.data || [];
            const nextService = jsonData.data3.find(
              (item) => item.lvl === "next"
            );

            setLastServiceData(lastService);
            setCurrentMaintenanceData(currentMaintenance);
            setNextServiceData(nextService?.data || []);

            // Get due values
            setLastDue(jsonData.data3.find((item) => item.lvl === "pre")?.due);
            setLastDueDone(
              jsonData.data3.find((item) => item.lvl === "pre")?.done
            );
            setCurrentDue(
              jsonData.data3.find((item) => item.lvl === "due")?.due
            );
            setNextDue(nextService?.due);
            setNextDueIn(nextService?.due_in); // Set due_in value
          } else {
            setErrorMessage(jsonData.error_msg || "An unknown error occurred.");
            setCustomerOwner([]);
            setIsSiteInCharge([]);
            setHistoryDataRows([]);
            setCurrentHmr([]);
          }
        })

        .catch((error) => {
          console.error("Error fetching service information:", error);
          // Handle error
        });
    }
    setTimeout(() => {
      setLoadingDrawer(false);
    }, 1500);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setSelectedEnquiryOption("");
    setSelectedOption("");
    setServiceCallNo("");
    setMac("");
    setSelectprod("");
    setSelectSerNo("");
    setAmountFollow("");
    setRemarksEnquiry("");
    setRemarks("");
    setQuotation("");
    setDate("");
    setSelctedSlno("");
    setSelectedCustCode("");
    setFilterTextRows("");
    setFilterTextToday("");
    setFilterTextPostponedToday("");
    setOpenTable("current");
  };

  const handleLocation = (slno, prod, mac) => {
    setMacSlnoLoc(slno);
    const payload = {
      json_type: "live time",
      prod_code: prod,
      mac_code: mac,
    };

    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/Get__Live__Timestamp`,
        JSON.stringify(payload),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        const data = JSON.parse(response.data);
        if (data.json_status === "1") {
          const lat = parseFloat(data.lat);
          const lng = parseFloat(data.lng);

          setLocationData({
            live: data.live || 0,
            lat: lat,
            lng: lng,
          });

          // Fetch exact place name using the helper function
          getPlaceFromLatLng(lat, lng);
        } else {
          console.error("Failed to fetch valid location data");
        }
      })
      .catch((error) => {
        console.error("Error fetching location:", error);
      });

    setOpenDrawerLocation(true); // Open the drawer after making the API call
  };
  const getPlaceFromLatLng = async (lat, lng) => {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`;

    try {
      const response = await axios.get(url);
      const placeName = response.data.display_name; // The exact place name from Nominatim
      const district =
        response.data.address.state_district || "Unknown District";
      const state = response.data.address.state || "Unknown State";

      console.log("Place details:", { placeName, district, state });

      // Set exact place name, district, and state in state
      setLocationDetails({
        placeName: placeName,
        district: district,
        state: state,
      });
    } catch (error) {
      console.error("Error fetching place data:", error);
    }
  };

  const handleCloseDrawerLocation = () => {
    setOpenDrawerLocation(false); // Close the drawer
    setMacSlnoLoc("");
    setLocationData({
      live: 0,
      lat: 0,
      lng: 0,
    });
    setLocationDetails({
      district: "",
      state: "",
      placeName: "", // Adding placeName field instead of region
    });
  };

  const handleViewSerialNumbers = () => {
    setOpenModalDialog(true);
    const requestParam = {
      json_type: "get machine list",
      cust_code: selectedCustCode,
      prod: productCode,
    };
    console.log(requestParam);

    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${selectedProductCode}_maintenance_update`,
        JSON.stringify(requestParam),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        const parsedData = JSON.parse(response.data);
        if (parsedData.json_status === "1") {
          let rowsData = parsedData.data.map((item) => ({
            mac_type: item.type,
            mac_ser: item.mac_sl,
            mac: item.mac,
            prod: item.prod,
            ser_no: item.ser_no,
            ser_sts: item.ser_sts,
            due_sts: item.due_sts,
          }));
          setSerialNumber(rowsData);
        } else {
          setSerialNumber([]);
        }
      });
  };

  const handleCloseModalDialog = () => {
    setOpenModalDialog(false);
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

  const handleSubmitEnquiry = () => {
    // Validation checks based on the selectedOption

    if (selectedOption === "postponed") {
      // Allow only if the date is not empty or null
      if (!date) {
        setErrorStatus("error");
        setErrorMsg("Date cannot be empty for Customer Delay.");
        setOpenErr(true);
        return; // Stop the function execution
      }
      // Ensure the date is not today or a past date
      if (dayjs(date).isBefore(dayjs().add(1, "day"), "day")) {
        setErrorStatus("error");
        setErrorMsg("Please select a date after today for Customer Delay.");
        setOpenErr(true);
        return; // Stop execution if the date is invalid
      }
    }

    if (
      selectedOption === "serviceScheduled" ||
      selectedOption === "servicePostponed"
    ) {
      // Allow only if both date and serviceCallNo are not empty or null
      if (!date || !serviceCallNo) {
        setErrorStatus("error");
        setErrorMsg(
          "Date and Service Call Number cannot be empty for Service Scheduled or Service Postponed."
        );
        setOpenErr(true);
        return; // Stop the function execution
      }
    }

    if (
      (selectedOption === "servicePostponed" ||
        selectedOption === "serviceScheduled") &&
      serviceCallNo.length !== 14
    ) {
      setErrorStatus("error");
      setErrorMsg("Service Call Number should be in 14 digits");
      setOpenErr(true);
      return; // Stop the function execution
    }

    // Proceed with the payload creation and submission if validation passes
    const payload = {
      json_type: "followup update",
      prod: selectProd,
      mac: mac,
      ser_no: selectSerno,
      opt:
        selectedOption === "noResponse"
          ? 0
          : selectedOption === "serviceScheduled"
          ? 1
          : selectedOption === "postponed"
          ? 2
          : selectedOption === "serviceDone"
          ? 3
          : selectedOption === "serviceSkipped"
          ? 4
          : selectedOption === "servicePostponed"
          ? 5
          : selectedOption === "engineService"
          ? 4
          : "",
      call_no: serviceCallNo,
      rmk: remarks,
      part:
        selectedEnquiryOption === "Yes"
          ? 0
          : selectedEnquiryOption === "No"
          ? 1
          : selectedEnquiryOption === "NA"
          ? 2
          : "",
      q_no: quotation,
      date: dayjs(date).format("YYYY-MM-DD"),
      part_rmk: remarksEnquiry,
      upd_by: sessionStorage.getItem("uname"),
      user_id: userId,
      amt: amountFollow === "" ? 0 : amountFollow,
      ser_sts: serviceSts,
    };

    console.log(payload);
    setLoadingSubmit(true);
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${selectedProductCode}_maintenance_update`,
        JSON.stringify(payload),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        let jsonData = JSON.parse(response.data);

        if (jsonData.json_status === "1") {
          // Handle successful update
          setTimeout(() => {
            setLoadingSubmit(false);
            setErrorStatus("success");
            setErrorMsg("Updated Successfully");
            setOpenErr(true);
            handleDrawerClose();
            handleDeleteRows(
              selectProd,
              mac,
              selectedOption,
              dayjs(date).format("YYYY-MM-DD"),
              selectSerno
            );

            // Close the Snackbar after 2 seconds
            setTimeout(() => {
              setOpenErr(false);
            }, 2000);
          }, 2000);
        } else {
          // Handle error from API response
          setTimeout(() => {
            setLoadingSubmit(false);
            setErrorStatus("error");
            setErrorMsg(jsonData.error_msg);
            setOpenErr(true);

            // Close the Snackbar after 4 seconds
            setTimeout(() => {
              setOpenErr(false);
            }, 4000);
          }, 4000);
        }
      })
      .catch((error) => {
        console.error("Error occurred:", error);
        setLoadingSubmit(false); // Ensure loading is stopped on error
        setErrorStatus("error");
        setErrorMsg(error);
        setOpenErr(true);

        // Close the Snackbar after 4 seconds
        setTimeout(() => {
          setOpenErr(false);
        }, 4000);
      });
  };

  const handleCloseErr = () => {
    setOpenErr(false);
  };

  // Adjust handleDeleteRows as necessary
  const handleDeleteRows = (
    selectProd,
    mac,
    selectedOption,
    date,
    selectSerno
  ) => {
    const currentDate = dayjs().format("YYYY-MM-DD");

    const shouldDelete =
      selectedOption === "noResponse" ||
      (selectedOption === "postponed" && date === currentDate);

    const updateRows = (rows) => {
      return rows.map((row) => {
        if (
          row.prod === selectProd &&
          row.mac === mac &&
          row.ser_no === selectSerno
        ) {
          return {
            ...row,
            opt: getOptionValue(selectedOption),
          };
        }
        return row;
      });
    };

    if (shouldDelete) {
      const updatedRows = updateRows(rows);

      // Sort rows to move those with row.opt !== "" to the end
      const sortedRows = [
        ...updatedRows.filter((row) => row.opt === ""),
        ...updatedRows.filter((row) => row.opt !== ""),
      ];

      setRows(sortedRows);
      calculateNotificationCounts(sortedRows);
      filterDataToday(selectedHours, sortedRows);

      console.log("Sorted Rows:", sortedRows);
    } else {
      const updatedRowsDelete = rows.filter((row) => {
        return !(
          row.prod === selectProd &&
          row.mac === mac &&
          row.ser_no === selectSerno
        );
      });

      setRows(updatedRowsDelete);
      calculateNotificationCounts(updatedRowsDelete);
      filterDataToday(selectedHours, updatedRowsDelete);
      console.log("Filtered Rows (if condition fails):", updatedRowsDelete);
    }
  };

  const getOptionValue = (selectedOption) => {
    switch (selectedOption) {
      case "noResponse":
        return "0";
      case "serviceSchedule":
        return "1";
      case "postponed":
        return "2";
      case "serviceDone":
        return "3";
      case "serviceSkipped":
        return "4";
      case "servicePostponed":
        return "5";
      case "engineService":
        return "6";
      default:
        return "";
    }
  };

  const handleWhatsAppClick = (mobile, currentHmr, currentMaintenanceData) => {
    // Create the message items
    const items = [
      "Greetings of the day!😊\n\nYour machine is due for service.",
      `Mac Slno: ${selectedSlno}`,
      `Mac Run Hrs: ${currentHmr[0] ? currentHmr[0].hmr : "N/A"}`,
      `Due Hrs: ${currentHmr[0] ? currentHmr[0].due : "N/A"}`,
      // Add a blank line for spacing
      "Parts:", // Heading
    ];
    // Add maintenance data
    currentMaintenanceData.forEach((item, index) => {
      items.push(`${index + 1}.Description: ${item.desc}`);
    });

    // Add the website and app info
    items.push(
      "\nDetailed Information visit our sites:\n" +
        "Website: https://bit.ly/ssicloud\n" +
        "Mobile App: https://bit.ly/smatrack_v2\n\n" +
        "SCHWING STETTER"
    );

    // Format the message with line breaks
    const defaultMessage = items.join("\n"); // Use '\n' for line breaks

    // Encode the message
    const encodedMessage = encodeURIComponent(defaultMessage);

    // Create the WhatsApp link
    const whatsappLink = `https://web.whatsapp.com/send?phone=${mobile}&text=${encodedMessage}`;

    window.open(whatsappLink, "_blank");
  };

  const filteredDataPage =
    filterTodayTable &&
    filterTodayTable.filter((item) => {
      const serialMatch = item.m_sl
        ? item.m_sl.toString().includes(filterTextRows)
        : false;
      const nameMatch = item.c_name
        .toLowerCase()
        .includes(filterTextRows.toLowerCase());
      const state = item.state
        .toLowerCase()
        .includes(filterTextRows.toLowerCase());
      const branch = item.branch
        .toLowerCase()
        .includes(filterTextRows.toLowerCase());
      return serialMatch || nameMatch || state || branch;
    });

  const paginatedRows =
    filteredDataPage &&
    filteredDataPage.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage
    );

  console.log(filterTodayTable);

  useEffect(() => {
    if (value === 0) {
      // Reset state variables for value === 0
      setRows([]); // Clear the rows
      setFilterTodayTables([]); // Clear any filtered tables
      setSelectedHours("Due"); // Set selected hours to "Due"
      setNotificationCounts({}); // Reset notification counts

      // Check if selectedProductCode is valid before fetching details
      if (selectedProductCode) {
        fetchDetails(selectedProductCode); // Fetch details with the current product code
      } else {
        console.warn("No product code selected. Unable to fetch details.");
      }
    }
  }, [value, selectedProductCode]); // Include selectedProductCode in the dependency array

  const handleFileChange = (event) => {
    console.log("File input changed", event);
    setLoadingExcel(true);

    const files = event.target.files;
    if (files.length === 0) {
      alert("No file selected.");
      return;
    }

    const selectedFile = files[0];
    setTypeError(null);

    const reader = new FileReader();

    reader.onerror = (error) => {
      console.error("Error reading file:", error);
      setLoadingExcel(false);
    };

    reader.onloadstart = () => {
      setLoadingExcel(true); // Start loading
    };
    reader.onload = (e) => {
      const fileData = e.target.result;
      const workbook = XLSX.read(fileData, { type: "binary" });
      const worksheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[worksheetName];

      if (!worksheet) {
        console.error("Worksheet is undefined");
        return;
      }

      const data = XLSX.utils.sheet_to_json(worksheet, { raw: true });
      console.log("Parsed Data:", data);

      const comparedCallNumbers = comparedetails.map((item) => item.call);
      const ComparedSerialNumbers = comparedetails.map(({ m_type, m_sl }) => ({
        m_type,
        m_sl,
      }));

      setComparedSerialNumbers(ComparedSerialNumbers);
      console.log(ComparedSerialNumbers);

      // Using a Set to track unique call numbers
      const uniqueCallNumbers = new Set();
      const filteredData = data.reduce((acc, row) => {
        const callNo = row["Call No"]?.toUpperCase();
        const statusParts = row["Call Status"]?.split("-") || [];
        const isClosed =
          statusParts[0]?.trim().toLowerCase() === "closed" ||
          statusParts[0]?.trim().toLowerCase() === "complete";

        if (
          isClosed &&
          comparedCallNumbers.includes(callNo) &&
          !uniqueCallNumbers.has(callNo)
        ) {
          const matchedDetail = comparedetails.find(
            (item) => item.call === callNo
          );

          if (matchedDetail) {
            // Add the call number to the Set to ensure uniqueness
            uniqueCallNumbers.add(callNo);
            acc.push({
              ...row,
              mac_sl: matchedDetail.m_sl,
              mac_type: matchedDetail.m_type,
              prod: matchedDetail.prod,
              mac: matchedDetail.mac,
              ser_no: matchedDetail.ser_no,
            });
          }
        }
        return acc;
      }, []);

      console.log(filteredData);
      setLoadingExcel(false); // Stop loading when done

      setFilteredDataExcel(filteredData);
      setShowTableScheduleToday(true);
    };

    reader.readAsBinaryString(selectedFile);
  };

  // Set up state for the checkbox
  const [checkedItems, setCheckedItems] = useState({});

  // Initialize the checked state based on your condition

  useEffect(() => {
    const initialChecked = {};

    filteredDataExcel.forEach((item, index) => {
      if (item && item.mac_type && item.mac_sl && item["Machine No"]) {
        const prod = productCode; // Assuming product code is stored in 'prod'

        console.log(`Processing item at index ${index}:`, item);
        console.log(`Product Code: ${prod}`);

        // Process based on product code condition
        if (prod === "P002") {
          // Extract the first 4 and last 4 digits from mac_type-mac_sl
          const macIdentifier = `${item.mac_type.replace(
            /\s+/g,
            ""
          )}-${item.mac_sl.replace(/\s+/g, "")}`;
          console.log(
            `Combined mac_type and mac_sl (without spaces): ${macIdentifier}`
          );

          const macIdentifierParts = macIdentifier.match(/^(.{4}).*-(.{4})$/);
          const formattedMacIdentifier = macIdentifierParts
            ? `${macIdentifierParts[1]}-${macIdentifierParts[2]}`
            : "";

          console.log(
            `Formatted Mac Identifier (first 4 and last 4): ${formattedMacIdentifier}`
          );

          // Extract the first 4 and last 4 digits from Machine No
          const machineNo = item["Machine No"].replace(/\s+/g, "");
          console.log(`Machine No (without spaces): ${machineNo}`);

          const machineNoParts = machineNo.match(/^(.{4}).*-(.{4})$/);
          const formattedMachineNo = machineNoParts
            ? `${machineNoParts[1]}-${machineNoParts[2]}`
            : "";

          console.log(
            `Formatted Machine No (first 4 and last 4): ${formattedMachineNo}`
          );

          // Check if formatted identifiers match
          initialChecked[index] = formattedMacIdentifier === formattedMachineNo;
          console.log(
            `Checkbox state for index ${index}: ${initialChecked[index]}`
          );
        } else {
          // For other product codes, use the original matching logic
          const macIdentifier = `${item.mac_type.replace(
            /\s+/g,
            ""
          )}-${item.mac_sl.replace(/\s+/g, "")}`;
          const machineNo = item["Machine No"].replace(/\s+/g, "");

          initialChecked[index] = macIdentifier === machineNo;
          console.log(
            `Checkbox state for index ${index} with other product code: ${initialChecked[index]}`
          );
        }
      } else {
        initialChecked[index] = false; // Default to unchecked if the item is invalid
        console.log(
          `Item at index ${index} is invalid or missing required fields.`
        );
      }
    });

    console.log("Final checked items state:", initialChecked);
    setCheckedItems(initialChecked);
  }, [filteredDataExcel]);

  const handleCheckboxChange = (index) => {
    // Toggle the checked state for the specific item
    setCheckedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleSubmitExcelData = () => {
    console.log("Starting handleSubmitExcelData...");

    const dateFormat = "MM/DD/YYYY"; // Adjust this format to match your actual data format
    const dataToSubmit = {
      json_type: "service done",
      upd_by: sessionStorage.getItem("uname"),
      user_id: userId,
      data: filteredDataExcel
        .filter((item, index) => checkedItems[index]) // Only include checked items
        .map((item) => {
          // Log each item's details for debugging
          console.log("Processing item:", item);

          // Log Invoice No and Invoice Date specifically
          console.log("Invoice No:", item["Invoice No"]);
          console.log("Invoice Date (original):", item["Invoice Date"]);

          // Parse and log formatted dates for testing
          const invDateFormatted = item["Invoice Date"]
            ? dayjs(item["Invoice Date"], dateFormat).isValid()
              ? dayjs(item["Invoice Date"], dateFormat).format("YYYY-MM-DD")
              : ""
            : "";

          console.log("Formatted Invoice Date:", invDateFormatted);

          return {
            prod: item.prod, // Stored in SetExcelFilterData
            mac: item.mac,
            ser_no: item.ser_no,
            call_no: item["Call No"],
            amt: item["Invoice Amount"]
              ? item["Invoice Amount"].toString()
              : "0",
            date: dayjs(item["Call Complete Date"], dateFormat).isValid()
              ? dayjs(item["Call Complete Date"], dateFormat).format(
                  "YYYY-MM-DD"
                )
              : "",
            crt_on: dayjs(item["Created On Date"], dateFormat).isValid()
              ? dayjs(item["Created On Date"], dateFormat).format("YYYY-MM-DD")
              : "",
            e_no: item["Employee Id"],
            e_name: item["Employee Name"],
            inv_no: item["Invoice No"] ? item["Invoice No"] : "", // Default to empty string if not present
            inv_date: invDateFormatted, // Use formatted Invoice Date
            hmr1: item["HMR"] ? item["HMR"] : "",
            hmr2: item["HMR2"] ? item["HMR2"] : "",
          };
        }),
    };

    // Log the entire data object as a formatted JSON string with indentation
    console.log("Data to Submit:", JSON.stringify(dataToSubmit, null, 2));

    // Log the character length of the JSON string
    console.log(
      "Length of Data to Submit:",
      JSON.stringify(dataToSubmit).length
    );

    // Optional: Log only the first 100 characters if the data is too large to display fully
    console.log(
      "First 100 characters of JSON:",
      JSON.stringify(dataToSubmit).slice(0, 100) + "..."
    );

    setLoadingSubmitExcel(true);

    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${selectedProductCode}_maintenance_update`,
        JSON.stringify(dataToSubmit),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        let jsonData = JSON.parse(response.data);

        if (jsonData.json_status === "1") {
          setTimeout(() => {
            setLoadingSubmitExcel(false);
            setErrorStatus("success");
            setOpenErr(true);
            setErrorMsg(jsonData.error_msg);
            setShowTableScheduleToday(false);
            fetchSchduleDetails(
              dayjs().format("YYYY-MM-DD"),
              selectedProductCode
            );
          }, 2000);
        } else {
          setTimeout(() => {
            setLoadingSubmitExcel(false);
            setErrorStatus("error");
            setOpenErr(true);
            setErrorMsg(jsonData.error_msg);
          }, 4000);
        }
      })
      .catch((error) => {
        console.error("Error occurred:", error);
        setLoadingSubmitExcel(false); // Ensure loading is stopped on error
      });
  };

  const handleCalenderOpen = () => {
    setOpenHistoryModal(true);
  };

  const handleCloseHistoryModal = () => {
    setOpenHistoryModal(false);
  };

  var dateCal = new Date();
  var thisMonth = "" + dateCal.getMonth();
  var thisDate = "" + dateCal.getDate();
  var thisDay = "" + dateCal.getDay();
  var thisYear = "" + dateCal.getFullYear();
  const selectFrom = (date) => {
    setFromDate(dayjs(date)); // Ensure it's a Day.js object
  };

  const selectTo = (date) => {
    setToDate(dayjs(date)); // Ensure it's a Day.js object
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
    const today = dayjs(); // Get today's date
    setFromDate(today); // Set fromDate to today's date
    setToDate(today); // Set toDate to today's date
    setToggled(true);
    setEnableCalender(true);
  };

  useEffect(() => {
    const selectDates = () => {
      if (selected === "CurrentWeek") {
        setFromDate(dayjs().startOf("week")); // Start of the week (Sunday)
        setToDate(dayjs().endOf("week")); // End of the week (Saturday)
      } else if (selected === "LastWeek") {
        setFromDate(dayjs().subtract(1, "week").startOf("week"));
        setToDate(dayjs().subtract(1, "week").endOf("week"));
      } else if (selected === "LastSeven") {
        setFromDate(dayjs().subtract(6, "day"));
        setToDate(dayjs().endOf("day"));
      } else if (selected === "CurrentMonth") {
        setFromDate(dayjs().startOf("month"));
        setToDate(dayjs().endOf("month"));
      } else if (selected === "PreviousMonth") {
        setFromDate(dayjs().subtract(1, "month").startOf("month"));
        setToDate(dayjs().subtract(1, "month").endOf("month"));
      } else if (selected === "CurrentYear") {
        setFromDate(dayjs().startOf("year"));
        setToDate(dayjs().endOf("year"));
      } else if (selected === "PreviousYear") {
        setFromDate(dayjs().subtract(1, "year").startOf("year"));
        setToDate(dayjs().subtract(1, "year").endOf("year"));
      } else if (selected === "Custom") {
        const today = dayjs(); // Get today's date
        setFromDate(today); // Set fromDate to today's date
        setToDate(today); // Set toDate to today's date
      }
    };

    selectDates();
  }, [selected]);

  const handleShowHistoryTable = (from, to, productCode) => {
    setHistoryTabDet([]);
    setErrorStatus(null);
    setOpenErr(false);
    setErrorMsg(null);
    // Check if both dates are selected
    if (!from || !to) {
      alert("Select From and To Date!");
      return;
    }

    // Prepare request parameters
    const requestParam = {
      json_type: "get update log",
      user_id: userId,
      login_type: who,
      prod: productCode,
      fr_date: dayjs(from).format("YYYY-MM-DD"),
      ed_date: dayjs(to).format("YYYY-MM-DD"),
    };
    console.log("Request Params:", requestParam);

    setLoadingExcel(true);

    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_maintenance`,
        JSON.stringify(requestParam),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        try {
          const JsonData = JSON.parse(response.data);
          console.log("Response Data:", JsonData);

          if (JsonData.json_sts === "1") {
            // Map the data to the desired structure
            const details = JsonData.data.map((item) => ({
              prod: item.prod,
              mac: item.mac,
              c_code: item.c_code,
              dealer: item.dealer,
              m_type: item.m_type,
              m_sl: item.m_sl,
              c_name: item.c_name,
              state: item.state,
              region: item.region,
              loc: item.loc,
              branch: item.branch,
              due: item.due,
              hmr: item.hmr,
              ser_no: item.ser_no,
              opt: item.opt,
              date: item.date,
              call: item.call,
              rmk: item.rmk,
              part: item.part,
              q_no: item.q_no,
              p_rmk: item.p_rmk,
              u_on: item.u_on,
              u_by: item.u_by,
              u_emp: item.u_emp,
            }));
            setOpenHistoryModal(false);
            setErrorStatus("success");
            setOpenErr(true);
            setTimeout(() => {
              setHistoryTabDet(details);
              setLoadingExcel(false);
            }, 1000);
          } else {
            // Handle the case where json_sts is not "1"
            setErrorStatus("error");
            setErrorMsg(JsonData.error_msg || "An unknown error occurred.");
            setOpenErr(true);
            setLoadingExcel(false);
          }
        } catch (error) {
          console.error("Error parsing JSON data:", error);
          setErrorStatus("error");
          setErrorMsg("Failed to parse response data.");
          setOpenErr(true);
          setLoadingExcel(false);
        }
      })
      .catch((error) => {
        // Handle error from the API request
        console.error("API Request Error:", error);
        setErrorStatus("error");
        setErrorMsg("An error occurred while fetching data.");
        setOpenErr(true);
        setLoadingExcel(false);
      });
  };

  useEffect(() => {
    if (value === 3) {
      setErrorStatus(null);
      setOpenErr(false);
      setErrorMsg(null);
      const today = dayjs();
      setFromDate(today);
      setToDate(today);
      setSelected("Custom");
      // Call the function to show the history table with today's date
      handleShowHistoryTable(today, today, selectedProductCode);
    }
  }, [value, selectedProductCode]); // Include selectedProductCode in the dependency array

  const handleClearHistory = () => {
    setFromDate(null);
    setToDate(null);
    setSelected("Custom");
  };

  // Handle Excel Download
  const handleExcelDownload = () => {
    if (!historyTabDet || historyTabDet.length === 0) {
      console.warn("No data available for download.");
      return;
    }

    // Map your data to new headers
    const mappedData = historyTabDet.map((item) => ({
      "Machine Type": item.m_type,
      "Machine SerialNo": item.m_sl,
      "Customer Name": item.c_name,
      State: item.state,
      Region: item.region,
      Branch: item.branch,
      Address: item.loc,
      Due: item.due,
      HMR: item.hmr,
      Status: (() => {
        switch (item.opt) {
          case "0":
            return "No Response";
          case "1":
            return "Service Scheduled";
          case "2":
            return "Customer Delayed";
          case "3":
            return "Service Done";
          case "5":
            return "Service Postponed";
          case "4":
            return item.due === "50" ? "1st Service" : "Service Skipped";
          default:
            return "";
        }
      })(),
      Date: item.date,
      Call: item.call,
      Remarks: item.rmk,
      "Quotation No": item.q_no,
      "Part Description": item.p_rmk,
      "Updated On": dayjs(item.u_on).format("DD-MM-YYYY"),
      "Updated Employee": item.u_by,
      "Updated Employee Code": item.u_emp,
    }));

    // Convert mapped data to a worksheet
    const worksheet = XLSX.utils.json_to_sheet(mappedData);
    // Create a new workbook and append the worksheet
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "History Data");
    // Trigger the download of the Excel file
    XLSX.writeFile(workbook, "HistoryData.xlsx");
  };

  const filteredDataHistory = historyTabDet.filter(
    (item) =>
      item.m_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.m_sl.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.c_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.branch.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.due.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.u_by.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.u_emp.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.u_on.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const productDropDownList =
    JSON.parse(localStorage.getItem("combinedListData")) || [];

  const handleProductChange = (event) => {
    const productCode = event.target.value;
    setSelectedProductCode(productCode);

    if (value === 0) {
      setRows([]);
      setFilterTodayTables([]);
      setSelectedHours("Due");
      setNotificationCounts({});
      fetchDetails(productCode);
    } else if (value === 1) {
      setNotificationCountsSchedule({
        Backlogs: 0,
        Today: 0,
        // Initialize counts for future dates here, assuming futureDates is defined
        ...futureDates.reduce((acc, futureDate) => {
          acc[dayjs(futureDate).format("YYYY-MM-DD")] = 0; // Initialize to 0
          return acc;
        }, {}),
        More: 0,
      });
      setRowsSchedule([]);
      fetchSchduleDetails(dayjs().format("YYYY-MM-DD"), productCode);
      setFilterTextToday("");
      setPageScheduleToday(0);
    } else if (value === 2) {
      setNotificationCountsPostponed({
        Backlogs: 0,
        Today: 0,
        // Initialize counts for future dates here, assuming futureDates is defined
        ...futureDates.reduce((acc, futureDate) => {
          acc[dayjs(futureDate).format("YYYY-MM-DD")] = 0; // Initialize to 0
          return acc;
        }, {}),
        More: 0,
      });
      setRowsPostponed([]);
      fetchPostponedDetails(dayjs().format("YYYY-MM-DD"), productCode);
      setFilterTextPostponedToday("");
      setPagePostponedToday(0);
    } else if (value === 3) {
      setErrorStatus(null);
      setOpenErr(false);
      setErrorMsg(null);
      handleShowHistoryTable(fromDate, toDate, productCode);
    }
  };

  const handleChangePageHistory = (event, newPage) => {
    setHistorypage(newPage);
  };
  const handleChangeRowsPerPageHistory = (event) => {
    setRowsPerPageHistory(parseInt(event.target.value, 10));
    setHistorypage(0); // Reset to first page
  };

  const handleTodayDownloadExcel = () => {
    const sheetData = rows.map((row) => ({
      "Machine Type": row.m_type,
      "Machine Serial": row.m_sl,
      "Customer Name": row.c_name,
      State: row.state,
      Branch: row.branch,
      HMR: row.hmr,
      Due: row.due,
      "Due In": row.due_in,
      Status: (() => {
        switch (row.opt) {
          case "0":
            return "No Response";
          case "1":
            return "Service Scheduled";
          case "2":
            return "Customer Delayed";
          case "3":
            return "Service Done";
          case "5":
            return "Service Postponed";
          case "4":
            return row.due === "50" ? "1st Service" : "Service Skipped";
          default:
            return "";
        }
      })(),
    }));

    // Sort the sheetData in descending order based on a column (e.g., 'Due')
    sheetData.sort((a, b) => a["Due In"] - b["Due In"]);

    // Create a new workbook and worksheet
    const worksheet = XLSX.utils.json_to_sheet(sheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Table Data");

    // Generate Excel file and trigger download
    XLSX.writeFile(workbook, "Today Followup Details.xlsx");
  };

  const TOKEN_KEY = "idToken";
  const TOKEN_TIMESTAMP_KEY = "tokenTimestamp";
  const TOKEN_VALIDITY_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

  useEffect(() => {
    let timerInterval;
    if (showModal) {
      timerInterval = setInterval(() => {
        setElapsedTime((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      setElapsedTime(0); // Reset elapsed time when modal is closed
    }
    return () => clearInterval(timerInterval);
  }, [showModal]);

  // Function to fetch a new token from the API
  const fetchToken = async () => {
    const payload = {
      json_type: "get_actions",
      id: "1",
    };

    try {
      const response = await axios.post(
        "https://erp-api.schwingcloud.com/Service1.svc/ERP_solution",
        JSON.stringify(payload),
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      );

      const parsedResponse = JSON.parse(response.data);
      const tokenData = JSON.parse(parsedResponse.token);

      if (tokenData.idToken) {
        const currentTime = Date.now();
        localStorage.setItem(TOKEN_KEY, tokenData.idToken);
        localStorage.setItem(TOKEN_TIMESTAMP_KEY, currentTime.toString());
        console.log("Token stored successfully:", tokenData.idToken);
        return tokenData.idToken;
      } else {
        console.error("idToken not found in response");
        return null;
      }
    } catch (error) {
      console.error("Error during token retrieval:", error);
      return null;
    }
  };
  // Function to get a valid token
  const getToken = async () => {
    const storedToken = localStorage.getItem(TOKEN_KEY);
    const tokenTimestamp = localStorage.getItem(TOKEN_TIMESTAMP_KEY);
    const currentTime = Date.now();

    if (storedToken && tokenTimestamp) {
      const tokenAge = currentTime - parseInt(tokenTimestamp, 10);
      if (tokenAge < TOKEN_VALIDITY_DURATION) {
        // Token is still valid
        return storedToken;
      }
    }

    // Token is missing or expired, fetch a new one
    return await fetchToken();
  };

  // Function to initiate a call using the token
  const handleInitiateCallToken = async (name) => {
    setCustomerNameCall(name);
    setCallStatus("initiating"); // Set call initiating status
    setShowModal(true); // Show modal immediately

    const idToken = await getToken();
    if (!idToken) {
      setCallStatus("error");
      setErrorMessage("Unable to retrieve a valid token.");
      return;
    }

    const payload = {
      json_type: "get_actions",
      token: idToken,
      id: "2",
    };

    try {
      const response = await axios.post(
        "https://erp-api.schwingcloud.com/Service1.svc/ERP_solution",
        JSON.stringify(payload),
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      );

      console.log("Call initiated successfully:", response.data);

      const parsedData = JSON.parse(response.data).response;
      const jsonResponse = JSON.parse(parsedData);

      if (jsonResponse.status === 1) {
        const { callid, ReqId } = jsonResponse.message;
        setRequestId(ReqId);
        setCallId(callid);
        setCallStatus("success"); // Call successful, show UI
      } else {
        setCallStatus("error");
        setErrorMessage(
          jsonResponse.message.Response || "Unknown error occurred."
        );
      }
    } catch (error) {
      setCallStatus("error");
      setErrorMessage(
        "Error during API call: " + (error.message || "Unknown error")
      );
    }
  };
  // Function to handle closing the modal and ending the call
  const handleCloseModalToken = async () => {
    const idToken = await getToken(); // Ensure you have a valid token

    if (!idToken) {
      console.error("Unable to retrieve a valid token.");
      return;
    }

    const payload = {
      json_type: "get_actions",
      token: idToken,
      call_id: callId,
      mob_no: "9655306751",
      id: "3", // end call
      c_part_no: "6379349489",
    };

    console.log(payload);

    try {
      const response = await axios.post(
        "https://erp-api.schwingcloud.com/Service1.svc/ERP_solution",
        JSON.stringify(payload),
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      );

      console.log("Response:", response.data);
      setShowModal(false);
      setSelectedContact("");
      setInputValue("");
      setCustomerNameCall("");
    } catch (error) {
      console.error("Error:", error);
    }
  };

  // Function to handle selecting a contact during a conference call
  const handleSelectContact = async (event, newValue) => {
    let newValueString = "";

    if (newValue && typeof newValue === "object") {
      newValueString = newValue.number; // Set to number if an option is selected
      setInputValue(newValue.name); // Update inputValue with the selected name
    } else if (typeof newValue === "string") {
      // If no match is found and the user typed a value
      newValueString = newValue; // Set to the typed string value (number)
      setInputValue(newValue); // Update inputValue with the typed value
    }

    if (newValueString) {
      setSelectedContact(newValueString);

      const idToken = await getToken(); // Ensure you have a valid token

      if (!idToken) {
        console.error("Unable to retrieve a valid token.");
        return;
      }

      const payload = {
        json_type: "get_actions",
        token: idToken,
        call_id: String(callId), // Ensure callId is passed as a string
        mob_no: "9655306751",
        id: "4",
        c_part_no: newValueString, // Use the string value here
      };

      console.log(payload);

      try {
        const response = await axios.post(
          "https://erp-api.schwingcloud.com/Service1.svc/ERP_solution",
          JSON.stringify(payload),
          {
            headers: {
              "Content-Type": "application/text",
            },
          }
        );

        console.log("Response:", response.data);
      } catch (error) {
        console.error("Error:", error);
      }
    }
  };

  // Function to handle the conference call icon click
  const handleConferenceCallClick = () => {
    setShowAutocomplete(true); // Show the Autocomplete dropdown when ConferenceCallIcon is clicked
  };

  const formatElapsedTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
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

  useEffect(() => {
    if (item && who === "OEM") {
      dispatch(
        setDefaultData({
          productCode: item.prodcode.toUpperCase(),
          assignedCode: item.assignedCode,
          make: make,
          updatedOn: item.upd_on,
          who: who,
          swap_cust: item.cust_code,
        })
      );
    }
  }, [item, who, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(resetAssignedCode());
    };
  }, [dispatch]);

  return (
    <React.Fragment>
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

      {loadingSubmitExcel && (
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
            text="Loading..."
            textColor="#000"
          />
        </div>
      )}

      {/* Modal component */}
      <Modal
        open={openHistoryModal}
        // onClose={handleCloseHistoryModal}
        aria-labelledby="modal-title"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 700,
            height: 500,
            bgcolor: "background.paper",
            borderRadius: `10px`,
            boxShadow: 24,
          }}
        >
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
                <Typography
                  id="modal-title"
                  align="center"
                  gutterBottom
                  sx={{
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    fontWeight: "normal",
                  }}
                >
                  Select Date Range for Data History
                </Typography>
              </Grid>
              <Grid item xs={1}>
                <Button
                  sx={{
                    borderRadius: "20px",
                    minWidth: "10px",
                    "&:hover": { backgroundColor: `${selectedTheme.hover}` },
                  }}
                  onClick={handleCloseHistoryModal}
                >
                  <CloseIcon style={{ color: `${selectedTheme.fontColor}` }} />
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
              <Grid item xs={6}>
                <FormControl fullWidth>
                  <Grid container spacing={1}>
                    {[
                      "CurrentWeek",
                      "LastWeek",
                      "LastSeven",
                      "CurrentMonth",
                      "PreviousMonth",
                      "Custom",
                    ].map((option) => (
                      <Grid item xs={12} key={option}>
                        <DateSelectBtn
                          fontcolor={
                            selected === option
                              ? selectedTheme.fontColor
                              : "#000"
                          }
                          bgcolor={
                            selected === option ? selectedTheme.main : "#4dffd8"
                          }
                          hover={selectedTheme.hover}
                          onClick={() => {
                            switch (option) {
                              case "CurrentWeek":
                                handleCurrentWeek();
                                break;
                              case "LastWeek":
                                handlePrevWeek();
                                break;
                              case "LastSeven":
                                handleLastSeven();
                                break;
                              case "CurrentMonth":
                                handleCurrentMonth();
                                break;
                              case "PreviousMonth":
                                handlePreviousMonth();
                                break;
                              case "Custom":
                                handleCustom();
                                break;
                              default:
                                break;
                            }
                          }}
                          fullWidth
                          sx={{
                            height: 48,
                            borderRadius: 2,
                            padding: 1.5,
                            transition:
                              "background-color 0.3s ease, transform 0.3s ease",
                            "&:hover": {
                              backgroundColor:
                                selected === option
                                  ? selectedTheme.hover
                                  : "#009c86",
                              transform: "scale(1.02)",
                            },
                          }}
                        >
                          {option.replace(/([A-Z])/g, " $1").trim()}
                        </DateSelectBtn>
                      </Grid>
                    ))}
                  </Grid>
                </FormControl>
              </Grid>
              <Grid item xs={6}>
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item xs={12}>
                    <Grid sx={{ fontSize: 20, color: "gray" }}>From Date:</Grid>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        value={fromDate || null}
                        onChange={(newValue) => setFromDate(newValue)}
                        format="DD/MM/YYYY"
                        fullWidth
                        disabled={selected !== "Custom"}
                        sx={{
                          "& .MuiInputBase-input": {
                            height: 48,
                            color: selected !== "Custom" ? "black" : "gray",
                            opacity: selected !== "Custom" ? 1 : 0.5,
                            padding: "10px",
                            borderRadius: 1,
                            backgroundColor: "#f9f9f9",
                            "-webkit-text-fill-color":
                              "rgba(0, 0, 0) !important",
                          },
                          "& .MuiOutlinedInput-root": {
                            "& fieldset": {
                              borderColor:
                                selected !== "Custom" ? "#ccc" : "#ccc",
                            },
                            "&:hover fieldset": {
                              borderColor:
                                selected !== "Custom" ? "#aaa" : "#aaa",
                            },
                          },
                        }}
                      />
                    </LocalizationProvider>
                  </Grid>
                  <Grid item xs={12} sx={{ mt: 1 }}>
                    <Grid sx={{ fontSize: 20, color: "gray" }}>To Date:</Grid>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        value={toDate || null}
                        onChange={(newValue) => setToDate(newValue)}
                        minDate={fromDate}
                        format="DD/MM/YYYY"
                        fullWidth
                        disabled={selected !== "Custom"}
                        sx={{
                          "& .MuiInputBase-input": {
                            height: 48,
                            color: selected !== "Custom" ? "black" : "gray",
                            opacity: selected !== "Custom" ? 1 : 0.5,
                            padding: "10px",
                            borderRadius: 1,
                            backgroundColor: "#f9f9f9",
                            "-webkit-text-fill-color":
                              "rgba(0, 0, 0) !important",
                          },
                          "& .MuiOutlinedInput-root": {
                            "& fieldset": {
                              borderColor:
                                selected !== "Custom" ? "#ccc" : "#ccc",
                            },
                            "&:hover fieldset": {
                              borderColor:
                                selected !== "Custom" ? "#aaa" : "#aaa",
                            },
                          },
                        }}
                      />
                    </LocalizationProvider>
                  </Grid>
                </Grid>
                <Grid
                  container
                  spacing={1}
                  sx={{
                    height: 80,
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    mt: 2,
                  }}
                >
                  <Grid item xs={6}>
                    <DateSelectBtn
                      fontcolor="#fff"
                      bgcolor="#dc3545"
                      hover="#c82333"
                      onClick={handleClearHistory}
                      sx={{
                        width: "80%",
                        height: 48,
                        borderRadius: 1,
                        transition:
                          "background-color 0.3s ease, transform 0.3s ease",
                        "&:hover": {
                          backgroundColor: "#c82333",
                          transform: "scale(1.02)",
                        },
                      }}
                    >
                      Clear
                    </DateSelectBtn>
                  </Grid>
                  <Grid item xs={6}>
                    <DateSelectBtn
                      onClick={() =>
                        handleShowHistoryTable(
                          fromDate,
                          toDate,
                          selectedProductCode
                        )
                      }
                      fontcolor="#fff"
                      bgcolor={selectedTheme.main}
                      hover="#218838"
                      sx={{
                        width: "80%",
                        height: 48,
                        borderRadius: 1,
                        transition:
                          "background-color 0.3s ease, transform 0.3s ease",
                        "&:hover": {
                          backgroundColor: "#218838",
                          transform: "scale(1.02)",
                        },
                      }}
                    >
                      View
                    </DateSelectBtn>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </Modal>

      <Grid
        container
        alignItems="center"
        spacing={2}
        sx={{ borderBottom: "1px solid #bfbfbf" }}
      >
        <Grid
          item
          xs={12}
          sx={{ display: "flex", alignItems: "center", height: 85 }}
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
                height: "4.5px",
                backgroundColor: selectedTheme.main,
                transition: "left 0.3s ease",
                borderRadius: 50,
              },
            }}
          >
            {[
              "Today",
              "Scheduled",
              "Customer Delayed",
              "History",
              "Maintenance Chart",
            ].map((label, index) => (
              <Tab
                key={label}
                icon={
                  index === 0 ? (
                    <Today />
                  ) : index === 1 ? (
                    <Icon icon="ant-design:schedule-outlined" />
                  ) : index === 2 ? (
                    <Icon
                      icon="mingcute:calendar-time-add-line"
                      width="1.2em"
                      height="1.2em"
                    />
                  ) : index === 3 ? (
                    <History />
                  ) : index === 4 ? (
                    <Icon
                      icon="pixelarticons:chart-add"
                      width="24"
                      height="24"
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
          <FormControl sx={{ minWidth: 200, ml: 2, mr: 2 }} variant="outlined">
            <Select
              sx={{
                height: 40,
                fontFamily: "Times New Roman",
                fontSize: "1.4rem",
              }}
              labelId="product-select-label"
              value={selectedProductCode}
              onChange={handleProductChange}
            >
              {productDropDownList
                .filter((product) => product.product !== "Add Product") // Filter out the "Add Product" option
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
      </Grid>

      {/* Content based on selected tab */}
      {value === 0 && (
        <>
          <Typography
            sx={{
              mt: 2,
              position: "relative",
              width: "100%",
              textAlign: "center",
              "::before": {
                content: '""',
                borderTop: `1px solid ${selectedTheme.main}`,
                position: "absolute",
                top: "60%",
                left: 50,
                width: {
                  xl: "11%",
                  lg: "0%",
                  md: "0%",
                  sm: "0%",
                  xs: " 0%",
                },
                transform: "translateY(-50%)",
              },
              "::after": {
                content: '""',
                borderTop: `1px solid ${selectedTheme.main}`,
                position: "absolute",
                top: "60%",
                right: 50,
                width: {
                  xl: "11%",
                  lg: "0%",
                  md: "0%",
                  sm: "0%",
                  xs: "0%",
                },
                transform: "translateY(-50%)",
              },
            }}
          >
            <Grid
              container
              spacing={2}
              justifyContent="center"
              alignItems="center"
            >
              {[
                "Backlogs",
                "-100 to -51",
                "-50 to -26",
                "Due",
                "26 to 50",
                "51 to 100",
              ].map((label, index) => (
                <Grid item xs={6} sm={4} md={4} lg={2} xl={1.4} key={index}>
                  <Button
                    variant="outlined"
                    onClick={() => {
                      setSelectedHours(label);
                      toggleTableToday(label);
                    }}
                    sx={{
                      backgroundColor: selectedHours === label ? "#C4DAD2" : "",
                      letterSpacing: 2,
                      borderRadius: 10,
                      color: selectedDate === label ? "#000" : "#000",
                      border: `1px solid ${selectedTheme?.main || "black"}`, // Fallback color
                      width: "100%",
                      "&:hover": {
                        backgroundColor:
                          selectedDate === label ? "#C4DAD2" : "#f0f0f0",
                      },
                    }}
                  >
                    <span
                      style={{
                        textTransform: "capitalize",
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                        fontWeight: "bold",
                      }}
                    >
                      {label}
                    </span>
                    {/* Notification Count */}
                    {notificationCounts[label] > 0 && (
                      <span
                        style={{
                          marginLeft: "8px",
                          backgroundColor: "#ff8080",
                          borderRadius: "50%",
                          color: "white",
                          padding: "2px 6px",
                          fontSize: "0.8rem",
                          fontWeight: "bold",
                        }}
                      >
                        {notificationCounts[label]}
                      </span>
                    )}
                  </Button>
                </Grid>
              ))}
            </Grid>

            {/* <Button
              variant="outlined"
              onClick={toggleTable}
              sx={{
                letterSpacing: 2,
                borderRadius: 10,
                color: "#000",
                mt: 5,
                border: `1px solid ${selectedTheme.main}`,
              }}
              endIcon={
                show ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />
              }
            >
              <span
                style={{
                  textTransform: "capitalize",
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                  fontWeight: "bold",
                }}
              >
                Due In
              </span>
              <span
                style={{
                  fontSize: "1.2rem",
                  fontFamily: "Times New Roman",
                  textTransform: "lowercase",
                }}
              >
                (-25 to 25)
              </span>
              <span
                style={{
                  fontSize: "0.8rem",
                  fontFamily: "Times New Roman",
                  textTransform: "lowercase",
                }}
              >
                hrs
              </span>
            </Button> */}
          </Typography>

          <Grid
            item
            xs={12}
            sm={12}
            md={12}
            lg={12}
            sx={{ mt: 2, display: "flex", justifyContent: "center" }} // Center the table
          >
            <Paper
              sx={{
                width: {
                  xl: "98%",
                  lg: "98%",
                  md: "90%",
                  sm: "90%",
                  xs: "98%",
                },
                overflow: "hidden",
              }}
            >
              <TableContainer
                sx={{
                  maxHeight: "500px", // Adjust height as needed
                  overflow: "auto", // Enables scrolling
                }}
              >
                <Table stickyHeader>
                  <TableHead>
                    <TableRow>
                      {tableColumns.map((item, index) => {
                        const isCustomerName = item.key === "cust_name";
                        return (
                          <TableCell
                            key={index}
                            sx={{
                              fontWeight: "bold",
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              backgroundColor: "#C4DAD2",
                              width: isCustomerName
                                ? "18%"
                                : `${(80 / (tableColumns.length - 1)).toFixed(
                                    2
                                  )}%`,
                              textAlign: "left",
                            }}
                          >
                            {item.label}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {loading ? (
                      <TableRow>
                        <TableCell
                          colSpan={tableColumns.length + 1}
                          align="center"
                        >
                          <Commet
                            color="#588d7a"
                            size="medium"
                            text="loading"
                            textColor="#191a19"
                          />
                        </TableCell>
                      </TableRow>
                    ) : paginatedRows.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={tableColumns.length + 1}
                          align="center"
                        >
                          <Typography variant="h6" color="red">
                            No data Available....
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ) : (
                      paginatedRows.map((row, index) => (
                        <TableRow key={index}>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                            }}
                          >
                            {row.m_type}
                          </TableCell>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                            }}
                          >
                            {row.m_sl}
                          </TableCell>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                            }}
                          >
                            {row.c_name}
                          </TableCell>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                            }}
                          >
                            {row.state}
                          </TableCell>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                            }}
                          >
                            {row.branch}
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                              paddingRight: 10,
                            }}
                          >
                            {row.hmr}
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                              paddingRight: 10,
                            }}
                          >
                            {row.due}
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                              paddingRight: 10,
                              color:
                                parseFloat(row.due_in) < 0 ? "red" : "inherit",
                            }}
                            className={
                              parseFloat(row.due_in) < 0 ? "blinking" : ""
                            }
                          >
                            {row.due_in}
                          </TableCell>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                            }}
                          >
                            {(() => {
                              switch (row.opt) {
                                case "0":
                                  return "No Response";
                                case "1":
                                  return "Service Scheduled";
                                case "2":
                                  return "Customer Delayed";
                                case "3":
                                  return "Service Done";
                                case "5":
                                  return "Service Postponed";
                                case "4":
                                  return row.due === "50"
                                    ? "1st Service"
                                    : "Service Skipped";
                                default:
                                  return "";
                              }
                            })()}
                          </TableCell>
                          <TableCell sx={{ padding: 0 }}>
                            <Box
                              display="flex"
                              justifyContent="center"
                              alignItems="center"
                            >
                              {/* Follow-up Icon */}
                              <IconButton
                                onClick={() => {
                                  handleDrawer(
                                    "Follow-Up",
                                    row.mac,
                                    row.c_code,
                                    row.prod,
                                    row.ser_no,
                                    row.ser_sts,
                                    row.opt,
                                    row.date,
                                    row.m_sl
                                  );
                                }}
                                sx={{ color: "#629d87" }} // Adjust margin as needed
                              >
                                <CallIcon />
                              </IconButton>

                              {/* Location Icon */}
                              <IconButton
                                sx={{ color: "#629d87" }} // Adjust margin as needed
                                onClick={() => {
                                  // Handle the location icon click
                                  handleLocation(row.m_sl, row.prod, row.mac); // Replace with your actual function
                                }}
                              >
                                <LocationOnIcon />
                              </IconButton>
                              {/* <IconButton
                                sx={{ color: "#629d87" }}
                                onClick={handleInitiateCallToken}
                              >
                                <WifiCalling3Icon />
                              </IconButton> */}
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Button
                  onClick={() => handleTodayDownloadExcel()}
                  variant="contained"
                  color="primary"
                  size="large"
                  startIcon={
                    <DownloadForOfflineIcon
                      sx={{ width: "1.2em", height: "1.2em" }}
                    />
                  }
                  sx={{
                    ml: 2,
                    textTransform: "none",
                    borderRadius: 2,
                    padding: "8px 16px",
                    backgroundColor: "#006852",
                    "&:hover": {
                      backgroundColor: "#115293",
                    },
                  }}
                >
                  Download
                </Button>

                <TablePagination
                  rowsPerPageOptions={[5, 10, 20]}
                  component="div"
                  count={filteredDataPage.length}
                  showFirstButton
                  showLastButton
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    padding: 2,
                  }} // Align pagination to the right
                />
              </div>
            </Paper>
          </Grid>
        </>
      )}
      {value === 1 && (
        <>
          {showTableScheudleToday === true ? (
            <Grid
              item
              xs={12}
              sm={12}
              md={12}
              lg={12}
              sx={{ mt: 2, display: "flex", justifyContent: "center", mx: 0 }}
            >
              <Paper sx={{ width: "95%" }}>
                <TableContainer>
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: "#C4DAD2",
                          }}
                        >
                          Service Call No.
                        </TableCell>{" "}
                        <TableCell
                          sx={{
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: "#C4DAD2",
                          }}
                        >
                          Actual Machine No
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: "#C4DAD2",
                          }}
                        >
                          {" "}
                          Machine No
                        </TableCell>
                        {/* <TableCell
                          sx={{
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: "#C4DAD2",
                          }}
                        >
                          Created Date
                        </TableCell> */}
                        {/* <TableCell
                          sx={{
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: "#C4DAD2",
                          }}
                        >
                          Employeee Name
                        </TableCell> */}
                        <TableCell
                          sx={{
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: "#C4DAD2",
                          }}
                        >
                          Invoice Number
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: "#C4DAD2",
                          }}
                        >
                          Invoice Date
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: "#C4DAD2",
                          }}
                        >
                          Invoice Amount
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: "#C4DAD2",
                          }}
                        >
                          Call Status
                        </TableCell>
                        {/* <TableCell
                          sx={{
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: "#C4DAD2",
                          }}
                        >
                          HMR
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: "#C4DAD2",
                          }}
                        >
                          HMR1
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: "#C4DAD2",
                          }}
                        >
                          CMR
                        </TableCell> */}
                        <TableCell
                          sx={{
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: "#C4DAD2",
                          }}
                        >
                          Call Complete Date
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                            backgroundColor: "#C4DAD2",
                          }}
                        >
                          Actions
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredDataExcel
                        .slice(
                          pageSubmit * rowsPerPagesubmit,
                          pageSubmit * rowsPerPagesubmit + rowsPerPagesubmit
                        )
                        .map((item, index) => (
                          <TableRow key={index}>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.2rem",
                              }}
                            >
                              {item["Call No"]}
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.2rem",
                              }}
                            >
                              {item.mac_type}-{item.mac_sl}
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.2rem",
                              }}
                            >
                              {item["Machine No"]}
                            </TableCell>
                            {/* <TableCell>{item["Created On Date"]}</TableCell>
                          <TableCell>
                            <span>{item["Employee Name"]}</span>
                            <span> - </span>
                            <span>{item["Employee Id"]}</span>
                          </TableCell> */}

                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.2rem",
                              }}
                            >
                              {item["Invoice No"] ? item["Invoice No"] : "-"}
                            </TableCell>

                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.2rem",
                              }}
                            >
                              {" "}
                              {item["Invoice Date"]
                                ? item["Invoice Date"]
                                : "-"}
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.2rem",
                              }}
                            >
                              {item["Invoice Amount"]}
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.2rem",
                              }}
                            >
                              {item["Call Status"]}
                            </TableCell>
                            {/* <TableCell>{item["HMR"]}</TableCell>
                          <TableCell>{item["HMR2"]}</TableCell>
                          <TableCell>{item["CMR"]}</TableCell> */}
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.2rem",
                              }}
                            >
                              {item["Call Complete Date"]}
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.2rem",
                                padding: 0,
                              }}
                            >
                              <Checkbox
                                sx={{
                                  "& .MuiSvgIcon-root": {
                                    color: "#629d87",
                                    width: "1.2em",
                                    height: "1.2em",
                                  },
                                }}
                                checked={checkedItems[index] || false} // Use index to determine checked state
                                onChange={() => handleCheckboxChange(index)} // Pass index to the change handler
                              />
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </TableContainer>
                <TablePagination
                  rowsPerPageOptions={[10, 20, 30]}
                  component="div"
                  count={filteredDataExcel.length}
                  rowsPerPage={rowsPerPagesubmit}
                  page={pageSubmit}
                  onPageChange={handleChangePageSubmit}
                  onRowsPerPageChange={handleChangeRowsPerPageSubmit}
                />
                <Grid
                  item
                  xs={12}
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 15,
                  }}
                >
                  <Grid item xs={6}>
                    <Button
                      onClick={() => {
                        handleSubmitExcelData();
                      }}
                      variant="contained"
                      sx={{
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                        backgroundColor: "#a1c4b7",
                        color: "#000",
                        textTransform: "capitalize",
                        letterSpacing: 2,
                        mt: 2,
                        mb: 2,
                        padding: 1,
                        borderRadius: "20px",
                        width: "100%",
                      }}
                    >
                      Submit
                    </Button>
                  </Grid>
                  <Grid>
                    <Button
                      onClick={() => {
                        setShowTableScheduleToday(false);
                      }}
                      variant="contained"
                      sx={{
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                        backgroundColor: "#a1c4b7",
                        color: "#000",
                        textTransform: "capitalize",
                        letterSpacing: 2,
                        mt: 2,
                        mb: 2,
                        padding: 1,
                        borderRadius: "30px",
                        width: "100%",
                      }}
                    >
                      Back To page
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>
          ) : (
            <>
              <Typography
                sx={{
                  mt: 2,
                  position: "relative",
                  width: "100%",
                  textAlign: "center",
                  "::before": {
                    content: '""',
                    borderTop: `1px solid ${selectedTheme.main}`,
                    position: "absolute",
                    top: "60%",
                    left: 50,
                    width: {
                      xl: "5%",
                      lg: "0%",
                      md: "0%",
                      sm: "0%",
                      xs: " 0%",
                    },
                    transform: "translateY(-50%)",
                  },
                  "::after": {
                    content: '""',
                    borderTop: `1px solid ${selectedTheme.main}`,
                    position: "absolute",
                    top: "60%",
                    right: 50,
                    width: {
                      xl: "5%",
                      lg: "0%",
                      md: "0%",
                      sm: "0%",
                      xs: "0%",
                    },
                    transform: "translateY(-50%)",
                  },
                }}
              >
                <Grid container spacing={2} justifyContent="center">
                  {["Backlogs", "Today", ...futureDates, "More"].map(
                    (label, index) => (
                      <Grid
                        item
                        xs={6}
                        sm={4}
                        md={4}
                        lg={1.5}
                        xl={1}
                        key={index}
                      >
                        <Button
                          variant="outlined"
                          onClick={() => toggleTableScheduleToday(label)}
                          sx={{
                            backgroundColor:
                              (label === "Today" &&
                                dayjs(selectedDateSchedule).isSame(
                                  dayjs(),
                                  "day"
                                )) || // Check if "Today" is selected
                              label ===
                                dayjs(selectedDateSchedule).format("DD") || // Check if the label matches the day of selectedDate
                              label === selectedDateSchedule // Check if the label matches selectedDate
                                ? "#C4DAD2" // Highlight if selected
                                : "transparent", // Default background

                            letterSpacing: 2,
                            borderRadius: 10,
                            color:
                              selectedDateSchedule === label ? "#000" : "#000", // Keep text color consistent
                            border: `1px solid ${
                              selectedTheme?.main || "black"
                            }`, // Fallback color
                            width: "100%", // Ensure buttons take full width of the grid item
                            "&:hover": {
                              backgroundColor:
                                selectedDateSchedule === label
                                  ? "#C4DAD2"
                                  : "#f0f0f0", // Change hover color
                            },
                          }}
                        >
                          <span
                            style={{
                              textTransform: "capitalize",
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              fontWeight: "bold",
                            }}
                          >
                            {label}
                          </span>
                          {/* Notification Count */}
                          {notificationCountsSchedule[label] > 0 && (
                            <span
                              style={{
                                marginLeft: "8px",
                                backgroundColor: "#ff8080",
                                borderRadius: "50%",
                                color: "white",
                                padding: "2px 6px",
                                fontSize: "0.8rem",
                                fontWeight: "bold",
                              }}
                            >
                              {notificationCountsSchedule[label]}
                            </span>
                          )}
                        </Button>
                      </Grid>
                    )
                  )}
                </Grid>
              </Typography>

              <Grid
                item
                xs={12}
                sm={12}
                md={12}
                lg={12}
                sx={{ mt: 2, display: "flex", justifyContent: "center" }} // Center the table
              >
                <Paper
                  sx={{
                    width: { lg: "95%", md: "100%", sm: "98%", xs: "98%" },
                    overflow: "hidden",
                  }}
                >
                  <TableContainer
                    sx={{
                      maxHeight: "400px", // Adjust height as needed
                      overflow: "auto", // Enables scrolling
                    }}
                  >
                    <Table stickyHeader>
                      <TableHead>
                        <TableRow>
                          {tableColumnsSchedueToday.map((item, index) => {
                            const isCustomerName = item.key === "cust_name";
                            return (
                              <TableCell
                                key={index}
                                sx={{
                                  fontWeight: "bold",
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                  backgroundColor: "#C4DAD2",
                                  width: isCustomerName
                                    ? "20%"
                                    : `${(
                                        80 /
                                        (tableColumnsSchedueToday.length - 1)
                                      ).toFixed(2)}%`,
                                  textAlign: "left",
                                }}
                              >
                                {item.label}
                              </TableCell>
                            );
                          })}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {loading ? (
                          <TableRow>
                            <TableCell
                              colSpan={tableColumnsSchedueToday.length + 1}
                              align="center"
                            >
                              <Commet
                                color="#588d7a"
                                size="medium"
                                text="loading"
                                textColor="#191a19"
                              />
                            </TableCell>
                          </TableRow>
                        ) : paginatedRowsScheduleToday.length === 0 ? ( // Check if no data is available
                          <TableRow>
                            <TableCell
                              colSpan={tableColumnsSchedueToday.length + 1}
                              align="center"
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.2rem",
                                color: "red",
                              }} // Optional styling
                            >
                              No data is available
                            </TableCell>
                          </TableRow>
                        ) : (
                          paginatedRowsScheduleToday.map((row, index) => (
                            <TableRow key={index}>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                }}
                              >
                                {row.m_type}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                }}
                              >
                                {row.m_sl}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                }}
                              >
                                {row.c_name}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                }}
                              >
                                {row.state}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                }}
                              >
                                {row.branch}
                              </TableCell>
                              <TableCell
                                align="right"
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  paddingRight: 10,
                                }}
                              >
                                {row.hmr}
                              </TableCell>
                              <TableCell
                                align="right"
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  paddingRight: 10,
                                }}
                              >
                                {row.due}
                              </TableCell>
                              <TableCell
                                align="right"
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  paddingRight: 10,
                                  color:
                                    parseFloat(row.due_in) < 0
                                      ? "red"
                                      : "inherit",
                                }}
                                className={
                                  parseFloat(row.due_in) < 0 ? "blinking" : ""
                                }
                              >
                                {row.due_in}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                }}
                              >
                                {row.call}
                              </TableCell>
                              <TableCell sx={{ padding: 0 }}>
                                <Box
                                  display="flex"
                                  justifyContent="center"
                                  alignItems="center"
                                >
                                  {/* Follow-up Icon */}
                                  <IconButton
                                    onClick={() => {
                                      handleDrawer(
                                        "Follow-Up",
                                        row.mac,
                                        row.c_code,
                                        row.prod,
                                        row.ser_no,
                                        row.ser_sts,
                                        row.opt,
                                        row.date,
                                        row.m_sl
                                      );
                                    }}
                                    sx={{ color: "#629d87" }} // Adjust margin as needed
                                  >
                                    <CallIcon />
                                  </IconButton>

                                  {/* Location Icon */}
                                  <IconButton
                                    sx={{ color: "#629d87" }} // Adjust margin as needed
                                    onClick={() => {
                                      // Handle the location icon click
                                      handleLocation(
                                        row.m_sl,
                                        row.prod,
                                        row.mac
                                      ); // Replace with your actual function
                                    }}
                                  >
                                    <LocationOnIcon />
                                  </IconButton>
                                </Box>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  <Grid
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Grid
                      sx={{
                        display: "flex",
                        justifyContent: "space-around",
                        padding: 1,
                      }}
                    >
                      <Grid>
                        <Button
                          variant="contained"
                          component="label"
                          htmlFor="fileInput"
                          sx={{
                            textTransform: "capitalize",
                            backgroundColor: "#006852",
                            color: "#fff",
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                            borderRadius: "5px",
                            "&:hover": {
                              backgroundColor: "rgb(0, 51, 102,0.2)",
                            },
                            letterSpacing: 1,
                            padding: 1,
                            textAlign: "center",
                          }}
                        >
                          <input
                            style={{ display: "none" }}
                            type="file"
                            id="fileInput"
                            accept="*"
                            onChange={handleFileChange}
                            multiple
                          />
                          Browse files
                          <FileOpenIcon
                            sx={{
                              width: "1.8em",
                              height: "1.5em",
                              paddingLeft: "15px",
                            }}
                          />
                        </Button>
                      </Grid>
                    </Grid>
                    <Grid>
                      <TablePagination
                        rowsPerPageOptions={[5, 10, 20]}
                        component="div"
                        count={filteredDataTodaySchedule.length}
                        showFirstButton
                        showLastButton
                        rowsPerPage={rowsPerPageScheduleToday}
                        page={pageScheduleToday}
                        onPageChange={handleChangePageScheduleToday}
                        onRowsPerPageChange={
                          handleChangeRowsPerPageScheduleToday
                        }
                        sx={{
                          display: "flex",
                          justifyContent: "flex-end",
                          padding: 2,
                        }} // Align pagination to the right
                      />
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
            </>
          )}
        </>
      )}
      {value === 2 && (
        <>
          <Typography
            sx={{
              mt: 2,
              position: "relative",
              width: "100%",
              textAlign: "center",
              "::before": {
                content: '""',
                borderTop: `1px solid ${selectedTheme.main}`,
                position: "absolute",
                top: "60%",
                left: 50,
                width: {
                  xl: "5%",
                  lg: "1%",
                  md: "0%",
                  sm: "0%",
                  xs: " 0%",
                },
                transform: "translateY(-50%)",
              },
              "::after": {
                content: '""',
                borderTop: `1px solid ${selectedTheme.main}`,
                position: "absolute",
                top: "60%",
                right: 50,
                width: {
                  xl: "5%",
                  lg: "0%",
                  md: "0%",
                  sm: "0%",
                  xs: "0%",
                },
                transform: "translateY(-50%)",
              },
            }}
          >
            <Grid container spacing={2} justifyContent="center">
              {["Backlogs", "Today", ...futureDates, "More"].map(
                (label, index) => (
                  <Grid item xs={6} sm={4} md={4} lg={1.5} xl={1} key={index}>
                    <Button
                      variant="outlined"
                      onClick={() => toggleTablePostponedToday(label)}
                      sx={{
                        backgroundColor:
                          (label === "Today" &&
                            dayjs(selectedDate).isSame(dayjs(), "day")) || // Check if "Today" is selected
                          label === dayjs(selectedDate).format("DD") || // Check if the label matches the day of selectedDate
                          label === selectedDate // Check if the label matches selectedDate
                            ? "#C4DAD2" // Highlight if selected
                            : "transparent", // Default background

                        letterSpacing: 2,
                        borderRadius: 10,
                        color: selectedDate === label ? "#000" : "#000", // Keep text color consistent
                        border: `1px solid ${selectedTheme?.main || "black"}`, // Fallback color
                        width: "100%", // Ensure buttons take full width of the grid item
                        "&:hover": {
                          backgroundColor:
                            selectedDate === label ? "#C4DAD2" : "#f0f0f0", // Change hover color
                        },
                      }}
                    >
                      <span
                        style={{
                          textTransform: "capitalize",
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                          fontWeight: "bold",
                        }}
                      >
                        {label}
                      </span>
                      {/* Notification Count */}
                      {notificationCountsPostponed[label] > 0 && (
                        <span
                          style={{
                            marginLeft: "8px",
                            backgroundColor: "#ff8080",
                            borderRadius: "50%",
                            color: "white",
                            padding: "2px 6px",
                            fontSize: "0.8rem",
                            fontWeight: "bold",
                          }}
                        >
                          {notificationCountsPostponed[label]}
                        </span>
                      )}
                    </Button>
                  </Grid>
                )
              )}
            </Grid>
          </Typography>

          <Grid
            item
            xs={12}
            sm={12}
            md={12}
            lg={12}
            sx={{ mt: 2, display: "flex", justifyContent: "center" }} // Center the table
          >
            <Paper
              sx={{
                width: { lg: "95%", md: "100%", sm: "98%", xs: "98%" },
                overflow: "hidden",
              }}
            >
              <TableContainer
                sx={{
                  maxHeight: "400px", // Adjust height as needed
                  overflow: "auto", // Enables scrolling
                }}
              >
                <Table stickyHeader>
                  <TableHead>
                    <TableRow>
                      {tableColumnsPostponedToday.map((item, index) => {
                        const isCustomerName = item.key === "cust_name";
                        return (
                          <TableCell
                            key={index}
                            sx={{
                              fontWeight: "bold",
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              backgroundColor: "#C4DAD2",
                              width: isCustomerName
                                ? "20%"
                                : `${(
                                    80 /
                                    (tableColumnsPostponedToday.length - 1)
                                  ).toFixed(2)}%`,
                              textAlign: "left",
                            }}
                          >
                            {item.label}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {loading ? (
                      <TableRow>
                        <TableCell
                          colSpan={tableColumnsPostponedToday.length + 1}
                          align="center"
                        >
                          <Commet
                            color="#588d7a"
                            size="medium"
                            text="loading"
                            textColor="#191a19"
                          />
                        </TableCell>
                      </TableRow>
                    ) : paginationRowsPostponed.length === 0 ? ( // Check if no data is available
                      <TableRow>
                        <TableCell
                          colSpan={tableColumnsPostponedToday.length + 1}
                          align="center"
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                            color: "red",
                          }} // Optional styling
                        >
                          No data is available
                        </TableCell>
                      </TableRow>
                    ) : (
                      paginationRowsPostponed.map((row, index) => (
                        <TableRow key={index}>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                            }}
                          >
                            {row.m_type}
                          </TableCell>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                            }}
                          >
                            {row.m_sl}
                          </TableCell>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                            }}
                          >
                            {row.c_name}
                          </TableCell>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                            }}
                          >
                            {row.state}
                          </TableCell>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                            }}
                          >
                            {row.branch}
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                              paddingRight: 10,
                            }}
                          >
                            {row.hmr}
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                              paddingRight: 10,
                            }}
                          >
                            {row.due}
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                              paddingRight: 10,
                              color:
                                parseFloat(row.due_in) < 0 ? "red" : "inherit",
                            }}
                            className={
                              parseFloat(row.due_in) < 0 ? "blinking" : ""
                            }
                          >
                            {row.due_in}
                          </TableCell>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                            }}
                          >
                            {selectedDate === "Backlogs" ||
                            selectedDate === "More"
                              ? dayjs(row.date).format("DD-MM-YYYY")
                              : row.call}
                          </TableCell>
                          <TableCell sx={{ padding: 0 }}>
                            <Box
                              display="flex"
                              justifyContent="center"
                              alignItems="center"
                            >
                              {/* Follow-up Icon */}
                              <IconButton
                                onClick={() => {
                                  handleDrawer(
                                    "Follow-Up",
                                    row.mac,
                                    row.c_code,
                                    row.prod,
                                    row.ser_no,
                                    row.ser_sts,
                                    row.opt,
                                    row.date,
                                    row.m_sl
                                  );
                                }}
                                sx={{ color: "#629d87" }} // Adjust margin as needed
                              >
                                <CallIcon />
                              </IconButton>

                              {/* Location Icon */}
                              <IconButton
                                sx={{ color: "#629d87" }} // Adjust margin as needed
                                onClick={() => {
                                  // Handle the location icon click
                                  handleLocation(row.m_sl, row.prod, row.mac); // Replace with your actual function
                                }}
                              >
                                <LocationOnIcon />
                              </IconButton>
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination
                rowsPerPageOptions={[5, 10, 20]}
                component="div"
                count={filterPostponed.length}
                showFirstButton
                showLastButton
                rowsPerPage={rowsPerPagePostponedToday}
                page={pagePostponedToday}
                onPageChange={handleChangePagePostponedToday}
                onRowsPerPageChange={handleChangeRowsPerPagePostponedToday}
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  padding: 2,
                }} // Align pagination to the right
              />
            </Paper>
          </Grid>
        </>
      )}
      {value === 3 && (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Grid
            container
            justifyContent="center"
            sx={{ padding: 2, borderRadius: 2, mt: 2 }}
          >
            <Paper elevation={4} sx={{ width: "100%", padding: 2 }}>
              <Grid item xs={12}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6} md={2} lg={2}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: {
                          xs: "1rem",
                          sm: "1.2rem",
                          md: "1.2rem",
                          lg: "1.2rem",
                        },
                        color: "gray",
                      }}
                    >
                      From Date:
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: {
                          xs: "0.875rem",
                          sm: "1rem",
                          md: "1.2rem",
                          lg: "1.2rem",
                        },
                        color: "#000",
                      }}
                    >
                      {fromDate ? fromDate.format("DD/MM/YYYY") : "N/A"}
                    </Typography>
                  </Grid>

                  <Grid item xs={12} sm={6} md={2} lg={2}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontFamily: "Times New Roman",
                        fontSize: {
                          xs: "1rem",
                          sm: "1.2rem",
                          md: "1.2rem",
                          lg: "1.2rem",
                        },
                        color: "gray",
                      }}
                    >
                      To Date:
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: {
                          xs: "0.875rem",
                          sm: "1rem",
                          md: "1.2rem",
                          lg: "1.2rem",
                        },
                        color: "#000",
                      }}
                    >
                      {toDate ? toDate.format("DD/MM/YYYY") : "N/A"}
                    </Typography>
                  </Grid>

                  <Grid item xs={12} sm={3} md={1} lg={1}>
                    <Tooltip
                      title={
                        <Typography
                          sx={{
                            fontSize: { xs: "1rem", sm: "1.2rem" },
                            fontFamily: "Times New Roman",
                          }}
                        >
                          Click to Select Date
                        </Typography>
                      }
                    >
                      <IconButton>
                        <Icon
                          onClick={handleCalenderOpen}
                          icon="healthicons:i-schedule-school-date-time"
                          width="2.2em"
                          height="2.2em"
                          style={{
                            color: `${selectedTheme.main}`,
                            cursor: "pointer",
                          }}
                        />
                      </IconButton>
                    </Tooltip>
                  </Grid>

                  <Grid item xs={12} sm={12} md={7} lg={7}>
                    <Grid
                      container
                      spacing={1}
                      justifyContent="flex-end"
                      alignItems="center"
                    >
                      <Grid item xs={12} sm={6} md={4} lg={3}>
                        <TextField
                          variant="outlined"
                          size="small"
                          placeholder="Search..."
                          onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setHistorypage(0);
                          }}
                          sx={{
                            width: "100%",
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "40px",
                            },
                            "& .MuiInputBase-input": {
                              fontSize: {
                                xs: "0.875rem",
                                sm: "1.2rem",
                                lg: "1.2rem",
                              },
                            },
                          }}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <SearchIcon style={{ cursor: "pointer" }} />
                              </InputAdornment>
                            ),
                          }}
                        />
                      </Grid>

                      <Grid item xs={12} sm={6} md={3} lg={1.8}>
                        <Tooltip
                          title={
                            <Typography
                              sx={{
                                fontSize: { xs: "1rem", sm: "1.2rem" },
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Click to Download
                            </Typography>
                          }
                        >
                          <Button
                            variant="contained"
                            onClick={handleExcelDownload}
                            disabled={!fromDate || !toDate}
                            endIcon={
                              <Icon
                                icon="file-icons:microsoft-excel"
                                width="1.4em"
                                height="1.4em"
                              />
                            }
                            sx={{
                              backgroundColor: `${selectedTheme.main}`,
                              textTransform: "capitalize",
                              fontSize: "1.2rem",
                              fontFamily: "Times New Roman",
                              width: "100%",
                            }}
                          >
                            Download
                          </Button>
                        </Tooltip>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>

              <Grid item xs={12} sx={{ mt: 1 }}>
                <TableContainer
                  sx={{ maxWidth: "100%", overflowX: "auto", height: 610 }}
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
                          "Mac.Type",
                          "Mac.Slno",
                          "Customer Name",
                          "State",
                          "Branch",
                          "Due",
                          "Status",
                          "Update By",
                          "Updated On",
                        ].map((header) => (
                          <TableCell
                            key={header}
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              backgroundColor: "#C4DAD2",
                            }}
                          >
                            {header}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredDataHistory && filteredDataHistory.length > 0 ? (
                        filteredDataHistory
                          .slice(
                            historypage * rowsPerPageHistory,
                            historypage * rowsPerPageHistory +
                              rowsPerPageHistory
                          )
                          .map((item, index) => (
                            <TableRow
                              sx={{
                                cursor: "pointer",
                                backgroundColor:
                                  selectedItemHistoryDet === item
                                    ? "#C4DAD2"
                                    : "",
                                ":hover": {
                                  backgroundColor: "#eff5f3",
                                },
                              }}
                              key={index}
                              onClick={() => {
                                handleHistoryDetDrawer(item);
                              }}
                            >
                              {" "}
                              {/* Use a unique key if available */}
                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {item.m_type}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {item.m_sl}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {item.c_name}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.1rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {item.state}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {item.branch}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {item.due}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {item.opt === "4" && item.due === "50"
                                  ? "1st Service"
                                  : item.opt === "0"
                                  ? "No Response"
                                  : item.opt === "1"
                                  ? "Service Scheduled"
                                  : item.opt === "2"
                                  ? "Customer Delayed"
                                  : item.opt === "3"
                                  ? "Service Done"
                                  : item.opt === "4"
                                  ? "Service Skipped"
                                  : item.opt === "5"
                                  ? "Service Postponed"
                                  : ""}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.1rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {item.u_by} -{item.u_emp}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {dayjs(item.u_on).format("DD-MM-YYYY HH:mm:ss")}
                              </TableCell>
                            </TableRow>
                          ))
                      ) : (
                        <TableRow>
                          <TableCell
                            colSpan={9}
                            sx={{
                              textAlign: "center",
                              fontSize: "1.4rem",
                              color: "red",
                              letterSpacing: 1.1,
                            }}
                          >
                            No records available for Selected dates
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
                <TablePagination
                  rowsPerPageOptions={[9, 20, 25]}
                  component="div"
                  showFirstButton
                  showLastButton
                  count={filteredDataHistory.length}
                  rowsPerPage={rowsPerPageHistory}
                  page={historypage}
                  onPageChange={handleChangePageHistory}
                  onRowsPerPageChange={handleChangeRowsPerPageHistory}
                  sx={{ display: "flex", justifyContent: "flex-end" }}
                />
              </Grid>
            </Paper>
          </Grid>
        </LocalizationProvider>
      )}
      {value === 4 && <MaintananceChart selectProduct={selectedProductCode} />}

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
              lg: "98%", // 50% width on large screens
              xl: "98%", // 40% width on extra large screens
            },
          },
        }}
      >
        <Box p={2}>
          {loadingDrawer === true ? (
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
                variant="dotted"
                color="#588d7a"
                size="large"
                text="loading"
                textColor="#191a19"
              />
            </div>
          ) : (
            <>
              <div className={loadingSubmit ? "blur" : ""}>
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
                          letterSpacing: 1.2,
                        }}
                      >
                        {customerName}
                      </Typography>
                    </Grid>
                    <Grid
                      item
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <Grid>
                        <Typography
                          sx={{
                            fontSize: "1.4rem",
                            fontFamily: "Times New Roman",
                            color: "#000",
                          }}
                        >
                          Mac. Slno: {selectedSlno}
                        </Typography>
                      </Grid>
                      <Grid>
                        <Tooltip
                          title={
                            <Typography
                              sx={{
                                fontSize: "1.2rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Click here for Serial Number...
                            </Typography>
                          }
                        >
                          <IconButton
                            onClick={handleViewSerialNumbers} // Replace with your click handler
                          >
                            <VisibilityIcon />{" "}
                            {/* You can use any icon you like */}
                          </IconButton>
                        </Tooltip>
                      </Grid>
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
                            {currentHmr[0] ? currentHmr[0].hmr : "N/A"}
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
                            {currentHmr[0] ? currentHmr[0].due : "N/A"}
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
                            {currentHmr[0] ? currentHmr[0].due_in : "N/A"}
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
                      <TableContainer
                        sx={{ maxHeight: 190, overflowY: "auto" }}
                      >
                        <Table stickyHeader>
                          <TableHead>
                            <TableRow>
                              <TableCell
                                sx={{ backgroundColor: "#C4DAD2" }}
                              ></TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                  backgroundColor: "#C4DAD2",
                                }}
                              >
                                Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                  backgroundColor: "#C4DAD2",
                                }}
                              >
                                Mobile
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                  backgroundColor: "#C4DAD2",
                                }}
                              >
                                Email
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                  backgroundColor: "#C4DAD2",
                                }}
                              >
                                Call
                              </TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {errorMessage && (
                              <TableRow>
                                <TableCell
                                  colSpan={5}
                                  sx={{
                                    color: "red",
                                    textAlign: "center",
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  {errorMessage}
                                </TableCell>
                              </TableRow>
                            )}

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
                                      padding: "8px", // Consistent padding
                                    }}
                                  >
                                    {index === 0 ? "Customer / Owner" : ""}
                                  </TableCell>
                                </Tooltip>

                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px", // Consistent padding
                                  }}
                                >
                                  {row.name}
                                </TableCell>

                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px",

                                    textAlign: "center", // Center align text
                                    cursor: "pointer",
                                  }}
                                >
                                  {row.mobile}
                                  {/* <span
                                    style={{
                                      marginLeft: "8px",
                                      verticalAlign: "middle",
                                    }}
                                  >
                                    <Icon
                                      icon="logos:whatsapp-icon"
                                      width="1.2em"
                                      height="1.2em"
                                    />
                                  </span> */}
                                </TableCell>

                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px", // Consistent padding
                                  }}
                                >
                                  {row.email}
                                </TableCell>

                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px", // Consistent padding
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center", // Vertically center content
                                    gap: "10px", // Adjust the gap as needed between icons
                                  }}
                                >
                                  <Tooltip
                                    style={{ fontSize: "1.2rem" }}
                                    title="Click to WhatsApp"
                                    arrow
                                  >
                                    <span style={{ verticalAlign: "middle" }}>
                                      <Icon
                                        onClick={() =>
                                          handleWhatsAppClick(
                                            row.mobile,
                                            currentHmr,
                                            currentMaintenanceData
                                          )
                                        }
                                        style={{ cursor: "pointer" }}
                                        icon="logos:whatsapp-icon"
                                        width="1.5em"
                                        height="1.5em"
                                      />
                                    </span>
                                  </Tooltip>

                                  <Tooltip
                                    style={{ fontSize: "1.2rem" }}
                                    title="Click to Call"
                                    arrow
                                  >
                                    <IconButton
                                      sx={{ color: "#629d87" }}
                                      onClick={() => {
                                        handleInitiateCallToken(row.name);
                                      }}
                                    >
                                      <WifiCalling3Icon
                                        sx={{ width: "1.2em", height: "1.2em" }}
                                      />
                                    </IconButton>
                                  </Tooltip>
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
                                      padding: "8px", // Consistent padding
                                    }}
                                  >
                                    {index === 0 ? "Site In-Charge" : ""}
                                  </TableCell>
                                </Tooltip>

                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px", // Consistent padding
                                  }}
                                >
                                  {row.name}
                                </TableCell>

                                <TableCell
                                  onClick={() =>
                                    handleWhatsAppClick(
                                      row.mobile,
                                      currentHmr,
                                      currentMaintenanceData
                                    )
                                  }
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px",

                                    textAlign: "center", // Center align text
                                    cursor: "pointer",
                                  }}
                                >
                                  {row.mobile}
                                </TableCell>

                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px", // Consistent padding
                                  }}
                                >
                                  {row.email}
                                </TableCell>

                                {/* <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px", // Consistent padding
                                  }}
                                >
                                  {row.dob === "" ? "-" : row.dob}
                                 
                         
                                </TableCell> */}
                                <TableCell
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px", // Consistent padding
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center", // Vertically center content
                                    gap: "10px", // Adjust the gap as needed between icons
                                  }}
                                >
                                  <Tooltip
                                    style={{ fontSize: "1.2rem" }}
                                    title="Click to WhatsApp"
                                    arrow
                                  >
                                    <span style={{ verticalAlign: "middle" }}>
                                      <Icon
                                        onClick={() =>
                                          handleWhatsAppClick(
                                            row.mobile,
                                            currentHmr,
                                            currentMaintenanceData
                                          )
                                        }
                                        style={{ cursor: "pointer" }}
                                        icon="logos:whatsapp-icon"
                                        width="1.5em"
                                        height="1.5em"
                                      />
                                    </span>
                                  </Tooltip>

                                  <Tooltip
                                    style={{ fontSize: "1.2rem" }}
                                    title="Click to Call"
                                    arrow
                                  >
                                    <IconButton
                                      sx={{ color: "#629d87" }}
                                      onClick={() => {
                                        handleInitiateCallToken(row.name);
                                        alert(row.name);
                                      }}
                                    >
                                      <WifiCalling3Icon
                                        sx={{ width: "1.2em", height: "1.2em" }}
                                      />
                                    </IconButton>
                                  </Tooltip>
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
                                type={field.key === "mobile" ? "tel" : "text"}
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

                          <Grid item xs={12} sx={{ mb: 2 }}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                              <DatePicker
                                slotProps={{
                                  textField: {
                                    sx: {
                                      ...textFieldStyles,
                                      width: "100%", // Ensure the DatePicker takes full width
                                    },
                                    inputProps: {
                                      style: { fontSize: "1.1rem" },
                                    },
                                  },
                                  layout: {
                                    sx: {
                                      [`.${pickersLayoutClasses.toolbar}`]: {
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
                                label="DOB"
                                value={newMember.dob}
                                onChange={(newValue) => {
                                  setNewMember({
                                    ...newMember,
                                    dob: newValue,
                                  });
                                }}
                                renderInput={(params) => (
                                  <TextField
                                    {...params}
                                    fullWidth
                                    sx={{
                                      "& .MuiInputLabel-root": {
                                        color: "#6A9C89",
                                      },
                                      "& .MuiOutlinedInput-root": {
                                        "& fieldset": {
                                          borderColor: "#6A9C89",
                                        },
                                        "&:hover fieldset": {
                                          borderColor: "#4C8A7E",
                                        },
                                        "&.Mui-focused fieldset": {
                                          borderColor: "#4C8A7E",
                                        },
                                      },
                                    }}
                                  />
                                )}
                              />
                            </LocalizationProvider>
                          </Grid>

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
                        Call Info
                      </Paper>
                      <TableContainer>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                  backgroundColor: "#C4DAD2",
                                }}
                              >
                                Call ID
                              </TableCell>

                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                  backgroundColor: "#C4DAD2",
                                }}
                              >
                                Initiated By
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                  backgroundColor: "#C4DAD2",
                                }}
                              >
                                Attended By
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                  backgroundColor: "#C4DAD2",
                                }}
                              >
                                Call Duration
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                  backgroundColor: "#C4DAD2",
                                }}
                              >
                                Conference
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                  backgroundColor: "#C4DAD2",
                                }}
                              >
                                Disconnected By
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                  backgroundColor: "#C4DAD2",
                                }}
                              >
                                Call Recorded
                              </TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {callDetailsData.map((call) => (
                              <TableRow key={call.callId}>
                                <TableCell
                                  sx={{
                                    fontSize: "1.2rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px", // Consistent padding
                                  }}
                                >
                                  {call.callId}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "1.2rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px", // Consistent padding
                                  }}
                                >
                                  {call.initiatedBy}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "1.2rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px", // Consistent padding
                                  }}
                                >
                                  {call.attendedBy}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "1.2rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px", // Consistent padding
                                  }}
                                >
                                  {call.callDuration}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "1.2rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px", // Consistent padding
                                  }}
                                >
                                  {call.conferenceDetails.isConferenceHeld
                                    ? call.conferenceDetails.participants.join(
                                        ", "
                                      )
                                    : "No"}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "1.2rem",
                                    fontFamily: "Times New Roman",
                                    padding: "8px", // Consistent padding
                                  }}
                                >
                                  {call.disconnectedBy}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "1.2rem",
                                    fontFamily: "Times New Roman",
                                    display: "flex",
                                    alignItems: "center",
                                    padding: "8px 16px",
                                    color: "#006852",
                                  }}
                                >
                                  {/* Play/Pause Button */}
                                  <IconButton
                                    onClick={handleTogglePlay}
                                    sx={{ color: "#075E54" }}
                                  >
                                    {isPlaying ? <Pause /> : <PlayArrow />}
                                  </IconButton>

                                  {/* Animated Waveform */}
                                  <Box
                                    sx={{
                                      display: "flex",
                                      gap: "3px",
                                      marginLeft: "8px",
                                    }}
                                  >
                                    {[1, 2, 3, 4, 5].map((i) => (
                                      <motion.div
                                        key={i}
                                        animate={{
                                          scaleY: isPlaying
                                            ? [1, 1.8, 1]
                                            : [1, 0, 1], // ✅ Keeps straight when paused
                                        }}
                                        transition={{
                                          repeat: isPlaying ? Infinity : 0,
                                          duration: 0.6,
                                          delay: i * 0.1,
                                        }}
                                        style={{
                                          width: "4px",
                                          height: "18px",
                                          backgroundColor: "#000",
                                          borderRadius: "2px",
                                        }}
                                      />
                                    ))}
                                  </Box>

                                  {/* Time Display */}
                                  <Typography
                                    variant="body2"
                                    sx={{ marginLeft: "8px", color: "#075E54" }}
                                  >
                                    0:10
                                  </Typography>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Grid>

                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={12} md={12} lg={12} sx={{ mt: 3 }}>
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
                              value="postponed"
                            >
                              Customer Delay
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
                              value="servicePostponed"
                            >
                              Service Postponed
                            </MenuItem>

                            <MenuItem
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                              }}
                              value="serviceSkipped"
                            >
                              Service Skipped
                            </MenuItem>
                            {/* Conditionally render the Engine Service MenuItem */}
                            {currentHmr[0] && currentHmr[0].due === "50" && (
                              <MenuItem
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  "&:hover": {
                                    backgroundColor: "#f0f0f0", // Optional hover effect
                                  },
                                }}
                                value="engineService"
                              >
                                1st Service Followup Done
                              </MenuItem>
                            )}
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
                          {(selectedOption === "noResponse" ||
                            selectedOption === "engineService") && (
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
                                onChange={(e) => {
                                  const newValue = e.target.value;
                                  if (newValue.length <= 200) {
                                    setRemarks(newValue);
                                  } else {
                                    alert(
                                      "Not allowed to exceed 200 characters!"
                                    );
                                  }
                                }}
                                onKeyPress={(e) => {
                                  // Check if the key pressed is one of the restricted characters
                                  const restrictedKeys = [
                                    "!",
                                    "~",
                                    ",",
                                    "/",
                                    ";",
                                    "'",
                                    '"',
                                  ];
                                  if (restrictedKeys.includes(e.key)) {
                                    e.preventDefault(); // Prevent the input of restricted characters
                                  }
                                }}
                                fullWidth
                                multiline
                                rows={3}
                                maxRows={4}
                                sx={{
                                  ...textFieldStyles, // Ensure this is defined
                                  fontSize: "1.2rem", // Moved font size here for consistency
                                  lineHeight: 1.5,
                                }}
                                inputProps={{
                                  style: {
                                    fontSize: "1.2rem",
                                    lineHeight: 1.5,
                                  },
                                }}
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
                                        inputProps: {
                                          style: { fontSize: "1.1rem" },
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
                                    // minDate={dayjs()}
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
                                  autoComplete="off"
                                  value={serviceCallNo}
                                  onChange={(e) => {
                                    const newValue = e.target.value;
                                    if (newValue.length <= 14) {
                                      setServiceCallNo(newValue);
                                    } else {
                                      alert(
                                        "Not allowed to exceed 14 characters!"
                                      );
                                    }
                                  }}
                                  fullWidth
                                  sx={textFieldStyles}
                                  inputProps={{ style: { fontSize: "1.2rem" } }}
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
                                        inputProps: {
                                          style: { fontSize: "1.1rem" },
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
                                    minDate={dayjs().add(1, "day")} // Ensures the minimum selectable date is tomorrow
                                    format="DD-MM-YYYY"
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
                                        inputProps: {
                                          style: { fontSize: "1.1rem" },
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
                                    // minDate={dayjs()}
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
                                  autoComplete="off"
                                  value={serviceCallNo}
                                  onChange={(e) => {
                                    const newValue = e.target.value;
                                    if (newValue.length <= 14) {
                                      setServiceCallNo(newValue);
                                    } else {
                                      alert(
                                        "Not allowed to exceed 14 characters!"
                                      );
                                    }
                                  }}
                                  fullWidth
                                  sx={textFieldStyles}
                                  inputProps={{ style: { fontSize: "1.1rem" } }}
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
                                  value={formatCurrency(amountFollow)}
                                  onChange={handleChangeAmount} // Update state with raw numeric value
                                  fullWidth
                                  autoComplete="off"
                                  sx={textFieldStyles}
                                  inputProps={{ style: { fontSize: "1.1rem" } }}
                                />
                              </Grid>
                            </Grid>
                          )}

                          {selectedOption === "servicePostponed" && (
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
                                        inputProps: {
                                          style: { fontSize: "1.1rem" },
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
                                    minDate={dayjs()}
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
                                  autoComplete="off"
                                  onChange={(e) => {
                                    const newValue = e.target.value;
                                    if (newValue.length <= 14) {
                                      setServiceCallNo(newValue);
                                    } else {
                                      alert(
                                        "Not allowed to exceed 14 characters!"
                                      );
                                    }
                                  }}
                                  fullWidth
                                  sx={textFieldStyles}
                                  inputProps={{ style: { fontSize: "1.2rem" } }}
                                />
                              </Grid>
                            </Grid>
                          )}

                          {selectedOption === "serviceSkipped" && (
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
                                onChange={(e) => {
                                  const newValue = e.target.value;
                                  if (newValue.length <= 200) {
                                    setRemarks(newValue);
                                  } else {
                                    alert(
                                      "Not allowed to exceed 200 characters!"
                                    );
                                  }
                                }}
                                onKeyPress={(e) => {
                                  // Check if the key pressed is one of the restricted characters
                                  const restrictedKeys = [
                                    "!",
                                    "~",
                                    ",",
                                    "/",
                                    ";",
                                    "'",
                                    '"',
                                  ];
                                  if (restrictedKeys.includes(e.key)) {
                                    e.preventDefault(); // Prevent the input of restricted characters
                                  }
                                }}
                                fullWidth
                                multiline
                                rows={3}
                                maxRows={4}
                                sx={textFieldStyles}
                                inputProps={{
                                  style: {
                                    fontSize: "1.2rem",
                                    lineHeight: 1.5,
                                  },
                                }}
                              />
                            </Grid>
                          )}
                        </Grid>
                      </Grid>

                      {[
                        "serviceScheduled",
                        "postponed",
                        "serviceDone",
                        "servicePostponed",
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
                            onChange={(e) => {
                              const newValue = e.target.value;
                              if (newValue.length <= 200) {
                                setRemarks(newValue);
                              } else {
                                alert("Not allowed to exceed 200 characters!");
                              }
                            }}
                            onKeyPress={(e) => {
                              // Check if the key pressed is one of the restricted characters
                              const restrictedKeys = [
                                "!",
                                "~",
                                ",",
                                "/",
                                ";",
                                "'",
                                '"',
                              ];
                              if (restrictedKeys.includes(e.key)) {
                                e.preventDefault(); // Prevent the input of restricted characters
                              }
                            }}
                            fullWidth
                            multiline
                            rows={3}
                            maxRows={4}
                            sx={textFieldStyles}
                            inputProps={{ style: { fontSize: "1.2rem" } }}
                          />
                        </Grid>
                      )}
                    </Grid>
                    {selectedOption !== "noResponse" &&
                      selectedOption !== "serviceDone" &&
                      selectedOption !== "serviceSkipped" &&
                      selectedOption !== "engineService" &&
                      selectedOption !== "" && (
                        <Grid container spacing={3}>
                          <Grid
                            item
                            xs={12}
                            sm={12}
                            md={12}
                            lg={12}
                            sx={{ mt: 1 }}
                          >
                            <Grid
                              container
                              spacing={3}
                              sx={{ alignItems: "center" }}
                            >
                              <Grid
                                item
                                xs={12}
                                sx={{
                                  display: "flex",
                                  justifyContent: "flex-start",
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
                                      Quotation Number
                                    </Typography>
                                    <TextField
                                      placeholder="Write Quotation..."
                                      value={quotation}
                                      autoComplete="off"
                                      onChange={(e) => {
                                        const newValue = e.target.value;
                                        if (newValue.length <= 15) {
                                          setQuotation(newValue);
                                        } else {
                                          alert(
                                            "Not allowed to exceed 20 characters!"
                                          );
                                        }
                                      }}
                                      fullWidth
                                      sx={textFieldStyles}
                                      inputProps={{
                                        style: { fontSize: "1.2rem" },
                                      }}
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
                                      value={remarksEnquiry}
                                      onChange={(e) => {
                                        const newValue = e.target.value;
                                        if (newValue.length <= 200) {
                                          setRemarksEnquiry(newValue);
                                        } else {
                                          alert(
                                            "Not allowed to exceed 200 characters!"
                                          );
                                        }
                                      }}
                                      onKeyPress={(e) => {
                                        // Check if the key pressed is one of the restricted characters
                                        const restrictedKeys = [
                                          "!",
                                          "~",
                                          ",",
                                          "/",
                                          ";",
                                          "'",
                                          '"',
                                        ];
                                        if (restrictedKeys.includes(e.key)) {
                                          e.preventDefault(); // Prevent the input of restricted characters
                                        }
                                      }}
                                      fullWidth
                                      multiline
                                      rows={3}
                                      maxRows={4}
                                      sx={textFieldStyles}
                                      inputProps={{
                                        style: { fontSize: "1.2rem" },
                                      }}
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
                                    value={remarksEnquiry}
                                    onChange={(e) =>
                                      setRemarksEnquiry(e.target.value)
                                    }
                                    fullWidth
                                    multiline
                                    rows={3}
                                    sx={textFieldStyles}
                                    inputProps={{
                                      style: { fontSize: "1.2rem" },
                                    }}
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
                      // sx={{ height: 350, overflowY: "auto", overflowX: "hidden" }} // Prevent horizontal overflow
                    >
                      <Paper
                        sx={{
                          textAlign: "center",
                          // backgroundColor: "#6A9C89",
                          color: "#000",
                          padding: 2,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        {/* Last Service Table */}
                        {lastServiceData.length > 0 && ( // Only show if there is data
                          <>
                            <Typography
                              onClick={() => toggleTablePart("last")}
                              sx={{
                                fontSize: "1.4rem",
                                fontFamily: "Times New Roman",
                                padding: 1,
                                cursor: "pointer",
                                fontWeight: "bold",
                                backgroundColor: "#C4DAD2",
                                width: "100%",
                                color: lastDueDone === 1 ? "#000" : "red",
                              }}
                              className={lastDueDone === 1 ? "" : "blinking"}
                            >
                              <span>Last Service </span>
                              <span>
                                {lastDueDone === 1 ? "Done" : "Missed"}{" "}
                              </span>
                              <span>{lastDue}</span>
                            </Typography>

                            {openTable === "last" && (
                              <TableContainer>
                                <Table>
                                  <TableHead>
                                    <TableRow>
                                      <TableCell
                                        align="center"
                                        sx={{
                                          fontSize: "1.3rem",
                                          fontFamily: "Times New Roman",
                                          borderBottom: "2px Solid #000",
                                          padding: 1,
                                        }}
                                      >
                                        Part Number
                                      </TableCell>
                                      <TableCell
                                        align="center"
                                        sx={{
                                          fontSize: "1.3rem",
                                          fontFamily: "Times New Roman",
                                          borderBottom: "2px Solid #000",
                                          padding: 1,
                                        }}
                                      >
                                        Description
                                      </TableCell>
                                    </TableRow>
                                  </TableHead>
                                  <TableBody>
                                    {lastServiceData.map((item, index) => (
                                      <TableRow key={index}>
                                        <TableCell
                                          align="center"
                                          sx={{
                                            fontSize: "1.3rem",
                                            fontFamily: "Times New Roman",
                                          }}
                                        >
                                          {item.no}
                                        </TableCell>
                                        <TableCell
                                          align="center"
                                          sx={{
                                            fontSize: "1.3rem",
                                            fontFamily: "Times New Roman",
                                          }}
                                        >
                                          {item.desc}
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                  </TableBody>
                                </Table>
                              </TableContainer>
                            )}
                          </>
                        )}

                        {/* Current Maintenance Table */}

                        <Typography
                          onClick={() => toggleTablePart("current")}
                          sx={{
                            fontSize: "1.4rem",
                            fontFamily: "Times New Roman",
                            padding: 1,
                            cursor: "pointer",
                            fontWeight: "bold",
                            backgroundColor: "#C4DAD2",
                            width: "100%",
                          }}
                        >
                          Current Maintenance {currentDue && `- ${currentDue}`}
                        </Typography>

                        {openTable === "current" && (
                          <TableContainer>
                            <Table>
                              <TableHead>
                                <TableRow>
                                  <TableCell
                                    align="center"
                                    sx={{
                                      fontSize: "1.3rem",
                                      fontFamily: "Times New Roman",
                                      fontWeight: "bold",
                                      borderBottom: "2px Solid #000",
                                      padding: 1,
                                    }}
                                  >
                                    Part Number
                                  </TableCell>
                                  <TableCell
                                    align="center"
                                    sx={{
                                      fontSize: "1.3rem",
                                      fontFamily: "Times New Roman",
                                      fontWeight: "bold",
                                      borderBottom: "2px Solid #000",
                                      padding: 1,
                                    }}
                                  >
                                    Description
                                  </TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {currentMaintenanceData.map((item, index) => (
                                  <TableRow key={index}>
                                    <TableCell
                                      align="center"
                                      sx={{
                                        fontSize: "1.3rem",
                                        fontFamily: "Times New Roman",
                                      }}
                                    >
                                      {item.no}
                                    </TableCell>
                                    <TableCell
                                      align="center"
                                      sx={{
                                        fontSize: "1.3rem",
                                        fontFamily: "Times New Roman",
                                      }}
                                    >
                                      {item.desc}
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        )}

                        {/* Next Service Table */}
                        <Typography
                          onClick={() => toggleTablePart("next")}
                          sx={{
                            fontSize: "1.4rem",
                            fontFamily: "Times New Roman",
                            padding: 1,
                            cursor: "pointer",
                            fontWeight: "bold",
                            backgroundColor: "#C4DAD2",
                            width: "100%",
                          }}
                        >
                          Next Service {nextDue && `- ${nextDue} ${""}`}
                          in {""}
                          {nextDueIn && `(${nextDueIn})`}
                        </Typography>
                        {openTable === "next" && (
                          <TableContainer>
                            <Table>
                              <TableHead>
                                <TableRow>
                                  <TableCell
                                    align="center"
                                    sx={{
                                      fontSize: "1.3rem",
                                      fontFamily: "Times New Roman",

                                      borderBottom: "2px Solid #000",
                                      padding: 1,
                                    }}
                                  >
                                    Part Number
                                  </TableCell>
                                  <TableCell
                                    align="center"
                                    sx={{
                                      fontSize: "1.3rem",
                                      fontFamily: "Times New Roman",

                                      borderBottom: "2px Solid #000",
                                      padding: 1,
                                    }}
                                  >
                                    Description
                                  </TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {nextServiceData.map((item, index) => (
                                  <TableRow key={index}>
                                    <TableCell
                                      align="center"
                                      sx={{
                                        fontSize: "1.3rem",
                                        fontFamily: "Times New Roman",
                                      }}
                                    >
                                      {item.no}
                                    </TableCell>
                                    <TableCell
                                      align="center"
                                      sx={{
                                        fontSize: "1.3rem",
                                        fontFamily: "Times New Roman",
                                      }}
                                    >
                                      {item.desc}
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        )}
                      </Paper>
                    </Grid>

                    <Grid item xs={12} sm={12} md={12} lg={12} sx={{ mt: 2 }}>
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
                            {historyDataRows.map((row, index) => (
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
                                  {row.follow === "0"
                                    ? "No Response"
                                    : row.follow === "1"
                                    ? "Service Scheduled"
                                    : row.follow === "2"
                                    ? "Customer Delayed"
                                    : row.follow === "3"
                                    ? "Service Done"
                                    : row.follow === "4"
                                    ? "Service Skipped"
                                    : row.follow === "5"
                                    ? "Service Postponed"
                                    : ""}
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
              </div>

              {loadingSubmit && (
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
                    background: "rgba(255, 255, 255, 0.8)", // Optional: Add a semi-transparent background
                    zIndex: 1, // Ensure it's above the blurred content
                  }}
                >
                  <BlinkBlur
                    color="#588d7a"
                    size="medium"
                    text="Submitted Loading"
                    textColor="#191a19"
                  />
                </div>
              )}

              <IconButton onClick={handleDrawerClose}>
                <CloseIcon
                  sx={{ position: "fixed", top: 0, right: 15, color: "red" }}
                />
              </IconButton>
            </>
          )}
          {showModal && (
            <Backdrop
              open={showModal}
              sx={{ zIndex: 1200, backdropFilter: "blur(10px)" }}
            >
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  padding: "30px",
                  borderRadius: "12px",
                  textAlign: "center",
                  width: "300px",
                  height: 500,
                  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
                }}
              >
                {callStatus === "initiating" && (
                  <Typography sx={{ fontSize: "1.5rem", color: "#666" }}>
                    Call is initiating...
                  </Typography>
                )}

                {callStatus === "error" && (
                  <Typography sx={{ fontSize: "1.5rem", color: "red" }}>
                    {errorMessage}
                  </Typography>
                )}

                {callStatus === "success" && (
                  <>
                    {/* Caller Avatar */}
                    <Avatar
                      sx={{
                        width: 100,
                        height: 100,
                        margin: "auto",
                        backgroundColor: "#b0bec5",
                      }}
                    >
                      <PersonIcon style={{ width: "2.3em", height: "2.3em" }} />
                    </Avatar>

                    {/* Caller Name */}
                    <Typography
                      sx={{
                        fontSize: "1.5rem",
                        fontWeight: "bold",
                        marginTop: "30px",
                      }}
                    >
                      {customernamecall.includes("@")
                        ? customernamecall.split("@")[0]
                        : customernamecall}
                    </Typography>

                    {/* Call Duration Timer */}
                    <Typography
                      sx={{
                        fontSize: "1.2rem",
                        color: "#666",
                        marginTop: "20px",
                      }}
                    >
                      {formatElapsedTime(elapsedTime)}
                    </Typography>

                    {/* Call End Button */}
                    <IconButton
                      sx={{
                        backgroundColor: "#d32f2f",
                        color: "white",
                        width: "50px",
                        height: "50px",
                        marginTop: "40px",
                        "&:hover": { backgroundColor: "#b71c1c" },
                      }}
                      onClick={handleCloseModalToken}
                    >
                      <CallEndIcon sx={{ fontSize: "30px" }} />
                    </IconButton>
                  </>
                )}
              </div>
            </Backdrop>
          )}
        </Box>
      </Drawer>

      <Drawer
        anchor="right"
        open={openDrawerLocation}
        onClose={handleCloseDrawerLocation}
      >
        <Box
          sx={{
            width: 600, // Set width of the drawer
            padding: 3,
          }}
        >
          <Typography
            align="center"
            sx={{
              fontSize: "1.4rem",
              fontFamily: "Times New Roman",
              fontWeight: "bold",
            }}
          >
            Location Details - {macslnoLoc}
          </Typography>
          <hr />
          <Grid item xs={12} sx={{ mt: 2 }}>
            <DashboardMap
              latVal={locationData.lat}
              longVal={locationData.lng}
              height={"30rem"} // Ensure this height is set appropriately for your needs
              border={"20px"}
            />
          </Grid>

          <Grid item xs={12}>
            <TableRow>
              <TableCell
                sx={{
                  width: "30%",
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                }}
              >
                State
              </TableCell>
              <TableCell
                sx={{
                  width: "70%",
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                }}
              >
                {locationDetails.state}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell
                sx={{
                  width: "30%",
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                }}
              >
                District
              </TableCell>
              <TableCell
                sx={{
                  width: "70%",
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                }}
              >
                {locationDetails.district}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell
                sx={{
                  width: "30%",
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                }}
              >
                Address
              </TableCell>
              <TableCell
                sx={{
                  width: "70%",
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                }}
              >
                {locationDetails.placeName}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell
                sx={{
                  width: "30%",
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                }}
              >
                Live Time
              </TableCell>
              <TableCell
                sx={{
                  width: "70%",
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                }}
              >
                {locationData.live}
              </TableCell>
            </TableRow>
          </Grid>

          <IconButton onClick={handleCloseDrawerLocation}>
            <CloseIcon
              sx={{ position: "fixed", top: 0, right: 15, color: "red" }}
            />
          </IconButton>
        </Box>
      </Drawer>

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
            value={
              currentTable === "rows"
                ? filterTextRows
                : currentTable === "overdue"
                ? filterTextOverdue
                : currentTable === "ScheduleToday"
                ? filterTextToday
                : currentTable === "ScheduleUpcoming"
                ? filterTextUpcoming
                : currentTable === "PostponedToday"
                ? filterTextPostponedToday
                : ""
            }
            onChange={handleFilterTextChange}
            placeholder="Search Name..."
            inputProps={{
              style: {
                fontFamily: "Times New Roman",
                fontSize: "1.2rem",
              },
            }}
          />
        </Box>
      </Popover>

      <Dialog
        open={openModalDialog}
        onClose={handleCloseModalDialog}
        maxWidth="md"
        fullWidth
      >
        <DialogContent>
          <Grid
            item
            xs={12}
            sx={{ height: 500, overflowY: "auto", overflowX: "hidden" }}
          >
            <Typography
              sx={{
                fontFamily: "Times New Roman",
                fontSize: "1.4rem",
                textAlign: "center",
                letterSpacing: 2,
                fontWeight: "bold",
              }}
            >
              Machine Serial Number
            </Typography>

            <hr />
            <TableContainer sx={{ maxHeight: 400, overflow: "auto", mt: 2 }}>
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",

                        fontSize: "1.3rem",
                        backgroundColor: "#C4DAD2",
                      }}
                    >
                      Machine Type
                    </TableCell>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",

                        fontSize: "1.3rem",
                        backgroundColor: "#C4DAD2",
                      }}
                    >
                      Machine Serial No
                    </TableCell>
                    <TableCell
                      sx={{
                        fontFamily: "Times New Roman",

                        fontSize: "1.3rem",
                        backgroundColor: "#C4DAD2",
                      }}
                    >
                      Due In
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {serialNumbers.map((slno) => (
                    <TableRow
                      sx={{
                        cursor: "pointer",
                        "&:hover": {
                          backgroundColor: "#C4DAD2",
                        },
                      }}
                      key={slno.mac_ser}
                      onClick={() => {
                        handleDrawer(
                          "Due",
                          slno.mac,
                          selectedCustCode,
                          slno.prod,
                          slno.ser_no,
                          slno.ser_sts,
                          slno.opt,
                          slno.date,
                          slno.mac_ser
                        );
                      }}
                    >
                      <TableCell
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.2rem",
                        }}
                      >
                        {slno.mac_type}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.2rem",
                        }}
                      >
                        {slno.mac_ser}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.2rem",
                        }}
                      >
                        {slno.due_sts === "1" ? (
                          <span style={{ color: "red" }}>Due</span>
                        ) : (
                          slno.due_in // Assuming you have a due_in field
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </DialogContent>
      </Dialog>

      <Drawer
        anchor="right"
        open={drawerOpenHistoryDet}
        onClose={handleCloseDrawerHistoryDet}
      >
        <div style={{ padding: 20, width: 600 }}>
          <Typography
            sx={{
              fontSize: "1.5rem",
              fontFamily: "Times New Roman",
              textAlign: "center",
            }}
          >
            Overall Details
          </Typography>
          <hr />
          {selectedItemHistoryDet && (
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "40%",
                    }}
                  >
                    Machine Type
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "60%",
                    }}
                  >
                    {selectedItemHistoryDet.m_type}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "40%",
                    }}
                  >
                    Machine Serial No
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "60%",
                    }}
                  >
                    {selectedItemHistoryDet.m_sl}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "40%",
                    }}
                  >
                    Customer Name
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "60%",
                    }}
                  >
                    {selectedItemHistoryDet.c_name}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "40%",
                    }}
                  >
                    State
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "60%",
                    }}
                  >
                    {selectedItemHistoryDet.state}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "40%",
                    }}
                  >
                    Branch
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "60%",
                    }}
                  >
                    {selectedItemHistoryDet.branch}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "40%",
                    }}
                  >
                    Due
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "60%",
                    }}
                  >
                    {selectedItemHistoryDet.due}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "40%",
                    }}
                  >
                    HMR
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "60%",
                    }}
                  >
                    {selectedItemHistoryDet.hmr}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "40%",
                    }}
                  >
                    Status
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "60%",
                    }}
                  >
                    {(() => {
                      switch (selectedItemHistoryDet.opt) {
                        case "0":
                          return "No Response";
                        case "1":
                          return "Service Scheduled";
                        case "2":
                          return "Customer Delayed";
                        case "3":
                          return "Service Done";
                        case "5":
                          return "Service Postponed";
                        case "4":
                          return selectedItemHistoryDet.due === "50"
                            ? "1st Service"
                            : "Service Skipped";
                        default:
                          return "";
                      }
                    })()}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "40%",
                    }}
                  >
                    Date
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "60%",
                    }}
                  >
                    {selectedItemHistoryDet.date}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "40%",
                    }}
                  >
                    Call
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "60%",
                    }}
                  >
                    {selectedItemHistoryDet.call}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "40%",
                    }}
                  >
                    Remarks
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "60%",
                    }}
                  >
                    {selectedItemHistoryDet.rmk}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "40%",
                    }}
                  >
                    Quotation No
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "60%",
                    }}
                  >
                    {selectedItemHistoryDet.q_no}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "40%",
                    }}
                  >
                    Part Description
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "60%",
                    }}
                  >
                    {selectedItemHistoryDet.p_rmk}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "40%",
                    }}
                  >
                    Updated On
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                      width: "60%",
                    }}
                  >
                    {dayjs(selectedItemHistoryDet.u_on).format(
                      "DD-MM-YYYY HH:mm:ss"
                    )}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.3rem",
                      fontFamily: "Times New Roman",
                      width: "30%",
                    }}
                  >
                    Updated Employee
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.3rem",
                      fontFamily: "Times New Roman",
                      width: "30%",
                    }}
                  >
                    {selectedItemHistoryDet.u_by}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    sx={{
                      fontSize: "1.3rem",
                      fontFamily: "Times New Roman",
                      width: "30%",
                    }}
                  >
                    Updated Employee Code
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "1.3rem",
                      fontFamily: "Times New Roman",
                      width: "30%",
                    }}
                  >
                    {selectedItemHistoryDet.u_emp}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          )}
        </div>
      </Drawer>
    </React.Fragment>
  );
};

export default OemFollowUpCall;
