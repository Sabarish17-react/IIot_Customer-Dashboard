import React, { useEffect, useState } from "react";
import Grid from "@mui/material/Grid";
import Navbar from "../Shared/NavbarNew";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { themes } from "../Theme/themes";
import Footer from "../Components/Footer";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import { useDispatch, useSelector } from "react-redux";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../App/Features/setDefaultAsset";

const Lists = styled(List)(() => ({
  "& .MuiButtonBase-root": {
    "&:hover": {
      backgroundColor: `${themes.bgColor.light}`,
      color: "black",
    },
    "&.Mui-selected": {
      backgroundColor: `${themes.main.color1}`,
      color: `white`,
      borderRadius: "5px",
      "&:hover": {
        backgroundColor: `${themes.main.color2}`,
        color: `white`,
      },
    },
  },
  "& .MuiTypography-root": {
    fontSize: "1.3rem ",
    fontFamily: `${themes.font.family} `,
  },
}));

const Reports = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const who = useSelector((state) => state.defaultAsset.who);
  const make = useSelector((state) => state.defaultAsset.make);

  const location = useLocation();
  const dispatch = useDispatch();

  const { item } = location.state || {};
  console.log(JSON.stringify(item));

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

  const handleListItemClick = (event, index) => {
    setSelectedIndex(index);
  };

  const navigate = useNavigate();

  useEffect(() => {
    handleListItemClick();
    setSelectedIndex(0);
    navigate("BatchReport", { state: { item } });
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem("rp1") === "1") {
      handleListItemClick();
      setSelectedIndex(0);
      navigate("BatchReport", { state: { item } });
    } else if (sessionStorage.getItem("rp2") === "1") {
      handleListItemClick();
      setSelectedIndex(9);
      navigate("BatchReportBatchwise", { state: { item } });
    } else if (sessionStorage.getItem("rp3") === "1") {
      handleListItemClick();
      setSelectedIndex(1);
      navigate("ProductionReport", { state: { item } });
    } else if (sessionStorage.getItem("rp4") === "1") {
      handleListItemClick();
      setSelectedIndex(2);
      navigate("ConsumptionReport", { state: { item } });
    } else if (sessionStorage.getItem("rp5") === "1") {
      handleListItemClick();
      setSelectedIndex(3);
      navigate("RecipewiseMatConsReport", { state: { item } });
    } else if (sessionStorage.getItem("rp6") === "1") {
      handleListItemClick();
      setSelectedIndex(4);
      navigate("CustomerReport", { state: { item } });
    } else if (sessionStorage.getItem("rp7") === "1") {
      handleListItemClick();
      setSelectedIndex(5);
      navigate("RecipewiseReport", { state: { item } });
    } else if (sessionStorage.getItem("rp8") === "1") {
      handleListItemClick();
      setSelectedIndex(6);
      navigate("GradewiseReport", { state: { item } });
    } else if (sessionStorage.getItem("rp9") === "1") {
      handleListItemClick();
      setSelectedIndex(7);
      navigate("TruckwiseReport", { state: { item } });
    } else if (sessionStorage.getItem("rp10") === "1") {
      handleListItemClick();
      setSelectedIndex(8);
      navigate("BinwiseConsReport", { state: { item } });
    } else if (sessionStorage.getItem("rp11") === "1") {
      handleListItemClick();
      setSelectedIndex(10);
      navigate("CustomizedProductionReport", { state: { item } });
    } else if (sessionStorage.getItem("rp12") === "1") {
      handleListItemClick();
      setSelectedIndex(11);
      navigate("CustomizedCustomerReport", { state: { item } });
    } else if (sessionStorage.getItem("rp13") === "1") {
      handleListItemClick();
      setSelectedIndex(12);
      navigate("CustomizedGradewiseReport", { state: { item } });
    } else if (sessionStorage.getItem("rp14") === "1") {
      handleListItemClick();
      setSelectedIndex(13);
      navigate("CustomizedConsumptionReport", { state: { item } });
    } else if (sessionStorage.getItem("rp15") === "1") {
      handleListItemClick();
      setSelectedIndex(14);
      navigate("CustomizedProductReceipeReport", { state: { item } });
    }
  }, []);

  return (
    <React.Fragment>
      <Grid>
        <Grid
          container
          sx={{
            paddingRight: 0,
            paddingLeft: 1,
            width: "100%",
            marginTop: "1rem",
            height: "100%",
          }}
        >
          <Navbar item={item} whoNav={who} />
          <Grid item xs={12} sx={{ display: "flex", p: 1 }}>
            <Grid
              item
              xs={2}
              sx={{
                height: "fit-content",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  maxWidth: 360,
                  bgcolor: "background.paper",
                  borderRadius: "5px",
                  boxShadow: 3,
                  height: 950,
                  fontSize: "1.2rem",
                  fontFamily: `${themes.font.family}`,
                }}
              >
                <Lists component="nav" sx={{ p: 1 }}>
                  {sessionStorage.getItem("rp1") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 0}
                        onClick={(event) => {
                          handleListItemClick(event, 0);
                          navigate("BatchReport");
                        }}
                      >
                        <ListItemText primary="Batch Report Datewise" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}

                  {sessionStorage.getItem("rp2") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 9}
                        onClick={(event) => {
                          handleListItemClick(event, 9);
                          navigate("BatchReportBatchwise");
                        }}
                      >
                        <ListItemText primary="Batchwise Report" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}
                  {sessionStorage.getItem("rp3") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 1}
                        onClick={(event) => {
                          handleListItemClick(event, 1);
                          navigate("ProductionReport");
                        }}
                      >
                        <ListItemText primary="Production Report" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}

                  {sessionStorage.getItem("rp4") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 2}
                        onClick={(event) => {
                          handleListItemClick(event, 2);
                          navigate("ConsumptionReport");
                        }}
                      >
                        <ListItemText primary="Consumption Report" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}
                  {sessionStorage.getItem("rp5") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 3}
                        onClick={(event) => {
                          handleListItemClick(event, 3);
                          navigate("RecipewiseMatConsReport");
                        }}
                      >
                        <ListItemText primary="Recipewise Cons. Report" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}
                  {sessionStorage.getItem("rp6") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 4}
                        onClick={(event) => {
                          handleListItemClick(event, 4);
                          navigate("CustomerReport");
                        }}
                      >
                        <ListItemText primary="Customer Report" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}
                  {sessionStorage.getItem("rp7") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 5}
                        onClick={(event) => {
                          handleListItemClick(event, 5);
                          navigate("RecipewiseReport");
                        }}
                      >
                        <ListItemText primary="Recipewise Report" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}
                  {sessionStorage.getItem("rp8") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 6}
                        onClick={(event) => {
                          handleListItemClick(event, 6);
                          navigate("GradewiseReport");
                        }}
                      >
                        <ListItemText primary="Gradewise Report" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}
                  {sessionStorage.getItem("rp9") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 7}
                        onClick={(event) => {
                          handleListItemClick(event, 7);
                          navigate("TruckwiseReport");
                        }}
                      >
                        <ListItemText primary="Truckwise Report" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}
                  {sessionStorage.getItem("rp10") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 8}
                        onClick={(event) => {
                          handleListItemClick(event, 8);
                          navigate("BinwiseConsReport");
                        }}
                      >
                        <ListItemText primary="Binwise Cons. Report" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}
                  {sessionStorage.getItem("rp11") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 10}
                        onClick={(event) => {
                          handleListItemClick(event, 10);
                          navigate("CustomizedProductionReport");
                        }}
                      >
                        <ListItemText primary="Production Report" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}
                  {sessionStorage.getItem("rp12") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 11}
                        onClick={(event) => {
                          handleListItemClick(event, 11);
                          navigate("CustomizedCustomerReport");
                        }}
                      >
                        <ListItemText primary="Customer Report" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}
                  {sessionStorage.getItem("rp13") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 12}
                        onClick={(event) => {
                          handleListItemClick(event, 12);
                          navigate("CustomizedGradewiseReport");
                        }}
                      >
                        <ListItemText primary="Gradewise Report" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}
                  {sessionStorage.getItem("rp14") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 13}
                        onClick={(event) => {
                          handleListItemClick(event, 13);
                          navigate("CustomizedConsumptionReport");
                        }}
                      >
                        <ListItemText primary="Consumption Report" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}
                  {sessionStorage.getItem("rp15") === "1" && (
                    <>
                      <ListItemButton
                        selected={selectedIndex === 14}
                        onClick={(event) => {
                          handleListItemClick(event, 14);
                          navigate("CustomizedProductReceipeReport");
                        }}
                      >
                        <ListItemText primary="Product Receipe Report" />
                      </ListItemButton>
                      <Divider />
                    </>
                  )}
                </Lists>
              </Box>
            </Grid>
            <Grid
              item
              xs={10}
              sx={{
                paddingRight: 1,
                paddingLeft: 2,
                width: "100%",
                marginTop: "1rem",
                height: "auto",
                maxHeight: "fit-content",
                display: "flex",
              }}
            >
              <Grid container sx={{ minHeight: "82vh" }}>
                <Outlet />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

export default Reports;
