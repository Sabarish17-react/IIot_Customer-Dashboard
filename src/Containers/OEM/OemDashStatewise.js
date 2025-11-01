import Grid from "@mui/material/Grid";
import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import CustomerNavBar from "../../Components/NavBars/Customer_NavBar";
import { OemTableTC } from "../../Styles/Styles";
import { getStyle } from "../../Utilities/DynamicTheme";
import { useSelector } from "react-redux";
import axios from "axios";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useNavigate } from "react-router-dom";
import MapChart from "../../Components/RegionMaps/MapChart";
import StateChart from "../../Components/RegionMaps/StateChart";
import ArrowBack from "@mui/icons-material/ArrowBackIosRounded";
import ArrowForward from "@mui/icons-material/ArrowForwardIosRounded";
import Footer from "../../Components/Footer";
import Oem_Navbar from "../../Components/NavBars/Oem_Navbar";
import { Typography } from "@mui/material";
// import { useRef } from "react";

const header = [
  { id: "name", label: "State", al: "left" },
  { id: "code", label: "Location", al: "left" },
  { id: "size", label: "No. of Machines", al: "center" },
];

const OemDashStatewise = () => {
  const [mapPinDataOem, setMapPinDataOem] = useState([]);
  const [openErr, setOpenErr] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [errorStatus, setErrorStatus] = useState(null);
  const [content, setContent] = useState("");
  const [STName, setSTName] = useState("");
  const [showState, setShowState] = useState(false);
  const [DTName, setDTName] = useState("Select Region");
  const [tableDataOem, setTableDataOem] = useState([]);
  const [totalcount, setTotalCount] = useState("");
  const [dealerData, setDealerData] = useState([]);
  const [dealerMachineData, setDealerMachineData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [allRegion, setAllRegion] = useState([]);
  const [machMarker, setMachMarker] = useState(null);
  const [selectedOem, setSelectedOem] = useState(null);

  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const who = useSelector((state) => state.defaultAsset.who);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);

  const navigate = useNavigate();

  const selectedTheme = getStyle(make);

  const handleCloseErr = () => {
    setOpenErr(false);
  };

  const getTableDataOemNew = () => {
    setLoading(true);
    try {
      const params = {
        json_type: "get state data",
        prod_code: productCode,
        login_id: userId,
        login_type: who,
        cust_code: who === "dealer" ? custCode : "",
      };
      console.log(JSON.stringify(params));
      let url;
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
        .post(url, params, {
          headers: {
            "Content-Type": "application/text",
          },
        })
        .then((res) => {
          console.log(JSON.stringify(res.data));
          const JsonData = JSON.parse(res.data);
          console.log(JsonData);
          setLoading(false);
          let OemStatewiseDetails = JsonData.data1.map((item) => ({
            state: item.state,
            num_mach: item.no_mach,
          }));

          let OemStatewiseMapPinDetails = JsonData.data2.map((item) => ({
            address: item.address,
            lat: item.lat,
            lng: item.lng,
          }));

          let oemStatewiseMapRegionWise = JsonData.data3.map((item) => ({
            region: item.region,
            dealer: item.dealer,
            no_mach: item.no_mach,
          }));

          let oemStatewiseTotCount = JsonData.tol_count;
          setTotalCount(oemStatewiseTotCount);
          setTableDataOem(OemStatewiseDetails);
          setMapPinDataOem(OemStatewiseMapPinDetails);
          setAllRegion(oemStatewiseMapRegionWise);
          console.log(oemStatewiseMapRegionWise);
        });
    } catch (error) {
      console.error("Error fetching table data for OEM:", error);
      setLoading(false);
    }
  };

  const getDealersPerState = (state) => {
    const params = {
      json_type: "get lat lon",
      state: state ? state : STName,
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
      .post(url, params, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        console.log(JSON.stringify(res.data));

        const JsonData = JSON.parse(res.data);
        console.log(JsonData);

        let stateWiseLatLon = JsonData.data.map((item) => ({
          lat: item.lat,
          lng: item.lng,
          mac_type: item.mac_type,
          mac_ser: item.mac_si,
          cust_code: item.cust_code,
          mac_code: item.mac_code,
          upd_on: item.upd_on,
          live_table: item.live_code,
          prodcode: item.assign,
          assignedCode: item.prod,
          prod_name: item.prod_name,
          mac_name: item.mac_name,
        }));
        setMachMarker(stateWiseLatLon);
        console.log(stateWiseLatLon);
        let stateWiseDealerdata =
          JsonData &&
          JsonData.data2.map((item) => ({
            count: item.count,
            dealer: item.dealer,
            dealer_code: item.dealer_code,
          }));
        console.log(stateWiseDealerdata);
        setDealerData(stateWiseDealerdata);
        let stateWiseDealerMachinedata =
          JsonData &&
          JsonData.data1.map((item) => ({
            mac_count: item.mac_count,
            mac_type: item.mac_type,
          }));
        setDealerMachineData(stateWiseDealerMachinedata);
      });
  };

  // useEffect(() => {
  //   if (isFirstRun.current) {
  //     isFirstRun.current = false;
  //     return;
  //   }

  //   getTableDataOemNew();
  // }, [productCode, userId]);
  useEffect(() => {
    getTableDataOemNew();
    const userName = sessionStorage.getItem("uname");
    sessionStorage.setItem("custname", userName);
  }, []);

  return (
    <Grid>
      <Oem_Navbar notification={false} whoNav={who} />
      {errorMsg && (
        <Snackbar
          open={openErr}
          autoHideDuration={6000}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          onClose={handleCloseErr}
          sx={{ width: 550 }}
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
      <Grid container spacing={2} sx={{ pl: 1, pr: 1 }}>
        <Grid item xs={12} sm={12} md={6} lg={3}>
          <Paper elevation={3} sx={{ overflowY: "hidden" }}>
            <TableContainer
              sx={{
                borderRadius: "5px",
                maxHeight: 898,
              }}
            >
              <Table stickyHeader aria-label="sticky table">
                <TableHead>
                  <TableRow>
                    <OemTableTC
                      bordcolor={selectedTheme.main}
                      color={selectedTheme.fontColor}
                      align="left"
                    >
                      State
                    </OemTableTC>
                    <OemTableTC
                      bordcolor={selectedTheme.main}
                      color={selectedTheme.fontColor}
                      align="right"
                    >
                      No. Of Machines
                    </OemTableTC>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tableDataOem.length === 0 && (
                    <TableRow>
                      <OemTableTC colSpan={2} align="center">
                        No Data
                      </OemTableTC>
                    </TableRow>
                  )}
                  {tableDataOem.length !== 0 &&
                    tableDataOem
                      .sort((a, b) => a.state - b.state)
                      .map((row, key) => {
                        return (
                          <TableRow
                            key={key}
                            onClick={() => {
                              setSelectedOem(row.cust_code);
                              setSTName(row.state);
                              // getStatePins(row.state);
                              getDealersPerState(row.state);
                              setShowState(true);
                            }}
                            sx={{
                              cursor: "pointer",
                              backgroundColor:
                                row.state === STName
                                  ? `${selectedTheme.hover}`
                                  : "white",
                              "&:hover": {
                                backgroundColor:
                                  row.state === STName
                                    ? `${selectedTheme.tableHead}`
                                    : `${selectedTheme.light}`,
                              },
                            }}
                          >
                            <OemTableTC bordcolor={selectedTheme.main}>
                              {row.state}
                            </OemTableTC>

                            <OemTableTC
                              align="right"
                              bordcolor={selectedTheme.main}
                            >
                              {row.num_mach}
                            </OemTableTC>
                          </TableRow>
                        );
                      })}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={12} md={6} lg={5}>
          <Paper elevation={3} sx={{ height: "100%", p: 1 }}>
            <Typography
              sx={{
                textAlign: "center",
                fontSize: "2rem",
                fontFamily: "Times New Roman",
                borderBottom: `1px solid ${selectedTheme.main}`,
              }}
            >
              India
            </Typography>

            <MapChart
              setTooltipContent={setContent}
              setStateName={setSTName}
              stateName={STName}
              setShowState={setShowState}
              markers={mapPinDataOem}
              setSelectedOem={setSelectedOem}
              getDealersPerState={getDealersPerState}
              width="100%" // Adjust dynamically
              height="100%" // Adjust dynamically
            />
          </Paper>
        </Grid>

        <Grid item xs={12} sm={12} md={6} lg={4}>
          <Paper elevation={3}>
            {showState === false && (
              <Grid sx={{ height: 898, p: 1, overflow: "auto" }}>
                <Grid
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                    mb: 1,
                  }}
                >
                  <ArrowForward
                    sx={{
                      cursor: "pointer",
                      p: 0.5,
                      mb: 0.5,
                      width: 30,
                      height: 30,
                      pointerEvents:
                        STName === "" || STName === null ? "none" : "auto",
                      color:
                        STName === "" || STName === null ? "#cccccc" : "black",
                      "&:hover": {
                        backgroundColor: `${selectedTheme.light}`,
                        borderRadius: "15px",
                      },
                    }}
                    onClick={() => setShowState(true)}
                  />
                </Grid>
                <TableContainer
                  component={Paper}
                  sx={{ mb: 3, pl: 1, pr: 1, height: 50 }}
                  elevation={1}
                >
                  <Table align="center" sx={{ verticalAlign: "middle" }}>
                    <TableHead>
                      <TableRow
                        sx={{
                          cursor: "pointer",
                          "&:hover": {
                            backgroundColor: `${selectedTheme.light}`,
                          },
                        }}
                        onClick={() => {
                          navigate("/oemoverallview");
                        }}
                      >
                        <TableCell
                          sx={{
                            textAlign: "left",
                            width: 130,
                            fontFamily: "Times New Roman",
                            borderBottom: "none",
                            p: "12px",
                            fontSize: "1.3rem",
                          }}
                        >
                          Total Population
                        </TableCell>
                        <TableCell
                          sx={{
                            textAlign: "right",
                            width: 130,
                            fontFamily: "Times New Roman",
                            verticalAlign: "top",
                            borderBottom: "none",
                            p: "12px",
                            fontSize: "1.3rem",
                          }}
                        >
                          {totalcount}
                        </TableCell>
                      </TableRow>
                    </TableHead>
                  </Table>
                </TableContainer>
                {allRegion &&
                  allRegion.map((item, key) => {
                    return (
                      <TableContainer
                        key={key}
                        component={Paper}
                        sx={{
                          mb: 3,
                          pl: 1,
                          pr: 1,
                          transition:
                            "transform 0.1s ease-in-out, box-shadow 0.3s ease-in-out", // Smooth transition effects
                          "&:hover": {
                            transform: "scale(1.02)", // Slightly enlarges the card on hover
                          },
                        }}
                        elevation={3}
                      >
                        <Table>
                          <TableBody>
                            <TableRow>
                              <TableCell
                                colSpan={2}
                                sx={{
                                  fontFamily: "Times New Roman",
                                  borderBottom: `1px solid ${selectedTheme.main}`,
                                  p: "12px",
                                  fontWeight: "bold",
                                  fontSize: "1.2rem",
                                }}
                              >
                                {item.region}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                sx={{
                                  borderBottom: "none",
                                  p: "12px",
                                  pl: 7,
                                  textAlign: "left",
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                  width: "75%",
                                }}
                              >
                                No of Dealers
                              </TableCell>
                              <TableCell
                                sx={{
                                  borderBottom: "none",
                                  p: "12px",
                                  width: "25%",
                                  textAlign: "right",
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {item.dealer}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                sx={{
                                  borderBottom: "none",
                                  p: "12px",
                                  width: "75%",
                                  pl: 7,
                                  textAlign: "left",
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                No of Machines
                              </TableCell>
                              <TableCell
                                sx={{
                                  borderBottom: "none",
                                  p: "12px",
                                  width: "25%",
                                  textAlign: "right",
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                }}
                              >
                                {item.no_mach}
                              </TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </TableContainer>
                    );
                  })}
              </Grid>
            )}
            {showState && (
              <Grid sx={{ gap: 2 }}>
                <Paper elevation={3} sx={{ height: "100%", p: 1 }}>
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
                        onClick={() => setShowState(false)}
                      />
                    </Grid>
                    <Grid
                      sx={{
                        width: "98%",
                        cursor: "pointer",
                        textAlign: "center",
                        fontSize: 22,
                        pb: 0.5,

                        height: 30,
                        borderBottom: `1px solid ${selectedTheme.main}`,
                        "&:hover": {
                          backgroundColor: `${selectedTheme.extraLight}`,
                        },
                      }}
                      onClick={() => {
                        console.log("dealerData to pass:", dealerData);
                        navigate(`/OemDashDistwise`, {
                          state: {
                            stName: STName,
                            marker: machMarker,
                            data: dealerData[0].dealer_code,
                            dealerList: dealerData,
                          },
                        });
                      }}
                    >
                      {STName} {/*- {DTName}*/}
                    </Grid>
                  </Grid>

                  <Grid>
                    <StateChart
                      setDistrictName={setDTName}
                      selectedState={STName}
                      markers={machMarker}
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
                              lineHeight: 0.1,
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
                          {dealerData.length === 0 && (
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
                        {dealerData.length !== 0 &&
                          dealerData.map((item, key) => {
                            return (
                              <TableRow key={key}>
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
                              lineHeight: 0.1,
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
                          {dealerMachineData.length === 0 && (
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
                        {dealerMachineData.length !== 0 &&
                          dealerMachineData.map((item, key) => {
                            return (
                              <TableRow key={key}>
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
                                  {item.mac_type}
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
                                  {item.mac_count}
                                </TableCell>
                              </TableRow>
                            );
                          })}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Paper>
              </Grid>
            )}
          </Paper>
        </Grid>
      </Grid>

      <Grid container sx={{ mt: 2, mb: 2 }}>
        <Grid item xs={12}>
          <Footer />
        </Grid>
      </Grid>
    </Grid>
  );
};

export default OemDashStatewise;
