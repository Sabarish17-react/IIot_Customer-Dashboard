import Grid from "@mui/material/Grid";
import React, { useEffect, useRef, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Customer_NavBar from "../../Components/NavBars/Customer_NavBar";
import { DealerTC, DistrictsTableOem } from "../../Styles/Styles";
import { getStyle } from "../../Utilities/DynamicTheme";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import ArrowBack from "@mui/icons-material/ArrowBackIosRounded";
import FilterIcon from "@mui/icons-material/FilterAltRounded";

import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Footer from "../../Components/Footer";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useLocation, useNavigate } from "react-router-dom";
import StateChart from "../../Components/RegionMaps/StateChart";
import TableCell from "@mui/material/TableCell";

import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import TextField from "@mui/material/TextField";
import dayjs from "dayjs";
import { setDefaultData } from "../../App/Features/setDefaultAsset";
import Oem_Navbar from "../../Components/NavBars/Oem_Navbar";
import Papa from "papaparse";
import { Button, Tooltip } from "@mui/material";
import { Icon, InlineIcon } from "@iconify/react";
const headerDeal = [
  { id: "name", label: "List of Customers" },
  { id: "code", label: "Region" },
  { id: "size", label: "No. of Machines" },
];

const OemDashDistwise = () => {
  const [openErr, setOpenErr] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [errorStatus, setErrorStatus] = useState(null);
  const [dealer, setDealer] = useState(null);
  const [tableDealer, setTableDealer] = useState([]);
  const [dataTable, setDataTable] = useState({ table: [], equips: [] });

  const [DTName, setDTName] = useState("Select Region");
  const [custData, setCustData] = useState([]);
  const [expanded, setExpanded] = React.useState(false);
  const [selectedCust, setSelectedCust] = useState(null);
  const [macType, setMacType] = useState(null);
  const [showCust, setShowCust] = useState(false);
  const [macData, setMacData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchaccordionDetails, setSearchaccordianDetails] = useState("");
  const [rows, setRows] = useState([]);
  const [fuelcode, setFuelCode] = useState("");
  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
    setSelectedCust(panel);
    isExpanded && getCustomerData(panel);
  };

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [filters, setFilters] = useState({
    model: "",
    serial: "",
    run_hrs: "",
    fuel: "",
    odometer: "",
    upd_on: "",
    yom: "",
  });
  const [alignment, setAlignment] = React.useState("customers");

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const location = useLocation();

  const { marker, stName, data, dealerList } = location.state || {};
  console.log(dealerList);

  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const who = useSelector((state) => state.defaultAsset.who);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const custCodelog = useSelector((state) => state.defaultCustomer.custCode);

  const selectedTheme = getStyle(make);
  // const isFirstRun = useRef(true);

  const handleToggle = (event, newAlignment) => {
    setAlignment(newAlignment);
    newAlignment === "customers" && setShowCust(true);

    newAlignment === "machines" && macType && setShowCust(false);
  };

  const handleCloseErr = () => {
    setOpenErr(false);
  };

  // const url2 =
  //   "https://customer-api.xcmgindia.com/RestServiceImpl.svc/oem_master_data";

  const getTableDistrictwise = () => {
    const params = {
      json_type: "get district data",
      State: stName,
      prod_code: productCode,
      login_id: userId,
      login_type: who,
      cust_code: who === "dealer" ? custCodelog : "",
    };
    console.log(JSON.stringify(params));

    let url2;
    if (productCode === "P002") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P003") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P004") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P008") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P012") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P013") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P009") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P007") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else {
      url2 =
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/oem_master_data";
    }

    axios
      .post(url2, params, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        console.log(JSON.stringify(res.data));
        const JsonData = JSON.parse(res.data);
        console.log(JsonData);

        if (JsonData && JsonData.json_sts === "1") {
          setTableDealer(JsonData.data1);
          getTableDealerwise(data);
          setDealer(data);
          //   setMacType("");
        } else {
          setErrorStatus("error");
          setOpenErr(true);
          setErrorMsg(JsonData.error_msg);
        }
      });
  };

  const getTableDealerwise = (code) => {
    setShowCust(true);
    const DCode = code.toUpperCase();
    const params = {
      json_type: "get customer data",
      prod_code: productCode,
      dealer: DCode,
      login_id: userId,
      state: stName,
      login_type: who,
    };
    console.log(JSON.stringify(params));
    let url2;
    if (productCode === "P002") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P003") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P004") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P008") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P012") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P013") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P009") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P007") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else {
      url2 =
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/oem_master_data";
    }

    axios
      .post(url2, params, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        console.log(JSON.stringify(res.data));
        const JsonData = JSON.parse(res.data);
        console.log(JsonData);
        if (JsonData.json_sts === "1") {
          setDataTable(() => ({
            table: JsonData.data2,
            equips: JsonData.data1,
          }));
          setMacType("");
        } else {
          setDataTable([]);
          setErrorStatus("error");
          setOpenErr(true);
          setErrorMsg(JsonData.error_msg);
        }
      });
  };

  const getCustomerData = (code) => {
    const params = {
      json_type: "get machine data",
      prod_code: productCode,
      cust_code: code,
      dealer: dealer,
      login_id: userId,
      state: stName,
      login_type: who,
    };
    console.log(JSON.stringify(params));
    let url2;
    if (productCode === "P002") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P003") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P004") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P008") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P012") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P013") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P009") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P007") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else {
      url2 =
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/oem_master_data";
    }
    axios
      .post(url2, params, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        console.log(JSON.stringify(res.data));
        const JsonData = JSON.parse(res.data);
        console.log(JsonData);
        if (JsonData.json_sts === "1") {
          let table = JSON.parse(res.data).data.map((item) => ({
            mac_type: item.mach_type,
            mac_ser: item.mach_sl,
            run_hrs: item.run_hrs,
            fuel: item.fuel,
            odometer: item.odometer,
            upd_on: item.upd_on,
            live_table: item.live_table,
            mac_name: item.mac_name,
            mac_code: item.mac_code,
            assignedCode: item.prod,
            prodcode: item.assign,
            prod_name: item.prod_name,
            cust_code: item.cust_code,
            yom: item.yom,
          }));

          setCustData(table);

          console.log(JsonData.data);
        } else {
          setCustData([]);

          setErrorStatus("error");
          setOpenErr(true);
          setErrorMsg(JsonData.error_msg);
        }
      });
  };
  const getDealerMachData = (type, fuel) => {
    // alert(fuel);
    setShowCust(false);
    setSearchQuery("");
    const params = {
      json_type: "get dealer machine data",
      prod_code: productCode,
      dealer: dealer,
      // mach_type: type,
      fuel_code: fuel,
      state: stName,
      login_id: userId,
      login_type: who,
    };
    console.log(JSON.stringify(params));
    let url2;
    if (productCode === "P002") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P003") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P004") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P008") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P012") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P013") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P009") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else if (productCode === "P007") {
      url2 = `https://customer-api.xcmgindia.com/RestServiceImpl.svc/${productCode}_oem_master_data`;
    } else {
      url2 =
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/oem_master_data";
    }
    axios
      .post(url2, params, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        console.log(JSON.stringify(res.data));
        const JsonData = JSON.parse(res.data);
        // console.log(JsonData);
        if (JsonData.json_sts === "1") {
          let table = JSON.parse(res.data).data.map((item) => ({
            mac_type: item.mach_type,
            mac_ser: item.mach_sl,
            run_hrs: item.run_hrs,
            fuel: item.fuel,
            odometer: item.odometer,
            upd_on: item.upd_on,
            live_table: item.live_table,
            mac_name: item.mac_name,
            mac_code: item.mach_code,
            assignedCode: item.prod,
            prodcode: item.assign,
            prod_name: item.prod_name,
            cust_code: item.cust_code,
            cust_name: item.cust_name,
            yom: item.yom,
          }));
          setMacData(table);
          console.log(JsonData.data);
        } else {
          setMacData([]);
          setErrorStatus("error");
          setOpenErr(true);
          setErrorMsg(JsonData.error_msg);
        }
      });
  };
  const saveDataToLocalStorage = (data) => {
    localStorage.setItem("rowsData", JSON.stringify(data));
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleSearchAccordionChange = (event) => {
    setSearchaccordianDetails(event.target.value);
  };

  const handleCSVDownload = () => {
    // Create a CSV data array with headers and rows
    const csvData = [];

    // Add the CSV headers
    csvData.push(["List of Customers", "No. of Machines"]);

    // Add the data for each customer
    dataTable &&
      dataTable.table
        .filter((row) =>
          row.cust_name.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .forEach((row) => {
          csvData.push([row.cust_name, row.no_mach]);
        });

    // Create a CSV string
    const csvString = Papa.unparse(csvData);

    // Create a Blob with the CSV string
    const blob = new Blob([csvString], { type: "text/csv" });

    // Create a URL for the Blob
    const url = URL.createObjectURL(blob);

    // Create a temporary anchor element for downloading the CSV
    const a = document.createElement("a");
    a.style.display = "none";
    a.href = url;
    a.download = " List of customer data.csv";

    // Trigger a click event on the anchor element
    document.body.appendChild(a);
    a.click();

    // Clean up
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const handleCSVDownloadEquipments = () => {
    // Create a CSV data array with headers and rows
    const csvData = [];

    // Add the CSV headers
    csvData.push([
      "Model",
      "Serial Number",
      "Run Hours",
      "Fuel",
      "Odometer",
      "Updated On",
      "YOM",
    ]);

    // Add the data for each row in the table
    macData &&
      macData
        .filter(
          (row) =>
            row.mach_type.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.mach_sl.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .forEach((row) => {
          csvData.push([
            row.mach_type,
            row.mach_sl,
            row.run_hrs,
            row.fuel,
            row.odometer,
            row.upd_on,
            row.yom,
          ]);
        });

    // Create a CSV string
    const csvString = Papa.unparse(csvData);

    // Create a Blob with the CSV string
    const blob = new Blob([csvString], { type: "text/csv" });

    // Create a URL for the Blob
    const url = URL.createObjectURL(blob);

    // Create a temporary anchor element for downloading the CSV
    const a = document.createElement("a");
    a.style.display = "none";
    a.href = url;
    a.download = "Equipment Model data.csv";

    // Trigger a click event on the anchor element
    document.body.appendChild(a);
    a.click();

    // Clean up
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    getTableDistrictwise();
    const userName = sessionStorage.getItem("uname");
    sessionStorage.setItem("custname", userName);
  }, []);
  // useEffect(() => {
  //   if (isFirstRun.current) {
  //     isFirstRun.current = false;
  //     return;
  //   }

  //   getTableDistrictwise();
  // }, [stName, productCode]);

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
            cust_name: item.cust_name,
            cust_name: parsedData.cust_name,
          }));
          setRows(rowsData);
          saveDataToLocalStorage(rowsData);

          const itemToNavigate = rowsData[0]; // Modify this if you have specific logic to select an item
          sessionStorage.setItem("custname", itemToNavigate.cust_name);
          if (BasicCode === "P002") {
            navigate(`/SLMDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P003") {
            navigate(`/ExcavatorDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P004") {
            navigate(`/BoomPumpDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P005") {
            navigate(`/SmartTrackDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P007") {
            navigate(`/StPumpDash2`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P008") {
            navigate(`/WheelLoaderDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P009") {
            navigate(`/HddDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P012") {
            navigate(`/CrawlerCraneDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P013") {
            navigate(`/PilingRigDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P019") {
            navigate(`/ReachStackerDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P021") {
            navigate(`/BasicTrackDash`, { state: { item: itemToNavigate } });
          }
        } else if (parsedData.json_sts === "2") {
          setRows([]); // Set rows to empty array if data is not available
          saveDataToLocalStorage([]);
        }

        console.log(parsedData.data);
      });
  };

  const handleNavigateMacDetails = (BasicCode, custCodeNav, item) => {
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
          let rowsData = parsedData.data.map((item1) => ({
            mac_type: item1.mac_type,
            mac_ser: item1.mac_sl,
            upd_on: item1.upd_on,
            live_table: item1.live_code,
            mac_name: item1.mac_name,
            mac_code: item1.mac_code,
            cust_code: item1.cust_code,
            assignedCode: item1.prod,
            prodcode: item1.assign,
            prod_name: item1.prod_name,
            cust_name: parsedData.cust_name,
          }));

          setRows(rowsData);
          saveDataToLocalStorage(rowsData);

          // Use the `item1` from `rowsData` if you want to navigate based on it
          // Assuming you want to navigate with the first item in the rowsData array
          const itemToNavigate = rowsData[0]; // Modify this if you have specific logic to select an item
          sessionStorage.setItem("custname", itemToNavigate.cust_name);
          if (BasicCode === "P002") {
            navigate(`/SLMDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P003") {
            navigate(`/ExcavatorDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P004") {
            navigate(`/BoomPumpDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P005") {
            navigate(`/SmartTrackDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P007") {
            navigate(`/StPumpDash2`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P008") {
            navigate(`/WheelLoaderDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P009") {
            navigate(`/HddDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P012") {
            navigate(`/CrawlerCraneDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P013") {
            navigate(`/PilingRigDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P019") {
            navigate(`/ReachStackerDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P021") {
            navigate(`/BasicTrackDash`, { state: { item: itemToNavigate } });
          }
        } else if (parsedData.json_sts === "2") {
          setRows([]); // Set rows to empty array if data is not available
          saveDataToLocalStorage([]);
        }

        console.log(parsedData.data);
      });
  };

  return (
    <React.Fragment>
      <Grid>
        <Oem_Navbar notification={false} whoNav={who} />
        {errorMsg && (
          <Snackbar
            open={openErr}
            autoHideDuration={6000}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            onClose={handleCloseErr}
            sx={{ minWidth: 500, maxWidth: "fit-content" }}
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
        <Grid container sx={{ gap: 2, pl: 1, pr: 1 }}>
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            lg={2.5}
            sx={{ height: 900, overflow: "auto" }}
          >
            <Paper elevation={3} sx={{ overflowY: "hidden" }}>
              <TableContainer sx={{ borderRadius: "5px" }}>
                <Table stickyHeader aria-label="sticky table">
                  <TableHead>
                    <TableRow>
                      <DistrictsTableOem
                        bordcolor={selectedTheme.main}
                        color={selectedTheme.fontColor}
                        align="left"
                      >
                        Districts
                      </DistrictsTableOem>
                      <DistrictsTableOem
                        bordcolor={selectedTheme.main}
                        color={selectedTheme.fontColor}
                        align="right"
                      >
                        No. Of Machines
                      </DistrictsTableOem>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tableDealer.length !== 0 &&
                      tableDealer
                        .sort((a, b) => a.state - b.state)
                        .map((row, key) => {
                          return (
                            <TableRow hover key={key}>
                              <DistrictsTableOem
                                bordcolor={"white"}
                                bgcolor={"white"}
                              >
                                {row.district}
                              </DistrictsTableOem>
                              <DistrictsTableOem
                                align="right"
                                bordcolor={"white"}
                                bgcolor={"white"}
                              >
                                {row.no_mach}
                              </DistrictsTableOem>
                            </TableRow>
                          );
                        })}
                    {tableDealer.length === 0 && (
                      <TableRow>
                        <DistrictsTableOem
                          bordcolor={"white"}
                          bgcolor={"white"}
                          colSpan={2}
                          align="center"
                        >
                          No Data
                        </DistrictsTableOem>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={4} lg={3.5} sx={{ gap: 2 }}>
            <Paper elevation={3} sx={{ height: 400, p: 1 }}>
              <Grid
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Grid
                  sx={{
                    height: 30,
                    borderBottom: `1px solid ${selectedTheme.main}`,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <ArrowBack
                    sx={{
                      cursor: "pointer",
                      p: 0.4,
                      mb: 1,
                      width: 30,
                      height: "100%",
                      "&:hover": {
                        backgroundColor: `${selectedTheme.light}`,
                        // color: "white",
                        borderRadius: "15px",
                      },
                    }}
                    onClick={() => navigate(`/OemDashStatewise/${productCode}`)}
                  />
                </Grid>
                <Grid
                  sx={{
                    width: "98%",
                    cursor: "default",
                    textAlign: "center",
                    fontSize: 22,
                    pb: 0.5,
                    mb: 1,
                    height: 38,
                    borderBottom: `1px solid ${selectedTheme.main}`,
                  }}
                >
                  {stName}
                </Grid>
              </Grid>

              <Grid>
                <StateChart
                  setDistrictName={setDTName}
                  selectedState={stName}
                  markers={marker}
                />
              </Grid>
            </Paper>
            <Paper
              elevation={3}
              sx={{
                height: 482,
                p: 1,
                mt: 2,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "space-between",
              }}
            >
              <TableContainer
                sx={{
                  borderBottom: `1px solid ${selectedTheme.main}`,
                  maxHeight: 241,
                  overflowY: "auto",
                }}
              >
                <Table stickyHeader>
                  <TableHead
                    style={{
                      width: "100%",
                    }}
                  >
                    <TableRow>
                      <TableCell
                        colSpan={2}
                        sx={{
                          borderBottom: "none",
                          textAlign: "center",
                          fontSize: "1.5rem",
                          fontFamily: "Times New Roman",
                          lineHeight: 0.5,
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                        }}
                      >
                        Dealers
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      {dealerList.length === 0 && (
                        <TableCell
                          rowSpan={2}
                          sx={{
                            borderBottom: "none",
                            p: "9px",
                            textAlign: "center",
                            fontSize: "1.2rem",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          No Data
                        </TableCell>
                      )}
                    </TableRow>
                    {dealerList.length !== 0 &&
                      dealerList.map((item, key) => {
                        return (
                          <TableRow
                            key={key}
                            onClick={() => {
                              setDealer(item.dealer_code);
                              getTableDealerwise(item.dealer_code);
                            }}
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                item.dealer_code === dealer
                                  ? `${selectedTheme.light}`
                                  : "white",
                              "&:hover": {
                                backgroundColor: `${selectedTheme.extraLight}`,
                              },
                            }}
                          >
                            <TableCell
                              sx={{
                                borderBottom: "none",
                                borderTopLeftRadius: "5px",
                                borderBottomLeftRadius: "5px",
                                p: "9px",
                                fontSize: "1.2rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {item.dealer}
                            </TableCell>
                            <TableCell
                              sx={{
                                borderBottom: "none",
                                borderTopRightRadius: "5px",
                                borderBottomRightRadius: "5px",
                                p: "9px",
                                textAlign: "right",
                                fontSize: "1.2rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              {item.count}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                  </TableBody>
                </Table>
              </TableContainer>
              <TableContainer
                sx={{ flex: "1", overflowY: "auto", maxHeight: 441 }}
              >
                <Table stickyHeader>
                  <TableHead style={{ width: "100%" }}>
                    <TableRow>
                      <TableCell
                        colSpan={2}
                        sx={{
                          textAlign: "center",
                          lineHeight: 0.5,
                          borderBottom: "none",
                          fontWeight: 500,
                          fontSize: "1.4rem",
                          fontFamily: "Times New Roman",
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                        }}
                      >
                        Equipments
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      {dataTable && dataTable.equips.length === 0 && (
                        <TableCell
                          rowSpan={2}
                          sx={{
                            borderBottom: "none",
                            p: "9px",
                            textAlign: "center",
                            fontSize: "1.2rem",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          No Data
                        </TableCell>
                      )}
                    </TableRow>
                    {dataTable.equips.length !== 0 &&
                      dataTable.equips.map((item, key) => {
                        return (
                          <TableRow
                            key={key}
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                item.mch_type === macType
                                  ? `${selectedTheme.light}`
                                  : "inherit",
                              "&:hover": {
                                backgroundColor: `${selectedTheme.extraLight}`,
                              },
                            }}
                            onClick={() => {
                              setMacType(item.mch_type);
                              setFuelCode(item.f_code);
                              getDealerMachData(item.mch_type, item.f_code);
                            }}
                          >
                            <TableCell
                              sx={{
                                borderBottom: "none",
                                p: "9px",
                                fontSize: "1.2rem",
                                fontFamily: "Times New Roman",
                                borderTopLeftRadius: "5px",
                                borderBottomLeftRadius: "5px",
                              }}
                            >
                              {item.mch_type}
                            </TableCell>
                            <TableCell
                              sx={{
                                borderBottom: "none",
                                p: "9px",
                                textAlign: "right",
                                fontSize: "1.2rem",
                                fontFamily: "Times New Roman",
                                borderTopRightRadius: "5px",
                                borderBottomRightRadius: "5px",
                              }}
                            >
                              {item.no_mach}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={12} md={4} lg={5.8}>
            <Paper
              elevation={3}
              sx={{
                width: "100%",
                borderRadius: "5px",
                minHeight: 900,
                maxHeight: 900,
                overflowY: "auto",
                textTransform: "capitalize",
              }}
            >
              <Grid
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "right",
                }}
              >
                <Grid sx={{ textAlign: "right", mt: 1, mb: 1, mr: 3 }}>
                  <TextField
                    sx={{
                      width: 350,
                      height: 40,
                      border: `1px solid ${selectedTheme.main}`,
                      borderRadius: "20px",
                    }}
                    variant="standard"
                    type="text"
                    placeholder="Search for a Customer Name..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    autoComplete="off"
                    InputProps={{
                      disableUnderline: true,
                      style: {
                        fontFamily: "Times New Roman",
                        fontSize: "1.15rem",
                        paddingLeft: "2rem",
                        // paddingTop: "0.5rem",
                      },
                    }}
                  />
                </Grid>
                <Grid>
                  <Tooltip
                    title={
                      <span style={{ fontSize: "1.3rem" }}>Download Excel</span>
                    }
                  >
                    <IconButton>
                      <InlineIcon
                        width={25}
                        height={25}
                        onClick={() => {
                          showCust
                            ? handleCSVDownload()
                            : handleCSVDownloadEquipments();
                        }}
                        icon="ic:file-download"
                        color="#000000"
                      />
                    </IconButton>
                  </Tooltip>
                </Grid>
              </Grid>

              {showCust && (
                <TableContainer
                  sx={{
                    borderRadius: "5px",
                    height: 800,
                    overflowY: "auto",
                  }}
                >
                  <Table stickyHeader aria-label="sticky table">
                    <TableHead>
                      <TableRow>
                        <DealerTC
                          sx={{ textAlign: "left !important" }}
                          bordcolor={selectedTheme.main}
                          color={selectedTheme.fontColor}
                        >
                          List of Customers
                        </DealerTC>

                        <DealerTC
                          sx={{ textAlign: "right !important" }}
                          bordcolor={selectedTheme.main}
                          color={selectedTheme.fontColor}
                        >
                          <Grid
                            sx={{
                              display: "flex",
                              flexDirection: "row",
                              justifyContent: "right",
                              alignItems: "center",
                            }}
                          >
                            <Grid>No. of Machines</Grid>
                          </Grid>
                        </DealerTC>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell
                          colSpan={2}
                          sx={{ pr: 1, pl: 1, pt: 0, pb: 0 }}
                        >
                          {dataTable &&
                            dataTable.table
                              .filter((row) =>
                                row.cust_name
                                  .toLowerCase()
                                  .includes(searchQuery.toLowerCase())
                              )
                              .map((row) => {
                                const custNamelog = row.cust_name;

                                return (
                                  <Accordion
                                    key={row.cust_code}
                                    expanded={expanded === row.cust_code}
                                    onChange={handleChange(row.cust_code)}
                                  >
                                    <AccordionSummary
                                      expandIcon={<ExpandMoreIcon />}
                                      aria-controls="panel1bh-content"
                                      id="panel1bh-header"
                                      sx={
                                        {
                                          // backgroundColor:
                                          //   row.cust_code === selectedCust
                                          //     ? `${selectedTheme.light}`
                                          //     : "white",
                                        }
                                      }
                                    >
                                      <Typography
                                        sx={{
                                          width: "95%",
                                          flexShrink: 0,
                                          fontFamily: "Times New Roman",
                                          fontSize:
                                            row.cust_code === selectedCust
                                              ? "1.3rem"
                                              : "1.1rem",
                                          fontWeight:
                                            row.cust_code === selectedCust
                                              ? "bold"
                                              : "inherit",
                                        }}
                                      >
                                        {row.cust_name}
                                      </Typography>
                                      <Typography
                                        sx={{
                                          width: "5%",
                                          fontSize:
                                            row.cust_code === selectedCust
                                              ? "1.3rem"
                                              : "1.1rem",
                                          fontWeight:
                                            row.cust_code === selectedCust
                                              ? "bold"
                                              : "inherit",
                                        }}
                                      >
                                        {row.no_mach}
                                      </Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                      <Grid
                                        sx={{
                                          textAlign: "right",
                                          padding: 0,
                                          mb: 1,
                                          mr: 2,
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
                                          placeholder="Search for a Model Name..."
                                          value={searchaccordionDetails}
                                          onChange={handleSearchAccordionChange}
                                          autoComplete="off"
                                          InputProps={{
                                            disableUnderline: true,
                                            style: {
                                              fontFamily: "Times New Roman",
                                              fontSize: "1.15rem",
                                              paddingLeft: "2rem",
                                              // paddingTop: "0.5rem",
                                            },
                                          }}
                                        />
                                      </Grid>
                                      <TableContainer
                                        sx={{
                                          borderRadius: "5px",
                                          maxHeight: 350,
                                          overflowY: "auto",
                                        }}
                                      >
                                        <Table
                                          stickyHeader
                                          aria-label="sticky table"
                                        >
                                          <TableHead>
                                            <TableRow>
                                              <DealerTC
                                                bordcolor={
                                                  selectedTheme.tableHead
                                                }
                                                color={selectedTheme.fontColor}
                                              >
                                                Model
                                              </DealerTC>
                                              <DealerTC
                                                bordcolor={
                                                  selectedTheme.tableHead
                                                }
                                                color={selectedTheme.fontColor}
                                              >
                                                <Grid className="center">
                                                  <Grid>Serial Number</Grid>
                                                </Grid>
                                              </DealerTC>
                                              <DealerTC
                                                bordcolor={
                                                  selectedTheme.tableHead
                                                }
                                                color={selectedTheme.fontColor}
                                              >
                                                <Grid className="center">
                                                  <Grid>Run Hours</Grid>
                                                </Grid>
                                              </DealerTC>
                                              <DealerTC
                                                bordcolor={
                                                  selectedTheme.tableHead
                                                }
                                                color={selectedTheme.fontColor}
                                              >
                                                <Grid className="center">
                                                  <Grid>Fuel</Grid>
                                                </Grid>
                                              </DealerTC>
                                              <DealerTC
                                                bordcolor={
                                                  selectedTheme.tableHead
                                                }
                                                color={selectedTheme.fontColor}
                                              >
                                                <Grid className="center">
                                                  <Grid>Odometer</Grid>
                                                </Grid>
                                              </DealerTC>
                                              <DealerTC
                                                bordcolor={
                                                  selectedTheme.tableHead
                                                }
                                                color={selectedTheme.fontColor}
                                              >
                                                Updated On
                                              </DealerTC>
                                              <DealerTC
                                                bordcolor={
                                                  selectedTheme.tableHead
                                                }
                                                color={selectedTheme.fontColor}
                                              >
                                                YOM
                                              </DealerTC>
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
                                            {custData.length === 0 ? (
                                              <TableRow hover>
                                                <DealerTC
                                                  bordcolor={"white"}
                                                  bgcolor={"white"}
                                                  colSpan={10}
                                                >
                                                  No data
                                                </DealerTC>
                                              </TableRow>
                                            ) : (
                                              custData &&
                                              custData
                                                .filter(
                                                  (row) =>
                                                    row.mac_type
                                                      .toLowerCase()
                                                      .includes(
                                                        searchaccordionDetails.toLowerCase()
                                                      ) ||
                                                    row.mac_ser
                                                      .toLowerCase()
                                                      .includes(
                                                        searchaccordionDetails.toLowerCase()
                                                      )
                                                )
                                                .map((item, key) => {
                                                  return (
                                                    <TableRow
                                                      key={key}
                                                      onClick={() => {
                                                        sessionStorage.setItem(
                                                          "custname",
                                                          custNamelog
                                                        );

                                                        const BasicCode =
                                                          item.assignedCode.toUpperCase();

                                                        const ProductCode =
                                                          item.prodcode.toUpperCase();

                                                        dispatch(
                                                          setDefaultData({
                                                            assignedCode:
                                                              BasicCode,
                                                            productCode:
                                                              ProductCode,
                                                            make: make,
                                                            who: who,
                                                            swap_cust:
                                                              item.cust_code,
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
                                                      <DealerTC
                                                        bordcolor={"white"}
                                                        bgcolor={
                                                          selectedTheme.light
                                                        }
                                                      >
                                                        {item.mac_type}
                                                      </DealerTC>
                                                      <DealerTC
                                                        bordcolor={"white"}
                                                        bgcolor={
                                                          selectedTheme.light
                                                        }
                                                      >
                                                        {item.mac_ser}
                                                      </DealerTC>
                                                      <DealerTC
                                                        bordcolor={"white"}
                                                        bgcolor={
                                                          selectedTheme.light
                                                        }
                                                      >
                                                        {item.run_hrs}
                                                      </DealerTC>
                                                      <DealerTC
                                                        bordcolor={"white"}
                                                        bgcolor={
                                                          selectedTheme.light
                                                        }
                                                      >
                                                        {item.fuel}
                                                      </DealerTC>
                                                      <DealerTC
                                                        bordcolor={"white"}
                                                        bgcolor={
                                                          selectedTheme.light
                                                        }
                                                      >
                                                        {item.odometer}
                                                      </DealerTC>
                                                      <DealerTC
                                                        bordcolor={"white"}
                                                        bgcolor={
                                                          selectedTheme.light
                                                        }
                                                      >
                                                        {item.upd_on}
                                                      </DealerTC>
                                                      <DealerTC
                                                        bordcolor={"white"}
                                                        bgcolor={
                                                          selectedTheme.light
                                                        }
                                                      >
                                                        {item.yom}
                                                      </DealerTC>
                                                    </TableRow>
                                                  );
                                                })
                                            )}
                                          </TableBody>
                                        </Table>
                                      </TableContainer>
                                    </AccordionDetails>
                                  </Accordion>
                                );
                              })}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
              {showCust === false && (
                <TableContainer
                  sx={{
                    borderRadius: "5px",
                    maxHeight: 898,
                    overflowY: "auto",
                  }}
                >
                  <Table stickyHeader aria-label="sticky table">
                    <TableHead>
                      <TableRow>
                        <DealerTC
                          bordcolor={selectedTheme.tableHead}
                          color={selectedTheme.fontColor}
                        >
                          Model
                        </DealerTC>
                        <DealerTC
                          bordcolor={selectedTheme.tableHead}
                          color={selectedTheme.fontColor}
                        >
                          <Grid className="center">
                            <Grid>Serial Number</Grid>
                          </Grid>
                        </DealerTC>
                        <DealerTC
                          bordcolor={selectedTheme.tableHead}
                          color={selectedTheme.fontColor}
                        >
                          <Grid className="center">
                            <Grid>Run Hours</Grid>
                          </Grid>
                        </DealerTC>
                        <DealerTC
                          bordcolor={selectedTheme.tableHead}
                          color={selectedTheme.fontColor}
                        >
                          <Grid className="center">
                            <Grid>Fuel</Grid>
                          </Grid>
                        </DealerTC>
                        <DealerTC
                          bordcolor={selectedTheme.tableHead}
                          color={selectedTheme.fontColor}
                        >
                          <Grid className="center">
                            <Grid>Odometer</Grid>
                          </Grid>
                        </DealerTC>
                        <DealerTC
                          bordcolor={selectedTheme.tableHead}
                          color={selectedTheme.fontColor}
                        >
                          Updated On
                        </DealerTC>
                        <DealerTC
                          bordcolor={selectedTheme.tableHead}
                          color={selectedTheme.fontColor}
                        >
                          YOM
                        </DealerTC>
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
                      {macData.length === 0 ? (
                        <TableRow hover>
                          <DealerTC
                            bordcolor={"white"}
                            bgcolor={"white"}
                            colSpan={10}
                          >
                            No data
                          </DealerTC>
                        </TableRow>
                      ) : (
                        macData &&
                        macData
                          .filter(
                            (row) =>
                              row.mac_type
                                .toLowerCase()
                                .includes(searchQuery.toLowerCase()) ||
                              row.mac_ser
                                .toLowerCase()
                                .includes(searchQuery.toLowerCase())
                          )

                          .map((item, key) => {
                            const custNamelogMac = item.cust_name;

                            return (
                              <TableRow
                                key={key}
                                onClick={() => {
                                  sessionStorage.setItem(
                                    "custname",
                                    custNamelogMac
                                  );

                                  const BasicCode = item.prodcode.toUpperCase();

                                  const ProductCode =
                                    item.assignedCode.toUpperCase();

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
                                  handleNavigateMacDetails(
                                    BasicCode,
                                    item.cust_code,
                                    item
                                  );
                                }}
                              >
                                <DealerTC
                                  bordcolor={"white"}
                                  bgcolor={selectedTheme.light}
                                >
                                  {item.mac_type}
                                </DealerTC>
                                <DealerTC
                                  bordcolor={"white"}
                                  bgcolor={selectedTheme.light}
                                >
                                  {item.mac_ser}
                                </DealerTC>
                                <DealerTC
                                  bordcolor={"white"}
                                  bgcolor={selectedTheme.light}
                                >
                                  {item.run_hrs}
                                </DealerTC>
                                <DealerTC
                                  bordcolor={"white"}
                                  bgcolor={selectedTheme.light}
                                >
                                  {item.fuel}
                                </DealerTC>
                                <DealerTC
                                  bordcolor={"white"}
                                  bgcolor={selectedTheme.light}
                                >
                                  {item.odometer}
                                </DealerTC>
                                <DealerTC
                                  bordcolor={"white"}
                                  bgcolor={selectedTheme.light}
                                >
                                  {item.upd_on}
                                </DealerTC>
                                <DealerTC
                                  bordcolor={"white"}
                                  bgcolor={selectedTheme.light}
                                >
                                  {item.yom}
                                </DealerTC>
                              </TableRow>
                            );
                          })
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Paper>
          </Grid>
        </Grid>
        <Grid sx={{ mt: 2 }}>
          <Footer />
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

export default OemDashDistwise;
