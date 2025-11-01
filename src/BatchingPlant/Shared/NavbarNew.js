import * as React from "react";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Home from "@mui/icons-material/HomeRounded";
import DashboardIcon from "@mui/icons-material/DashboardRounded";
import Alarm from "@mui/icons-material/NotificationsActiveRounded";
import Maintenance from "@mui/icons-material/HandymanRounded";
import Reports from "@mui/icons-material/AssessmentRounded";
import Help from "@mui/icons-material/HelpCenterRounded";
import Configurator from "@mui/icons-material/ManageAccountsRounded";
import { themes } from "../Theme/themes";
import { useNavigate } from "react-router-dom";
import SchwingLogo from "./../Images/Schwing_Logo_white.png";
import ImageListItem from "@mui/material/ImageListItem";
import { AppBar, DrawerHeader, Main } from "../Styles/Styles";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import { removeUserSessionBP } from "../Utilities/Common";
import { removeUserSession } from "../../Utilities/Common";

import MachineIcon from "@mui/icons-material/RvHookup";
import { CustNavListItem } from "../../Styles/Styles";
import { getStyle } from "../../Utilities/DynamicTheme";
import { useSelector } from "react-redux";
import ExpandMoreRounded from "@mui/icons-material/ExpandMoreRounded";
import ExpandLessRounded from "@mui/icons-material/ExpandLessRounded";
import Collapse from "@mui/material/Collapse";
import RoomIcon from "@mui/icons-material/Room";
import AssessmentIcon from "@mui/icons-material/Assessment";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import SettingsSuggestIcon from "@mui/icons-material/SettingsSuggest";
import LoginIcon from "@mui/icons-material/Login";
import { Icon } from "@iconify/react";
const drawerWidth = 240;

// const drawerMenu = [
//   // {
//   //   title: "Home",
//   //   icon: <Home sx={{ width: 30, height: 30 }} />,
//   //   path: "/",
//   // },
//   {
//     title: "Machines",
//     icon: <MachineIcon sx={{ width: 30, height: 30 }} />,
//     path: "/ProductSelection",
//   },
//   {
//     title: "Dashboard",
//     icon: <Dashboard sx={{ width: 30, height: 30 }} />,
//     path: "/BatchingPlant/Dashboard",
//   },
//   {
//     title: "Alarms",
//     icon: <Alarm sx={{ width: 30, height: 30 }} />,
//     path: "/BatchingPlant/Alarms",
//   },
//   {
//     title: "Reports",
//     icon: <Reports sx={{ width: 30, height: 30 }} />,
//     path: "/BatchingPlant/Reports",
//   },
//   {
//     title: "Production",
//     icon: <Maintenance sx={{ width: 30, height: 30 }} />,
//     path: "/BatchingPlant/Production",
//   },

//   // {
//   //   title: "Help",
//   //   icon: <Help sx={{ width: 30, height: 30 }} />,
//   //   path: "/help?",
//   // },
// ];

const Navbar = ({ item, whoNav }) => {
  const [openAnalytics, setOpenAnalytics] = React.useState(false);
  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make);
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);
  const [openModal, setOpenModal] = React.useState(false);
  const [openConfigurator, setOpenConfigurator] = React.useState(false);
  const machines = useSelector((state) => state.defaultAsset.machines);
  const dashboard = useSelector((state) => state.defaultAsset.dashboard);
  const reports = useSelector((state) => state.defaultAsset.reports);
  const alarm = useSelector((state) => state.defaultAsset.alarm);
  const prod = useSelector((state) => state.defaultAsset.prod);
  const asset = useSelector((state) => state.defaultAsset.asset);
  const log = useSelector((state) => state.defaultAsset.log);
  const mail = useSelector((state) => state.defaultAsset.mail);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);

  const handleAnalytics = () => {
    setOpenAnalytics(!openAnalytics);
  };
  const handleOpen = () => setOpenModal(true);
  const handleClose = () => setOpenModal(false);

  const handleLogOut = () => {
    removeUserSessionBP();
    removeUserSession();
    navigate("/");
  };

  const navigate = useNavigate();

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };
  const handleConfigurator = () => {
    setOpenConfigurator(!openConfigurator);
  };

  return (
    <React.Fragment>
      {userId == "L1447" ? (
        <Box sx={{ display: "flex" }}>
          <Modal
            open={openModal}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
          >
            <div
              style={{
                top: "37.5%",
                left: "37.5%",
                position: "absolute",
                width: 500,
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
              <div style={{ padding: 7, fontSize: "1.1rem" }}>
                <h2 style={{ fontWeight: "normal" }} id="simple-modal-title">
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
                  style={{
                    width: "4em",
                    maxHeight: "2em",
                    fontSize: "1.3rem",
                    fontFamily: "Times New Roman",
                    textTransform: "none",
                    color: "white",
                    border: `3px solid ${themes.bgColor.main}`,
                    backgroundColor: `${themes.bgColor.main}`,
                    "&:hover": {
                      backgroundColor: `${themes.bgColor.btnHover}`,
                      border: "none",
                    },
                  }}
                  onClick={handleLogOut}
                >
                  Signout
                </Button>
                <Button
                  style={{
                    width: "4em",
                    maxHeight: "2em",
                    fontSize: "1.3rem",
                    fontFamily: "Times New Roman",
                    textTransform: "none",
                    color: "white",
                    border: `3px solid ${themes.bgColor.main}`,
                    backgroundColor: `${themes.bgColor.main}`,
                    "&:hover": {
                      backgroundColor: `${themes.bgColor.btnHover}`,
                      border: "none",
                    },
                  }}
                  onClick={handleClose}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </Modal>
          <AppBar position="fixed" open={open}>
            <Toolbar>
              <IconButton
                color="black"
                aria-label="open drawer"
                onClick={handleDrawerOpen}
                edge="start"
                sx={{ mr: 0, ...(open && { display: "none" }) }}
              >
                <MenuIcon sx={{ color: "white" }} />
              </IconButton>
              <ImageListItem sx={{ width: 155, height: 50, marginLeft: 2 }}>
                <img src={SchwingLogo} alt="Logo" style={{ color: "white" }} />
              </ImageListItem>
              <Button
                sx={{
                  position: "fixed",
                  right: 50,
                  minWidth: "6rem",
                  minHeight: 45,
                  color: "#fff",
                  fontSize: "1.3rem",
                  fontWeight: "bold",
                  fontFamily: "Times New Roman",
                  textTransform: "capitalize",
                  "&:hover": {
                    backgroundColor: `${themes.bgColor.hover}`,
                  },
                }}
                onClick={handleOpen}
              >
                Sign Out
              </Button>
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
                backgroundColor: `${themes.bgColor.main}`,
              },
            }}
            variant="persistent"
            anchor="left"
            open={open}
          >
            <DrawerHeader>
              <IconButton onClick={handleDrawerClose}>
                {theme.direction === "ltr" ? (
                  <ChevronLeftIcon sx={{ color: "white" }} />
                ) : (
                  <ChevronRightIcon sx={{ color: "white" }} />
                )}
              </IconButton>
            </DrawerHeader>
            <Divider sx={{ backgroundColor: `${themes.bgColor.main}` }} />
            <List>
              {machines === "1" && (
                <>
                  <CustNavListItem
                    bordcolor={selectedTheme.main}
                    onClick={() => {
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
                </>
              )}

              {dashboard === "1" && (
                <>
                  <CustNavListItem
                    bordcolor={selectedTheme.main}
                    onClick={() => {
                      navigate("/BatchingPlant/Dashboard");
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
                  <Divider />
                </>
              )}
              {/* <CustNavListItem
            bordcolor={selectedTheme.main}
            onClick={() => {
              alert("Under Development");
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
          </CustNavListItem> */}
              {/* <Divider /> */}

              {alarm === "1" ||
                (prod === "1" && (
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
                  </>
                ))}
              <Collapse in={openAnalytics} timeout="auto" unmountOnExit>
                <List component="div" sx={{ ml: 3 }}>
                  {alarm === "1" && (
                    <>
                      <CustNavListItem
                        bordcolor={selectedTheme.main}
                        onClick={() => {
                          navigate("/BatchingPlant/Alarms");
                          handleDrawerClose();
                        }}
                      >
                        <ListItemButton>
                          <ListItemIcon>
                            <Alarm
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
                            Alarms
                          </ListItemText>
                        </ListItemButton>
                      </CustNavListItem>
                      <Divider />
                    </>
                  )}
                  {prod === "1" && (
                    <>
                      <CustNavListItem
                        bordcolor={selectedTheme.main}
                        onClick={() => {
                          navigate("/BatchingPlant/Production");
                          handleDrawerClose();
                        }}
                      >
                        <ListItemButton>
                          <ListItemIcon>
                            <Maintenance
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
                            Production
                          </ListItemText>
                        </ListItemButton>
                      </CustNavListItem>
                      <Divider />
                    </>
                  )}
                </List>
              </Collapse>

              {asset === "1" ||
                mail === "1" ||
                (log === "1" && (
                  <>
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
                  </>
                ))}
              <Collapse in={openConfigurator} timeout="auto" unmountOnExit>
                <List component="div" sx={{ ml: 3 }}>
                  {asset === "1" && (
                    <>
                      <CustNavListItem
                        bordcolor={selectedTheme.main}
                        onClick={() => {
                          // if (productCode.toUpperCase() === "P003") {
                          //   navigate("configurator/assetinformation");
                          // } else if (productCode.toUpperCase() === "P007") {
                          //   navigate("/Analytics/StPumpFuel");
                          // } else if (productCode.toUpperCase() === "P008") {
                          //   alert("Fuel Data not available");
                          // } else if (productCode.toUpperCase() === "P012") {
                          //   navigate("/Analytics/CrawlerCraneFuel");
                          // }
                          navigate("/Configurator/AssetInformation");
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
                    </>
                  )}
                  {log === "1" && (
                    <>
                      <CustNavListItem
                        bordcolor={selectedTheme.main}
                        onClick={() => {
                          // if (productCode.toUpperCase() === "P003") {
                          //   navigate("configurator/assetinformation");
                          // } else if (productCode.toUpperCase() === "P007") {
                          //   navigate("/Analytics/StPumpFuel");
                          // } else if (productCode.toUpperCase() === "P008") {
                          //   alert("Fuel Data not available");
                          // } else if (productCode.toUpperCase() === "P012") {
                          //   navigate("/Analytics/CrawlerCraneFuel");
                          // }
                          navigate("/Configurator/LoginDetails");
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
                    </>
                  )}
                  {mail === "1" && (
                    <>
                      <CustNavListItem
                        bordcolor={selectedTheme.main}
                        onClick={() => {
                          navigate("/BatchingPlant/MailConfig");
                          handleDrawerClose();
                        }}
                      >
                        <ListItemButton>
                          <ListItemIcon>
                            <Help sx={{ color: "black" }} />
                          </ListItemIcon>
                          <ListItemText
                            sx={{
                              "& .MuiTypography-root": {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              },
                            }}
                            primary={"Mail"}
                          />
                        </ListItemButton>
                      </CustNavListItem>
                    </>
                  )}
                </List>
              </Collapse>

              {reports === "1" && (
                <>
                  <CustNavListItem
                    bordcolor={selectedTheme.main}
                    onClick={() => {
                      navigate("/BatchingPlant/Reports");
                      handleDrawerClose();
                    }}
                  >
                    <ListItemButton>
                      <ListItemIcon>
                        <Reports sx={{ color: "black" }} />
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
              )}

              <Divider />
            </List>
          </Drawer>
          <Main open={open}>
            <DrawerHeader onClick={handleDrawerClose} />
          </Main>
        </Box>
      ) : (
        <Box sx={{ display: "flex" }}>
          <Modal
            open={openModal}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
          >
            <div
              style={{
                top: "37.5%",
                left: "37.5%",
                position: "absolute",
                width: 500,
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
              <div style={{ padding: 7, fontSize: "1.1rem" }}>
                <h2 style={{ fontWeight: "normal" }} id="simple-modal-title">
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
                  style={{
                    width: "4em",
                    maxHeight: "2em",
                    fontSize: "1.3rem",
                    fontFamily: "Times New Roman",
                    textTransform: "none",
                    color: "white",
                    border: `3px solid ${themes.bgColor.main}`,
                    backgroundColor: `${themes.bgColor.main}`,
                    "&:hover": {
                      backgroundColor: `${themes.bgColor.btnHover}`,
                      border: "none",
                    },
                  }}
                  onClick={handleLogOut}
                >
                  Signout
                </Button>
                <Button
                  style={{
                    width: "4em",
                    maxHeight: "2em",
                    fontSize: "1.3rem",
                    fontFamily: "Times New Roman",
                    textTransform: "none",
                    color: "white",
                    border: `3px solid ${themes.bgColor.main}`,
                    backgroundColor: `${themes.bgColor.main}`,
                    "&:hover": {
                      backgroundColor: `${themes.bgColor.btnHover}`,
                      border: "none",
                    },
                  }}
                  onClick={handleClose}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </Modal>
          <AppBar position="fixed" open={open}>
            <Toolbar>
              <IconButton
                color="black"
                aria-label="open drawer"
                onClick={handleDrawerOpen}
                edge="start"
                sx={{ mr: 0, ...(open && { display: "none" }) }}
              >
                <MenuIcon sx={{ color: "white" }} />
              </IconButton>
              <ImageListItem sx={{ width: 155, height: 50, marginLeft: 2 }}>
                <img src={SchwingLogo} alt="Logo" style={{ color: "white" }} />
              </ImageListItem>
              <Button
                sx={{
                  position: "fixed",
                  right: 50,
                  minWidth: "6rem",
                  minHeight: 45,
                  color: "#fff",
                  fontSize: "1.3rem",
                  fontWeight: "bold",
                  fontFamily: "Times New Roman",
                  textTransform: "capitalize",
                  "&:hover": {
                    backgroundColor: `${themes.bgColor.hover}`,
                  },
                }}
                onClick={handleOpen}
              >
                Sign Out
              </Button>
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
                backgroundColor: `${themes.bgColor.main}`,
              },
            }}
            variant="persistent"
            anchor="left"
            open={open}
          >
            <DrawerHeader>
              <IconButton onClick={handleDrawerClose}>
                {theme.direction === "ltr" ? (
                  <ChevronLeftIcon sx={{ color: "white" }} />
                ) : (
                  <ChevronRightIcon sx={{ color: "white" }} />
                )}
              </IconButton>
            </DrawerHeader>
            <Divider sx={{ backgroundColor: `${themes.bgColor.main}` }} />
            <List>
              <CustNavListItem
                bordcolor={selectedTheme.main}
                onClick={() => {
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

              <CustNavListItem
                bordcolor={selectedTheme.main}
                onClick={() => {
                  navigate("/BatchingPlant/Dashboard", { state: { item } });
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
              <Divider />

              {/* <CustNavListItem
          bordcolor={selectedTheme.main}
          onClick={() => {
            alert("Under Development");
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
        </CustNavListItem> */}
              {/* <Divider /> */}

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
                      navigate("/BatchingPlant/Alarms", { state: { item } });
                      handleDrawerClose();
                    }}
                  >
                    <ListItemButton>
                      <ListItemIcon>
                        <Alarm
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
                        Alarms
                      </ListItemText>
                    </ListItemButton>
                  </CustNavListItem>
                  <Divider />

                  <CustNavListItem
                    bordcolor={selectedTheme.main}
                    onClick={() => {
                      navigate("/BatchingPlant/Production", {
                        state: { item },
                      });
                      handleDrawerClose();
                    }}
                  >
                    <ListItemButton>
                      <ListItemIcon>
                        <Maintenance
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
                        Production
                      </ListItemText>
                    </ListItemButton>
                  </CustNavListItem>
                  <Divider />
                </List>
              </Collapse>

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
                      // if (productCode.toUpperCase() === "P003") {
                      //   navigate("configurator/assetinformation");
                      // } else if (productCode.toUpperCase() === "P007") {
                      //   navigate("/Analytics/StPumpFuel");
                      // } else if (productCode.toUpperCase() === "P008") {
                      //   alert("Fuel Data not available");
                      // } else if (productCode.toUpperCase() === "P012") {
                      //   navigate("/Analytics/CrawlerCraneFuel");
                      // }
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
                      // if (productCode.toUpperCase() === "P003") {
                      //   navigate("configurator/assetinformation");
                      // } else if (productCode.toUpperCase() === "P007") {
                      //   navigate("/Analytics/StPumpFuel");
                      // } else if (productCode.toUpperCase() === "P008") {
                      //   alert("Fuel Data not available");
                      // } else if (productCode.toUpperCase() === "P012") {
                      //   navigate("/Analytics/CrawlerCraneFuel");
                      // }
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

                  <CustNavListItem
                    bordcolor={selectedTheme.main}
                    onClick={() => {
                      navigate("/BatchingPlant/MailConfig", {
                        state: { item },
                      });
                      handleDrawerClose();
                    }}
                  >
                    <ListItemButton>
                      <ListItemIcon>
                        <Help sx={{ color: "black" }} />
                      </ListItemIcon>
                      <ListItemText
                        sx={{
                          "& .MuiTypography-root": {
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                          },
                        }}
                        primary={"Mail"}
                      />
                    </ListItemButton>
                  </CustNavListItem>
                </List>
              </Collapse>

              <CustNavListItem
                bordcolor={selectedTheme.main}
                onClick={() => {
                  navigate("/BatchingPlant/Reports", { state: { item } });
                  handleDrawerClose();
                }}
              >
                <ListItemButton>
                  <ListItemIcon>
                    <Reports sx={{ color: "black" }} />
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

              {custCode === "C0992" ? (
                <>
                  <CustNavListItem
                    bordcolor={selectedTheme.main}
                    onClick={() => {
                      navigate("/BatchingPlant/Integration", {
                        state: { item },
                      });
                      handleDrawerClose();
                    }}
                  >
                    <ListItemButton>
                      <ListItemIcon>
                        <Icon
                          icon="material-symbols:integration-instructions-outline-sharp"
                          color="#000"
                          style={{ width: "1.5em", height: "1.5em" }}
                        />
                      </ListItemIcon>
                      <ListItemText
                        sx={{
                          "& .MuiTypography-root": {
                            fontSize: "1.3rem",
                            fontFamily: "Times New Roman",
                          },
                        }}
                        primary={"Integration"}
                      />
                    </ListItemButton>
                  </CustNavListItem>

                  <Divider />
                </>
              ) : (
                ""
              )}
            </List>
          </Drawer>
          <Main open={open}>
            <DrawerHeader onClick={handleDrawerClose} />
          </Main>
        </Box>
      )}
    </React.Fragment>
  );
};

export default Navbar;
