import {
  Box,
  Divider,
  Grid,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import React from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useState } from "react";
import Customer_NavBar from "../../../../Components/NavBars/Customer_NavBar";
import Footer from "../../../../Components/Footer";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";
import { useDispatch, useSelector } from "react-redux";
import Oem_Navbar from "../../../../Components/NavBars/Oem_Navbar";
const WheelLoaderReport = () => {
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const who = useSelector((state) => state.defaultAsset.who);
  const make = useSelector((state) => state.defaultAsset.make);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleReportNavigate = (event, index) => {
    setSelectedIndex(index);
  };

  useEffect(() => {
    handleReportNavigate();
    setSelectedIndex(0);
    navigate("WheelLoaderKmRunReport", {
      state: { item },
    });
  }, []);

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

  return (
    <Grid>
      <Grid
        container
        sx={{
          paddingRight: 1,
          paddingLeft: 1,
          width: "100%",
          marginTop: "1rem",
          height: "100%",
        }}
      >
        {(who === "customer" || who === "Customer") && (
          <Customer_NavBar
            notification={true}
            assignedCode={assignedCode}
            item={item}
            whoNav={who}
          />
        )}
        {(who === "Oem" || who === "OEM" || who === "oem") && (
          <Oem_Navbar notification={true} item={item} whoNav={who} />
        )}
        <Grid item xs={12} sx={{ display: "flex", gap: 2 }}>
          <Grid
            item
            xs={2}
            sx={{
              marginBottom: 2,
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
              }}
            >
              <List
                component="nav"
                sx={{
                  p: 1,
                }}
              >
                <ListItemButton
                  selected={selectedIndex === 0}
                  onClick={(event) => {
                    handleReportNavigate(event, 0);
                    navigate("WheelLoaderKmRunReport", {
                      state: { item },
                    });
                  }}
                  style={{
                    backgroundColor: selectedIndex === 0 ? "#EDBD10" : "white",
                    borderRadius: selectedIndex === 0 ? "10px" : "none",
                  }}
                >
                  <ListItemText
                    sx={{
                      "& span, & svg": {
                        fontFamily: "fontName",
                        fontSize: "1.5rem",
                      },
                      color: selectedIndex === 0 ? "black" : "black",
                      textAlign: "left",
                    }}
                    primary="KM Run Report"
                  />
                </ListItemButton>
                <Divider />
                <ListItemButton
                  selected={selectedIndex === 1}
                  onClick={(event) => {
                    handleReportNavigate(event, 1);
                    navigate("WheelLoaderTripReport", {
                      state: { item },
                    });
                  }}
                  style={{
                    backgroundColor: selectedIndex === 1 ? "#EDBD10" : "white",
                    borderRadius: selectedIndex === 1 ? "10px" : "none",
                  }}
                >
                  <ListItemText
                    sx={{
                      "& span, & svg": {
                        fontFamily: "fontName",
                        fontSize: "1.5rem",
                      },
                      color: selectedIndex === 1 ? "black" : "black",
                      textAlign: "left",
                    }}
                    primary="Trip Report"
                  />
                </ListItemButton>
                <Divider />
                <ListItemButton
                  selected={selectedIndex === 2}
                  onClick={(event) => {
                    handleReportNavigate(event, 2);
                    navigate("WheelLoaderOnOffReport", {
                      state: { item },
                    });
                  }}
                  style={{
                    backgroundColor: selectedIndex === 2 ? "#EDBD10" : "white",
                    borderRadius: selectedIndex === 2 ? "10px" : "none",
                  }}
                >
                  <ListItemText
                    sx={{
                      "& span, & svg": {
                        fontFamily: "fontName",
                        fontSize: "1.5rem",
                      },
                      color: selectedIndex === 2 ? "black" : "black",
                      textAlign: "left",
                    }}
                    primary="On Off Report"
                  />
                </ListItemButton>
                <Divider />
                <ListItemButton
                  selected={selectedIndex === 3}
                  onClick={(event) => {
                    handleReportNavigate(event, 3);
                    navigate("WheelLoaderRunHrsReport", {
                      state: { item },
                    });
                  }}
                  style={{
                    backgroundColor: selectedIndex === 3 ? "#EDBD10" : "white",
                    borderRadius: selectedIndex === 3 ? "10px" : "none",
                  }}
                >
                  <ListItemText
                    sx={{
                      "& span, & svg": {
                        fontFamily: "fontName",
                        fontSize: "1.5rem",
                      },
                      color: selectedIndex === 3 ? "black" : "black",
                      textAlign: "left",
                    }}
                    primary="Run Hours Report"
                  />
                </ListItemButton>
                <Divider />
                <Divider />
              </List>
            </Box>
          </Grid>
          <Grid item xs={10} sx={{ width: "100%" }}>
            <Outlet />
          </Grid>
        </Grid>
      </Grid>
      <Grid sx={{ marginTop: 1 }}>
        <Footer />
      </Grid>
    </Grid>
  );
};

export default WheelLoaderReport;
