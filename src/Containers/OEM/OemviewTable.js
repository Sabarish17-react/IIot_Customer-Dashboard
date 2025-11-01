import React, { useEffect, useState } from "react";
import Oem_Navbar from "../../Components/NavBars/Oem_Navbar";
import {
  Alert,
  Autocomplete,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  Modal,
  Paper,
  Popover,
  Radio,
  RadioGroup,
  Rating,
  Select,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search"; // Import the search icon
import { useTheme } from "@mui/material/styles";

import axios from "axios";
import india from "../../topojsons/india.json";
import { Icon, InlineIcon } from "@iconify/react";
import { useDispatch, useSelector } from "react-redux";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import CloseIcon from "@mui/icons-material/Close";
import { setDefaultData } from "../../App/Features/setDefaultAsset";
import { getStyle } from "../../Utilities/DynamicTheme";
import { useNavigate } from "react-router-dom";
import Papa from "papaparse"; // Import PapaParse
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import Brightness1Icon from "@mui/icons-material/Brightness1";
import { css, keyframes } from "@emotion/react";
import { styled } from "@emotion/styled";

import {
  setCustomerNameSession,
  setUserNameSession,
} from "../../Utilities/Common";
import { Level } from "@mui/icons-material";
import { color } from "d3-color";

const filterOptions = [
  { label: "0-99", min: 0, max: 99 },
  { label: "100-499", min: 100, max: 499 },
  { label: "500-999", min: 500, max: 999 },
  { label: "1000-4999", min: 1000, max: 4999 },
  { label: "5000-9999", min: 5000, max: 9999 },
  { label: "10000-19999", min: 10000, max: 19999 },
  { label: "20000-29999", min: 20000, max: 29999 },
  { label: "30000-39999", min: 30000, max: 39999 },
  { label: "40000-49999", min: 40000, max: 49999 },
  { label: "50000-99999", min: 50000, max: 99999 },
  { label: "100000-999999", min: 100000, max: 999999 },
];

const engineFilterOptions = [{ label: "ON" }, { label: "OFF" }];

const OemviewTable = () => {
  const productCode = useSelector((state) => state.defaultAsset.productCode);
  let initiallyVisibleColumns = [
    "Model",
    "SI.No",
    "CustomerName",
    "Location",
    "Branch",
    "Run Hrs",
    "Fuel Level",
    "Last Updated On",
    "Engine",
  ];

  const TableInitialview =
    productCode === "P004" || productCode === "P007"
      ? [...initiallyVisibleColumns, "Conc.pump Hrs"] // Create a new array with the additional column
      : initiallyVisibleColumns;
  const [dynamicColumns, setDynamicColumns] = useState([]);
  const [model, setModel] = useState("xe230c");
  const [modelList, setModelList] = useState([]);
  const [state, setState] = useState("All");
  const [stateList, setStateList] = useState([]);
  const [dealer, setDealer] = useState("All");
  const [dealerList, setDealerList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState(TableInitialview);
  const [anchorEl, setAnchorEl] = useState(null);
  const [anchorElRunHrs, setAnchorElRunHrs] = useState(null);
  const [anchorElLocation, setAnchorElLocation] = useState(null);
  const [anchorElBranch, setAnchorElBranch] = useState(null);
  const [open, setOpen] = useState(false);
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(9);
  const [region, setRegion] = useState("All");
  const [regionList, setRegionList] = useState([]);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const who = useSelector((state) => state.defaultAsset.who);
  const [filterPopupOpen, setFilterPopupOpen] = useState(false);
  const [selectedFilterOptions, setSelectedFilterOptions] = useState([]);
  const [locationFilterPopupOpen, setLocationFilterPopupOpen] = useState(false);
  const [branchFilterPopupOpen, setBranchFilterPopupOpen] = useState(false);
  const [engineFilterPopupOpen, setEngineFilterPopupOpen] = useState(false);
  const [locationFilter, setLocationFilter] = useState([]);
  const [branchFilter, setBranchFilter] = useState([]);
  const [engineFilter, setEngineFilter] = useState([]);
  const make = useSelector((state) => state.defaultAsset.make);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const machModel = useSelector((state) => state.defaultAsset.machModel);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortDirection, setSortDirection] = useState("asc"); // New state for sorting
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [typoLoading, setTypoLoading] = useState(false);
  const [rows, setRows] = useState([]);
  const [dropdownValue, setDropdownValue] = useState("device");
  const [userFlagAccess, setUserFlagAccess] = useState("");
  const [userFlagReset, setUserFlagReset] = useState("");
  const [selectedMethods, setSelectedMethods] = useState({});
  const [selectedMethodsIndex, setSelectedMethodsIndex] = useState("");
  const [openErr, setOpenErr] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [errorStatus, setErrorStatus] = useState(null);
  const [prompt, setPrompt] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const theme = useTheme();

  const handleNotificationMethodChange = (event, rowId) => {
    const { value } = event.target;
    setSelectedMethods((prevMethods) => ({
      ...prevMethods,
      [rowId]: value, // Update only the method for the specific row
    }));
    setSelectedMethodsIndex(value);
  };

  const handleResetPassword = (userName) => {
    setSelectedUser(userName);
    setPrompt(true);
  };

  const handleConfirmReset = () => {
    handleConfirmResetPassword(selectedUser); // Call your reset password function
    setPrompt(false); // Close the dialog after confirmation
  };

  const handleConfirmResetPassword = (userName) => {
    const params = {
      json_type: "reset password from oem ",
      type: selectedMethodsIndex ? selectedMethodsIndex : "mail",
      uname: userName,
      user_id: userId,
    };
    console.log(params);

    axios
      .post(
        "https://lic.schwingcloud.com/LicenseServer.svc/Cloud__Forgot__Password",
        JSON.stringify(params),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        let jsonData = JSON.parse(response.data);
        if (jsonData.json_status === "1") {
          setErrorStatus("success");
          setOpenErr(true);
          setErrorMsg(jsonData.error_msg);
        } else {
          setErrorStatus("error");
          setOpenErr(true);
          setErrorMsg(jsonData.error_msg);
        }
      });
  };

  const promptClose = () => {
    setPrompt(false);
  };

  const selectedTheme = getStyle(make);

  let columns = [
    {
      label: "Model",
      align: "left",
      key: "mac_type",
    },
    {
      label: "SI.No",
      align: "left",
      key: "mac_ser",
    },
    {
      label: "CustomerName",
      align: "left",
    },

    {
      label: "Location",
      align: "left",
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
      label: "Branch",
      align: "left",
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
      label: "Run Hrs",
      align: "left",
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
      label: "Fuel Level",
      align: "left",
    },

    {
      label: "Odometer",
      align: "left",
    },

    {
      label: "Last Updated On",
      align: "left",
      key: "upd_on",
      icon:
        sortDirection === "asc" ? (
          <ArrowUpwardIcon sx={{ color: `${selectedTheme.fontColor}` }} />
        ) : (
          <ArrowDownwardIcon style={{ color: `${selectedTheme.fontColor}` }} />
        ),
    },
    {
      label: "Level",
      align: "left",
    },

    {
      label: "Engine",
      align: "left",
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
  ];
  // Conditionally add ConcPumpHrs column if productCode is "P004" or "P007"
  if (productCode === "P004" || productCode === "P007") {
    // Find the index of the "Run Hrs" column
    const runHrsIndex = columns.findIndex((col) => col.label === "Run Hrs");

    // Insert the new column after the "Run Hrs" column
    columns.splice(runHrsIndex + 1, 0, {
      label: "Conc.pump Hrs", // Add the label for ConcPumpHrs
      align: "left",
    });
  }
  // Conditionally add ConcPumpHrs and other columns if productCode is "P004" or "P007"
  if (userFlagAccess === 1) {
    // Find the index of the "Run Hrs" column
    const engineIndex = columns.findIndex((col) => col.label === "Engine");

    // Define the new columns you want to add
    const newColumns = [
      {
        label: "Instal.Date",
        align: "left",
        key: "inst",
      },
      {
        label: "Exp.Date",
        align: "left",
        key: "exp",
      },

      {
        label: "Cust. Mail", // Column 1
        align: "left",
        key: "c_m",
      },
      {
        label: "Cust. Mob",
        align: "left",
        key: "c_p",
      },
      {
        label: "User Name",
        align: "left",
        key: "u_u",
      },
      {
        label: "User Mail",
        align: "left",
        key: "u_m",
      },
      {
        label: "User Mob",
        align: "left",
        key: "u_p",
      },
    ];

    // Insert all new columns after the "Run Hrs" column
    columns.splice(engineIndex + 1, 0, ...newColumns);
  }

  if (userFlagReset === 1) {
    // Find the index of the "User Mob" column
    const userMobIndex = columns.findIndex((col) => col.label === "User Mob");

    // Define the new columns you want to add
    const resetColumns = [
      {
        label: "Change Password",
        align: "left",

        key: "password",
      },
      {
        label: "Actions",
        align: "left",

        key: "reset",
      },
    ];

    // Insert all new columns after the "User Mob" column
    columns.splice(userMobIndex + 1, 0, ...resetColumns);
  }

  if (userFlagAccess !== 1 && userFlagReset === 1) {
    // Find the index of the "Engine" column
    const engineIndex = columns.findIndex((col) => col.label === "Engine");

    // Define the new column
    const resetColumns = [
      {
        label: "Change Password",
        align: "left",

        key: "password",
      },
      {
        label: "Actions",
        align: "left",

        key: "reset",
      },
    ];
    // Insert the new column after the "Engine" column
    columns.splice(engineIndex + 1, 0, resetColumns);
  }

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const handleLocationFilterIconClick = (event) => {
    setAnchorElLocation(event.currentTarget);
    setLocationFilterPopupOpen(true);
  };
  const handleBranchFilterIconClick = (event) => {
    setAnchorElBranch(event.currentTarget);
    setBranchFilterPopupOpen(true);
  };

  const handleEngineFilterIconClick = (event) => {
    setAnchorEl(event.currentTarget);
    setEngineFilterPopupOpen(true);
  };

  const handleCloseLocationFilterPopup = () => {
    setLocationFilterPopupOpen(false);
  };

  const handleCloseBranchFilterPopup = () => {
    setBranchFilterPopupOpen(false);
  };

  const handleCloseEngineFilterPopup = () => {
    setEngineFilterPopupOpen(false);
  };

  const handleColumnToggle = (columnName) => {
    const updatedColumns = visibleColumns.includes(columnName)
      ? visibleColumns.filter((col) => col !== columnName)
      : [...visibleColumns, columnName];
    setVisibleColumns(updatedColumns);
  };

  const handlePopup = (event) => {
    setAnchorEl(event.currentTarget);
    setOpen(true);
  };
  const handleClose = () => {
    setAnchorEl(null);
    setOpen(false);
  };

  const getMachineDetails = () => {
    const params = {
      json_type: "get models data",
      prod_code: productCode,
      login_id: userId,
      login_type: who,
      cust_code: custCode,
    };
    console.log(JSON.stringify(params));
    let url; // Define the URL variable
    if (productCode === "P002") {
      url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P003") {
      url =
        url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P004") {
      url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P008") {
      url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P012") {
      url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P013") {
      url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P009") {
      url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P007") {
      url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else {
      url =
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/oem_master_data";
    }

    axios
      .post(url, JSON.stringify(params), {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        console.log(JSON.stringify(res.data));
        const JsonData = JSON.parse(res.data);
        console.log(JsonData);

        let MachineDetails =
          JsonData &&
          JsonData.data1.map((item) => ({
            machineType: item.mac_type,
            fuelType: item.fuel_code + "-" + item.live_code,
          }));

        setModelList(MachineDetails);

        if (MachineDetails.length > 0) {
          setModel(MachineDetails[0].fuelType);

          // Pass the fuelType of the 0th position machine to getRegionDetails
          getRegionDetails(MachineDetails && MachineDetails[0].fuelType, "all");
        }
      });
  };

  const getRegionDetails = (fuelcode, typex, valuesx) => {
    const [fcode, livecode] = fuelcode.split("-");
    console.log(fcode);
    console.log(livecode);

    var statex = state;
    var dealerx = dealer;
    var regionx = region;
    if (typex == "state") {
      statex = valuesx;
      dealerx = "All";
    } else if (typex == "dealer") {
      dealerx = valuesx;
    } else if (typex == "region") {
      regionx = valuesx;
      statex = "All";
      dealerx = "All";
    }
    const params = {
      json_type: "get region data",
      prod_code: productCode,
      login_id: userId,
      state: statex,
      login_type: who,
      dealer: dealerx,
      f_code: fcode,
      region: regionx,
      cust_code: custCode,
    };
    console.log(JSON.stringify(params));
    let url; // Define the URL variable
    if (productCode === "P002") {
      url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P003") {
      url =
        url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P004") {
      url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P008") {
      url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P012") {
      url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P013") {
      url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P009") {
      url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else {
      url =
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/oem_master_data";
    }
    axios
      .post(url, JSON.stringify(params), {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        console.log(JSON.stringify(res.data));
        const JsonData = JSON.parse(res.data);
        console.log(JsonData);
        //alert(typex);
        if (typex == "all" || typex != "dealer" || dealerx == "All") {
          let DealerNameDetails =
            JsonData &&
            JsonData.data3.map((item) => ({
              dealerName: item.dealer,
              dealercode: item.dealer_code,
            }));
          setDealerList(DealerNameDetails);
        }
        if (
          (typex == "all" || typex != "state" || statex == "All") &&
          dealerx == "All"
        ) {
          let stateDetails =
            JsonData &&
            JsonData.data2.map((item) => ({
              state: item.name,
            }));
          setStateList(stateDetails);
        }
        if (typex == "all") {
          let RegionDetails =
            JsonData &&
            JsonData.data1.map((item) => ({
              region: item.name,
            }));
          setRegionList(RegionDetails);
        }
      });
  };

  const handleSearch = async (model, region, state, dealer) => {
    setLoading(true);
    setTypoLoading(true);

    if (model !== "All") {
      setData([]);
    }

    const processFuelCode = async (fuelCode) => {
      setIsLoading(true);
      const [fcode, live] = fuelCode.split("-");
      let params = {
        json_type: "get overview data",
        prod_code: productCode,
        region: region,
        state: state,
        dealer: dealer,
        login_id: userId,
        cust_code: custCode,
        login_type: who,
        f_code: fcode,
        live: live,
      };
      setIsLoading(false);

      console.log("Processing Fuel Code:", fcode, "Live:", live);
      console.log(JSON.stringify(params));

      const url = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;

      try {
        const res = await axios.post(url, JSON.stringify(params), {
          headers: {
            "Content-Type": "application/text",
          },
        });
        console.log(JSON.stringify(res.data));
        const JsonData = JSON.parse(res.data);
        console.log(JsonData);
        setLoading(false);
        let tableData = [];

        if (JsonData.json_sts === "1") {
          tableData = JsonData.data1.map((item) => ({
            mac_type: item.mac_type,
            mac_ser: item.mac_slno,
            CustomerName: item.cust_name,
            Location: item.state,
            Branch: item.bn,
            "Run Hrs": item.run_hrs,
            "Fuel Level": item.fuel_level,
            Odometer: item.odo,
            upd_on: item.last_update,
            live_table: item.live_code,
            mac_name: item.mac_name,
            mac_code: item.mac_code,
            Engine: item.eng,
            cust_code: item.cust_code,
            Level: item.level,
            assignedCode: item.prod,
            prodcode: item.assign,
            prod_name: item.prod_name,
            "Conc.pump Hrs": item.pump,
            c_m: item.c_m,
            c_p: item.c_p,
            u_u: item.u_u,
            u_m: item.u_m,
            u_p: item.u_p,
            exp: item.exp,
            inst: item.inst,
          }));
          setUserFlagAccess(JsonData.c_det);
          setUserFlagReset(JsonData.l_reset);

          // Filter tableData based on dropdownValue
          if (dropdownValue === "device") {
            // Show all data when dropdownValue is "device"
            if (model === "All") {
              setData((prevData) => {
                console.log("Previous Data:", prevData);
                const newData = [...prevData, ...tableData];
                // saveDataToLocalStorage(newData);
                return newData;
              });
            } else {
              setData((prevData) => {
                console.log("Previous Data:", prevData);
                // saveDataToLocalStorage(tableData);
                return tableData;
              });
            }
          } else {
            // Filter based on level if dropdownValue is not "device"
            let filteredData = [];
            if (dropdownValue === "basic") {
              filteredData = tableData.filter((item) => item.Level === 1);
            } else if (dropdownValue === "medium") {
              filteredData = tableData.filter((item) => item.Level === 2);
            } else if (dropdownValue === "Premium") {
              filteredData = tableData.filter((item) => item.Level === 3);
            }

            if (model === "All") {
              setData((prevData) => {
                console.log("Previous Data:", prevData);
                const newData = [...prevData, ...filteredData];
                // saveDataToLocalStorage(newData);
                return newData;
              });
            } else {
              setData((prevData) => {
                console.log("Previous Data:", prevData);
                // saveDataToLocalStorage(filteredData);
                return filteredData;
              });
            }
          }
        } else if (JsonData.json_sts === "0") {
          setData([]);
          // saveDataToLocalStorage([]);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (model === "All") {
      const allFuelCodes = modelList.map((item) => item.fuelType);
      console.log("All fuel codes:", allFuelCodes);

      for (const fuelCode of allFuelCodes) {
        await processFuelCode(fuelCode); // Wait for each fuel code to process before moving to the next
      }
    } else {
      await processFuelCode(model); // Process the single model fuel code
    }
    setTypoLoading(false);
  };

  const emptyRows = Math.max(
    0,
    rowsPerPage - Math.min(rowsPerPage, data.length - page * rowsPerPage)
  );

  const uniqueLocations = [...new Set(data.map((row) => row.Location))];
  const uniqueBranch = [...new Set(data.map((row) => row.Branch))];

  const handleFilterIconClick = (event) => {
    setAnchorElRunHrs(event.currentTarget);
    setFilterPopupOpen(true);
  };

  const handleCloseFilterPopup = () => {
    setFilterPopupOpen(false);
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

  const handleLocationFilterToggle = (option) => {
    const isOptionSelected = locationFilter.includes(option);
    if (isOptionSelected) {
      setLocationFilter((prevFilters) =>
        prevFilters.filter((selectedOption) => selectedOption !== option)
      );
    } else {
      setLocationFilter((prevFilters) => [...prevFilters, option]);
    }
  };

  const handleBranchFilterToggle = (option) => {
    const isOptionSelected = branchFilter.includes(option);
    if (isOptionSelected) {
      setBranchFilter((prevFilters) =>
        prevFilters.filter((selectedOption) => selectedOption !== option)
      );
    } else {
      setBranchFilter((prevFilters) => [...prevFilters, option]);
    }
  };

  const handleEngineFilterToggle = (option) => {
    const isOptionSelected = engineFilter.includes(option);
    if (isOptionSelected) {
      setEngineFilter((prevFilters) =>
        prevFilters.filter((selectedOption) => selectedOption !== option)
      );
    } else {
      setEngineFilter((prevFilters) => [...prevFilters, option]);
    }
  };

  const filteredData = data.filter((row) => {
    // Filter based on "Run Hrs"
    const runHrs = parseFloat(row["Run Hrs"]);
    const runHrsFilterPassed =
      selectedFilterOptions.length === 0 ||
      selectedFilterOptions.some(
        (option) => runHrs >= option.min && runHrs <= option.max
      );

    // Filter based on "Location"
    const location = row.Location;
    const locationFilterPassed =
      locationFilter.length === 0 || locationFilter.includes(location);

    // Filter based on "Branch"
    const branch = row.Branch;
    const branchFilterPassed =
      branchFilter.length === 0 || branchFilter.includes(branch);

    // Filter based on "Engine"
    const engineStatus = row["Engine"];
    const engineFilterPassed =
      engineFilter.length === 0 || engineFilter.includes(engineStatus);

    // Combine the filters - You can customize how you want to combine these filters.
    // The following example combines filters using the AND operator.
    return (
      runHrsFilterPassed &&
      locationFilterPassed &&
      engineFilterPassed &&
      branchFilterPassed
    );
  });

  const saveDataToLocalStorage = (data) => {
    localStorage.setItem("rowsData", JSON.stringify(data));
  };

  const convertToCSVFilteredData = (filteredData, filename) => {
    const csvData = [];
    // Default header
    let header = [
      "Device Type",
      "Model",
      "SI.No",
      "CustomerName",
      "Branch",
      "Location",
      "Run Hrs",
      "Fuel Level",
      "Odometer",
      "Last Updated On",
      "Installation Date",
    ];

    const containsPumpCode = filteredData.some(
      (item) => item.prodcode === "P004" || item.prodcode === "P007"
    );

    if (containsPumpCode) {
      header.splice(header.indexOf("Run Hrs") + 1, 0, "Conc. Pump Hrs");
    }

    if (userFlagAccess === 1) {
      header.push(
        ["Expiry Date"],
        ["Customer Mail"],
        ["Customer Mobile"],
        ["User Name"],
        ["User Mail"],
        ["User Mobile"]
      );
    }

    csvData.push(header);

    filteredData.forEach((item) => {
      // Base row data
      const rowData = [
        item["Level"] === 1
          ? "Basic"
          : item["Level"] === 2
          ? "Medium"
          : item["Level"] === 3
          ? "Premium"
          : "N/A",
        item.mac_type,
        item.mac_ser,
        item["CustomerName"],
        item.Location,
        item.Branch,
        item["Run Hrs"],
      ];

      // Conditionally add the "Conc.pump Hrs" value if prod_code is P004 or P007
      if (item.prodcode === "P004" || item.prodcode === "P007") {
        rowData.push(item["Conc.pump Hrs"] || "N/A"); // Add the value or "N/A" if it's missing
      }
      rowData.push(item["Fuel Level"], item.Odometer, item.upd_on, item.inst);

      if (userFlagAccess === 1) {
        rowData.push(
          item.exp,
          item.c_m,
          " " + item.c_p,
          item.u_u,
          item.u_m,
          " " + item.u_p || "N/A"
        );
      }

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

  const handleCSVDownload = () => {
    convertToCSVFilteredData(filteredData, "Overall View Data.csv");
  };

  // Function to handle sorting based on "Last Updated On"

  const handleSort = () => {
    // Toggle the sort direction between 'asc' and 'desc'
    const newSortDirection = sortDirection === "asc" ? "desc" : "asc";

    // Sort the data based on the "Last Updated On" column
    const sortedData = [...data].sort((a, b) => {
      const dateA = new Date(a["Last Updated On"]);
      const dateB = new Date(b["Last Updated On"]);

      if (newSortDirection === "asc") {
        return dateA - dateB;
      } else {
        return dateB - dateA;
      }
    });

    // Update the data and sort direction
    setData(sortedData);
    setSortDirection(newSortDirection);
  };

  const handleNavigateCustomerDetails = (BasicCode, custCodeNav, item) => {
    const requestParam = {
      json_type: "mac list dropdown",
      user_id: userId,
      cust_code: custCode,
      appn: "website",
      prod: BasicCode,
      c_cust_code: custCodeNav,
    };

    console.log(requestParam);

    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/machine_name_list`,
        JSON.stringify(requestParam),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        const parsedData = JSON.parse(response.data);
        if (parsedData.json_sts === "1") {
          let rowsData = parsedData.data.map((item) => ({
            mac_type: item.mac_type,
            mac_ser: item.mac_sl,
            upd_on: item.upd_on,
            live_table: item.live_code,
            mac_name: item.mac_name,
            mac_code: item.mac_code,
            cust_code: item.cust_code,
            assignedCode: item.prod,
            prodcode: item.assign,
            prod_name: item.prod_name,
          }));
          setRows(rowsData);
          saveDataToLocalStorage(rowsData);

          if (BasicCode == "P002") {
            navigate(`/SLMDash`, { state: { item } });
          } else if (BasicCode == "P003") {
            navigate(`/ExcavatorDash`, { state: { item } });
          } else if (BasicCode == "P004") {
            navigate(`/BoomPumpDash2`, { state: { item } });
          } else if (BasicCode == "P005") {
            navigate(`/SmartTrackDash`, { state: { item } });
          } else if (BasicCode == "P007") {
            navigate(`/StPumpDash2`, { state: { item } });
          } else if (BasicCode == "P008") {
            navigate(`/WheelLoaderDash`, { state: { item } });
          } else if (BasicCode == "P009") {
            alert(BasicCode);
            navigate(`/HddDash`, { state: { item } });
          } else if (BasicCode == "P012") {
            navigate(`/CrawlerCraneDash`, {
              state: { item },
            });
          } else if (BasicCode == "P013") {
            navigate(`/PilingRigDash`, { state: { item } });
          } else if (BasicCode == "P019") {
            navigate(`/ReachStackerDash`, {
              state: { item },
            });
          } else if (BasicCode == "P021") {
            navigate(`/BasicTrackDash`, { state: { item } });
          }
        } else if (parsedData.json_sts === "2") {
          setRows([]); // Set rows to empty array if data is not available
          saveDataToLocalStorage([]);
        }

        console.log(parsedData.data);
      });
  };

  const handleCloseErr = () => {
    setOpenErr(false);
  };

  useEffect(() => {
    getMachineDetails();
    const userName = sessionStorage.getItem("uname");
    sessionStorage.setItem("custname", userName);
  }, [productCode, userId]);

  useEffect(() => {
    setData([]);
    handleSearch(model, region, state, dealer);
  }, [model, region, state, dealer, dropdownValue]);

  return (
    <React.Fragment>
      <Oem_Navbar notification={false} whoNav={who} />

      <Modal
        open={prompt}
        onClose={promptClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div
          style={{
            top: "37.5%",
            left: "37.5%",
            position: "absolute",
            minWidth: 500,
            backgroundColor: theme.palette.background.paper,
            borderRadius: "5px",
            boxShadow: theme.shadows[5],
            padding: theme.spacing(2, 4, 3),
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div style={{ padding: "0px" }}>
            <h2
              style={{
                textTransform: "capitalize",
                fontFamily: "Times New Roman",
                textAlign: "center",
                fontSize: "1.5rem",
                fontWeight: "600",
                paddingBottom: "0px",
                borderBottom: `3px solid ${selectedTheme.main}`,
              }}
            >
              {selectedUser}
            </h2>
            <h2
              style={{
                fontWeight: "normal",
                fontFamily: "Times New Roman",
                fontSize: "1.8rem",
                paddingTop: "0px",
              }}
              id="simple-modal-title"
            >
              Are you sure you want to reset the password ?
            </h2>
          </div>
          <div
            id="simple-modal-description"
            style={{
              display: "flex",
              justifyContent: "space-evenly",
              width: "100%",
            }}
          >
            <Button
              sx={{
                width: "4em",
                maxHeight: "2em",
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
                textTransform: "none",
                color: selectedTheme.fontColor,
                backgroundColor: selectedTheme.main,
                "&:hover": {
                  backgroundColor: selectedTheme.hover,
                  border: "none",
                },
              }}
              onClick={handleConfirmReset}
            >
              Yes
            </Button>
            <Button
              sx={{
                width: "4em",
                maxHeight: "2em",
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
                textTransform: "none",
                color: selectedTheme.fontColor,
                backgroundColor: selectedTheme.main,
                "&:hover": {
                  backgroundColor: selectedTheme.hover,
                  border: "none",
                },
              }}
              onClick={promptClose}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {errorMsg && (
        <Snackbar
          open={openErr}
          autoHideDuration={6000}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          onClose={handleCloseErr}
          sx={{
            width: 500,
            // position: "absolute",
            // float: "center",
            // top: "10%",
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

      <Popover
        open={filterPopupOpen}
        anchorEl={anchorElRunHrs}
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
                  setPage(0);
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
      {/* Filter options for Location */}

      <Popover
        open={locationFilterPopupOpen}
        anchorEl={anchorElLocation}
        onClose={handleCloseLocationFilterPopup}
        anchorOrigin={{
          vertical: "center",
          horizontal: "center",
        }}
      >
        <Paper
          style={{ width: "250px", maxHeight: "600px", overflowY: "auto" }}
        >
          {uniqueLocations.map((location) => (
            <div
              key={location}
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
                checked={locationFilter.includes(location)}
                onChange={() => {
                  handleLocationFilterToggle(location);
                  setPage(0);
                }}
              />
              {location}
            </div>
          ))}
          <IconButton
            onClick={handleCloseLocationFilterPopup}
            sx={{ position: "absolute", color: "red", right: 2, top: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Paper>
      </Popover>

      {/* Filter options for Branch */}
      <Popover
        open={branchFilterPopupOpen}
        anchorEl={anchorElBranch}
        onClose={handleCloseBranchFilterPopup}
        anchorOrigin={{
          vertical: "center",
          horizontal: "center",
        }}
      >
        <Paper
          style={{ width: "250px", maxHeight: "600px", overflowY: "auto" }}
        >
          {uniqueBranch.map((branch) => (
            <div
              key={branch}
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
                checked={branchFilter.includes(branch)}
                onChange={() => {
                  handleBranchFilterToggle(branch);
                  setPage(0);
                }}
              />
              {branch}
            </div>
          ))}
          <IconButton
            onClick={handleCloseLocationFilterPopup}
            sx={{ position: "absolute", color: "red", right: 2, top: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Paper>
      </Popover>
      {/* Filter options for Engine */}
      <Popover
        open={engineFilterPopupOpen}
        anchorEl={anchorEl}
        onClose={handleCloseEngineFilterPopup}
        anchorOrigin={{
          vertical: "center",
          horizontal: "center",
        }}
      >
        <Paper
          style={{ width: "250px", maxHeight: "600px", overflowY: "auto" }}
        >
          {engineFilterOptions.map((column) => (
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
                checked={engineFilter.includes(column.label)}
                onChange={() => {
                  handleEngineFilterToggle(column.label);
                  setPage(0);
                }}
              />
              {column.label}
            </div>
          ))}
          <IconButton
            onClick={handleCloseEngineFilterPopup}
            sx={{ position: "absolute", color: "red", right: 2, top: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Paper>
      </Popover>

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
          style={{
            width: "400px",
            maxHeight: "500px",
            overflowY: "auto",
            padding: "16px",
          }}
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
                sx={{
                  marginRight: "20px",
                  marginBottom: "1px",

                  "& .MuiSvgIcon-root": {
                    width: "1.3em",
                    height: "1.3em",
                    color: "#6A9C89",
                  },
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

      <Grid container justifyContent="center">
        <Grid xs={12} sx={{ paddingLeft: "1.3rem", paddingRight: "1.3rem" }}>
          <Paper elevation={3} sx={{ padding: 1, textAlign: "center" }}>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell
                    sx={{
                      width: "20%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.4rem",
                      fontWeight: "bold",
                      borderRight: "2px solid #EDBD10",
                      padding: "1px 2px 1px 10px",
                      borderBottom: "none",
                    }}
                  >
                    Model
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "20%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",
                      fontWeight: "bold",
                      borderRight: "2px solid #EDBD10",
                      padding: "1px 2px 1px 10px",
                      borderBottom: "none",
                    }}
                  >
                    Region
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "20%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",
                      fontWeight: "bold",
                      borderRight: "2px solid #EDBD10",
                      padding: "1px 2px 1px 10px",
                      borderBottom: "none",
                    }}
                  >
                    State
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "25%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",
                      fontWeight: "bold",
                      // borderRight: "2px solid #EDBD10",
                      padding: "1px 2px 1px 10px",
                      borderBottom: "none",
                    }}
                  >
                    Dealer
                  </TableCell>

                  {/* <TableCell
                    align="center"
                    rowSpan={2}
                    sx={{
                      width: "10%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",
                      fontWeight: "bold",
                      // borderRight: "2px solid #EDBD10",
                      padding: "1px 2px 1px 10px",
                      borderBottom: "none",
                    }}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={(e) => {
                        handleSearch(model, region, state, dealer);
                      }}
                      sx={{
                        // width: 150,
                        height: 40,
                        textAlign: "center",
                        backgroundColor: `${selectedTheme.main}`,
                        fontFamily: "Times New Roman",
                        fontSize: "1.3rem",
                        color: `${selectedTheme.light}`,
                        "&:hover": {
                          backgroundColor: `${selectedTheme.light} !important`,
                        },
                      }}
                    >
                      Search
                    </Button>
                  </TableCell> */}
                </TableRow>
                <TableRow>
                  <TableCell
                    align="center"
                    sx={{
                      width: "20%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",
                      borderRight: "2px solid #EDBD10",
                      padding: "8px 2px 10px 10px",
                      borderBottom: "none",
                    }}
                  >
                    <FormControl variant="standard">
                      <Select
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.3rem",
                        }}
                        // labelId="material-select-label"
                        value={model}
                        label=" Select a Model"
                        onChange={(e) => {
                          setModel(e.target.value);
                          setData([]);
                          getRegionDetails(e.target.value, "all");
                          setPage(0);
                        }}
                        disableUnderline
                      >
                        <MenuItem value={"All"}>All</MenuItem>
                        {modelList &&
                          modelList.map((item, key) => {
                            return (
                              <MenuItem key={key} value={item.fuelType}>
                                {item.machineType}
                              </MenuItem>
                            );
                          })}
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      width: "20%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",
                      borderRight: "2px solid #EDBD10",
                      padding: "8px 2px 10px 10px",
                      borderBottom: "none",
                    }}
                  >
                    <FormControl variant="standard">
                      <Select
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.3rem",
                        }}
                        // labelId="material-select-label"
                        value={region}
                        label=" Select a Region"
                        onChange={(e) => {
                          setRegion(e.target.value);
                          getRegionDetails(model, "region", e.target.value);
                          setPage(0);
                        }}
                        disableUnderline
                      >
                        <MenuItem value={"All"}>All</MenuItem>
                        {regionList &&
                          regionList.map((item, key) => {
                            return (
                              <MenuItem key={key} value={item.region}>
                                {item.region}
                              </MenuItem>
                            );
                          })}
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      width: "20%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",

                      borderRight: "2px solid #EDBD10",
                      padding: "8px 2px 10px 10px",
                      borderBottom: "none",
                    }}
                  >
                    <FormControl variant="standard">
                      <Select
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.3rem",
                        }}
                        // labelId="material-select-label"
                        value={state}
                        label=" Select a State"
                        onChange={(e) => {
                          setState(e.target.value);

                          getRegionDetails(model, "state", e.target.value);

                          setPage(0);
                        }}
                        disableUnderline
                      >
                        <MenuItem value={"All"}>All</MenuItem>
                        {stateList &&
                          stateList.map((item, key) => {
                            return (
                              <MenuItem key={key} value={item.state}>
                                {item.state}
                              </MenuItem>
                            );
                          })}
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      width: "25%",
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",

                      // borderRight: "2px solid #EDBD10",
                      padding: "8px 2px 10px 10px",
                      borderBottom: "none",
                    }}
                  >
                    <FormControl variant="standard">
                      <Select
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.3rem",
                        }}
                        // labelId="material-select-label"
                        value={dealer}
                        label=" Select a Dealer"
                        onChange={(e) => {
                          setDealer(e.target.value);
                          getRegionDetails(model, "dealer", e.target.value);
                          setPage(0);
                        }}
                        disableUnderline
                      >
                        <MenuItem value={"All"}>All</MenuItem>
                        {dealerList &&
                          dealerList.map((item, key) => {
                            return (
                              <MenuItem key={key} value={item.dealercode}>
                                {item.dealerName}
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
      </Grid>

      <Grid
        item
        xs={12}
        sx={{ marginLeft: "1.3rem", marginRight: "1.3rem", marginTop: "1rem" }}
      >
        <Grid
          item
          xs={6}
          sx={{
            textAlign: "right",
            paddingRight: "2rem",
          }}
        >
          <Grid
            item
            xs={12}
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "right",
              alignContent: "center",
              gap: 10,
            }}
          >
            <Grid item xs={4}>
              <TextField
                sx={{
                  width: 300,
                  height: 40,
                  border: `1px solid ${selectedTheme.main}`,
                  borderRadius: "10px",
                }}
                variant="standard"
                type="text"
                placeholder="Search Here...."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoComplete="off"
                InputProps={{
                  disableUnderline: true,
                  style: {
                    fontFamily: "Times New Roman",
                    fontSize: "1.2rem",
                    paddingLeft: "2rem",
                  },
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton>
                        <SearchIcon
                          sx={{
                            color: `${selectedTheme.main}`,
                          }}
                        />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={4}>
              <Select
                variant="outlined"
                style={{
                  width: 200,
                  textAlign: "center",
                  fontFamily: "Times New Roman",
                  fontSize: "1.3rem",
                  padding: 0,
                  height: 40,
                  borderRadius: "10px",
                }}
                value={dropdownValue}
                onChange={(e) => setDropdownValue(e.target.value)}
                inputProps={{ "aria-label": "Without label" }}
                sx={{
                  fontFamily: "Times New Roman",
                  fontSize: "1.15rem",
                  paddingLeft: "1rem",
                  color: dropdownValue === "device" ? "#A9A9A9" : "black", // Conditionally change color
                  borderRadius: "10px",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: `${selectedTheme.main}`,
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: `${selectedTheme.main}`,
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: `${selectedTheme.main}`,
                  },
                }}
              >
                <MenuItem
                  value={"device"}
                  sx={{ fontFamily: "Times New Roman", fontSize: "1.2rem" }}
                >
                  Device
                </MenuItem>
                <MenuItem
                  value={"basic"}
                  sx={{ fontFamily: "Times New Roman", fontSize: "1.2rem" }}
                >
                  Basic
                </MenuItem>
                <MenuItem
                  value={"medium"}
                  sx={{ fontFamily: "Times New Roman", fontSize: "1.2rem" }}
                >
                  Medium
                </MenuItem>
                <MenuItem
                  value={"Premium"}
                  sx={{ fontFamily: "Times New Roman", fontSize: "1.2rem" }}
                >
                  Premium
                </MenuItem>
              </Select>
            </Grid>

            <Grid item xs={4}>
              <Tooltip
                title={
                  <Typography
                    sx={{ fontSize: "1rem", fontFamily: "Times New Roman" }}
                  >
                    More Options
                  </Typography>
                }
              >
                <Icon
                  icon="mdi:table-filter"
                  color={selectedTheme.main} // You can use `selectedTheme.main` or any other color
                  width="40"
                  height="40"
                  onClick={handlePopup}
                  style={{ cursor: "pointer" }}
                />
              </Tooltip>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      <Grid
        item
        xs={12}
        style={{
          marginTop: "0.5rem",
          marginLeft: "1.3rem",
          marginRight: "1.3rem",
        }}
      >
        <Paper>
          <TableContainer
            sx={{
              height: 650,
              overflowX: userFlagAccess === 1 ? "auto" : "hidden",
            }} // Conditionally enable x-axis scrolling
          >
            {loading ? (
              // Display a loading indicator while data is being fetched
              <Box
                sx={{
                  marginTop: "5rem",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <CircularProgress
                  style={{
                    height: 100,
                    width: 100,
                    color: `${selectedTheme.main}`,
                  }}
                />
              </Box>
            ) : (
              <Table
                stickyHeader
                sx={{
                  minWidth: "max-content", // Ensure table can extend based on content
                }}
              >
                <TableHead>
                  <TableRow>
                    {columns.map(
                      (column) =>
                        visibleColumns.includes(column.label) && (
                          <TableCell
                            style={{
                              fontSize: "1.5rem",
                              fontFamily: "Times New Roman",
                              color: `${selectedTheme.fontColor}`,
                              backgroundColor: `${selectedTheme.main}`,
                              width: column.width || "auto", // Apply column-specific width
                              cursor: "pointer",
                              // Ensure columns are styled consistently
                              textAlign: column.align || "left",
                            }}
                            key={column.label}
                            onClick={(event) => {
                              if (column.label === "Run Hrs") {
                                handleFilterIconClick(event);
                              } else if (column.label === "Location") {
                                handleLocationFilterIconClick(event);
                              } else if (column.label === "Engine") {
                                handleEngineFilterIconClick(event);
                              } else if (column.label === "Branch") {
                                handleBranchFilterIconClick(event);
                              } else if (column.label === "Last Updated On") {
                                handleSort();
                              }
                            }}
                          >
                            {column.label === "Run Hrs" ||
                            column.label === "Location" ||
                            column.label === "Engine" ||
                            column.label === "Branch" ||
                            column.label === "Last Updated On" ? (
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
                  </TableRow>
                </TableHead>
                <TableBody
                  sx={{
                    "& .MuiTableRow-root": {
                      "&:hover": {
                        backgroundColor: `${selectedTheme.light} !important`,
                        cursor: "pointer",
                      },
                    },
                  }}
                >
                  {filteredData.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={columns.length}
                        align="center"
                        style={{
                          fontSize: "1.5rem",
                          fontFamily: "Times New Roman",
                          color: "red",
                          borderBottom: "1px solid #EDBD10",
                          letterSpacing: 1.5,
                        }}
                      >
                        No data available.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredData
                      .filter((item) => {
                        const lowerCaseQuery = searchQuery.toLowerCase();
                        return Object.values(item).some(
                          (value) =>
                            typeof value === "string" &&
                            value.toLowerCase().includes(lowerCaseQuery)
                        );
                      })
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((item, index) => (
                        <TableRow
                          key={index}
                          onClick={() => {
                            sessionStorage.setItem(
                              "custname",
                              item.CustomerName
                            );

                            const BasicCode =
                              item["assignedCode"].toUpperCase();
                            const ProductCode = item.prodcode.toUpperCase();

                            dispatch(
                              setDefaultData({
                                assignedCode: BasicCode,
                                productCode: ProductCode,
                                make: make,
                                who: who,
                                swap_cust: item.cust_code,
                                userId: userId,
                                upd_on: item.upd_on,
                              })
                            );
                            handleNavigateCustomerDetails(
                              BasicCode,
                              item.cust_code,
                              item
                            );
                          }}
                        >
                          {columns.map(
                            (column) =>
                              visibleColumns.includes(column.label) && (
                                <TableCell
                                  align={
                                    column.label === "Run Hrs" ||
                                    column.label === "Fuel Level" ||
                                    column.label === "Odometer" ||
                                    column.label === "Conc.pump Hrs"
                                      ? "right"
                                      : column.label === "Engine"
                                      ? "center"
                                      : "left"
                                  }
                                  style={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                    color: "#000000",
                                    borderBottom: "1px solid #EDBD10",
                                    paddingRight:
                                      column.label === "Run Hrs" ||
                                      column.label === "Fuel Level" ||
                                      column.label === "Odometer" ||
                                      column.label === "Conc.pump Hrs"
                                        ? "55px"
                                        : "inherit",
                                    color:
                                      column.label === "Engine" &&
                                      item["Engine"] === "1"
                                        ? "green"
                                        : column.label === "Engine" &&
                                          item["Engine"] === "0"
                                        ? "red"
                                        : "inherit",
                                  }}
                                  key={column.label}
                                  onClick={(event) => {
                                    if (
                                      column.label === "Change Password" ||
                                      column.label === "Actions"
                                    ) {
                                      event.stopPropagation();
                                    }
                                  }}
                                >
                                  {column.label === "Engine" ? (
                                    <IconButton
                                      color="inherit"
                                      style={{ padding: 0 }}
                                    >
                                      {item[column.label] === "1" ||
                                      item[column.label] === "ON" ? (
                                        <PowerSettingsNewIcon
                                          style={{ color: "#008064" }}
                                        />
                                      ) : item[column.label] === "0" ||
                                        item[column.label] === "OFF" ? (
                                        <PowerSettingsNewIcon
                                          style={{ color: "red" }}
                                        />
                                      ) : null}
                                    </IconButton>
                                  ) : column.label === "Level" ? (
                                    <Rating
                                      value={item["Level"]}
                                      icon={
                                        <Brightness1Icon
                                          sx={{
                                            width: "0.5em",
                                            height: "0.5em",
                                            color: "green",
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
                                      }
                                      max={3}
                                      readOnly
                                    />
                                  ) : column.label === "Change Password" ? (
                                    <div
                                      style={{
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.34rem",
                                      }}
                                    >
                                      <RadioGroup
                                        row
                                        aria-label="notification-method"
                                        name="notification-method"
                                        value={selectedMethods[index] || "mail"}
                                        onChange={(event) =>
                                          handleNotificationMethodChange(
                                            event,
                                            index
                                          )
                                        }
                                      >
                                        <FormControlLabel
                                          value="sms"
                                          control={
                                            <Radio
                                              sx={{
                                                color: "#6A9C89",
                                                "&.Mui-checked": {
                                                  color: "#6A9C89",
                                                },
                                              }}
                                            />
                                          }
                                          label="SMS"
                                          sx={{
                                            "& .MuiTypography-root": {
                                              fontSize: "1.2rem",
                                            },
                                          }}
                                        />
                                        <FormControlLabel
                                          value="mail"
                                          control={
                                            <Radio
                                              sx={{
                                                color: "#6A9C89",
                                                "&.Mui-checked": {
                                                  color: "#6A9C89",
                                                },
                                              }}
                                            />
                                          }
                                          label="Mail"
                                          sx={{
                                            "& .MuiTypography-root": {
                                              fontSize: "1.2rem",
                                            },
                                          }}
                                        />
                                      </RadioGroup>
                                    </div>
                                  ) : column.label === "Actions" ? (
                                    <Button
                                      onClick={() => {
                                        handleResetPassword(item.u_u);
                                      }}
                                      variant="contained"
                                      sx={{
                                        backgroundColor: "#6A9C89",
                                        textTransform: "capitalize",
                                        fontFamily: "Times New Roman",
                                        fontSize: "1.15rem",
                                        padding: 1,
                                      }}
                                    >
                                      Reset Password
                                    </Button>
                                  ) : (
                                    item[
                                      column.label === "SI.No"
                                        ? "mac_ser"
                                        : column.label === "Model"
                                        ? "mac_type"
                                        : column.label === "Last Updated On"
                                        ? "upd_on"
                                        : column.label === "Cust. Mail"
                                        ? "c_m"
                                        : column.label === "Cust. Mob"
                                        ? "c_p"
                                        : column.label === "User Name"
                                        ? "u_u"
                                        : column.label === "User Mail"
                                        ? "u_m"
                                        : column.label === "User Mob"
                                        ? "u_p"
                                        : column.label === "Exp.Date"
                                        ? "exp"
                                        : column.label === "Instal.Date"
                                        ? "inst"
                                        : column.label
                                    ]
                                  )}
                                </TableCell>
                              )
                          )}
                        </TableRow>
                      ))
                  )}
                  {emptyRows > 0 && (
                    <TableRow style={{ height: 53 * emptyRows }}>
                      <TableCell colSpan={columns.length} />
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </TableContainer>
          <Grid
            container
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignContent: "center",
              alignItems: "center",
            }}
          >
            <Grid item>
              {typoLoading && (
                <Typography
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.4rem",
                    color: "#003852",
                    paddingLeft: "2rem",
                    animation: "blinker 1.5s linear infinite",
                    "@keyframes blinker": {
                      "50%": { opacity: 0 },
                    },
                  }}
                >
                  Loading...
                </Typography>
              )}
            </Grid>
            <Grid item>
              <Grid
                container
                style={{
                  display: "flex",
                  justifyContent: "right",
                  alignContent: "center",
                  alignItems: "center",
                }}
              >
                <Grid item>
                  <Tooltip
                    title={
                      <span style={{ fontSize: "1.3rem" }}>Download Excel</span>
                    }
                  >
                    <IconButton onClick={handleCSVDownload}>
                      <InlineIcon
                        width={25}
                        height={25}
                        icon="ic:file-download"
                        color={selectedTheme.main}
                      />
                    </IconButton>
                  </Tooltip>
                </Grid>
                <Grid item>
                  <TablePagination
                    component="div"
                    count={filteredData.length}
                    page={page}
                    rowsPerPageOptions={["9", "20"]}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Paper>
      </Grid>
    </React.Fragment>
  );
};

export default OemviewTable;
