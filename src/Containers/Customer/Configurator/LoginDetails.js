import React, { useEffect, useState } from "react";
import Customer_NavBar from "../../../Components/NavBars/Customer_NavBar";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Grid,
  IconButton,
  Modal,
  Paper,
  Popover,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";

import { getStyle } from "../../../Utilities/DynamicTheme";
import { Icon } from "@iconify/react";
import axios from "axios";
import LoginAccessModel from "../Model/LoginAccessModel";
import Oem_Navbar from "../../../Components/NavBars/Oem_Navbar";
import Navbar from "../../../BatchingPlant/Shared/NavbarNew";
import { useLocation } from "react-router-dom";
import { setDefaultData } from "../../../App/Features/setDefaultAsset";

const initiallyVisibleColumns = [
  "Username",
  "User Level",
  "Mail ID",
  "Phone No",
  // "Crt on",
  // "Upd By",
  // "Upd On",
  // "Last Login",
];

const styleeditLogin = {
  position: "fixed",
  marginTop: "1rem",
  top: 0,
  left: "50%",
  boxShadow: 24,
  transform: "translate(-50%, 0)",
  width: 1000,
  height: "auto",
  borderRadius: "10px",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 3,
  overflowY: "auto",
};
const style = {
  position: "absolute",
  top: "35%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "auto",
  bgcolor: "background.paper",

  borderRadius: "5px",
  boxShadow: 24,
  p: 4,
};

const cancelstyle = {
  position: "absolute",
  color: "red",
  right: 35,
  top: 35,
};

export default function LoginDetails() {
  const [custName, setCustName] = useState("");
  const [custPhoneNumber, setCudstPhoneNumber] = useState("");
  const [custCodeR, setCustCode] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [rigionn, setRigion] = useState("");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [address, setAdress] = useState("");
  const [mailId, setMailId] = useState("");
  const [customerDetailsEdit, setCustomerDetailsEdit] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stateApi, setStateApi] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [open, setOpen] = useState(false);
  const [rigionApi, setRegionApi] = useState([
    { rigion: "North" },
    { rigion: "East" },
    { rigion: "West" },
    { rigion: "South" },
  ]);
  const [districtApi, setDistrictApi] = useState([]);
  const [allApi, setallApi] = useState([]);
  const [superUsermin, setSuperUsermin] = useState("");
  const [superUsermax, setSuperUsermax] = useState("");
  const [adminmin, setAdminmin] = useState("");
  const [adminmax, setAdminmax] = useState("");
  const [loginDetailsData, setLoginDetailsData] = useState([]);
  const [visibleColumns, setVisibleColumns] = useState(initiallyVisibleColumns);
  const [resetOpenPassword, setResetOpenPassword] = useState(false);
  const [loginCode, setLoginCode] = useState("");
  const [errorMsgemail, setErrorMsgemail] = useState("");
  const [errorPopup, setErrorPopup] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [loginusername, setLoginUserName] = useState("");
  const [loginMailID, setLoginMailId] = useState("");
  const [loginphoneNumber, setLoginPhoneNumber] = useState("");
  const [logincustCode, setLogincustCode] = useState("");

  const make = useSelector((state) => state.defaultAsset).make;

  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const who = useSelector((state) => state.defaultAsset.who);
  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const selectedTheme = getStyle(make, productCode);
  const dispatch = useDispatch();
  const location = useLocation();

  const { item } = location.state || {};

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

  const handleDistrict = (event, value) => {
    setDistrict(value);
  };

  const handleRigion = (value) => {
    setRigion(value ? value : "");
    // Assuming setRegion is a state-setting function
    var filteredStates = allApi.filter(
      (state) => state.region == value // Fixing the typo here
    );

    setStateApi(filteredStates);
  };

  const handleState = (value) => {
    setState(value);
  };

  const handleInputDistrictChange = (event, value) => {
    setDistrict(value);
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

  const handleCloseInfo = () => {
    setResetOpenPassword(false);
  };

  const columns = [
    { label: "Username", id: "siNo" },
    { label: "User Level", id: "macType" },
    { label: "Mail ID", id: "macSiNo" },
    { label: "Phone No", id: "macName" },
    { label: "Created on", id: "installationDate" },
    { label: "Updated By", id: "activationDate" },
    { label: "Updated On", id: "expiryDate" },
    { label: "Last Login", id: "macRegNo" },
  ];

  const handleResetPasswordApi = () => {
    const payload = {
      json_type: "trigger password",
      cust_code: custCode,
      login_code: loginCode,
    };
    console.log(payload);
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/IIoT__Configurator`,
        JSON.stringify(payload)
      )
      .then((response) => {
        console.log(response.data);
        const data = JSON.parse(response.data).error_msg;
        setErrorMsgemail(data);
        setErrorPopup(true);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handlesaveEditCustomerDetails = () => {
    const payload = {
      json_type: "edit customer details",
      cust_code: custCodeR,
      cust_name: custName,
      mob_no: custPhoneNumber,
      mail_id: mailId,
      region: rigionn,
      dist: district.district ? district.district : district,
      state: state.state ? state.state : state,
      pincode: pinCode,
      address: address,
      upd_by: userId,
    };
    console.log(payload);
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/IIoT__Configurator`,
        JSON.stringify(payload)
      )
      .then((response) => {
        console.log(response.data);
        if (JSON.parse(response.data).json_status == "") {
          alert("Succefully Edited");
          setCustomerDetailsEdit(!customerDetailsEdit);
          setRefresh(!refresh);
        } else {
          alert(JSON.parse(response.data).error_msg);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    setLoading(true);
    const payload = { json_type: "customer details", cust_code: custCode };
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/IIoT__Configurator`,
        JSON.stringify(payload)
      )
      .then((response) => {
        console.log(response.data);
        const responseData = JSON.parse(response.data);
        if (JSON.parse(response.data).json_status === "1") {
          const data = responseData.data[0];
          setCustCode(data.cust_no);
          setCustName(data.cust_name);
          setState(data.state);
          setCudstPhoneNumber(data.mob_no);
          setPinCode(data.pincode);
          setDistrict(data.dist);
          setRigion(data.region);
          handleStateApi(data.region);
          setAdress(data.address);
          setMailId(data.mail_id);
          setLoading(false);
        } else {
          alert(JSON.parse(response.data).error_msg);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, [refresh]);

  // STATE API
  const handleStateApi = (region) => {
    const payload = { json_type: "state" };
    axios
      .post(
        `https://dbms-api.xcmgindia.com/SLM_Calib.svc/customer_master`,
        JSON.stringify(payload)
      )
      .then((response) => {
        console.log(response.data);
        const all = JSON.parse(response.data).data;

        const filteredStates = all.filter(
          (state) => state.region === region // Fixing the typo here
        );

        console.log(all);
        setStateApi(filteredStates);
        setallApi(all);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    const payload = {
      json_type: "district",
      state: state.state ? state.state : state,
    };

    axios
      .post(
        `https://dbms-api.xcmgindia.com/SLM_Calib.svc/customer_master`,
        JSON.stringify(payload)
      )
      .then((response) => {
        console.log(response.data);
        const district = JSON.parse(response.data).data.map((item) => ({
          district: item.dist,
        }));
        setDistrictApi(district);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [state]);
  console.log(rigionn);
  useEffect(() => {
    const payload = { json_type: "login count", cust_code: custCode };
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/IIoT__Configurator`,
        JSON.stringify(payload)
      )
      .then((response) => {
        console.log(response.data);
        const superusermax = JSON.parse(response.data).data[0].s_max_count;
        const superusermin = JSON.parse(response.data).data[0].s_count;

        const usermaxcount = JSON.parse(response.data).data[0].u_max_count;

        const usermincount = JSON.parse(response.data).data[0].u_count;

        setSuperUsermax(superusermax);
        setSuperUsermin(superusermin);
        setAdminmin(usermincount);
        setAdminmax(usermaxcount);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    const payload = { json_type: "login details", cust_code: custCode };
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/IIoT__Configurator`,
        JSON.stringify(payload)
      )
      .then((response) => {
        console.log(response.data);

        const data = JSON.parse(response.data).data.map((item) => ({
          user: item.user,
          crton: item.crt_on,
          updby: item.upd_by,
          updon: item.upd_on,
          lastlogin: item.last_login,
          level: item.level,
          mail: item.mail,
          phonenumber: item.phone,
          code: item.code,
        }));
        setLoginDetailsData(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <>
      {productCode === "p001" ? (
        <Navbar />
      ) : (
        <Customer_NavBar item={item} whoNav={who} />
      )}

      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "80vh",
          }}
        >
          <CircularProgress size={120} />
        </Box>
      ) : (
        <Grid sx={{ paddingLeft: "1rem", paddingRight: "1rem" }}>
          <Paper elevation={2}>
            {" "}
            <Grid
              direction="row"
              sx={{
                display: "flex",
                //   backgroundColor: `${selectedTheme.main}`,
                height: "3rem",
              }}
            >
              <Grid
                item
                sx={{
                  display: "flex",
                  alignItems: "center",
                  textAlign: "center",
                  justifyContent: "center",
                  flex: 2,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.5rem",
                    fontWeight: "bold",
                    paddingLeft: "8rem",

                    //   color: `${selectedTheme.fontColor}`,
                  }}
                >
                  Customer Details
                </Typography>
              </Grid>
              <Grid
                item
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "20px",
                  alignItems: "center",
                  paddingRight: "1rem",
                  // color: `${selectedTheme.fontColor}`,
                }}
              >
                <Tooltip title="Edit">
                  {" "}
                  <Icon
                    style={{ cursor: "pointer" }}
                    icon="bxs:edit"
                    width="30"
                    height="30"
                    onClick={() => {
                      setCustomerDetailsEdit(!customerDetailsEdit);
                    }}
                  />
                </Tooltip>
                <Tooltip title="Save">
                  {" "}
                  <Icon
                    style={{ cursor: "pointer" }}
                    icon="ic:baseline-save"
                    width="30"
                    height="30"
                    onClick={() => {
                      if (customerDetailsEdit) {
                        handlesaveEditCustomerDetails();
                      } else {
                        alert("Do Any Edit");
                      }
                    }}
                  />
                </Tooltip>
              </Grid>
            </Grid>
            <hr style={{ border: `3px solid ${selectedTheme.main}` }} />
            <Grid sx={{ width: "100%" }}>
              <Paper>
                <TableContainer>
                  <Table>
                    <TableRow>
                      <TableCell
                        sx={{
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                          fontFamily: "Times New Roman",
                          //   fontWeight: "bold",
                          fontSize: "1.3rem",
                          width: "20%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        Name
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: customerDetailsEdit
                            ? "#ffffff"
                            : "#f2f2f2",
                          borderBottom: "1px solid #a6a6a6 ",
                          color: "black",
                          fontFamily: "Times New Roman",
                          // fontWeight: "bold",
                          fontSize: "1.4rem",
                          width: "30%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        {customerDetailsEdit ? (
                          <TextField
                            fullWidth
                            InputProps={{
                              disableUnderline: true,
                              style: {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                height: "2rem",
                              },
                            }}
                            id="text"
                            variant="standard"
                            defaultValue={custName}
                            onChange={(e) => {
                              setCustName(e.target.value);
                            }}
                          />
                        ) : (
                          custName
                        )}
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                          fontFamily: "Times New Roman",
                          //   fontWeight: "bold",
                          fontSize: "1.3rem",
                          width: "20%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        Code
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: "#f2f2f2",
                          borderBottom: "1px solid #a6a6a6 ",
                          color: "black",
                          fontFamily: "Times New Roman",
                          // fontWeight: "bold",
                          fontSize: "1.4rem",
                          width: "30%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        {custCodeR}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        sx={{
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                          fontFamily: "Times New Roman",
                          //   fontWeight: "bold",
                          fontSize: "1.3rem",
                          width: "20%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        Phone No.
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: customerDetailsEdit
                            ? "#ffffff"
                            : "#f2f2f2",
                          borderBottom: "1px solid #a6a6a6 ",
                          color: "black",
                          fontFamily: "Times New Roman",
                          // fontWeight: "bold",
                          fontSize: "1.4rem",
                          width: "30%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        {customerDetailsEdit ? (
                          <TextField
                            fullWidth
                            InputProps={{
                              disableUnderline: true,
                              style: {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                height: "2rem",
                              },
                            }}
                            id="text"
                            variant="standard"
                            defaultValue={custPhoneNumber}
                            onChange={(e) => {
                              setCudstPhoneNumber(e.target.value);
                            }}
                          />
                        ) : (
                          custPhoneNumber
                        )}
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                          fontFamily: "Times New Roman",
                          //   fontWeight: "bold",
                          fontSize: "1.3rem",
                          width: "20%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        Mail-ID
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: customerDetailsEdit
                            ? "#ffffff"
                            : "#f2f2f2",
                          borderBottom: "1px solid #a6a6a6 ",
                          color: "black",
                          fontFamily: "Times New Roman",
                          // fontWeight: "bold",
                          fontSize: "1.4rem",
                          width: "30%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        {customerDetailsEdit ? (
                          <TextField
                            fullWidth
                            InputProps={{
                              disableUnderline: true,
                              style: {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                height: "2rem",
                              },
                            }}
                            id="text"
                            variant="standard"
                            defaultValue={mailId}
                            onChange={(e) => {
                              setMailId(e.target.value);
                            }}
                          />
                        ) : (
                          mailId
                        )}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        sx={{
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                          fontFamily: "Times New Roman",
                          //   fontWeight: "bold",
                          fontSize: "1.3rem",
                          width: "20%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        Region
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: customerDetailsEdit
                            ? "#ffffff"
                            : "#f2f2f2",
                          borderBottom: "1px solid #a6a6a6 ",
                          color: "black",
                          fontFamily: "Times New Roman",
                          // fontWeight: "bold",
                          fontSize: "1.4rem",
                          width: "30%",
                          padding: 0,
                          paddingLeft: 1,
                        }}
                        align="left"
                      >
                        {customerDetailsEdit ? (
                          <Autocomplete
                            fullWidth
                            disablePortal
                            disableClearable
                            id="combo-box-demo-2"
                            // options={rigionApi}
                            // getOptionLabel={(option) => option.rigion || ""}
                            options={rigionApi.map(
                              (option) => option.rigion || ""
                            )}
                            defaultValue={rigionn}
                            onChange={(event, value) => {
                              console.log(value);

                              handleRigion(value);
                            }}
                            freeSolo
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                variant="standard"
                                InputProps={{
                                  ...params.InputProps,
                                  disableUnderline: true,
                                  // inputProps: { tabIndex: getTabIndex(2, 0) },
                                }}
                                inputProps={{
                                  ...params.inputProps,
                                  style: {
                                    paddingLeft: "0.5rem",
                                    height: "2rem",
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                  },
                                }}
                              />
                            )}
                          />
                        ) : rigionn.rigion ? (
                          rigionn.rigion
                        ) : (
                          rigionn
                        )}
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                          fontFamily: "Times New Roman",
                          //   fontWeight: "bold",
                          fontSize: "1.3rem",
                          width: "20%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        State
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: customerDetailsEdit
                            ? "#ffffff"
                            : "#f2f2f2",
                          borderBottom: "1px solid #a6a6a6 ",
                          color: "black",
                          fontFamily: "Times New Roman",
                          // fontWeight: "bold",
                          fontSize: "1.4rem",
                          width: "30%",
                          padding: 1,
                          paddingTop: 0,
                          paddingBottom: 0,
                        }}
                        align="left"
                      >
                        {customerDetailsEdit ? (
                          <Autocomplete
                            fullWidth
                            disablePortal
                            disableClearable
                            id="combo-box-demo-2"
                            // options={stateApi}
                            // getOptionLabel={(option) => option.state || ""}
                            options={stateApi.map(
                              (option) => option.state || ""
                            )}
                            defaultValue={state}
                            onChange={(event, value) => {
                              handleState(value);
                            }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                variant="standard"
                                InputProps={{
                                  ...params.InputProps,
                                  disableUnderline: true,
                                  // inputProps: { tabIndex: getTabIndex(2, 0) },
                                }}
                                inputProps={{
                                  ...params.inputProps,
                                  style: {
                                    paddingLeft: "0.5rem",
                                    height: "2rem",
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                  },
                                }}
                              />
                            )}
                          />
                        ) : state.state ? (
                          state.state
                        ) : (
                          state
                        )}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        sx={{
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                          fontFamily: "Times New Roman",
                          //   fontWeight: "bold",
                          fontSize: "1.3rem",
                          width: "20%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        District
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: customerDetailsEdit
                            ? "#ffffff"
                            : "#f2f2f2",
                          borderBottom: "1px solid #a6a6a6 ",
                          color: "black",
                          fontFamily: "Times New Roman",
                          // fontWeight: "bold",
                          fontSize: "1.4rem",
                          width: "30%",
                          padding: 0,
                          paddingLeft: 1,
                        }}
                        align="left"
                      >
                        {customerDetailsEdit ? (
                          <Autocomplete
                            fullWidth
                            disablePortal
                            disableClearable
                            id="combo-box-demo-2"
                            options={districtApi.map(
                              (option) => option.district || ""
                            )}
                            // getOptionLabel={(option) => option.district || ""}
                            defaultValue={district}
                            onInputChange={handleInputDistrictChange}
                            onChange={handleDistrict}
                            freeSolo
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                variant="standard"
                                InputProps={{
                                  ...params.InputProps,
                                  disableUnderline: true,
                                  // inputProps: { tabIndex: getTabIndex(2, 0) },
                                }}
                                inputProps={{
                                  ...params.inputProps,
                                  style: {
                                    paddingLeft: "0.5rem",
                                    height: "2rem",
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                  },
                                }}
                              />
                            )}
                          />
                        ) : district.district ? (
                          district.district
                        ) : (
                          district
                        )}
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                          fontFamily: "Times New Roman",
                          //   fontWeight: "bold",
                          fontSize: "1.3rem",
                          width: "20%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        Pincode
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: customerDetailsEdit
                            ? "#ffffff"
                            : "#f2f2f2",
                          borderBottom: "1px solid #a6a6a6 ",
                          color: "black",
                          fontFamily: "Times New Roman",
                          // fontWeight: "bold",
                          fontSize: "1.4rem",
                          width: "30%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        {customerDetailsEdit ? (
                          <TextField
                            fullWidth
                            InputProps={{
                              disableUnderline: true,
                              style: {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                height: "2rem",
                              },
                            }}
                            id="text"
                            variant="standard"
                            defaultValue={pinCode}
                            onChange={(e) => {
                              setPinCode(e.target.value);
                            }}
                          />
                        ) : (
                          pinCode
                        )}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        sx={{
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                          fontFamily: "Times New Roman",
                          //   fontWeight: "bold",
                          fontSize: "1.3rem",
                          width: "20%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        Address
                      </TableCell>
                      <TableCell
                        colSpan={3}
                        sx={{
                          backgroundColor: customerDetailsEdit
                            ? "#ffffff"
                            : "#f2f2f2",

                          color: "black",
                          fontFamily: "Times New Roman",
                          // fontWeight: "bold",
                          fontSize: "1.4rem",
                          width: "30%",
                          padding: 1,
                        }}
                        align="left"
                      >
                        {customerDetailsEdit ? (
                          <TextField
                            fullWidth
                            InputProps={{
                              disableUnderline: true,
                              style: {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                height: "2rem",
                              },
                            }}
                            id="text"
                            variant="standard"
                            defaultValue={address}
                            onChange={(e) => {
                              setAdress(e.target.value);
                            }}
                          />
                        ) : (
                          address
                        )}
                      </TableCell>
                    </TableRow>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          </Paper>

          <br />
          <Paper elevation={2}>
            {" "}
            <Grid
              sx={{
                display: "flex",
                // backgroundColor: `${selectedTheme.main}`,
                height: "3rem",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 1,
              }}
            >
              <Typography
                sx={{
                  fontSize: "1.5rem",
                  fontFamily: "Times New Roman",
                  //   color: `${selectedTheme.fontColor}`,
                  fontWeight: "bold",
                }}
              >
                Login Details
              </Typography>
            </Grid>
            <hr style={{ border: `3px solid ${selectedTheme.main}` }} />
            <Grid container lg={12}>
              <Grid item xl={3} lg={3} md={4} sm={6} xs={12}>
                <TableContainer>
                  <Table>
                    <TableRow>
                      <TableCell
                        colSpan={3}
                        sx={{
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                          fontFamily: "Times New Roman",
                          fontWeight: "bold",
                          fontSize: "1.3rem",
                          width: "20%",
                          padding: 1,
                        }}
                        align="center"
                      >
                        Login
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        sx={{
                          //   backgroundColor: `${selectedTheme.main}`,
                          //   color: `${selectedTheme.fontColor}`,
                          backgroundColor: "#d9d9d9",
                          fontFamily: "Times New Roman",
                          fontWeight: "bold",
                          fontSize: "1.3rem",
                          width: "20%",
                          padding: 1,
                        }}
                        align="center"
                      >
                        Login Level
                      </TableCell>

                      <TableCell
                        sx={{
                          //   backgroundColor: `${selectedTheme.main}`,
                          //   color: `${selectedTheme.fontColor}`,
                          backgroundColor: "#d9d9d9",
                          fontFamily: "Times New Roman",
                          fontWeight: "bold",
                          fontSize: "1.3rem",
                          width: "20%",
                          padding: 1,
                        }}
                        align="center"
                      >
                        Max
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        id="borderrightborder"
                        sx={{
                          backgroundColor: "#f2f2f2",
                          borderBottom: "1px solid #a6a6a6 ",
                          color: "black",
                          fontFamily: "Times New Roman",
                          // fontWeight: "bold",
                          fontSize: "1.3rem",
                          width: "30%",
                          padding: 1,
                        }}
                        align="center"
                      >
                        Super User
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: "#f2f2f2",
                          borderBottom: "1px solid #a6a6a6 ",
                          color: "black",
                          fontFamily: "Times New Roman",
                          // fontWeight: "bold",
                          fontSize: "1.4rem",
                          width: "30%",
                          padding: 1,
                        }}
                        align="center"
                      >
                        {superUsermin}/ {superUsermax}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        sx={{
                          backgroundColor: "#f2f2f2",

                          color: "black",
                          fontFamily: "Times New Roman",
                          // fontWeight: "bold",
                          fontSize: "1.3rem",
                          width: "30%",
                          padding: 1,
                        }}
                        align="center"
                        id="borderrightborder"
                      >
                        Admin / User
                      </TableCell>

                      <TableCell
                        sx={{
                          backgroundColor: "#f2f2f2",

                          color: "black",
                          fontFamily: "Times New Roman",
                          // fontWeight: "bold",
                          fontSize: "1.4rem",
                          width: "30%",
                          padding: 1,
                        }}
                        align="center"
                      >
                        {adminmin} / {adminmax}
                      </TableCell>
                    </TableRow>
                  </Table>
                </TableContainer>
              </Grid>
              <Grid
                item
                xl={9}
                lg={9}
                md={8}
                sm={6}
                xs={12}
                sx={{ paddingLeft: "1rem" }}
              >
                <TableContainer>
                  <Table>
                    <TableRow>
                      {columns.map(
                        (column) =>
                          visibleColumns.includes(column.label) && (
                            <TableCell
                              key={column.label}
                              sx={{
                                backgroundColor: `${selectedTheme.main}`,
                                color: `${selectedTheme.fontColor}`,
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                padding: 1,
                              }}
                              align="center"
                            >
                              {column.label}
                            </TableCell>
                          )
                      )}

                      <TableCell
                        sx={{
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                          fontFamily: "Times New Roman",

                          fontSize: "1.3rem",
                          cursor: "pointer",
                          padding: 1,
                        }}
                        align="center"
                      >
                        Reset Password
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: `${selectedTheme.main}`,
                          color: `${selectedTheme.fontColor}`,
                          fontFamily: "Times New Roman",
                          fontWeight: "bold",
                          fontSize: "1.3rem",
                          cursor: "pointer",

                          padding: 1,
                        }}
                        align="center"
                      >
                        <Icon
                          style={{
                            alignItems: "center",
                          }}
                          icon="mdi:table-filter"
                          width="25"
                          height="25"
                          onClick={handlePopup}
                        />
                      </TableCell>
                    </TableRow>
                    <TableBody>
                      {loginDetailsData
                        .filter((item) => {
                          const lowerCaseQuery = searchQuery.toLowerCase();
                          return Object.values(item).some(
                            (value) =>
                              typeof value === "string" &&
                              value.toLowerCase().includes(lowerCaseQuery)
                          );
                        })
                        // .slice(
                        //   page * rowsPerPage,
                        //   page * rowsPerPage + rowsPerPage
                        // )

                        .map((item, index) => {
                          // const sno = page * rowsPerPage + index + 1;
                          return (
                            <TableRow
                              role="checkbox"
                              sx={{
                                borderBottom: "none",
                                "&:hover": {
                                  backgroundColor: " #d9d9d9", // Set the desired background color for hover
                                },
                              }}
                            >
                              {visibleColumns.includes("Username") && (
                                <TableCell
                                  sx={{
                                    padding: 1,

                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #a6a6a6 ",
                                    backgroundColor: "#f2f2f2",
                                  }}
                                >
                                  {item.user}
                                </TableCell>
                              )}

                              {visibleColumns.includes("User Level") && (
                                <TableCell
                                  sx={{
                                    padding: 1,
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #a6a6a6 ",
                                    backgroundColor: "#f2f2f2",
                                  }}
                                  align="left"
                                  id="padding"
                                >
                                  {item.level}
                                </TableCell>
                              )}

                              {visibleColumns.includes("Mail ID") && (
                                <TableCell
                                  sx={{
                                    padding: 1,
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #a6a6a6 ",
                                    backgroundColor: "#f2f2f2",
                                  }}
                                  align="left"
                                  id="padding"
                                >
                                  {item.mail}
                                </TableCell>
                              )}

                              {visibleColumns.includes("Phone No") && (
                                <TableCell
                                  sx={{
                                    padding: 1,
                                    fontFamily: "Times New Roman",
                                    backgroundColor: "#f2f2f2",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #a6a6a6 ",
                                  }}
                                  align="left"
                                  id="padding"
                                >
                                  {item.phonenumber}
                                </TableCell>
                              )}

                              {visibleColumns.includes("Created on") && (
                                <TableCell
                                  sx={{
                                    padding: 1,
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #a6a6a6 ",
                                    backgroundColor: "#f2f2f2",
                                  }}
                                  align="center"
                                  id="padding"
                                >
                                  {item.crton}
                                </TableCell>
                              )}
                              {visibleColumns.includes("Updated By") && (
                                <TableCell
                                  sx={{
                                    padding: 1,
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #a6a6a6 ",
                                    backgroundColor: "#f2f2f2",
                                  }}
                                  align="center"
                                  id="padding"
                                >
                                  {item.updby}
                                </TableCell>
                              )}

                              {visibleColumns.includes("Updated On") && (
                                <TableCell
                                  sx={{
                                    padding: 1,
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #a6a6a6 ",
                                    backgroundColor: "#f2f2f2",
                                  }}
                                  align="center"
                                  id="padding"
                                >
                                  {item.updon}
                                </TableCell>
                              )}

                              {visibleColumns.includes("Last Login") && (
                                <TableCell
                                  sx={{
                                    padding: 1,
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #a6a6a6 ",
                                    backgroundColor: "#f2f2f2",
                                  }}
                                  align="center"
                                  id="padding"
                                >
                                  {item.lastlogin}
                                </TableCell>
                              )}

                              <TableCell
                                sx={{
                                  width: "15%",
                                  padding: 1,
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  color: "blue",
                                  cursor: "pointer",
                                  borderBottom: "1px solid #a6a6a6 ",
                                  backgroundColor: "#f2f2f2",
                                }}
                                align="center"
                                id="padding"
                                onClick={() => {
                                  setResetOpenPassword(true);
                                  setLoginCode(item.code);
                                }}
                              >
                                Reset Password
                              </TableCell>
                              <TableCell
                                sx={{
                                  padding: 1,
                                  backgroundColor: "#f2f2f2",
                                  borderBottom: "1px solid #a6a6a6 ",
                                  color: "black",
                                  fontFamily: "Times New Roman",
                                  // fontWeight: "bold",
                                  fontSize: "1.4rem",
                                  width: "7%",
                                  padding: 1,
                                }}
                                align="center"
                              >
                                <Grid sx={{ gap: "1rem", display: "flex" }}>
                                  <Icon
                                    style={{ cursor: "pointer" }}
                                    icon="bxs:edit"
                                    width="30"
                                    height="30"
                                    color="#4d4d00"
                                    // onClick={() => {
                                    //   setLoginUserName(item.user);
                                    //   setLoginMailId(item.mail);
                                    //   setLoginPhoneNumber(item.phonenumber);
                                    //   setLogincustCode(item.code);
                                    //   setEditModal(true);
                                    // }}
                                  />
                                  {item.level == "Super User" ? (
                                    ""
                                  ) : (
                                    <Icon
                                      icon="material-symbols:delete-sharp"
                                      width="30"
                                      height="30"
                                      color="#4d4d00"
                                    />
                                  )}
                                </Grid>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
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
                        checked={visibleColumns.includes(column.label)}
                        onChange={() => handleColumnToggle(column.label)}
                      />
                      {column.label}
                    </div>
                  ))}
                  <IconButton
                    onClick={handleClose}
                    sx={{
                      position: "absolute",
                      color: "red",
                      right: 2,
                      top: 0,
                    }}
                  >
                    <CloseRoundedIcon />
                  </IconButton>
                </Paper>
              </Popover>
            </Grid>
          </Paper>

          <Modal open={resetOpenPassword}>
            <Box sx={style}>
              <Grid sx={{ display: "flex", justifyContent: "center" }}>
                <Typography
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.5rem",
                    fontWeight: "bold",
                  }}
                >
                  Are You Sure, Do You Want Reset the Password ?
                </Typography>
              </Grid>
              <br />
              <Grid
                sx={{ display: "flex", justifyContent: "center", gap: "50px" }}
              >
                <Button
                  variant="contained"
                  sx={{
                    width: 100,
                    backgroundColor: `${selectedTheme.main}`,
                    "&:hover": {
                      backgroundColor: `${selectedTheme.main}`, // Set the desired background color for hover
                    },
                  }}
                  onClick={handleResetPasswordApi}
                >
                  Yes
                </Button>
                <Button
                  variant="contained"
                  sx={{
                    width: 100,
                    backgroundColor: "red",
                    "&:hover": {
                      backgroundColor: "red", // Set the desired background color for hover
                    },
                  }}
                  onClick={() => {
                    setResetOpenPassword(false);
                  }}
                >
                  No
                </Button>
              </Grid>
            </Box>
          </Modal>
          {errorMsgemail ? (
            <Modal open={errorPopup}>
              <Box sx={style}>
                <Grid sx={{ justifyContent: "center", display: "flex" }}>
                  <Typography
                    sx={{ fontFamily: "Times New Roman", fontSize: "1.5rem" }}
                  >
                    {errorMsgemail}
                  </Typography>
                </Grid>
                <br />
                <Grid sx={{ justifyContent: "center", display: "flex" }}>
                  {" "}
                  <Button
                    sx={{
                      "&:hover": {
                        backgroundColor: "#0099ff", // Set the desired background color for hover
                      },
                    }}
                    variant="contained"
                    onClick={() => {
                      setErrorPopup(false);
                      setResetOpenPassword(false);
                    }}
                  >
                    ok
                  </Button>
                </Grid>
              </Box>
            </Modal>
          ) : (
            ""
          )}
          {editModal ? (
            <Modal open={editModal}>
              <Box sx={styleeditLogin}>
                <Grid style={cancelstyle}>
                  <CloseRoundedIcon
                    sx={{ fontSize: "2rem", cursor: "pointer" }}
                    onClick={() => {
                      setEditModal(false);
                    }}
                  />
                </Grid>
                <LoginAccessModel
                  username={loginusername}
                  mailid={loginMailID}
                  phonenumber={loginphoneNumber}
                  custCode={logincustCode}
                />
              </Box>
            </Modal>
          ) : (
            ""
          )}
        </Grid>
      )}
    </>
  );
}
