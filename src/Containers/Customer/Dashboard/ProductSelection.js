import Grid from "@mui/material/Grid";
import React, { useEffect, useRef, useState } from "react";
import Customer_NavBar from "../../../Components/NavBars/Customer_NavBar";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { setDefaultData } from "../../../App/Features/setDefaultAsset";
import { setDefaultCustomerData } from "../../../App/Features/setDefaultCustomer";
import { getStyle } from "../../../Utilities/DynamicTheme";
import _ from "lodash";
import ReactECharts from "echarts-for-react";
import Paper from "@mui/material/Paper";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardMedia from "@mui/material/CardMedia";
import Schwing_logo from "../../../Images/Schwing_Name_Logo.png";
import Schwing_box_logo from "../../../Images/Schwing_Logo.png";
import XCMG_logo from "../../../Images/Xcmg_name_Logo.png";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Footer from "../../../Components/Footer";
import { BorderLinearProgress } from "../../../Styles/Styles";
import { fetchPlants } from "../../../App/Features/PlantDropdownSlice";
import Oem_Navbar from "../../../Components/NavBars/Oem_Navbar";

const ProductSelection = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const productCode = useSelector((state) => state.defaultAsset.productCode);

  const make = useSelector((state) => state.defaultAsset.make);

  const updatedOn = useSelector((state) => state.defaultAsset.updatedOn);

  const who = useSelector((state) => state.defaultAsset.who);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const custName = useSelector((state) => state.defaultCustomer.custName);
  const userName = useSelector((state) => state.defaultCustomer.userName);

  const selectedTheme = getStyle(make);

  const [errMessage, setErrorMessage] = useState("");
  const [dataLoading, setDataLoading] = useState(false);

  const [schwingList, setSchwingList] = useState([]);
  const [xcmgList, setXcmgList] = useState([]);
  const [otherList, setOtherList] = useState([]);

  const [schwingTotAssets, setSchwingTotAssets] = useState(0);
  const [schwingActiveAssets, setSchwingActiveAssets] = useState(0);
  const [schwingInActiveAssets, setSchwingInActiveAssets] = useState(0);

  const [xcmgTotAssets, setXcmgTotAssets] = useState(0);
  const [xcmgActiveAssets, setXcmgActiveAssets] = useState(0);
  const [xcmgInActiveAssets, setXcmgInActiveAssets] = useState(0);

  const [otherTotAssets, setOtherTotAssets] = useState(0);
  const [otherActiveAssets, setOtherActiveAssets] = useState(0);
  const [otherInActiveAssets, setOtherInActiveAssets] = useState(0);

  const schwingRef = useRef();
  const xcmgRef = useRef();
  const otherRef = useRef();

  const viewMachineSelection = (ev, prod, prod_code, mach_make) => {
    dispatch(
      setDefaultData({
        productCode: prod_code,
        make: mach_make,
        updatedOn: updatedOn,
        who: who,
      })
    );
    dispatch(
      setDefaultCustomerData({
        userId: userId,
        custCode: custCode,
        custName: custName,
        userName: userName,
      })
    );

    if (prod_code != "XXX") {
      if (
        who === "OEM" ||
        who === "dealer" ||
        who === "Dealer" ||
        who === "oem"
      ) {
        navigate(`/OemDashStatewise`);
      } else if (
        who === "customer" ||
        who === "Customer" ||
        mach_make === "Others" ||
        prod_code === "XXX"
      ) {
        navigate("/MachineSelection");
      }
    }
    ev.preventDefault();
  };

  // SCHWING Product list API Call
  useEffect(() => {
    setDataLoading(true);
    const requestParam = {
      json_type: "product list",
      make: "schwing",
      cust_code: custCode,
      user_id: userId,
      appn: "website",
      login_type: who,
    };
    console.log(JSON.stringify(requestParam));
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/product_details`,
        JSON.stringify(requestParam),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        setSchwingList(JSON.parse(response.data));
        setDataLoading(false);
      })
      .catch((error) => {
        setErrorMessage(error.message);
        setDataLoading(false);
      });
    const userName = sessionStorage.getItem("uname");
    sessionStorage.setItem("custname", userName);
  }, []);
  // XCMG Product list API Call
  useEffect(() => {
    setDataLoading(true);
    const requestParam = {
      json_type: "product list",
      make: "xcmg",
      cust_code: custCode,
      user_id: userId,
      appn: "website",
      login_type: who,
    };
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/product_details`,
        JSON.stringify(requestParam),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        setXcmgList(JSON.parse(response.data));
        setDataLoading(false);
      })
      .catch((error) => {
        setErrorMessage(error.message);
        setDataLoading(false);
      });
  }, []);
  // Other Product list API Call
  useEffect(() => {
    setDataLoading(true);
    const requestParam = {
      json_type: "product list",
      make: "other",
      cust_code: custCode,
      user_id: userId,
      appn: "website",
      login_type: who,
    };
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/product_details`,
        JSON.stringify(requestParam),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        setOtherList(JSON.parse(response.data));
        setDataLoading(false);
      })
      .catch((error) => {
        setErrorMessage(error.message);
        setDataLoading(false);
      });
  }, []);
  // Schwing Asset count API Call
  useEffect(() => {
    setDataLoading(true);
    const requestParam = {
      json_type: "get asset count",
      make: "schwing",
      cust_code: custCode,
      user_id: userId,
      appn: "website",
    };
    console.log(JSON.stringify(requestParam));
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/product_details`,
        JSON.stringify(requestParam),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        console.log(JSON.stringify(response.data));
        setSchwingTotAssets(JSON.parse(response.data).tot_count);
        setSchwingActiveAssets(JSON.parse(response.data).act_count);
        setSchwingInActiveAssets(JSON.parse(response.data).inact_count);
        setDataLoading(false);
      })
      .catch((error) => {
        setErrorMessage(error.message);
        setDataLoading(false);
      });
  }, []);
  // XCMG Asset count API Call
  useEffect(() => {
    setDataLoading(true);
    const requestParam = {
      json_type: "get asset count",
      make: "xcmg",
      cust_code: custCode,
      user_id: userId,
      appn: "website",
    };
    console.log(JSON.stringify(requestParam));
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/product_details`,
        JSON.stringify(requestParam),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        setXcmgTotAssets(JSON.parse(response.data).tot_count);
        setXcmgActiveAssets(JSON.parse(response.data).act_count);
        setXcmgInActiveAssets(JSON.parse(response.data).inact_count);
        setDataLoading(false);
      })
      .catch((error) => {
        setErrorMessage(error.message);
        setDataLoading(false);
      });
  }, []);
  // Others Asset count
  useEffect(() => {
    setDataLoading(true);
    const requestParam = {
      json_type: "get asset count",
      make: "other",
      cust_code: custCode,
      user_id: userId,
      appn: "website",
    };
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/product_details`,
        JSON.stringify(requestParam),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        setOtherTotAssets(JSON.parse(response.data).tot_count);
        setOtherActiveAssets(JSON.parse(response.data).act_count);
        setOtherInActiveAssets(JSON.parse(response.data).inact_count);
        setDataLoading(false);
      })
      .catch((error) => {
        setErrorMessage(error.message);
        setDataLoading(false);
      });
  }, []);

  // XCMG Asset Selection Redirection

  const handleXcmgRef = (data) => {
    dispatch(
      setDefaultData({
        productCode: productCode,
        make: "XCMG",
        updatedOn: updatedOn,
        who: who,
      })
    );
    dispatch(
      setDefaultCustomerData({
        userId: userId,
        custCode: custCode,
        custName: custName,
        userName: userName,
      })
    );
    if (data === "Total") {
      navigate(`/AssetSelection/XCMG/0`);
    } else if (data === "Active") {
      navigate(`/AssetSelection/XCMG/1`);
    } else if (data === "Inactive") {
      navigate(`/AssetSelection/XCMG/2`);
    }
  };

  // Others Asset Selection Redirection
  const handleOtherRef = (data) => {
    dispatch(
      setDefaultData({
        productCode: productCode,
        make: "Others",
        updatedOn: updatedOn,
        who: who,
      })
    );
    dispatch(
      setDefaultCustomerData({
        userId: userId,
        custCode: custCode,
        custName: custName,
        userName: userName,
      })
    );
    if (data === "Total") {
      navigate(`/AssetSelection/other/0`);
    } else if (data === "Active") {
      navigate(`/AssetSelection/other/1`);
    } else if (data === "Inactive") {
      navigate(`/AssetSelection/other/2`);
    }
  };

  const schwingListData = _.get(schwingList, "data", []);
  const xcmgListData = _.get(xcmgList, "data", []);
  const otherListData = _.get(otherList, "data", []);

  const selectSchwing = () => {
    dispatch(
      setDefaultData({
        productCode: productCode,
        make: "Schwing",
        updatedOn: updatedOn,
        who: who,
      })
    );
    dispatch(
      setDefaultCustomerData({
        userId: userId,
        custCode: custCode,
        custName: custName,
        userName: userName,
      })
    );
  };

  const selectXcmg = () => {
    dispatch(
      setDefaultData({
        productCode: productCode,
        make: "XCMG",
        updatedOn: updatedOn,
        who: who,
      })
    );
    dispatch(
      setDefaultCustomerData({
        userId: userId,
        custCode: custCode,
        custName: custName,
        userName: userName,
      })
    );
  };

  const selectOthers = () => {
    dispatch(
      setDefaultData({
        productCode: productCode,
        make: "Others",
        updatedOn: updatedOn,
        who: who,
      })
    );
    dispatch(
      setDefaultCustomerData({
        userId: userId,
        custCode: custCode,
        custName: custName,
        userName: userName,
      })
    );
  };

  // Assume schwingListData and xcmgListData are arrays
  const combinedData = [...xcmgListData];

  // Convert the combined data to a JSON string and store it in localStorage
  localStorage.setItem("combinedListData", JSON.stringify(combinedData));

  // To check the stored value in the console (optional)
  console.log(
    "Stored data:",
    JSON.parse(localStorage.getItem("combinedListData"))
  );

  const handleSchwingRef = (data) => {
    dispatch(
      setDefaultData({
        productCode: productCode,
        make: "Schwing",
        updatedOn: updatedOn,
        who: who,
      })
    );
    dispatch(
      setDefaultCustomerData({
        userId: userId,
        custCode: custCode,
        custName: custName,
        userName: userName,
      })
    );
    if (data === "Total") {
      navigate(`/AssetSelection/schwing/0`);
    } else if (data === "Active") {
      navigate(`/AssetSelection/schwing/1`);
    } else if (data === "Inactive") {
      navigate(`/AssetSelection/schwing/2`);
    }
  };

  return (
    // <Grid>
    //   {(who === "customer" || who === "Customer") && (
    //     <Customer_NavBar notification={false} whoNav={who} />
    //   )}
    //   {(who === "Oem" || who === "OEM" || who === "oem") && (
    //     <Oem_Navbar notification={false} whoNav={who} />
    //   )}
    //   {(who === "dealer" || who === "Dealer" || who === "DEALER") && (
    //     <Oem_Navbar notification={false} whoNav={who} />
    //   )}

    //   <Grid container justifyContent={"center"}>
    //     <Grid
    //       container
    //       item
    //       justifyContent={"left"}
    //       xs={12}
    //       sx={{ mb: 2, gap: 2.5 }}
    //     >
    //       <Grid item xs={12} md={12} lg={2} sx={{ pl: "1rem" }}>
    //         <Grid container item justifyContent={"left"} xs={12} spacing={2}>
    //           <Grid item xs={12} md={12} lg={12}>
    //             <Paper
    //               elevation={3}
    //               sx={{
    //                 pr: 3,
    //                 pl: 3,
    //                 textAlign: "center",
    //                 color: selectedTheme.fontColor,
    //                 borderRadius: "0.5rem",
    //                 backgroundColor: "#fff",
    //                 height: 860,
    //                 "& .MuiCard-root": {
    //                   borderRadius: "0px",
    //                 },
    //               }}
    //             >
    //                <Card
    //                 sx={{
    //                   maxWidth: "100%",
    //                   boxShadow: "0px 0px 0px",
    //                   backgroundColor: "#ffffff",
    //                   display: "flex",
    //                   justifyContent: "center",
    //                   alignItems: "center",
    //                   height: "33%",
    //                   cursor: "pointer",
    //                   borderBottom: `3px solid ${selectedTheme.main}`,
    //                   "& .MuiCardActions-root": {
    //                     justifyContent: "center",
    //                   },
    //                   "& .MuiButton-label": {
    //                     fontFamily: "Times New Roman",
    //                     fontSize: "1.8rem",
    //                     color: "#003E88",
    //                     textTransform: "capitalize",
    //                   },
    //                   "&:hover .MuiCardMedia-root": {
    //                     transform: "scale(1.1)", // Enlarges the image on hover
    //                     transition: "transform 0.3s ease-in-out", // Smooth transition
    //                   },
    //                 }}
    //                 onClick={selectSchwing}
    //               >
    //                 <CardActions onClick={selectSchwing}>
    //                   <CardMedia
    //                     component="img"
    //                     alt="Schwing Products"
    //                     height="80"
    //                     image={Schwing_logo}
    //                     sx={{
    //                       "& .MuiCardMedia-root": {
    //                         transition: "transform 0.3s ease-in-out", // Ensure a smooth transition
    //                       },
    //                     }}
    //                   />
    //                 </CardActions>
    //               </Card>

    //               <Card
    //                 sx={{
    //                   maxWidth: "100%",
    //                   boxShadow: "0px 0px 0px",
    //                   backgroundColor: "#ffffff",
    //                   display: "flex",
    //                   justifyContent: "center",
    //                   alignItems: "center",
    //                   height: "33%",
    //                   cursor: "pointer",
    //                   borderBottom: `3px solid ${selectedTheme.main}`,
    //                   "& .MuiCardActions-root": {
    //                     justifyContent: "center",
    //                   },
    //                   "& .MuiButton-label": {
    //                     fontFamily: "Times New Roman",
    //                     fontSize: "1.8rem",
    //                     color: "#003E88",
    //                     textTransform: "capitalize",
    //                   },
    //                   "&:hover .MuiCardMedia-root": {
    //                     transform: "scale(1.1)", // Enlarges the image on hover
    //                     transition: "transform 0.3s ease-in-out", // Smooth transition
    //                   },
    //                 }}
    //                 onClick={selectXcmg}
    //               >
    //                 <CardActions onClick={selectXcmg}>
    //                   <CardMedia
    //                     component="img"
    //                     alt="Xcmg Products"
    //                     height="50"
    //                     image={XCMG_logo}
    //                   />
    //                 </CardActions>
    //               </Card>
    //               <Card
    //                 sx={{
    //                   maxWidth: "100%",
    //                   boxShadow: "0px 0px 0px",
    //                   backgroundColor: "#ffffff",
    //                   display: "flex",
    //                   flexDirection: "column",
    //                   justifyContent: "center",
    //                   alignItems: "center",
    //                   height: "33%",
    //                   cursor: "pointer",
    //                   "& .MuiCardActions-root": {
    //                     justifyContent: "center",
    //                   },
    //                   "& .MuiButton-label": {
    //                     fontFamily: "Times New Roman",
    //                     fontSize: "1.8rem",
    //                     color: "#003E88",
    //                     textTransform: "capitalize",
    //                   },
    //                   "&:hover .MuiCardMedia-root": {
    //                     transform: "scale(1.1)", // Enlarges the image on hover
    //                     transition: "transform 0.3s ease-in-out", // Smooth transition
    //                   },
    //                 }}
    //                 onClick={selectOthers}
    //               >
    //                 <CardActions onClick={selectOthers}>
    //                   <CardMedia
    //                     component="img"
    //                     alt="Schwing Products"
    //                     height="80"
    //                     image={Schwing_box_logo}
    //                   />
    //                 </CardActions>
    //                 <Typography
    //                   sx={{
    //                     fontSize: "2.125rem",
    //                     fontFamily: "Times New Roman",
    //                     fontWeight: 400,
    //                     lineHeight: 1.235,
    //                     letterSpacing: "0.00735em",
    //                   }}
    //                 >
    //                   Supported Products
    //                 </Typography>
    //               </Card>
    //             </Paper>
    //           </Grid>
    //         </Grid>
    //       </Grid>
    //       <Grid item xs={12} md={12} lg={6.7}>
    //         <Grid container item justifyContent={"left"} xs={12} spacing={2}>
    //            <Grid item xs={12} md={12} lg={12} sx={{ height: 295 }}>
    //             <Paper
    //               elevation={3}
    //               sx={{
    //                 padding: 1,
    //                 textAlign: "center",
    //                 color: selectedTheme.fontColor,
    //                 borderRadius: "0.5rem",
    //                 backgroundColor: "#fff",
    //                 height: "100%",
    //               }}
    //             >
    //               <Grid
    //                 sx={{
    //                   maxWidth: "100%",
    //                   overflowX: "auto",
    //                   display: "flex",
    //                   flexDirection: "row",
    //                   height: "100%",
    //                 }}
    //               >
    //                 {schwingListData.map((item, i) => (
    //                   <Card
    //                     key={i}
    //                     sx={{
    //                       maxWidth: 310,
    //                       height: "85%",
    //                       margin: "0.65rem",
    //                       borderRadius: "1rem",
    //                       border: `3px solid ${selectedTheme.main}`,
    //                       backgroundColor: "#ffffff",
    //                       display: "inline-block",
    //                       overflow: "unset",
    //                       transition:
    //                         "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out", // Smooth transitions
    //                       "&:hover": {
    //                         transform: "scale(1.08)", // Slightly enlarges the card on hover
    //                         boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)", // Adds a shadow on hover
    //                       },
    //                       "& .MuiCardActions-root": {
    //                         justifyContent: "center",
    //                         borderRadius: "1rem",
    //                       },
    //                       "& .MuiButton-label": {
    //                         fontFamily: "Times New Roman",
    //                         fontSize: "1.4rem",
    //                         color: "#000",
    //                         textTransform: "capitalize",
    //                       },
    //                       "& .MuiGrid-spacing-xs-3": {
    //                         margin: "-25px",
    //                       },
    //                       "& .MuiCardMedia-root": {
    //                         borderRadius: "1rem",
    //                         transition: "transform 0.3s ease-in-out", // Smooth transition for the image
    //                       },
    //                     }}
    //                   >
    //                     <CardActionArea
    //                       sx={{ height: "80%" }}
    //                       onClick={(ex) =>
    //                         viewMachineSelection(
    //                           ex,
    //                           item.product,
    //                           item.prod_code,
    //                           "Schwing"
    //                         )
    //                       }
    //                     >
    //                       <CardMedia
    //                         component="img"
    //                         sx={{
    //                           width: 150,
    //                           height: "80%",
    //                           borderRadius: "1rem",
    //                           objectFit: "contain", // Ensures the image fits within the card
    //                         }}
    //                         image={item.image}
    //                         title={item.product}
    //                       />
    //                     </CardActionArea>
    //                     <CardActions sx={{ height: "20%" }}>
    //                       <Button
    //                         size="small"
    //                         sx={{
    //                           color: `black`,
    //                           fontSize: "1.3rem",
    //                           fontFamily: "Times New Roman",
    //                           textTransform: "capitalize",
    //                         }}
    //                         onClick={(ex) =>
    //                           viewMachineSelection(
    //                             ex,
    //                             item.product,
    //                             item.prod_code,
    //                             "Schwing"
    //                           )
    //                         }
    //                       >
    //                         {item.product}
    //                       </Button>
    //                     </CardActions>
    //                   </Card>
    //                 ))}
    //               </Grid>
    //             </Paper>
    //           </Grid>
    //           <Grid item xs={12} md={12} lg={12} sx={{ height: 290 }}>
    //             <Paper
    //               elevation={3}
    //               sx={{
    //                 padding: 1,
    //                 textAlign: "center",
    //                 color: selectedTheme.fontColor,
    //                 borderRadius: "0.5rem",
    //                 backgroundColor: "#fff",
    //                 height: "100%",
    //               }}
    //             >
    //               <Grid
    //                 sx={{
    //                   maxWidth: "100%",
    //                   overflowX: "auto",
    //                   display: "flex",
    //                   flexDirection: "row",
    //                   height: "100%",
    //                 }}
    //               >
    //                 {xcmgListData.map((item, i) => (
    //                   <Card
    //                     key={i}
    //                     sx={{
    //                       maxWidth: 310,
    //                       height: "88%",
    //                       margin: "0.65rem",
    //                       borderRadius: "1rem",
    //                       border: `3px solid ${selectedTheme.main}`,
    //                       backgroundColor: "#ffffff",
    //                       display: "inline-block",
    //                       overflow: "unset",
    //                       transition:
    //                         "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out", // Smooth transition effects
    //                       "&:hover": {
    //                         transform: "scale(1.08)", // Slightly enlarges the card on hover
    //                         boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)", // Adds a shadow on hover
    //                       },
    //                       "& .MuiCardActions-root": {
    //                         justifyContent: "center",
    //                         borderRadius: "1rem",
    //                       },
    //                       "& .MuiButton-label": {
    //                         fontFamily: "Times New Roman",
    //                         fontSize: "1.4rem",
    //                         color: "#000",
    //                         textTransform: "capitalize",
    //                       },
    //                       "& .MuiGrid-spacing-xs-3": {
    //                         margin: "-25px",
    //                       },
    //                       "& .MuiCardMedia-root": {
    //                         borderRadius: "1rem",
    //                         transition: "transform 0.3s ease-in-out", // Smooth transition for the image
    //                       },
    //                     }}
    //                   >
    //                     <CardActionArea
    //                       sx={{ height: "80%" }}
    //                       onClick={(ex) =>
    //                         viewMachineSelection(
    //                           ex,
    //                           item.product,
    //                           item.prod_code,
    //                           "XCMG"
    //                         )
    //                       }
    //                     >
    //                       <CardMedia
    //                         component="img"
    //                         sx={{
    //                           width: 150,
    //                           height: "80%",
    //                           borderRadius: "1rem",
    //                           objectFit: "contain", // Ensures the image fits within the card
    //                         }}
    //                         image={item.image}
    //                         title={item.product}
    //                       />
    //                     </CardActionArea>
    //                     <CardActions sx={{ height: "10%" }}>
    //                       <Button
    //                         size="small"
    //                         sx={{
    //                           color: `black`,
    //                           fontSize: "1.3rem",
    //                           fontFamily: "Times New Roman",
    //                           textTransform: "capitalize",
    //                         }}
    //                         onClick={(ex) =>
    //                           viewMachineSelection(
    //                             ex,
    //                             item.product,
    //                             item.prod_code,
    //                             "XCMG"
    //                           )
    //                         }
    //                       >
    //                         {item.product}
    //                       </Button>
    //                     </CardActions>
    //                   </Card>
    //                 ))}
    //               </Grid>
    //             </Paper>
    //           </Grid>
    //          <Grid item xs={12} md={12} lg={12} sx={{ height: 290 }}>
    //             <Paper
    //               elevation={3}
    //               sx={{
    //                 padding: 1,
    //                 textAlign: "center",
    //                 color: selectedTheme.fontColor,
    //                 borderRadius: "0.5rem",
    //                 backgroundColor: "#fff",
    //                 height: "100%",
    //               }}
    //             >
    //               <Grid
    //                 sx={{
    //                   maxWidth: "100%",
    //                   overflowX: "auto",
    //                   display: "flex",
    //                   flexDirection: "row",
    //                   height: "100%",
    //                 }}
    //               >
    //                 {otherListData.map((item, i) => (
    //                   <Card
    //                     key={i}
    //                     sx={{
    //                       maxWidth: 310,
    //                       height: "85%",
    //                       margin: "0.65rem",
    //                       borderRadius: "1rem",
    //                       border: `3px solid ${selectedTheme.main}`,
    //                       backgroundColor: "#ffffff",
    //                       display: "inline-block",
    //                       overflow: "unset",
    //                       transition:
    //                         "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out", // Smooth transition effects
    //                       "&:hover": {
    //                         transform: "scale(1.08)", // Slightly enlarges the card on hover
    //                         boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)", // Adds a shadow on hover
    //                       },
    //                       "& .MuiCardActions-root": {
    //                         justifyContent: "center",
    //                         borderRadius: "1rem",
    //                       },
    //                       "& .MuiButton-label": {
    //                         fontFamily: "Times New Roman",
    //                         fontSize: "1.4rem",
    //                         color: "#000",
    //                         textTransform: "capitalize",
    //                       },
    //                       "& .MuiGrid-spacing-xs-3": {
    //                         margin: "-25px",
    //                       },
    //                       "& .makeStyles-media-22": {
    //                         borderRadius: "1rem",
    //                       },
    //                     }}
    //                   >
    //                     <CardActionArea
    //                       sx={{ height: "80%" }}
    //                       onClick={(ex) =>
    //                         viewMachineSelection(
    //                           ex,
    //                           item.product,
    //                           item.prod_code,
    //                           "Others"
    //                         )
    //                       }
    //                     >
    //                       <CardMedia
    //                         sx={{
    //                           width: 150,
    //                           height: "80%",
    //                           borderRadius: "1rem",
    //                         }}
    //                         image={item.image}
    //                         title={item.product}
    //                       />
    //                     </CardActionArea>
    //                     <CardActions sx={{ height: "20%" }}>
    //                       <Button
    //                         size="small"
    //                         sx={{
    //                           color: `black`,
    //                           fontSize: "1.3rem",
    //                           fontFamily: "Times New Roman",
    //                           textTransform: "capitalize",
    //                         }}
    //                         onClick={(ex) =>
    //                           viewMachineSelection(
    //                             ex,
    //                             item.product,
    //                             item.prod_code,
    //                             "Others"
    //                           )
    //                         }
    //                       >
    //                         {item.product}
    //                       </Button>
    //                     </CardActions>
    //                   </Card>
    //                 ))}
    //               </Grid>
    //             </Paper>
    //           </Grid>
    //         </Grid>
    //       </Grid>
    //       <Grid item xs={12} md={12} lg={3}>
    //         <Grid container item justifyContent="left" xs={12} spacing={2}>
    //            <Grid item xs={12} md={12} lg={12} sx={{ height: 295 }}>
    //             <Paper
    //               elevation={3}
    //               sx={{
    //                 padding: 1,
    //                 textAlign: "center",
    //                 color: selectedTheme.fontColor,
    //                 borderRadius: "0.5rem",
    //                 backgroundColor: "#fff",
    //                 height: "100%",
    //               }}
    //             >
    //               <Grid
    //                 item
    //                 xs={12}
    //                 md={12}
    //                 lg={12}
    //                 sx={{
    //                   pb: 1,
    //                   borderBottom: `3px solid ${selectedTheme.main}`,
    //                 }}
    //               >
    //                 <Typography
    //                   variant="h4"
    //                   component="h4"
    //                   sx={{ fontFamily: "Times New Roman", color: "#000" }}
    //                 >
    //                   Asset Status - SCHWING
    //                 </Typography>
    //               </Grid>
    //               <Grid
    //                 item
    //                 xs={12}
    //                 md={12}
    //                 lg={12}
    //                 sx={{
    //                   transition:
    //                     "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out", // Smooth transition effects
    //                   "&:hover": {
    //                     transform: "scale(1.05)", // Slightly enlarges the card on hover
    //                   },
    //                 }}
    //               >
    //                 <Box
    //                   onClick={() => handleSchwingRef("Total")}
    //                   sx={{
    //                     display: "flex",
    //                     alignItems: "center",
    //                     m: 3.75,
    //                     cursor: "pointer",
    //                     flexDirection: { xs: "column", sm: "row" },
    //                   }}
    //                 >
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 100 },
    //                       mb: { xs: 2, sm: 0 },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                         fontSize: "1.4rem",
    //                         textAlign: { xs: "center", sm: "left" },
    //                         fontFamily: "Times New Roman",
    //                       }}
    //                     >
    //                       Total
    //                     </Typography>
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 300, md: "70%" },
    //                       boxShadow: 2,
    //                       borderRadius: 10,
    //                       mb: { xs: 2, sm: 0 },
    //                     }}
    //                   >
    //                     <BorderLinearProgress
    //                       variant="determinate"
    //                       value={schwingTotAssets === 0 ? 0 : 100}
    //                       sx={{ width: "100%" }}
    //                       bgcolor="#003E88"
    //                     />
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 35 },
    //                       textAlign: { xs: "center", sm: "right" },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                       }}
    //                     >
    //                       {schwingTotAssets}
    //                     </Typography>
    //                   </Box>
    //                 </Box>

    //                 <Box
    //                   onClick={() => handleSchwingRef("Active")}
    //                   sx={{
    //                     display: "flex",
    //                     alignItems: "center",
    //                     m: 3.75,
    //                     cursor: "pointer",
    //                     flexDirection: { xs: "column", sm: "row" },
    //                   }}
    //                 >
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 100 },
    //                       mb: { xs: 2, sm: 0 },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                         fontSize: "1.4rem",
    //                         textAlign: { xs: "center", sm: "left" },
    //                         fontFamily: "Times New Roman",
    //                       }}
    //                     >
    //                       Active
    //                     </Typography>
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 300, md: "70%" },
    //                       boxShadow: 2,
    //                       borderRadius: 10,
    //                       mb: { xs: 2, sm: 0 },
    //                     }}
    //                   >
    //                     <BorderLinearProgress
    //                       variant="determinate"
    //                       value={
    //                         schwingTotAssets === 0
    //                           ? 0
    //                           : (schwingActiveAssets / schwingTotAssets) * 100
    //                       }
    //                       sx={{ width: "100%" }}
    //                       bgcolor="#006852"
    //                     />
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 35 },
    //                       textAlign: { xs: "center", sm: "right" },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                       }}
    //                     >
    //                       {schwingActiveAssets}
    //                     </Typography>
    //                   </Box>
    //                 </Box>

    //                 <Box
    //                   onClick={() => handleSchwingRef("Inactive")}
    //                   sx={{
    //                     display: "flex",
    //                     alignItems: "center",
    //                     m: 3.75,
    //                     cursor: "pointer",
    //                     flexDirection: { xs: "column", sm: "row" },
    //                   }}
    //                 >
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 100 },
    //                       mb: { xs: 2, sm: 0 },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                         fontSize: "1.4rem",
    //                         textAlign: { xs: "center", sm: "left" },
    //                         fontFamily: "Times New Roman",
    //                       }}
    //                     >
    //                       Inactive
    //                     </Typography>
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 300, md: "70%" },
    //                       boxShadow: 2,
    //                       borderRadius: 10,
    //                       mb: { xs: 2, sm: 0 },
    //                     }}
    //                   >
    //                     <BorderLinearProgress
    //                       variant="determinate"
    //                       value={
    //                         schwingTotAssets === 0
    //                           ? 0
    //                           : (schwingInActiveAssets / schwingTotAssets) * 100
    //                       }
    //                       sx={{ width: "100%" }}
    //                       bgcolor="#EDBD10"
    //                     />
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 35 },
    //                       textAlign: { xs: "center", sm: "right" },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                       }}
    //                     >
    //                       {schwingInActiveAssets}
    //                     </Typography>
    //                   </Box>
    //                 </Box>
    //               </Grid>
    //             </Paper>
    //           </Grid>
    //           <Grid item xs={12} md={12} lg={12} sx={{ height: 290 }}>
    //             <Paper
    //               elevation={3}
    //               sx={{
    //                 padding: 1,
    //                 textAlign: "center",
    //                 color: selectedTheme.fontColor,
    //                 borderRadius: "0.5rem",
    //                 backgroundColor: "#fff",
    //                 height: "100%",
    //               }}
    //             >
    //               <Grid
    //                 item
    //                 xs={12}
    //                 md={12}
    //                 lg={12}
    //                 sx={{
    //                   pb: 1,
    //                   borderBottom: `3px solid ${selectedTheme.main}`,
    //                 }}
    //               >
    //                 <Typography
    //                   variant="h4"
    //                   component="h4"
    //                   sx={{ fontFamily: "Times New Roman", color: "#000" }}
    //                 >
    //                   Asset Status - XCMG
    //                 </Typography>
    //               </Grid>
    //               <Grid
    //                 item
    //                 xs={12}
    //                 md={12}
    //                 lg={12}
    //                 sx={{
    //                   transition:
    //                     "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out", // Smooth transition effects
    //                   "&:hover": {
    //                     transform: "scale(1.05)", // Slightly enlarges the card on hover
    //                   },
    //                 }}
    //               >
    //                 <Box
    //                   onClick={() => handleXcmgRef("Total")}
    //                   sx={{
    //                     display: "flex",
    //                     alignItems: "center",
    //                     m: 3.75,
    //                     cursor: "pointer",
    //                     flexDirection: { xs: "column", sm: "row" },
    //                   }}
    //                 >
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 100 },
    //                       mb: { xs: 2, sm: 0 },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                         fontSize: "1.4rem",
    //                         textAlign: { xs: "center", sm: "left" },
    //                         fontFamily: "Times New Roman",
    //                       }}
    //                     >
    //                       Total
    //                     </Typography>
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 300, md: "70%" },
    //                       boxShadow: 2,
    //                       borderRadius: 10,
    //                       mb: { xs: 2, sm: 0 },
    //                     }}
    //                   >
    //                     <BorderLinearProgress
    //                       variant="determinate"
    //                       value={xcmgTotAssets === 0 ? 0 : 100}
    //                       sx={{ width: "100%" }}
    //                       bgcolor="#003E88"
    //                     />
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 35 },
    //                       textAlign: { xs: "center", sm: "right" },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                       }}
    //                     >
    //                       {xcmgTotAssets}
    //                     </Typography>
    //                   </Box>
    //                 </Box>

    //                 <Box
    //                   onClick={() => handleXcmgRef("Active")}
    //                   sx={{
    //                     display: "flex",
    //                     alignItems: "center",
    //                     m: 3.75,
    //                     cursor: "pointer",
    //                     flexDirection: { xs: "column", sm: "row" },
    //                   }}
    //                 >
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 100 },
    //                       mb: { xs: 2, sm: 0 },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                         fontSize: "1.4rem",
    //                         textAlign: { xs: "center", sm: "left" },
    //                         fontFamily: "Times New Roman",
    //                       }}
    //                     >
    //                       Active
    //                     </Typography>
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 300, md: "70%" },
    //                       boxShadow: 2,
    //                       borderRadius: 10,
    //                       mb: { xs: 2, sm: 0 },
    //                     }}
    //                   >
    //                     <BorderLinearProgress
    //                       variant="determinate"
    //                       value={
    //                         xcmgTotAssets === 0
    //                           ? 0
    //                           : (xcmgActiveAssets / xcmgTotAssets) * 100
    //                       }
    //                       sx={{ width: "100%" }}
    //                       bgcolor="#006852"
    //                     />
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 35 },
    //                       textAlign: { xs: "center", sm: "right" },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                       }}
    //                     >
    //                       {xcmgActiveAssets}
    //                     </Typography>
    //                   </Box>
    //                 </Box>

    //                 <Box
    //                   onClick={() => handleXcmgRef("Inactive")}
    //                   sx={{
    //                     display: "flex",
    //                     alignItems: "center",
    //                     m: 3.75,
    //                     cursor: "pointer",
    //                     flexDirection: { xs: "column", sm: "row" },
    //                   }}
    //                 >
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 100 },
    //                       mb: { xs: 2, sm: 0 },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                         fontSize: "1.4rem",
    //                         textAlign: { xs: "center", sm: "left" },
    //                         fontFamily: "Times New Roman",
    //                       }}
    //                     >
    //                       Inactive
    //                     </Typography>
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 300, md: "70%" },
    //                       boxShadow: 2,
    //                       borderRadius: 10,
    //                       mb: { xs: 2, sm: 0 },
    //                     }}
    //                   >
    //                     <BorderLinearProgress
    //                       variant="determinate"
    //                       value={
    //                         xcmgTotAssets === 0
    //                           ? 0
    //                           : (xcmgInActiveAssets / xcmgTotAssets) * 100
    //                       }
    //                       sx={{ width: "100%" }}
    //                       bgcolor="#EDBD10"
    //                     />
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 35 },
    //                       textAlign: { xs: "center", sm: "right" },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                       }}
    //                     >
    //                       {xcmgInActiveAssets}
    //                     </Typography>
    //                   </Box>
    //                 </Box>
    //               </Grid>
    //             </Paper>
    //           </Grid>

    //            <Grid item xs={12} sx={{ height: 290 }}>
    //             <Paper
    //               elevation={3}
    //               sx={{
    //                 padding: 1,
    //                 textAlign: "center",
    //                 color: selectedTheme.fontColor,
    //                 borderRadius: "0.5rem",
    //                 backgroundColor: "#fff",
    //                 height: "100%",
    //               }}
    //             >
    //               <Grid
    //                 item
    //                 xs={12}
    //                 sx={{
    //                   pb: 1,
    //                   borderBottom: `3px solid ${selectedTheme.main}`,
    //                 }}
    //               >
    //                 <Typography
    //                   variant="h4"
    //                   component="h4"
    //                   sx={{ fontFamily: "Times New Roman", color: "#000" }}
    //                 >
    //                   Asset Status - Others
    //                 </Typography>
    //               </Grid>
    //               <Grid
    //                 item
    //                 xs={12}
    //                 sx={{
    //                   transition:
    //                     "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out", // Smooth transition effects
    //                   "&:hover": {
    //                     transform: "scale(1.05)", // Slightly enlarges the card on hover
    //                   },
    //                 }}
    //               >
    //                 <Box
    //                   onClick={() => handleOtherRef("Total")}
    //                   sx={{
    //                     display: "flex",
    //                     alignItems: "center",
    //                     m: { xs: 1, sm: 3.75 },
    //                     cursor: "pointer",
    //                     flexDirection: { xs: "column", sm: "row" },
    //                   }}
    //                 >
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 100 },
    //                       mb: { xs: 1, sm: 0 },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                         fontSize: "1.4rem",
    //                         textAlign: { xs: "center", sm: "left" },
    //                         fontFamily: "Times New Roman",
    //                       }}
    //                     >
    //                       Total
    //                     </Typography>
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 300, md: "70%" },
    //                       boxShadow: 2,
    //                       borderRadius: 10,
    //                       mb: { xs: 1, sm: 0 },
    //                     }}
    //                   >
    //                     <BorderLinearProgress
    //                       variant="determinate"
    //                       value={otherTotAssets === 0 ? 0 : 100}
    //                       bgcolor="#003E88"
    //                       sx={{ width: "100%" }}
    //                     />
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 35 },
    //                       textAlign: { xs: "center", sm: "right" },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                       }}
    //                     >
    //                       {otherTotAssets}
    //                     </Typography>
    //                   </Box>
    //                 </Box>

    //                 <Box
    //                   onClick={() => handleOtherRef("Active")}
    //                   sx={{
    //                     display: "flex",
    //                     alignItems: "center",
    //                     m: { xs: 1, sm: 3.75 },
    //                     cursor: "pointer",
    //                     flexDirection: { xs: "column", sm: "row" },
    //                   }}
    //                 >
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 100 },
    //                       mb: { xs: 1, sm: 0 },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                         fontSize: "1.4rem",
    //                         textAlign: { xs: "center", sm: "left" },
    //                         fontFamily: "Times New Roman",
    //                       }}
    //                     >
    //                       Active
    //                     </Typography>
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 300, md: "70%" },
    //                       boxShadow: 2,
    //                       borderRadius: 10,
    //                       mb: { xs: 1, sm: 0 },
    //                     }}
    //                   >
    //                     <BorderLinearProgress
    //                       variant="determinate"
    //                       value={
    //                         otherTotAssets === 0
    //                           ? 0
    //                           : (otherActiveAssets / otherTotAssets) * 100
    //                       }
    //                       bgcolor="#006852"
    //                       sx={{ width: "100%" }}
    //                     />
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 35 },
    //                       textAlign: { xs: "center", sm: "right" },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                       }}
    //                     >
    //                       {otherActiveAssets}
    //                     </Typography>
    //                   </Box>
    //                 </Box>

    //                 <Box
    //                   onClick={() => handleOtherRef("Inactive")}
    //                   sx={{
    //                     display: "flex",
    //                     alignItems: "center",
    //                     m: { xs: 1, sm: 3.75 },
    //                     cursor: "pointer",
    //                     flexDirection: { xs: "column", sm: "row" },
    //                   }}
    //                 >
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 100 },
    //                       mb: { xs: 1, sm: 0 },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                         fontSize: "1.4rem",
    //                         textAlign: { xs: "center", sm: "left" },
    //                         fontFamily: "Times New Roman",
    //                       }}
    //                     >
    //                       Inactive
    //                     </Typography>
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 300, md: "70%" },
    //                       boxShadow: 2,
    //                       borderRadius: 10,
    //                       mb: { xs: 1, sm: 0 },
    //                     }}
    //                   >
    //                     <BorderLinearProgress
    //                       variant="determinate"
    //                       value={
    //                         otherTotAssets === 0
    //                           ? 0
    //                           : (otherInActiveAssets / otherTotAssets) * 100
    //                       }
    //                       bgcolor="#EDBD10"
    //                       sx={{ width: "100%" }}
    //                     />
    //                   </Box>
    //                   <Box
    //                     sx={{
    //                       minWidth: { xs: "100%", sm: 35 },
    //                       textAlign: { xs: "center", sm: "right" },
    //                     }}
    //                   >
    //                     <Typography
    //                       sx={{
    //                         color: "black",
    //                       }}
    //                     >
    //                       {otherInActiveAssets}
    //                     </Typography>
    //                   </Box>
    //                 </Box>
    //               </Grid>
    //             </Paper>
    //           </Grid>
    //         </Grid>
    //       </Grid>
    //     </Grid>
    //   </Grid>
    //   <Grid>
    //     <Footer />
    //   </Grid>
    // </Grid>

    <>
      <Grid
        container
        direction="column"
        sx={{
          minHeight: "100vh", // Full viewport height
        }}
      >
        <Grid item>
          {(who === "customer" || who === "Customer") && (
            <Customer_NavBar notification={false} whoNav={who} />
          )}
          {(who === "Oem" || who === "OEM" || who === "oem") && (
            <Oem_Navbar notification={false} whoNav={who} />
          )}
          {(who === "dealer" || who === "Dealer" || who === "DEALER") && (
            <Oem_Navbar notification={false} whoNav={who} />
          )}
        </Grid>
        {/* Content Section */}
        <Grid item sx={{ flexGrow: 1 }}>
          <Grid container justifyContent="flex-start">
            <Grid container item xs={12} sx={{ mb: 2, px: 2 }}>
              <Grid
                container
                sx={{
                  width: "100%",
                  height: "80vh",
                  backgroundColor: "#f5f5f5",
                  justifyContent: "center",
                }}
              >
                <Grid item xs={12}>
                  <Grid
                    container
                    spacing={2}
                    justifyContent="flex-start"
                    sx={{
                      width: "100%",
                      margin: 0,
                    }}
                  >
                    {xcmgListData.map((item, i) => (
                      <Grid item xs={12} sm={6} md={4} lg={1.7} key={i}>
                        <Card
                          sx={{
                            height: "100%",
                            borderRadius: "1rem",
                            border: `3px solid ${selectedTheme.main}`,
                            backgroundColor: "#ffffff",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            transition:
                              "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
                            "&:hover": {
                              transform: "scale(1.03)",
                              boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)",
                            },
                          }}
                        >
                          <CardActionArea
                            sx={{ flexGrow: 1 }}
                            onClick={(ex) =>
                              viewMachineSelection(
                                ex,
                                item.product,
                                item.prod_code,
                                "XCMG"
                              )
                            }
                          >
                            <CardMedia
                              component="img"
                              sx={{
                                width: "100%",
                                height: 200,
                                objectFit: "contain",
                                borderTopLeftRadius: "1rem",
                                borderTopRightRadius: "1rem",
                              }}
                              image={item.image}
                              title={item.product}
                            />
                          </CardActionArea>
                          <CardActions sx={{ justifyContent: "center" }}>
                            <Button
                              size="small"
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                color: "black",
                                textTransform: "capitalize",
                              }}
                              onClick={(ex) =>
                                viewMachineSelection(
                                  ex,
                                  item.product,
                                  item.prod_code,
                                  "XCMG"
                                )
                              }
                            >
                              {item.product}
                            </Button>
                          </CardActions>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>

        {/* Footer always stays at the bottom */}
        <Grid item>
          <Footer />
        </Grid>
      </Grid>
    </>
  );
};

export default ProductSelection;
