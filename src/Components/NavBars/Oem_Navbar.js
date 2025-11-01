import React, { useEffect, useState } from "react";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import CssBaseline from "@mui/material/CssBaseline";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Fab from "@mui/material/Fab";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Tooltip from "@mui/material/Tooltip";
import MachineIcon from "@mui/icons-material/RvHookup";
import HomeIcon from "@mui/icons-material/HomeRounded";
import TableChartIcon from "@mui/icons-material/TableChart";
import BarChartIcon from "@mui/icons-material/BarChart";
import AccessAlarmIcon from "@mui/icons-material/AccessAlarm";
import UpdateIcon from "@mui/icons-material/Update";
import PhoneIcon from "@mui/icons-material/Phone";

import {
  AppBar,
  CustNavListItem,
  DrawerHeader,
  Main,
  drawerWidth,
} from "../../Styles/Styles";

import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { removeUserSession } from "../../Utilities/Common";
import Schwing_logo from "../../Images/Schwing_Name_Logo.png";
import Schwing_White from "../../Images/Schwing_Logo_white.png";
import ImageListItem from "@mui/material/ImageListItem";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import Badge from "@mui/material/Badge";
import NotificationIcon from "@mui/icons-material/NotificationsNoneRounded";
import axios from "axios";
import DashboardIcon from "@mui/icons-material/DashboardRounded";
import RoomIcon from "@mui/icons-material/Room";
import AssessmentIcon from "@mui/icons-material/Assessment";
import TableViewIcon from "@mui/icons-material/TableView";
import HelpIcon from "@mui/icons-material/Help";
import ExpandMoreRounded from "@mui/icons-material/ExpandMoreRounded";
import ExpandLessRounded from "@mui/icons-material/ExpandLessRounded";
import Collapse from "@mui/material/Collapse";
import LocalGasStation from "@mui/icons-material/LocalGasStationRounded";
import HourglassEmpty from "@mui/icons-material/HourglassEmptyRounded";
import ThermostatIcon from "@mui/icons-material/ThermostatRounded";
import { themes } from "../../Themes/Themes";
import { getStyle } from "../../Utilities/DynamicTheme";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import Grid from "@mui/material/Grid";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { setDefaultData } from "../../App/Features/setDefaultAsset";
import { a } from "react-spring";
import AutoLogout from "../../Containers/Login/AutoLogout";
import { Icon } from "@iconify/react/dist/iconify.js";
import xcmgLogo from "../../Images/XcmgLogo.svg";

const Oem_Navbar = ({ item, whoNav }) => {
  const [chooseTheme, setChooseTheme] = useState("Schwing");
  const [open, setOpen] = useState(false);
  const [openAnalytics, setOpenAnalytics] = useState(false);
  const [openConfigurator, setOpenConfigurator] = useState(false);
  const [prompt, setPrompt] = useState(false);
  const [notiList, setNotiList] = useState([]);

  const [pageList, setPageList] = useState([]);
  const [dashAccess, setDashAccess] = useState(true);
  const [mapsAccess, setMapsAccess] = useState(true);
  const [analyticsAccess, setAnalyticsAccess] = useState(false);
  const [reportsAccess, setReportsAccess] = useState(false);
  const [maintainanceAccess, setMaintainanceAccess] = useState(false);
  const [configAccess, setConfigAccess] = useState(false);
  const [helpAccess, setHelpAccess] = useState(true);

  const [errMessage, setErrorMessage] = useState("");
  const [dataLoading, setDataLoading] = useState(false);

  const [openModal, setOpenModal] = useState(false);

  const [anchorEl, setAnchorEl] = useState(null);

  const openAlert = Boolean(anchorEl);

  const theme = useTheme();

  const navigate = useNavigate();

  const make = useSelector((state) => state.defaultAsset.make);
  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const machCode = useSelector((state) => state.defaultAsset.machCode);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);

  const dispatch = useDispatch();

  const location = useLocation();

  const handleOpen = () => setOpenModal(true);
  const handleClose = () => setOpenModal(false);
  const selectedTheme =
    location.pathname === "/OemLoginDetails"
      ? getStyle("Schwing")
      : getStyle(make);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const handleLogOut = () => {
    const requestParam = {
      json_type: "logout",
      user_id: userId,
      appn: "website",
    };
    axios
      .post(
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/Get__Live__Timestamp",
        JSON.stringify(requestParam),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.error("Logout API call success:", response.status);
      });
    navigate("/");
    removeUserSession();
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  const promptClose = () => {
    setPrompt(false);
  };

  const handleAnalytics = () => {
    setOpenAnalytics(!openAnalytics);
  };

  const handleConfigurator = () => {
    setOpenConfigurator(!openConfigurator);
  };

  useEffect(() => {
    const requestParam = {
      appn: "website",
      user_id: userId,
      json_type: "page access",
    };
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/user_access`,
        JSON.stringify(requestParam),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        setPageList(JSON.parse(response.data));
        let admin = JSON.parse(response.data).find(
          (access) => access.page === "admin"
        );
        if (admin && admin.page === "admin") {
          setAnalyticsAccess(true);
          setReportsAccess(true);
          setMaintainanceAccess(true);
          setConfigAccess(true);
        }
        let analytics = JSON.parse(response.data).find(
          (access) => access.page === "Analytics"
        );
        if (analytics && analytics.page === "Analytics") {
          setAnalyticsAccess(true);
        }
        let reports = JSON.parse(response.data).find(
          (access) => access.page === "Reports"
        );
        if (reports && reports.page === "Reports") {
          setReportsAccess(true);
        }
        let maint = JSON.parse(response.data).find(
          (access) => access.page === "Maintainance"
        );
        if (maint && maint.page === "Maintainance") {
          setMaintainanceAccess(true);
        }
        let config = JSON.parse(response.data).find(
          (access) => access.page === "Configurator"
        );
        if (config && config.page === "Configurator") {
          setConfigAccess(true);
        }
      })
      .catch((error) => {
        setErrorMessage(error.message);
        setDataLoading(false);
      });
  }, []);

  //-----------------------------------------------------------------------------------------------------------------------------
  //if logged in from tech-fest the code to keep flashing all pages is defined below

  useEffect(() => {
    const interval = setInterval(() => {
      if (userId == "L0090") {
        if (productCode.toUpperCase() == "P003") {
          if (location.pathname == "/ExcavatorDash") {
            navigate("/Analytics/ExcavatorFuel");
          } else if (location.pathname == "/Analytics/ExcavatorFuel") {
            navigate("/Analytics/ExcavatorHours");
          } else if (location.pathname == "/Analytics/ExcavatorHours") {
            navigate("/Analytics/ExcavatorTemp");
          } else if (location.pathname == "/Analytics/ExcavatorTemp") {
            navigate("/ReportSelection");
          } else if (location.pathname == "/ReportSelection") {
            navigate("/Maintainance");
          } else if (location.pathname == "/Maintainance") {
            navigate("/Configurator/CreateLogin");
          } else if (location.pathname == "/Configurator/CreateLogin") {
            navigate("/ExcavatorDash");
          }
        }

        if (productCode.toUpperCase() == "P007") {
          if (location.pathname == "/StPumpDash") {
            navigate("/Analytics/StPumpFuel");
          } else if (location.pathname == "/Analytics/StPumpFuel") {
            navigate("/Analytics/StPumpHours");
          } else if (location.pathname == "/Analytics/StPumpHours") {
            navigate("/Analytics/StPumpTemp");
          } else if (location.pathname == "/Analytics/StPumpTemp") {
            navigate("/ReportSelection");
          } else if (location.pathname == "/ReportSelection") {
            navigate("/Maintainance");
          } else if (location.pathname == "/Maintainance") {
            navigate("/StPumpDash");
          }
        }
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [productCode, machCode]);

  return (
    <React.Fragment>
      <AutoLogout handleLogOut={handleLogOut} />
      <Box sx={{ display: "flex" }}>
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
                {sessionStorage.getItem("custname")}
              </h2>

              <h2
                style={{
                  fontWeight: "normal",

                  fontFamily: "Times New Roman",
                  fontSize: "1.8rem",
                  paddingTop: "0px",
                  textAlign: "center",
                }}
                id="simple-modal-title"
              >
                Are you sure you want to log out?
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
                onClick={() => {
                  handleLogOut();
                }}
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

        <CssBaseline />
        <AppBar position="fixed" open={open} bgcolor={selectedTheme.main}>
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              onClick={handleDrawerOpen}
              edge="start"
              sx={{ mr: 2, ...(open && { display: "none" }) }}
            >
              <MenuIcon sx={{ color: selectedTheme.fontColor }} />
            </IconButton>
            <ImageListItem sx={{ width: 155, height: 50, marginLeft: 2 }}>
              <img
                src={xcmgLogo}
                alt="Logo"
                style={{ color: selectedTheme.fontColor, cursor: "pointer" }}
                // onClick={() => {
                //   navigate("/OemDashStatewise/:product");
                // }}
              />
            </ImageListItem>

            <Box
              sx={{
                "& > :not(style)": { m: 1 },
                backgroundColor: selectedTheme.main,
                mr: 5,
                ml: "auto",
              }}
            >
              <Fab
                variant="extended"
                size="medium"
                aria-label="add"
                sx={{
                  fontSize: 22,
                  color: selectedTheme.fontColor,
                  backgroundColor: selectedTheme.main,
                  borderRadius: "5px",
                  boxShadow: 0,
                  textTransform: "capitalize",
                  fontFamily: "Times New Roman",
                  textAlign: "right",

                  "&:hover": {
                    backgroundColor: selectedTheme.hover,
                    boxShadow: 3,
                  },
                }}
                onClick={() => setPrompt(true)}
              >
                {sessionStorage.getItem("custname")}
              </Fab>
            </Box>
          </Toolbar>
        </AppBar>
        <Drawer
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              boxShadow:
                "0px 2px 4px -1px rgba(0,0,0,0.0), 0px 4px 5px 0px rgba(0,0,0,0.14), 0px 1px 10px 0px rgba(0,0,0,0.12)",
              width: drawerWidth,
              boxSizing: "border-box",
            },
            "& .css-1k455el": {
              backgroundColor: selectedTheme.main,
            },
          }}
          variant="persistent"
          anchor="left"
          open={open}
        >
          <DrawerHeader>
            <IconButton onClick={handleDrawerClose}>
              {theme.direction === "ltr" ? (
                <ChevronLeftIcon sx={{ color: selectedTheme.fontColor }} />
              ) : (
                <ChevronRightIcon sx={{ color: selectedTheme.fontColor }} />
              )}
            </IconButton>
          </DrawerHeader>

          <List>
            <CustNavListItem
              bordcolor={selectedTheme.main}
              onClick={() => {
                const assignedCode = undefined;
                dispatch(
                  setDefaultData({
                    assignedCode: assignedCode,
                    productCode: "",
                    make: make,
                    who: whoNav,
                  })
                );

                navigate("/ProductSelection", { state: { item } });
                handleDrawerClose();
              }}
            >
              <ListItemButton>
                <ListItemIcon>
                  <MachineIcon sx={{ color: "black" }} />
                </ListItemIcon>
                <ListItemText
                  sx={{
                    "& .MuiTypography-root": {
                      fontSize: "1.3rem",
                      fontFamily: "Times New Roman",
                    },
                  }}
                  primary={"Machines"}
                />
              </ListItemButton>
            </CustNavListItem>
            <Divider />
            {productCode !== "" &&
            location.pathname !== "/ProductSelection" &&
            location.pathname !== "/OemLoginDetails" &&
            location.pathname !== "/help3" &&
            location.pathname !== "/OemLoginDetails" &&
            location.pathname !== `/OemDashStatewise` &&
            location.pathname !== "/OemSapdetails" ? (
              <CustNavListItem
                bordcolor={selectedTheme.main}
                onClick={() => {
                  const assignedCode = undefined;
                  dispatch(
                    setDefaultData({
                      assignedCode: assignedCode,
                      productCode: productCode,
                      make: make,
                      who: whoNav,
                    })
                  );

                  navigate(`/OemDashStatewise`);
                  handleDrawerClose();
                }}
              >
                <ListItemButton>
                  <ListItemIcon>
                    <MachineIcon sx={{ color: "black" }} />
                  </ListItemIcon>
                  <ListItemText
                    sx={{
                      "& .MuiTypography-root": {
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                      },
                    }}
                    primary={"OEM Dashboard"}
                  />
                </ListItemButton>
              </CustNavListItem>
            ) : (
              ""
            )}

            {productCode !== "" &&
            location.pathname !== "/ProductSelection" &&
            location.pathname !== "/help3" ? (
              // location.pathname !== "/followUp"
              <CustNavListItem
                bordcolor={selectedTheme.main}
                onClick={() => {
                  navigate("/oemoverallview");
                  handleDrawerClose();
                }}
              >
                <ListItemButton>
                  <ListItemIcon>
                    <DashboardIcon sx={{ color: "black" }} />
                  </ListItemIcon>
                  <ListItemText
                    sx={{
                      "& .MuiTypography-root": {
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                      },
                    }}
                    primary={"Total Population"}
                  />
                </ListItemButton>
              </CustNavListItem>
            ) : (
              ""
            )}
            {assignedCode !== undefined &&
            location.pathname !== "/ProductSelection" &&
            location.pathname !== `/OemDashStatewise` &&
            location.pathname !== "/help3" &&
            location.pathname !== "/OemLoginDetails" &&
            !location.pathname.includes("Maintanance") &&
            location.pathname !== "/oemoverallview" &&
            location.pathname !== "/followUp" &&
            location.pathname !== "/OemSapdetails" ? (
              <CustNavListItem
                bordcolor={selectedTheme.main}
                onClick={() => {
                  if (assignedCode === "P003") {
                    navigate("/ExcavatorDash", { state: { item } });
                  } else if (assignedCode === "P005") {
                    navigate("/SmartTrackDash", { state: { item } });
                  } else if (assignedCode === "P021") {
                    navigate("/BasicTrackDash", { state: { item } });
                  } else if (assignedCode === "P002") {
                    navigate("/SlmDash", { state: { item } });
                  } else if (assignedCode === "P004") {
                    navigate("/BoomPumpDash", { state: { item } });
                  } else if (assignedCode === "P008") {
                    navigate("/WheelLoaderDash", { state: { item } });
                  } else if (assignedCode === "P007") {
                    navigate("/StPumpDash", { state: { item } });
                  } else if (assignedCode === "P012") {
                    navigate("/CrawlerCraneDash", { state: { item } });
                  } else if (assignedCode === "P013") {
                    navigate("/PilingRigDash", { state: { item } });
                  } else if (assignedCode === "P019") {
                    navigate("/ReachStackerDash", { state: { item } });
                  } else if (assignedCode === "P009") {
                    navigate("/HDDdash", { state: { item } });
                  } else {
                    return "NO DATA";
                  }
                }}
              >
                <ListItemButton>
                  <ListItemIcon>
                    <DashboardIcon sx={{ color: "black" }} />
                  </ListItemIcon>
                  <ListItemText
                    sx={{
                      "& .MuiTypography-root": {
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                      },
                    }}
                    primary={"Dashboard"}
                  />
                </ListItemButton>
              </CustNavListItem>
            ) : (
              ""
            )}

            {assignedCode !== undefined &&
            location.pathname !== "/ProductSelection" &&
            location.pathname !== `/OemDashStatewise` &&
            location.pathname !== "/help3" &&
            location.pathname !== "/OemLoginDetails" &&
            !location.pathname.includes("Maintanance") &&
            location.pathname !== "/oemoverallview" &&
            location.pathname !== "/followUp" &&
            location.pathname !== "/OemSapdetails" ? (
              <CustNavListItem
                bordcolor={selectedTheme.main}
                onClick={() => {
                  navigate("/Maps", { state: { item } });
                  handleDrawerClose();
                }}
              >
                <ListItemButton>
                  <ListItemIcon>
                    <RoomIcon sx={{ color: "black" }} />
                  </ListItemIcon>
                  <ListItemText
                    sx={{
                      "& .MuiTypography-root": {
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                      },
                    }}
                    primary={"Maps"}
                  />
                </ListItemButton>
              </CustNavListItem>
            ) : (
              ""
            )}

            {assignedCode !== undefined &&
            location.pathname !== "/ProductSelection" &&
            location.pathname !== `/OemDashStatewise` &&
            location.pathname !== "/help3" &&
            location.pathname !== "/OemLoginDetails" &&
            !location.pathname.includes("Maintanance") &&
            location.pathname !== "/oemoverallview" &&
            location.pathname !== "/followUp" &&
            location.pathname !== "/OemSapdetails" ? (
              <>
                <CustNavListItem
                  bordcolor={selectedTheme.main}
                  onClick={handleAnalytics}
                >
                  <ListItemButton>
                    <ListItemIcon>
                      <AssessmentIcon sx={{ color: "black" }} />
                    </ListItemIcon>
                    <ListItemText
                      sx={{
                        "& .MuiTypography-root": {
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                        },
                      }}
                      primary={"Analytics"}
                    />
                    {openAnalytics ? (
                      <ExpandLessRounded />
                    ) : (
                      <ExpandMoreRounded />
                    )}
                  </ListItemButton>
                </CustNavListItem>
                <Divider />
                <Collapse in={openAnalytics} timeout="auto" unmountOnExit>
                  <List component="div" sx={{ ml: 3 }}>
                    <CustNavListItem
                      bordcolor={selectedTheme.main}
                      onClick={() => {
                        if (assignedCode.toUpperCase() == "P003") {
                          navigate("/Analytics/ExcavatorFuel", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P007") {
                          alert("Fuel Data not available for Concrete Pump", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P008") {
                          alert("Fuel Data not available", { state: { item } });
                        } else if (assignedCode.toUpperCase() == "P021") {
                          alert("Fuel Data not available", { state: { item } });
                        } else if (assignedCode.toUpperCase() == "P004") {
                          navigate("/Analytics/BoompumpFuel", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P012") {
                          navigate("/Analytics/CrawlerCraneFuel", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P002") {
                          navigate("/Analytics/SLMFuel", { state: { item } });
                        } else if (assignedCode.toUpperCase() == "P019") {
                          navigate("/Analytics/ReachStackerFuel", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P013") {
                          navigate("/Analytics/PilingRigFuel", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P007") {
                          navigate("/Analytics/StPumpFuel", {
                            state: { item },
                          });
                        }
                        handleDrawerClose();
                      }}
                    >
                      <ListItemButton>
                        <ListItemIcon>
                          <LocalGasStation
                            sx={{
                              marginRight: "1.5rem",
                              borderBottom: "0px !important",
                              color: "black",
                            }}
                          />
                        </ListItemIcon>
                        <ListItemText
                          sx={{
                            "& .MuiTypography-root": {
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                            },
                          }}
                        >
                          Fuel
                        </ListItemText>
                      </ListItemButton>
                    </CustNavListItem>
                    <Divider />
                    <CustNavListItem
                      bordcolor={selectedTheme.main}
                      onClick={() => {
                        if (assignedCode.toUpperCase() == "P003") {
                          navigate("/Analytics/ExcavatorHours", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P007") {
                          navigate("/Analytics/StPumpHours", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P008") {
                          navigate("/Analytics/WheelLoaderHours", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P012") {
                          navigate("/Analytics/CrawlerCraneHours", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P002") {
                          navigate("/Analytics/SLMHours", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P019") {
                          navigate("/Analytics/ReachStackerHours", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P004") {
                          navigate("/Analytics/BoompumpHours", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P013") {
                          navigate("/Analytics/PilingRigHours", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P005") {
                          navigate("/Analytics/SmartTrackRunHrs", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P009") {
                          navigate("/Analytics/HddRunHrs", {
                            state: { item },
                          });
                        } else if (assignedCode.toUpperCase() == "P021") {
                          navigate("/Analytics/BssicTrackRunHrs", {
                            state: { item },
                          });
                        }
                        handleDrawerClose();
                      }}
                    >
                      <ListItemButton>
                        <ListItemIcon>
                          <HourglassEmpty
                            sx={{
                              marginRight: "1.5rem",
                              borderBottom: "0px !important",
                              color: "black",
                            }}
                          />
                        </ListItemIcon>
                        <ListItemText
                          sx={{
                            "& .MuiTypography-root": {
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                            },
                          }}
                        >
                          Hours
                        </ListItemText>
                      </ListItemButton>
                    </CustNavListItem>
                    <Divider />

                    {assignedCode.toUpperCase() === "P019" ? (
                      ""
                    ) : (
                      <CustNavListItem
                        bordcolor={selectedTheme.main}
                        onClick={() => {
                          if (assignedCode.toUpperCase() == "P003") {
                            navigate("/Analytics/ExcavatorTemp", {
                              state: { item },
                            });
                          } else if (assignedCode.toUpperCase() == "P007") {
                            navigate("/Analytics/StPumpTemp", {
                              state: { item },
                            });
                          } else if (assignedCode.toUpperCase() == "P008") {
                            alert("Temperature Data not available", {
                              state: { item },
                            });
                          } else if (assignedCode.toUpperCase() == "P013") {
                            alert("Temperature Data not available", {
                              state: { item },
                            });
                          } else if (assignedCode.toUpperCase() == "P021") {
                            alert("Temperature Data not available", {
                              state: { item },
                            });
                          } else if (assignedCode.toUpperCase() == "P004") {
                            alert("Temperature Data not available", {
                              state: { item },
                            });
                          } else if (assignedCode.toUpperCase() == "P012") {
                            navigate("/Analytics/CrawlerCraneTemp", {
                              state: { item },
                            });
                          } else if (assignedCode.toUpperCase() == "P002") {
                            navigate("/Analytics/SLMTemp", { state: { item } });
                          }
                          handleDrawerClose();
                        }}
                      >
                        <ListItemButton>
                          <ListItemIcon>
                            <ThermostatIcon
                              sx={{
                                marginRight: "1.5rem",
                                borderBottom: "0px !important",
                                color: "black",
                              }}
                            />
                          </ListItemIcon>
                          <ListItemText
                            sx={{
                              "& .MuiTypography-root": {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              },
                            }}
                          >
                            Temperature
                          </ListItemText>
                        </ListItemButton>
                      </CustNavListItem>
                    )}
                    <Divider />
                    {assignedCode.toUpperCase() === "P013" ||
                    assignedCode.toUpperCase() === "P019" ? (
                      <CustNavListItem
                        bordcolor={selectedTheme.main}
                        onClick={() => {
                          if (assignedCode.toUpperCase() === "P013") {
                            navigate("/Analytics/PilingRigConsumption", {
                              state: { item },
                            });
                          } else if (assignedCode.toUpperCase() === "P019") {
                            navigate("/Analytics/ReachStackerConsumption", {
                              state: { item },
                            });
                          }
                          handleDrawerClose();
                        }}
                      >
                        <ListItemButton>
                          <ListItemIcon>
                            <BarChartIcon
                              sx={{
                                marginRight: "1.5rem",
                                borderBottom: "0px !important",
                                color: "black",
                              }}
                            />
                          </ListItemIcon>
                          <ListItemText
                            sx={{
                              "& .MuiTypography-root": {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              },
                            }}
                          >
                            Consumption
                          </ListItemText>
                        </ListItemButton>
                      </CustNavListItem>
                    ) : (
                      ""
                    )}
                    <Divider />
                    {assignedCode.toUpperCase() == "P013" ? (
                      <CustNavListItem
                        bordcolor={selectedTheme.main}
                        onClick={() => {
                          if (assignedCode.toUpperCase() == "P013") {
                            navigate("/Analytics/PilingRigAlarm", {
                              state: { item },
                            });
                          }
                          handleDrawerClose();
                        }}
                      >
                        <ListItemButton>
                          <ListItemIcon>
                            <AccessAlarmIcon
                              sx={{
                                marginRight: "1.5rem",
                                borderBottom: "0px !important",
                                color: "black",
                              }}
                            />
                          </ListItemIcon>
                          <ListItemText
                            sx={{
                              "& .MuiTypography-root": {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              },
                            }}
                          >
                            Alarm
                          </ListItemText>
                        </ListItemButton>
                      </CustNavListItem>
                    ) : (
                      ""
                    )}
                    <Divider />
                  </List>
                </Collapse>
                <CustNavListItem
                  bordcolor={selectedTheme.main}
                  onClick={() => {
                    if (assignedCode.toUpperCase() == "P002") {
                      navigate("/SlmReports", {
                        state: { item },
                      });
                    } else if (assignedCode.toUpperCase() == "P003") {
                      navigate("/ExcavatorReport", {
                        state: { item },
                      });
                    } else if (assignedCode.toUpperCase() == "P004") {
                      navigate("/Boompumpreport", {
                        state: { item },
                      });
                    } else if (assignedCode.toUpperCase() == "P005") {
                      navigate("/SmartTruckReport", {
                        state: { item },
                      });
                    } else if (assignedCode.toUpperCase() == "P012") {
                      navigate("/CrawlerCraneReport", {
                        state: { item },
                      });
                    } else if (assignedCode.toUpperCase() == "P013") {
                      navigate("/PilingRigReport", {
                        state: { item },
                      });
                    } else if (assignedCode.toUpperCase() == "P008") {
                      navigate("/WheelLoaderReport", {
                        state: { item },
                      });
                    } else if (assignedCode.toUpperCase() == "P007") {
                      navigate("/ConcPumpReport", {
                        state: { item },
                      });
                    } else if (assignedCode.toUpperCase() == "P019") {
                      navigate("/ReachStackerReport", {
                        state: { item },
                      });
                    } else if (assignedCode.toUpperCase() == "P021") {
                      navigate("/BasicTruckReport", {
                        state: { item },
                      });
                    } else {
                      navigate("/ReportSelection", {
                        state: { item },
                      });
                    }
                    handleDrawerClose();
                  }}
                >
                  <ListItemButton>
                    <ListItemIcon>
                      <TableViewIcon sx={{ color: "black" }} />
                    </ListItemIcon>
                    <ListItemText
                      sx={{
                        "& .MuiTypography-root": {
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                        },
                      }}
                      primary={"Reports"}
                    />
                  </ListItemButton>
                </CustNavListItem>

                <Divider />
              </>
            ) : (
              ""
            )}

            {location.pathname !== "/ProductSelection" &&
              location.pathname !== "/help3" &&
              location.pathname !== "/OemLoginDetails" && (
                // location.pathname !== "/followUp" &&
                // location.pathname !== `/OemDashStatewise/:${productCode}` &&
                // location.pathname !== "/oemoverallview" &&
                <>
                  {productCode.toUpperCase() === "P013" && (
                    <CustNavListItem
                      bordcolor={selectedTheme.main}
                      onClick={() => {
                        navigate("/OemMaintanance", {
                          state: { item },
                        });
                        handleDrawerClose();
                      }}
                    >
                      <ListItemButton>
                        <ListItemIcon>
                          <TableChartIcon sx={{ color: "black" }} />
                        </ListItemIcon>
                        <ListItemText
                          sx={{
                            "& .MuiTypography-root": {
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                            },
                          }}
                          primary="Maintanance"
                        />
                      </ListItemButton>
                    </CustNavListItem>
                  )}
                  {productCode.toUpperCase() === "P003" && (
                    <CustNavListItem
                      bordcolor={selectedTheme.main}
                      onClick={() => {
                        navigate("/OemExcavatorMaintanance", {
                          state: { item },
                        });
                        handleDrawerClose();
                      }}
                    >
                      <ListItemButton>
                        <ListItemIcon>
                          <TableChartIcon sx={{ color: "black" }} />
                        </ListItemIcon>
                        <ListItemText
                          sx={{
                            "& .MuiTypography-root": {
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                            },
                          }}
                          primary="Maintanance"
                        />
                      </ListItemButton>
                    </CustNavListItem>
                  )}
                  {productCode.toUpperCase() === "P002" && (
                    <CustNavListItem
                      bordcolor={selectedTheme.main}
                      onClick={() => {
                        navigate("/OemSlmMaintanance", {
                          state: { item },
                        });
                        handleDrawerClose();
                      }}
                    >
                      <ListItemButton>
                        <ListItemIcon>
                          <TableChartIcon sx={{ color: "black" }} />
                        </ListItemIcon>
                        <ListItemText
                          sx={{
                            "& .MuiTypography-root": {
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                            },
                          }}
                          primary="Maintanance"
                        />
                      </ListItemButton>
                    </CustNavListItem>
                  )}
                  {productCode.toUpperCase() === "P007" && (
                    <CustNavListItem
                      bordcolor={selectedTheme.main}
                      onClick={() => {
                        navigate("/OemConcpumpMaintanance", {
                          state: { item },
                        });
                        handleDrawerClose();
                      }}
                    >
                      <ListItemButton>
                        <ListItemIcon>
                          <TableChartIcon sx={{ color: "black" }} />
                        </ListItemIcon>
                        <ListItemText
                          sx={{
                            "& .MuiTypography-root": {
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                            },
                          }}
                          primary="Maintanance"
                        />
                      </ListItemButton>
                    </CustNavListItem>
                  )}
                </>
              )}

            {assignedCode !== undefined &&
              location.pathname !== "/ProductSelection" &&
              location.pathname !== `/OemDashStatewise` &&
              location.pathname !== "/help3" &&
              location.pathname !== "/OemLoginDetails" &&
              location.pathname !== "/oemoverallview" &&
              location.pathname !== "/followUp" &&
              location.pathname !== "/OemSapdetails" && (
                <>
                  {assignedCode?.toUpperCase() === "P003" &&
                    userId === "2468" && (
                      <CustNavListItem
                        bordcolor={selectedTheme.main}
                        onClick={() => {
                          navigate("/OemExcServiceupdate", {
                            state: { item },
                          });
                          handleDrawerClose();
                        }}
                      >
                        <ListItemButton>
                          <ListItemIcon>
                            <UpdateIcon sx={{ color: "black" }} />
                          </ListItemIcon>
                          <ListItemText
                            sx={{
                              "& .MuiTypography-root": {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              },
                            }}
                            primary={"Service Update"}
                          />
                        </ListItemButton>
                      </CustNavListItem>
                    )}
                </>
              )}

            {location.pathname !== "/ProductSelection" && (
              <CustNavListItem
                bordcolor={selectedTheme.main}
                onClick={() => {
                  navigate("/followUp", { state: { item } });
                  handleDrawerClose();
                }}
              >
                <ListItemButton>
                  <ListItemIcon>
                    <PhoneIcon sx={{ color: "black" }} />
                  </ListItemIcon>
                  <ListItemText
                    sx={{
                      "& .MuiTypography-root": {
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                      },
                    }}
                    primary={"Follow Up Call"}
                  />
                </ListItemButton>
              </CustNavListItem>
            )}
            {sessionStorage.getItem("macDb") === "1" && (
              <>
                {location.pathname !== "/ProductSelection" && (
                  <CustNavListItem
                    bordcolor={selectedTheme.main}
                    onClick={() => {
                      navigate("/OemSapdetails", { state: { item } });
                      handleDrawerClose();
                    }}
                  >
                    <ListItemButton>
                      <ListItemIcon>
                        <Icon
                          icon="cib:sap"
                          width="3em"
                          height="3em"
                          style={{ color: "black" }}
                        />
                      </ListItemIcon>
                      <ListItemText
                        sx={{
                          "& .MuiTypography-root": {
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                          },
                        }}
                        primary={"Machine DB"}
                      />
                    </ListItemButton>
                  </CustNavListItem>
                )}
              </>
            )}

            {sessionStorage.getItem("logInfo") === "1" && (
              <CustNavListItem
                bordcolor={selectedTheme.main}
                onClick={() => {
                  navigate("/OemLoginDetails", { state: { item } });
                  handleDrawerClose();
                }}
              >
                <ListItemButton>
                  <ListItemIcon>
                    <HelpIcon sx={{ color: "black" }} />
                  </ListItemIcon>
                  <ListItemText
                    sx={{
                      "& .MuiTypography-root": {
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                      },
                    }}
                    primary={"LogIn Info"}
                  />
                </ListItemButton>
              </CustNavListItem>
            )}
            {sessionStorage.getItem("IIotDef") === "1" && (
              <>
                {location.pathname !== "/ProductSelection" && (
                  <CustNavListItem
                    bordcolor={selectedTheme.main}
                    onClick={() => {
                      navigate("/iotDefectmachines");
                      handleDrawerClose();
                    }}
                  >
                    <ListItemButton>
                      <ListItemIcon>
                        <TableChartIcon sx={{ color: "black" }} />
                      </ListItemIcon>
                      <ListItemText
                        sx={{
                          "& .MuiTypography-root": {
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                          },
                        }}
                        primary="IoT Defect Mac."
                      />
                    </ListItemButton>
                  </CustNavListItem>
                )}
              </>
            )}
            {sessionStorage.getItem("custFollow") === "1" && (
              <>
                {location.pathname !== "/ProductSelection" && (
                  <CustNavListItem
                    bordcolor={selectedTheme.main}
                    onClick={() => {
                      // navigate("/OemMaintanance", {
                      //   state: { item },
                      // });
                      navigate("/custfollowmainpage");
                      handleDrawerClose();
                    }}
                  >
                    <ListItemButton>
                      <ListItemIcon>
                        {/* <TableChartIcon sx={{ color: "black" }} /> */}
                        <Icon
                          icon="mdi:customer-service"
                          width="2em"
                          height="2em"
                          style={{ color: "black" }}
                        />
                      </ListItemIcon>
                      <ListItemText
                        sx={{
                          "& .MuiTypography-root": {
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                          },
                        }}
                        primary="Cust Follow Up"
                      />
                    </ListItemButton>
                  </CustNavListItem>
                )}
              </>
            )}
            <CustNavListItem
              bordcolor={selectedTheme.main}
              onClick={() => {
                navigate("/help3", { state: { item } });
                handleDrawerClose();
              }}
            >
              <ListItemButton>
                <ListItemIcon>
                  <HelpIcon sx={{ color: "black" }} />
                </ListItemIcon>
                <ListItemText
                  sx={{
                    "& .MuiTypography-root": {
                      fontSize: "1.3rem",
                      fontFamily: "Times New Roman",
                    },
                  }}
                  primary={"Help"}
                />
              </ListItemButton>
            </CustNavListItem>
            <Divider />
          </List>
        </Drawer>
        <Main open={open}>
          <DrawerHeader />
        </Main>
      </Box>
    </React.Fragment>
  );
};

export default Oem_Navbar;
