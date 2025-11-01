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
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import SettingsSuggestIcon from "@mui/icons-material/SettingsSuggest";
import LoginIcon from "@mui/icons-material/Login";
import BarChartIcon from "@mui/icons-material/BarChart";
import AccessAlarmIcon from "@mui/icons-material/AccessAlarm";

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
import { WorkHistory } from "@mui/icons-material";
import AutoLogout from "../../Containers/Login/AutoLogout";
import dayjs from "dayjs";
import xcmgLogo from "../../Images/XcmgLogo.svg";

const Customer_NavBar = ({ item, whoNav }) => {
  const [chooseTheme, setChooseTheme] = useState("Schwing");
  const [open, setOpen] = useState(false);
  const [openDashboard, setOpenDashboard] = useState(false);
  const [openAnalytics, setOpenAnalytics] = useState(false);
  const [openConfigurator, setOpenConfigurator] = useState(false);
  const [prompt, setPrompt] = useState(false);

  const [openModal, setOpenModal] = useState(false);

  const [anchorEl, setAnchorEl] = useState(null);
  const openAlert = Boolean(anchorEl);

  const theme = useTheme();

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const location = useLocation();

  const make = useSelector((state) => state.defaultAsset.make);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);

  const who = useSelector((state) => state.defaultCustomer.who);

  const selectedTheme = getStyle(make);

  const handleOpen = () => setOpenModal(true);
  const handleClose = () => setOpenModal(false);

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
  const handleDashboard = () => {
    setOpenDashboard(!openDashboard);
  };
  const handleConfigurator = () => {
    setOpenConfigurator(!openConfigurator);
  };

  return (
    <>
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
                style={{ color: selectedTheme.fontColor }}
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

                navigate("/ProductSelection");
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

            {assignedCode !== undefined &&
            location.pathname !== "/ProductSelection" &&
            !location.pathname.includes("/MachineSelection") ? (
              <React.Fragment>
                {["P004", "P002", "P007"].includes(assignedCode) ? (
                  <CustNavListItem
                    bordcolor={selectedTheme.main}
                    onClick={handleDashboard}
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
                      {openDashboard ? (
                        <ExpandLessRounded />
                      ) : (
                        <ExpandMoreRounded />
                      )}
                    </ListItemButton>
                  </CustNavListItem>
                ) : (
                  <CustNavListItem
                    bordcolor={selectedTheme.main}
                    onClick={() => {
                      let path;
                      switch (assignedCode) {
                        case "P003":
                          path = "/ExcavatorDash";
                          break;
                        case "P005":
                          path = "/SmartTrackDash";
                          break;
                        case "P021":
                          path = "/BasicTrackDash";
                          break;
                        case "P002":
                          path = "/SlmDash";
                          break;
                        case "P004":
                          path = "/BoomPumpDash2";
                          break;
                        case "P008":
                          path = "/WheelLoaderDash";
                          break;
                        case "P007":
                          path = "/StPumpDash2";
                          break;
                        case "P012":
                          path = "/CrawlerCraneDash";
                          break;
                        case "P013":
                          path = "/PilingRigDash";
                          break;
                        case "P019":
                          path = "/ReachStackerDash";
                          break;
                        case "P009":
                          path = "/HDDdash";
                          break;
                        default:
                          path = null;
                          break;
                      }
                      if (path) {
                        navigate(path, { state: { item } });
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
                )}

                {["P004", "P002", "P007"].includes(assignedCode) && (
                  <Collapse in={openDashboard} timeout="auto" unmountOnExit>
                    <List component="div" sx={{ ml: 2 }}>
                      <CustNavListItem
                        bordcolor={selectedTheme.main}
                        onClick={() => {
                          let path;
                          switch (assignedCode) {
                            case "P002":
                              path = "/SLMDash";
                              break;
                            case "P004":
                              path = "/BoomPumpDash2";
                              break;
                            case "P007":
                              path = "/StPumpDash2";
                              break;
                            default:
                              path = null;
                              break;
                          }
                          if (path) {
                            navigate(path, { state: { item } });
                          }
                          handleDrawerClose();
                        }}
                      >
                        <ListItemButton>
                          <ListItemText
                            sx={{
                              "& .MuiTypography-root": {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              },
                            }}
                          >
                            Machine Dashboard
                          </ListItemText>
                        </ListItemButton>
                      </CustNavListItem>
                      <Divider />
                      <CustNavListItem
                        bordcolor={selectedTheme.main}
                        onClick={() => {
                          let path;
                          switch (assignedCode) {
                            case "P002":
                              path = "/SLMConcDash";
                              break;
                            case "P004":
                              path = "/BoomConcDash";
                              break;
                            case "P007":
                              path = "/StPumpConcDash";
                              break;
                            default:
                              path = null;
                              break;
                          }
                          if (path) {
                            navigate(path, { state: { item } });
                          } else {
                            return "NO DATA";
                          }
                          handleDrawerClose();
                        }}
                      >
                        <ListItemButton>
                          <ListItemText
                            sx={{
                              "& .MuiTypography-root": {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              },
                            }}
                          >
                            Concrete Dashboard
                          </ListItemText>
                        </ListItemButton>
                      </CustNavListItem>
                      <Divider />
                    </List>
                  </Collapse>
                )}
                <Divider />
              </React.Fragment>
            ) : null}

            {assignedCode !== undefined &&
            location.pathname !== "/ProductSelection" &&
            !location.pathname.includes("/MachineSelection") ? (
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
            !location.pathname.includes("/MachineSelection") ? (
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
                    {/* Fuel Section */}
                    {assignedCode.toUpperCase() !== "P007" && (
                      <CustNavListItem
                        bordcolor={selectedTheme.main}
                        onClick={() => {
                          if (assignedCode.toUpperCase() == "P003") {
                            navigate("/Analytics/ExcavatorFuel", {
                              state: { item },
                            });
                          } else if (assignedCode.toUpperCase() == "P008") {
                            alert("Fuel Data not available", {
                              state: { item },
                            });
                          } else if (assignedCode.toUpperCase() == "P021") {
                            alert("Fuel Data not available", {
                              state: { item },
                            });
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
                    )}
                    <Divider />
                    {/* Hours Section */}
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
                    {/* temp Section */}
                    {assignedCode.toUpperCase() !== "P019" &&
                      assignedCode.toUpperCase() !== "P007" && (
                        <CustNavListItem
                          bordcolor={selectedTheme.main}
                          onClick={() => {
                            switch (assignedCode.toUpperCase()) {
                              case "P003":
                                navigate("/Analytics/ExcavatorTemp", {
                                  state: { item },
                                });
                                break;

                              case "P008":
                              case "P021":
                              case "P004":
                              case "P013":
                                alert("Temperature Data not available", {
                                  state: { item },
                                });
                                break;
                              case "P012":
                                navigate("/Analytics/CrawlerCraneTemp", {
                                  state: { item },
                                });
                                break;
                              case "P002":
                                navigate("/Analytics/SLMTemp", {
                                  state: { item },
                                });
                                break;
                              default:
                                // Optional: handle any other cases or do nothing
                                break;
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
                <CustNavListItem
                  bordcolor={selectedTheme.main}
                  onClick={handleConfigurator}
                >
                  <ListItemButton>
                    <ListItemIcon>
                      <SettingsSuggestIcon sx={{ color: "black" }} />
                    </ListItemIcon>
                    <ListItemText
                      sx={{
                        "& .MuiTypography-root": {
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                        },
                      }}
                      primary={"Configurator"}
                    />
                    {openConfigurator ? (
                      <ExpandLessRounded />
                    ) : (
                      <ExpandMoreRounded />
                    )}
                  </ListItemButton>
                </CustNavListItem>
                <Divider />
                <Collapse in={openConfigurator} timeout="auto" unmountOnExit>
                  <List component="div" sx={{ ml: 3 }}>
                    <CustNavListItem
                      bordcolor={selectedTheme.main}
                      onClick={() => {
                        navigate("/Configurator/AssetInformation", {
                          state: { item },
                        });
                        handleDrawerClose();
                      }}
                    >
                      <ListItemButton>
                        <ListItemIcon>
                          <MonetizationOnIcon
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
                          Asset Info
                        </ListItemText>
                      </ListItemButton>
                    </CustNavListItem>
                    <CustNavListItem
                      bordcolor={selectedTheme.main}
                      onClick={() => {
                        navigate("/Configurator/LoginDetails", {
                          state: { item },
                        });
                        handleDrawerClose();
                      }}
                    >
                      <ListItemButton>
                        <ListItemIcon>
                          <LoginIcon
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
                          Login Details
                        </ListItemText>
                      </ListItemButton>
                    </CustNavListItem>
                  </List>
                </Collapse>
              </>
            ) : (
              ""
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
    </>
  );
};

export default Customer_NavBar;
