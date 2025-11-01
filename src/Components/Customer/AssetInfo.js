import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setDefaultData } from "../../App/Features/setDefaultAsset";
import { getStyle } from "../../Utilities/DynamicTheme";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import axios from "axios";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { setDefaultCustomerData } from "../../App/Features/setDefaultCustomer";
import {
  ExcavatorDashTCBody,
  ExcavatorDashTCHeader,
} from "../../Styles/Styles";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  Box,
  Drawer,
  TableCell,
  TableContainer,
  TableHead,
  TextField,
} from "@mui/material";
import { Icon } from "@iconify/react/dist/iconify.js";
import { json, useLocation, useNavigate } from "react-router-dom";
import { useLoadScript } from "@react-google-maps/api";

const AssetInfo = ({ itemDetils, navList }) => {
  console.log(JSON.stringify(itemDetils), "ASSet");
  const [open, setOpen] = useState(false);

  const make = useSelector((state) => state.defaultAsset.make);

  const who = useSelector((state) => state.defaultAsset.who);

  const [input, setInput] = useState(false);

  const [machineList, setMachineList] = useState([]);
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();
  const location = useLocation();

  const navigate = useNavigate();

  const [selecteditemDetils, setSelectedItemDetails] = useState(itemDetils);
  const [webliveupdate, setWebliveUpdate] = useState("");

  const [selectedItem, setSelectedItem] = useState(null);

  const handleRowClick = (item) => {
    setSelectedItemDetails(item);
    getLiveTimeStamp(item);

    let assignedCode;

    if (who === "customer") {
      assignedCode = item.prod_code.toUpperCase();
      dispatch(
        setDefaultData({
          productCode: item.assign.toUpperCase(),
          assignedCode: assignedCode,
          make: item.mac_make,
          updatedOn: item.upd_on,
          who: who,
        })
      );
    } else if (who === "OEM") {
      assignedCode = item.assignedCode.toUpperCase();
      dispatch(
        setDefaultData({
          productCode: item.prodcode.toUpperCase(),
          assignedCode: assignedCode,
          make: make,
          updatedOn: item.upd_on,
          who: who,
        })
      );
    }

    setOpen(false);

    if (navList === "Dashboard") {
      if (assignedCode === "P002") {
        navigate("/SlmDash", { state: { item } });
      } else if (assignedCode === "P003") {
        navigate("/ExcavatorDash", { state: { item } });
      } else if (assignedCode === "P005") {
        navigate("/SmartTrackDash", { state: { item } });
      } else if (assignedCode === "P007") {
        navigate("/StPumpDash2", { state: { item } });
      } else if (assignedCode === "P004") {
        navigate("/BoomPumpDash2", { state: { item } });
      } else if (assignedCode === "P008") {
        navigate("/WheelLoaderDash", { state: { item } });
      } else if (assignedCode === "P012") {
        navigate("/CrawlerCraneDash", { state: { item } });
      } else if (assignedCode === "P013") {
        navigate("/PilingRigDash", { state: { item } });
      } else if (assignedCode === "P019") {
        navigate("/ReachStackerDash", { state: { item } });
      } else if (assignedCode === "P009") {
        navigate("/HDDdash", { state: { item } });
      } else if (assignedCode === "P021") {
        navigate("/BasicTrackDash", { state: { item } });
      }
    } else if (navList === "Conc.Dashboard") {
      navigate("/StPumpConcDash", { state: { item } });
    } else if (navList === "Conc.Dashboard") {
      navigate("/BoomConcDash", { state: { item } });
    } else if (navList === "Conc.Dashboard") {
      navigate("/SLMConcDash", { state: { item } });
    } else if (navList === "Maps") {
      navigate("/Maps", { state: { item } });
    } else if (navList === "Fuel") {
      if (assignedCode === "P003") {
        navigate("/Analytics/ExcavatorFuel", { state: { item } });
      } else if (assignedCode === "P007") {
        navigate("/Analytics/StPumpFuel", { state: { item } });
      } else if (assignedCode === "P008") {
        alert("Fuel Data not available");
      } else if (assignedCode === "P021") {
        alert("Fuel Data not available");
      } else if (assignedCode === "P004") {
        navigate("/Analytics/BoompumpFuel", { state: { item } });
      } else if (assignedCode === "P012") {
        navigate("/Analytics/CrawlerCraneFuel", { state: { item } });
      } else if (assignedCode === "P002") {
        navigate("/Analytics/SLMFuel", { state: { item } });
      } else if (assignedCode === "P019") {
        navigate("/Analytics/ReachStackerFuel", { state: { item } });
      } else if (assignedCode === "P013") {
        navigate("/Analytics/PilingRigFuel", { state: { item } });
      }
    } else if (navList === "Hours") {
      if (assignedCode === "P003") {
        navigate("/Analytics/ExcavatorHours", { state: { item } });
      } else if (assignedCode === "P007") {
        navigate("/Analytics/StPumpHours", { state: { item } });
      } else if (assignedCode === "P008") {
        navigate("/Analytics/WheelLoaderHours", { state: { item } });
      } else if (assignedCode === "P012") {
        navigate("/Analytics/CrawlerCraneHours", { state: { item } });
      } else if (assignedCode === "P002") {
        navigate("/Analytics/SLMHours", { state: { item } });
      } else if (assignedCode === "P019") {
        navigate("/Analytics/ReachStackerHours", { state: { item } });
      } else if (assignedCode === "P004") {
        navigate("/Analytics/BoompumpHours", { state: { item } });
      } else if (assignedCode === "P013") {
        navigate("/Analytics/PilingRigHours", { state: { item } });
      } else if (assignedCode === "P005") {
        navigate("/Analytics/SmartTrackRunHrs", { state: { item } });
      } else if (assignedCode === "P009") {
        navigate("/Analytics/HddRunHrs", { state: { item } });
      } else if (assignedCode === "P021") {
        navigate("/Analytics/BasicTrackRunHrs", { state: { item } });
      }
    } else if (navList === "Temperature") {
      if (assignedCode === "P003") {
        navigate("/Analytics/ExcavatorTemp", { state: { item } });
      } else if (assignedCode === "P007") {
        navigate("/Analytics/StPumpTemp", { state: { item } });
      } else if (assignedCode === "P008") {
        alert("Temperature Data not available");
      } else if (assignedCode === "P004") {
        alert("Temperature Data not available");
      } else if (assignedCode === "P013") {
        alert("Temperature Data not available");
      } else if (assignedCode === "P021") {
        alert("Temperature Data not available");
      } else if (assignedCode === "P012") {
        navigate("/Analytics/CrawlerCraneTemp", { state: { item } });
      } else if (assignedCode === "P002") {
        navigate("/Analytics/SLMTemp", { state: { item } });
      }
    } else if (navList === "Alarms") {
      if (assignedCode === "P013") {
        navigate("/Analytics/PilingRigAlarm", { state: { item } });
      }
    }
  };

  const selectedTheme = getStyle(make);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const getDataFromLocalStorage = () => {
    const data = localStorage.getItem("rowsData");

    // Log the raw data retrieved from localStorage
    console.log("Raw data from localStorage:", data);

    if (!data) {
      console.warn("No data found in localStorage for key 'rowsData'");
      return [];
    }

    try {
      const parsedData = JSON.parse(data);

      // Log the parsed data to verify it's correct
      console.log("Parsed data from localStorage:", parsedData);

      return parsedData;
    } catch (error) {
      console.error("Failed to parse JSON from localStorage:", error);
      return [];
    }
  };

  const getLiveTimeStamp = (item) => {
    const payload = {
      json_type: "live time",
      prod_code:
        who === "customer"
          ? item.prod_code.toUpperCase()
          : item.assignedCode.toUpperCase(),
      mac_code:
        who === "customer"
          ? item.mac_code.toUpperCase()
          : item.mac_code.toUpperCase(),
    };

    axios
      .post(
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/Get__Live__Timestamp",
        JSON.stringify(payload),

        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        let details = JSON.parse(response.data);

        if (details.json_status === "1") {
          setWebliveUpdate(details.live);
        } else {
          setWebliveUpdate("-");
        }
      }, 60000);
  };

  useEffect(() => {
    getLiveTimeStamp(itemDetils);
  }, []);

  useEffect(() => {
    const storedData = getDataFromLocalStorage();
    // Log the storedData to ensure it's correct before setting it to state
    console.log("Stored data to set in state:", storedData);
    if (storedData.length > 0) {
      setMachineList(storedData);
    }
  }, []);

  useEffect(() => {
    setInput(true);
    // Set input to true when the component mounts
  }, []);

  const productNames = {
    P002: "SLM",
    P003: "Excavator",
    P004: "Boompump",
    P005: "Smarttrack",
    P007: "Concrete Pump",
    P008: "Wheel Loader",
    P009: "HDD",
    P012: "Crawler Crane",
    P013: "Piling Rig",
    P019: "Reach Stacker",
    P021: "Basic Track",
  };

  const productName =
    productNames[selecteditemDetils?.prodcode] || selecteditemDetils?.prod_name;

  return (
    <React.Fragment>
      <Drawer
        anchor="right"
        open={open}
        onClose={handleClose}
        BackdropProps={{
          style: {
            backgroundColor: "transparent",
          },
        }}
        sx={{
          "& .MuiDrawer-paper": {
            width: 630,
            height: "93.1%", // Adjust the height as needed
            top: "6.8%", // Adjust the top position as needed
            boxShadow: 10,
          },
        }}
      >
        <Box
          sx={{
            width: "100%",
            height: "100%",
          }}
        >
          <Grid item container xs={12} p={1} pb={3}>
            <Grid
              item
              xs={12}
              sx={{
                minHeight: "60px",
                height: "auto",
                textAlign: "right",
                alignContent: "center",
              }}
            >
              {" "}
              <TextField
                autoComplete="off"
                variant="standard"
                type="search"
                id="search"
                role="searchbox"
                placeholder="Search Machine Type"
                sx={{
                  input: {
                    color: "black",
                    fontSize: "23px",
                    fontFamily: "Times New Roman",
                    "&::placeholder": {
                      opacity: 0.6,
                    },
                  },
                  label: { color: "blue" },
                }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{ disableUnderline: true }}
              ></TextField>
            </Grid>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: selectedTheme.main }}>
                    <TableCell
                      sx={{
                        fontSize: "1.3rem",
                        fontWeight: "Times New Roman",
                        color: "#fff",
                      }}
                    >
                      Mac. Type
                    </TableCell>
                    <TableCell
                      sx={{
                        fontSize: "1.3rem",
                        fontWeight: "Times New Roman",
                        color: "#fff",
                      }}
                    >
                      Mac. Sl.No
                    </TableCell>
                    <TableCell
                      sx={{
                        fontSize: "1.3rem",
                        fontWeight: "Times New Roman",
                        color: "#fff",
                      }}
                    >
                      Mac. Name
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {machineList &&
                    machineList
                      .filter((data) =>
                        Object.values(data).some((row) =>
                          row
                            .toString()
                            .toLowerCase()
                            .includes(search.toLowerCase())
                        )
                      )
                      .map((item, index) => (
                        <TableRow
                          key={index}
                          sx={{
                            cursor: "pointer",
                            backgroundColor:
                              item.mac_ser === selecteditemDetils?.mac_ser
                                ? "lightblue" // Highlight color
                                : "inherit",
                          }}
                          onClick={() => handleRowClick(item)}
                        >
                          <TableCell
                            sx={{
                              fontSize: "1.1rem",
                              fontWeight: "Times New Roman",
                            }}
                          >
                            {item.mac_type}
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.1rem",
                              fontWeight: "Times New Roman",
                            }}
                          >
                            {item.mac_ser}
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.1rem",
                              fontWeight: "Times New Roman",
                            }}
                          >
                            {item.mac_name}
                          </TableCell>
                        </TableRow>
                      ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </Box>
      </Drawer>
      <Grid
        sx={{
          flexGrow: 1,
        }}
      >
        <Grid container justifyContent="center" item xs={12} md={12} lg={12}>
          <Paper
            elevation={3}
            sx={{
              padding: 1,
              textAlign: "center",
              color: selectedTheme.fontColor,
              borderRadius: "20px",
              backgroundColor: "#fff",
              height: "100%",
              width: "100%", // Make the Paper component responsive
              overflowX: "auto", // Enable horizontal scrolling if necessary
              boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
            }}
          >
            <Table size="small" sx={{ width: "100%" }}>
              <TableBody>
                <TableRow>
                  <ExcavatorDashTCHeader bordcolor={selectedTheme.main}>
                    Make
                  </ExcavatorDashTCHeader>
                  <ExcavatorDashTCHeader
                    bordcolor={selectedTheme.main}
                    onClick={() => {
                      if (selecteditemDetils?.prod_name === "Boom Pump") {
                        navigate("/BoomPumpDash", {
                          state: { item: selecteditemDetils },
                        });
                      }
                    }}
                  >
                    Machine
                  </ExcavatorDashTCHeader>
                  <ExcavatorDashTCHeader bordcolor={selectedTheme.main}>
                    Machine Type
                  </ExcavatorDashTCHeader>
                  <ExcavatorDashTCHeader bordcolor={selectedTheme.main}>
                    Name
                  </ExcavatorDashTCHeader>
                  <ExcavatorDashTCHeader bordcolor={selectedTheme.main}>
                    Machine Serial
                  </ExcavatorDashTCHeader>
                  <ExcavatorDashTCHeader bordcolor={selectedTheme.main}>
                    Updated On
                  </ExcavatorDashTCHeader>
                </TableRow>
                <TableRow>
                  <ExcavatorDashTCBody bordcolor={selectedTheme.main}>
                    {selecteditemDetils?.mac_make
                      ? selecteditemDetils.mac_make
                      : make}
                  </ExcavatorDashTCBody>
                  <ExcavatorDashTCBody
                    sx={{
                      cursor:
                        selecteditemDetils.prod_name === "Boom Pump" ||
                        selecteditemDetils.prod_name === "Conc. Pump"
                          ? "pointer"
                          : "default",
                    }}
                    bordcolor={selectedTheme.main}
                    onClick={() => {
                      if (selecteditemDetils?.prod_name === "Boom Pump") {
                        navigate("/BoomPumpDash", {
                          state: { item: selecteditemDetils },
                        });
                      } else if (
                        selecteditemDetils.prod_name === "Conc. Pump" &&
                        location.pathname === "/stPumpDash2"
                      ) {
                        navigate("/stPumpDash", {
                          state: { item: selecteditemDetils },
                        });
                      } else if (
                        selecteditemDetils.prod_name === "Conc. Pump" &&
                        location.pathname === "/Analytics/StPumpHours"
                      ) {
                        navigate("/Analytics/StPumpHoursOld", {
                          state: { item: selecteditemDetils },
                        });
                      }
                    }}
                  >
                    {productName}
                  </ExcavatorDashTCBody>
                  <ExcavatorDashTCBody bordcolor={selectedTheme.main}>
                    {selecteditemDetils?.mac_type}
                  </ExcavatorDashTCBody>
                  <ExcavatorDashTCBody bordcolor={selectedTheme.main}>
                    {selecteditemDetils?.mac_name}
                  </ExcavatorDashTCBody>
                  <ExcavatorDashTCBody bordcolor={selectedTheme.main}>
                    {selecteditemDetils?.mac_ser}
                  </ExcavatorDashTCBody>
                  <ExcavatorDashTCBody bordcolor={selectedTheme.main}>
                    {webliveupdate}
                  </ExcavatorDashTCBody>
                  <ExcavatorDashTCBody>
                    <Icon
                      icon="ant-design:left-outlined"
                      style={{
                        width: "40px",
                        height: "40px",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        handleOpen();
                      }}
                    />
                  </ExcavatorDashTCBody>
                </TableRow>
              </TableBody>
            </Table>
          </Paper>
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

export default AssetInfo;
