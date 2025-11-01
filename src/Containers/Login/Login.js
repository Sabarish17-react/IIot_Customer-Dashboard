import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  removeUserSession,
  setCustFollowupSeesion,
  setCustomerFcodeSession,
  setCustomerNameSession,
  setIIotDefectSeesion,
  setLogInfoSeesion,
  setLogoAccess,
  setMachineDBSeesion,
  setUserNameSession,
  setUserSession,
  setrp10Acess,
  setrp11Acess,
  setrp12Acess,
  setrp13Acess,
  setrp14Acess,
  setrp15Acess,
  setrp16Acess,
  setrp17Acess,
  setrp1Acess,
  setrp2Acess,
  setrp3Acess,
  setrp4Acess,
  setrp5Acess,
  setrp6Acess,
  setrp7Acess,
  setrp8Acess,
  setrp9Acess,
} from "../../Utilities/Common";
import { Link, useNavigate } from "react-router-dom";
import { setDefaultData } from "../../App/Features/setDefaultAsset";
import axios from "axios";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Lock from "@mui/icons-material/LockOutlined";
import UnLock from "@mui/icons-material/LockOpenOutlined";
import Person from "@mui/icons-material/Person2Rounded";
import CloseIcon from "@mui/icons-material/HighlightOffRounded";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Facebook from "@mui/icons-material/Facebook";
import Twitter from "@mui/icons-material/Twitter";
import Instagram from "@mui/icons-material/Instagram";
import YouTube from "@mui/icons-material/YouTube";
import LinkedIn from "@mui/icons-material/LinkedIn";
import {
  Button,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography,
  useTheme,
} from "@mui/material";
import { LoginLabels, SocialMediaIcons } from "../../Styles/Styles";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Fab from "@mui/material/Fab";
import Modal from "@mui/material/Modal";
import { themes } from "../../Themes/Themes";
import XcmgLogo from "../../Images/download.png";
import LoginPageBackdrop from "../../Images/LoginBackdrop.png";
import { setDefaultCustomerData } from "../../App/Features/setDefaultCustomer";
import { setCustCodeSession } from "../../BatchingPlant/Utilities/Common";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import IconButton from "@mui/material/IconButton";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import login1 from "../../Images/xcmglogin.webp";
import login2 from "../../Images/login2.jpg";
import login3 from "../../Images/xcmglogin2jpg.jpg";
import CircularProgress from "@mui/material/CircularProgress";

const newPasswordStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  height: 310,
  bgcolor: "background.paper",
  borderRadius: "5px",
  boxShadow: 24,
};

const forgotPassStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  height: 450,
  bgcolor: "background.paper",
  borderRadius: "5px",
  boxShadow: 24,
};

const Login = (props) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [new_OTP, setNew_OTP] = useState("");
  const [newPassword, setNewPassword] = useState(false);
  const [new_password, setNew_password] = useState("");
  const [new_password1, setNew_password1] = useState("");
  const [forgotPassword, setForgotPassword] = useState(false);
  const [confirm_password, setConfirm_password] = useState("");
  const [confirm_password1, setConfirm_password1] = useState("");
  const [custId, setCustId] = useState("");
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);
  const [loading3, setLoading3] = useState(false);
  const [error, setError] = useState(null);
  const [error1, setError1] = useState(null);
  const [error2, setError2] = useState(null);
  const [error3, setError3] = useState(null);
  const [revealPwd, setRevealPwd] = useState(false);
  const [openErr, setOpenErr] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [errorStatus, setErrorStatus] = useState(null);
  const [selectedMemberType, setSelectedMemberType] = useState("customer"); // Initialize with a default value
  const [verificationMethod, setVerificationMethod] = useState("");
  const [usernamemodal, setUserNameModal] = useState("");
  const [getOtpclick, setGetotpclick] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showcreatePassword, setShowCreatePassword] = useState(false);
  const [showcreateConfirmPassword, setShowCreateConfirmPassword] =
    useState(false);
  const [passwordCriteriaMet, setPasswordCriteriaMet] = useState(false);

  const handleClickShowPassword = () => setShowPassword(!showPassword);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleClickShowPasswordConfirm = () =>
    setShowConfirmPassword(!showConfirmPassword);

  const handleClickCreateShowPassword = () => {
    setShowCreatePassword(!showcreatePassword);
  };
  const handleClickShowCreateConfirmPassword = () => {
    setShowCreateConfirmPassword(!showcreateConfirmPassword);
  };

  const handleMouseDownPasswordConfirm = (event) => {
    event.preventDefault();
  };
  const handleMemberTypeChange = (event) => {
    setSelectedMemberType(event.target.value);

    setUsername("");
    setPassword("");
  };

  const handleCloseErr = () => {
    setOpenErr(false);
  };

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const theme = useTheme();

  const closeNewPassword = () => {
    setNewPassword(false);
  };

  const closeForgetPassword = () => {
    setForgotPassword(false);
    setVerificationMethod("");
    setUserNameModal("");
    setGetotpclick(false);
    setConfirm_password("");
    setNew_password("");
    setConfirm_password1("");
    setNew_password1("");
  };

  const handleCreatePass = () => {
    if (new_password === confirm_password) {
      setError1(null);
      setLoading1(true);

      const payload = {
        json_type: "update password",
        cust_code: custId,
        user_id: userId,
        password: confirm_password,
      };
      console.log(payload);
      axios
        .post(
          "https://dbms-api.xcmgindia.com/SLM_Calib.svc/master_login_creation",
          JSON.stringify(payload),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }
        )
        .then((response) => {
          if (JSON.parse(response.data).json_sts === "0") {
            setErrorStatus("error");
            setOpenErr(true);
            setErrorMsg("Error at server");
          } else if (JSON.parse(response.data).json_sts === "1") {
            setErrorStatus("error");
            setOpenErr(true);
            setErrorMsg("Password change successful");
            closeNewPassword();
            setPassword(confirm_password);
            // Add a delay of 3 seconds (3000ms) before calling handleLogin
            setTimeout(() => {
              handleLogin(username, confirm_password);
            }, 3000);
          } else if (JSON.parse(response.data).json_sts === "2") {
            setErrorStatus("error");
            setOpenErr(true);
            setErrorMsg("Wrong User Credential");
          }
        })
        .catch((error) => {
          setLoading1(false);
          if (error.response.status === 400 || error.response.status === 401) {
            setError1(error.response.data.message);
          } else {
            setError1("Something went wrong!!!");
          }
        });
    } else {
      setErrorStatus("error");
      setOpenErr(true);
      setErrorMsg("Please enter correct confirm password");
    }
  };

  const handleForgotPassword = (username) => {
    setForgotPassword(true);
    setUserNameModal(username);
  };

  const handleGetOtpDetails = (verificationMethod, userName) => {
    setError2(null);
    setLoading2(true);

    if (verificationMethod === "") {
      alert("Please Select  SMS or Email");
    } else if (userName === "") {
      alert(" Enter Username !...");
    } else {
      const payload = {
        json_type: "forgot password",
        uname: userName,
        type: verificationMethod,
      };

      axios
        .post(
          "https://dbms-api.xcmgindia.com/SLM_Calib.svc/Cloud__Forgot__Password",
          JSON.stringify(payload),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }
        )
        .then((response) => {
          if (
            JSON.parse(response.data).json_status === "0" &&
            JSON.parse(response.data).json_status === "3"
          ) {
            setErrorMsg(JSON.parse(response.data).error_msg);
            setErrorStatus("error");
            setOpenErr(true);
          } else if (JSON.parse(response.data).json_status === "1") {
            setErrorMsg(JSON.parse(response.data).error_msg);
            setErrorStatus("error");
            setOpenErr(true);
            setCustId(JSON.parse(response.data).cust_code);
            setUserId(JSON.parse(response.data).user_id);
            setGetotpclick(true);
          } else if (JSON.parse(response.data).json_status === "2") {
            setErrorMsg(JSON.parse(response.data).error_msg);
            setErrorStatus("error");
            setOpenErr(true);
          }
        })
        .catch((error) => {
          setLoading2(false);
          if (error.response.status === 400 || error.response.status === 401) {
            setError2(error.response.data.message);
          } else {
            setError2("Something went wrong!!!");
          }
        });
    }
  };

  const handlePasswordChange = (e) => {
    setConfirm_password1(e.target.value);
    setPasswordCriteriaMet(
      /^(?=.*[a-zA-Z])(?=.*\d).{6,}$/.test(e.target.value)
    );
  };
  const handleResetPass = () => {
    setError3(null);
    setLoading3(true);

    if (new_OTP === "") {
      alert("Enter OTP Number !...");
    } else if (new_OTP.length < 6) {
      alert("Please Enter Valid OTP number !...");
    } else if (!/^(?=.*[a-zA-Z])(?=.*\d).{6,}$/.test(confirm_password1)) {
      // Check if password contains at least one letter, one digit, and is at least 6 characters long
      alert(
        "Password must be at least 6 characters long and include both letters and numbers."
      );
    } else if (confirm_password1 !== new_password1) {
      alert("Password and Confirm Password do not match!");
    } else {
      const resetPassword = {
        json_type: "set new password",
        user_id: userId,
        cust_code: custId,
        password: confirm_password1,
        otp: new_OTP,
      };
      axios
        .post(
          "https://dbms-api.xcmgindia.com/SLM_Calib.svc/master_login_creation",
          JSON.stringify(resetPassword),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }
        )
        .then((response) => {
          if (JSON.parse(response.data).json_sts === "0") {
            setErrorStatus("error");
            setOpenErr(true);
            setErrorMsg("Error at server");
          } else if (JSON.parse(response.data).json_sts === "1") {
            setErrorStatus("error");
            setOpenErr(true);
            setErrorMsg("Password updated successfully");
            setForgotPassword(true);
            closeForgetPassword();
          } else if (JSON.parse(response.data).json_sts === "2") {
            setErrorStatus("error");
            setOpenErr(true);
            setErrorMsg("OTP Expired");
          } else if (JSON.parse(response.data).json_sts === "3") {
            setErrorStatus("error");
            setOpenErr(true);
            setErrorMsg("Wrong OTP");
          } else if (JSON.parse(response.data).json_sts === "4") {
            setErrorStatus("error");
            setOpenErr(true);
            setErrorMsg("Enter Valid user name");
          }
        })
        .catch((error) => {
          setLoading2(false);
          if (error.response.status === 400 || error.response.status === 401) {
            setError2(error.response.data.message);
          } else {
            setError2("Something went wrong!!!");
          }
        });
    }
  };

  const handleLogin = (username, password) => {
    if (!username || !password) {
      alert("Username and password are required.");
      return;
    }

    setError(null);
    setLoading(true);
    const params = {
      appn: "website",
      uname: username,
      upass: password,
      login_type: selectedMemberType,
    };
    console.log(params);
    axios
      .post(
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/monster_login",
        JSON.stringify(params),
        // params,
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        setLoading(false);

        if (JSON.parse(response.data).json_sts === "1") {
          const responseData = JSON.parse(response.data);
          console.log(responseData);

          const logo = responseData.logo;
          setLogoAccess(logo);
          if (logo === "1") {
            handleCallApi(
              JSON.parse(response.data).cust_code,
              JSON.parse(response.data).user_id
            );
          }
          const webRpt = responseData.web_rpt;

          // Store each value in sessionStorage
          setrp1Acess(webRpt.rp1);
          setrp2Acess(webRpt.rp2);
          setrp3Acess(webRpt.rp3);
          setrp4Acess(webRpt.rp4);
          setrp5Acess(webRpt.rp5);
          setrp6Acess(webRpt.rp6);
          setrp7Acess(webRpt.rp7);
          setrp8Acess(webRpt.rp8);
          setrp9Acess(webRpt.rp9);
          setrp10Acess(webRpt.rp10);
          setrp11Acess(webRpt.rp11);
          setrp12Acess(webRpt.rp12);
          setrp13Acess(webRpt.rp13);
          setrp14Acess(webRpt.rp14);
          setrp15Acess(webRpt.rp15);
          setrp16Acess(webRpt.rp16);
          setrp17Acess(webRpt.rp17);
          console.log(webRpt.rp1);

          dispatch(
            setDefaultData({
              productCode: JSON.parse(response.data).prod_code,
              make: JSON.parse(response.data).make,
              updatedOn: JSON.parse(response.data).upd_on,
              who: JSON.parse(response.data).who,
            })
          );

          dispatch(
            setDefaultCustomerData({
              userId: JSON.parse(response.data).user_id,
              custCode: JSON.parse(response.data).cust_code,
              custName: JSON.parse(response.data).cust_name,
              userName: JSON.parse(response.data).user_name,
            })
          );

          setCustCodeSession(JSON.parse(response.data).cust_code);
          setCustomerNameSession(JSON.parse(response.data).cust_name);
          setCustomerFcodeSession(JSON.parse(response.data).cust_f);
          // setLogInfoSeesion(JSON.parse(response.data).login_log);

          if (
            JSON.parse(response.data).who === "OEM" ||
            JSON.parse(response.data).who === "oem"
          ) {
            setUserSession(JSON.parse(response.data).cust_code);
            setUserNameSession(JSON.parse(response.data).cust_name);
            setLogInfoSeesion(JSON.parse(response.data).login_log);
            setMachineDBSeesion(JSON.parse(response.data).macdb);
            setIIotDefectSeesion(JSON.parse(response.data).i_d);
            setCustFollowupSeesion(JSON.parse(response.data).i_f);
            dispatch(
              setDefaultData({
                make: JSON.parse(response.data).make,
                who: JSON.parse(response.data).who,
              })
            );
            dispatch(
              setDefaultCustomerData({
                userId: JSON.parse(response.data).user_id,
                custCode: JSON.parse(response.data).cust_code,
                custName: JSON.parse(response.data).cust_name,
                userName: JSON.parse(response.data).user_name,
              })
            );

            navigate("/ProductSelection");
          } else if (
            JSON.parse(response.data).who === "Dealer" ||
            JSON.parse(response.data).who === "dealer"
          ) {
            setUserSession(JSON.parse(response.data).cust_code);
            setUserNameSession(JSON.parse(response.data).cust_name);
            navigate("/ProductSelection");
          } else if (
            JSON.parse(response.data).who === "customer" ||
            JSON.parse(response.data).who === "Customer"
          ) {
            setUserSession(JSON.parse(response.data).cust_code);
            setUserNameSession(JSON.parse(response.data).cust_name);
            dispatch(
              setDefaultData({
                make: JSON.parse(response.data).make,
                who: JSON.parse(response.data).who,
              })
            );
            if (JSON.parse(response.data).prod_code === "P001") {
              if (JSON.parse(response.data).web_page.mac === "1") {
                navigate("/ProductSelection");
              } else if (JSON.parse(response.data).web_page.dash === "1") {
                navigate("/BatchingPlant/Dashboard");
              } else if (JSON.parse(response.data).web_page.alarm === "1") {
                navigate("/BatchingPlant/Alarms");
              } else if (JSON.parse(response.data).web_page.prod === "1") {
                navigate("/BatchingPlant/Production");
              } else if (JSON.parse(response.data).web_page.rpt === "1") {
                navigate("/BatchingPlant/Reports");
              } else if (JSON.parse(response.data).web_page.asset === "1") {
                navigate("/Configurator/AssetInformation");
              } else if (JSON.parse(response.data).web_page.log === "1") {
                navigate("/Configurator/LoginDetails");
              } else if (JSON.parse(response.data).web_page.mail === "1") {
                navigate("/BatchingPlant/MailConfig");
              }
            } else {
              navigate("/ProductSelection");
            }
          } else {
            navigate("/login");
          }
        } else if (JSON.parse(response.data).json_sts === "2") {
          dispatch(
            setDefaultCustomerData({
              userId: JSON.parse(response.data).user_id,
              custCode: JSON.parse(response.data).cust_code,
              custName: JSON.parse(response.data).cust_name,
              userName: JSON.parse(response.data).user_name,
            })
          );
          setUserId(JSON.parse(response.data).user_id);
          setCustId(JSON.parse(response.data).cust_code);

          setErrorStatus("error");
          setOpenErr(true);
          setNewPassword(true);
          setErrorMsg("Password Expired!... Please Update New Password");
        } else if (JSON.parse(response.data).json_sts === "3") {
          setErrorStatus("error");
          setOpenErr(true);
          setErrorMsg("Wrong Credentials");
        } else if (JSON.parse(response.data).json_sts === "4") {
          setErrorStatus("error");
          setOpenErr(true);
          setErrorMsg("Subscrption Expired");
        } else if (JSON.parse(response.data).json_sts === "5") {
          setErrorStatus("success");
          setOpenErr(true);
          setNewPassword(true);
          setErrorMsg(
            "To ensure the security of your account, please update your password now."
          );
          setCustId(JSON.parse(response.data).cust_code);
          setUserId(JSON.parse(response.data).user_id);
        } else if (JSON.parse(response.data).json_sts === "6") {
          setErrorStatus("error");
          setOpenErr(true);
          setErrorMsg("Version Mismatch Error!");
        } else if (JSON.parse(response.data).json_sts === "7") {
          setErrorStatus("error");
          setOpenErr(true);
          setErrorMsg("Under Maintenance");
        } else if (JSON.parse(response.data).json_sts === "8") {
          setErrorStatus("error");
          setOpenErr(true);
          setErrorMsg("Contact SCHWING Stetter");
        } else if (JSON.parse(response.data).json_sts === "9") {
          setErrorStatus("error");
          setOpenErr(true);
          setErrorMsg("Access Denined!");
        } else if (JSON.parse(response.data).json_sts === "0") {
          setErrorStatus("error");
          setOpenErr(true);
          setErrorMsg(JSON.parse(response.data).error_msg);
        } else {
          setErrorStatus("error");
          setOpenErr(true);
          setErrorMsg(JSON.parse(response.data).error_msg);
        }
      });
  };

  const carouselImages = [login1, login2, login3];

  const carouselSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
  };

  const handleCallApi = async (custIDs, UserIds) => {
    try {
      const response = await fetch(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/download_customer_logo/${custIDs}/${UserIds}`
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const blob = await response.blob(); // Get the image as a Blob
      const reader = new FileReader();

      reader.onloadend = () => {
        const base64data = reader.result; // Convert Blob to Base64
        localStorage.setItem("storedImage", base64data); // Store in local storage
        console.log("Image stored in local storage:", base64data);
      };

      reader.readAsDataURL(blob); // Convert Blob to Base64
    } catch (error) {
      console.error("Error fetching and storing the image:", error);
    }
  };

  return (
    <>
      <Modal
        open={forgotPassword}
        onClose={closeForgetPassword}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={forgotPassStyle}>
          <Typography
            id="modal-modal-title"
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTopLeftRadius: "5px",
              borderTopRightRadius: "5px",
              backgroundColor: "#004c97",
              color: "white",
              height: "9%",
              p: 1,
              mb: 2,
            }}
            variant="h6"
            component="h2"
          >
            <div style={{ paddingLeft: "35%" }}>Reset Password</div>
            <CloseIcon
              onClick={closeForgetPassword}
              sx={{
                borderRadius: "20px",
                cursor: "pointer",
                "&:hover": { backgroundColor: `${themes.Schwing.hover}` },
              }}
            />
          </Typography>

          {getOtpclick === false ? (
            <>
              <Grid
                item
                xs={12}
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Grid>
                  <RadioGroup
                    row
                    aria-label="verification-method"
                    name="verification-method"
                    value={verificationMethod}
                    onChange={(e) => {
                      setVerificationMethod(e.target.value);
                    }}
                  >
                    <FormControlLabel
                      value="sms"
                      control={<Radio style={{ color: "#004c97" }} />}
                      label="SMS"
                    />
                    <FormControlLabel
                      value="mail"
                      control={<Radio style={{ color: "#004c97" }} />}
                      label="Email"
                    />
                  </RadioGroup>
                </Grid>
              </Grid>
              <Box
                component="form"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  mt: 2.8,
                  "& .MuiTextField-root": {
                    m: 1,
                    width: "80%",
                  },
                }}
                noValidate
                autoComplete="off"
              >
                <TextField
                  id="outlined-OTP-basic"
                  label="Username"
                  variant="outlined"
                  value={usernamemodal}
                  onChange={(e) => setUserNameModal(e.target.value)}
                />

                <Button
                  onClick={() => {
                    handleGetOtpDetails(verificationMethod, usernamemodal);
                  }}
                  variant="contained"
                  sx={{ mt: 3, backgroundColor: "#004c97" }}
                >
                  Get OTP
                </Button>
              </Box>
            </>
          ) : (
            <>
              <Box
                component="form"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  mt: 2.8,
                  "& .MuiTextField-root": {
                    m: 1,
                    width: "80%",
                  },
                }}
                noValidate
                autoComplete="off"
              >
                <TextField
                  id="outlined-OTP-basic"
                  label="OTP"
                  variant="outlined"
                  value={new_OTP}
                  onChange={(e) => setNew_OTP(e.target.value)}
                />
                <TextField
                  id="outlined-newPassword-basic"
                  label="New Password"
                  variant="outlined"
                  value={new_password1}
                  onChange={(e) => setNew_password1(e.target.value)}
                  type={showPassword ? "text" : "password"}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  id="outlined-basic"
                  label="Confirm Password"
                  variant="outlined"
                  value={confirm_password1}
                  onChange={handlePasswordChange}
                  type={showConfirmPassword ? "text" : "password"}
                  helperText={
                    !passwordCriteriaMet &&
                    "Password must be at least 6 characters long and include both letters and numbers."
                  }
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPasswordConfirm}
                          onMouseDown={handleMouseDownPasswordConfirm}
                          edge="end"
                        >
                          {showConfirmPassword ? (
                            <VisibilityOff />
                          ) : (
                            <Visibility />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
              <Box
                sx={{
                  "& > :not(style)": {
                    m: 1,
                    width: 160,
                    backgroundColor: `${themes.Schwing.main}`,
                    color: "#ffffff",
                    "&:hover": {
                      backgroundColor: `${themes.Schwing.hover}`,
                    },
                  },
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 4,
                  mt: 3,
                }}
              >
                <Fab
                  variant="extended"
                  size="medium"
                  onClick={closeForgetPassword}
                >
                  Close
                </Fab>
                <Fab
                  variant="extended"
                  size="large"
                  sx={{ whiteSpace: "nowrap" }}
                  onClick={handleResetPass}
                >
                  Reset Password
                </Fab>
              </Box>
            </>
          )}
        </Box>
      </Modal>

      <Modal
        open={newPassword}
        onClose={closeNewPassword}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={newPasswordStyle}>
          <Typography
            id="modal-modal-title"
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTopLeftRadius: "5px",
              borderTopRightRadius: "5px",
              backgroundColor: "#004c97",
              color: "white",
              height: "9%",
              p: 1,
              mb: 2,
            }}
            variant="h6"
            component="h2"
          >
            <div style={{ paddingLeft: "30%" }}>Create New Password</div>
            <CloseIcon
              onClick={closeNewPassword}
              sx={{
                borderRadius: "20px",
                cursor: "pointer",
                "&:hover": { backgroundColor: `${themes.Schwing.hover}` },
              }}
            />
          </Typography>
          <Box
            component="form"
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              mt: 2.8,
              "& .MuiTextField-root": {
                m: 1,
                width: "80%",
              },
            }}
            noValidate
            autoComplete="off"
          >
            <TextField
              id="outlined-NewPassword-basic"
              label="New Password"
              variant="outlined"
              value={new_password}
              onChange={(e) => setNew_password(e.target.value)}
              type={showcreatePassword ? "text" : "password"}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickCreateShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                    >
                      {showcreatePassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              id="outlined-basic"
              label="Confirm Password"
              variant="outlined"
              value={confirm_password}
              onChange={(e) => setConfirm_password(e.target.value)}
              type={showcreateConfirmPassword ? "text" : "password"}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowCreateConfirmPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                    >
                      {showcreateConfirmPassword ? (
                        <VisibilityOff />
                      ) : (
                        <Visibility />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>
          <Box
            sx={{
              "& > :not(style)": {
                m: 1,
                width: 101,
                backgroundColor: "#004c97",
                color: "#ffffff",
                "&:hover": {
                  backgroundColor: `${themes.Schwing.hover}`,
                },
              },
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 4,
              mt: 3,
            }}
          >
            <Fab variant="extended" size="medium" onClick={closeNewPassword}>
              Cancel
            </Fab>
            <Fab variant="extended" size="medium" onClick={handleCreatePass}>
              Submit
            </Fab>
          </Box>
        </Box>
      </Modal>
      {errorMsg && (
        <Snackbar
          open={openErr}
          autoHideDuration={6000}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          onClose={handleCloseErr}
          sx={{
            width: 500,
            // position: "absolute",
            // float: "center",
            // top: "10%",
          }}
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
      <Grid container>
        <Grid
          item
          xs={12}
          sx={{
            position: "absolute",
            width: "100%",
            height: "100vh", // Ensure full viewport height
            maxWidth: "1200px", // Optional: set a max width for content
            overflow: "hidden", // Ensure content doesn't overflow
          }}
        >
          <Slider {...carouselSettings}>
            {carouselImages.map((image, index) => (
              <Box
                key={index}
                sx={{
                  height: "100vh", // Ensure each slide takes full viewport height
                  width: "100%",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundImage: `url(${image})`,
                  opacity: 0.5,
                }}
              />
            ))}
          </Slider>
        </Grid>
        <Grid
          item
          sx={{
            height: "100%",
            display: "flex",
            position: "relative",
            flexGrow: 1,
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            "& .MuiOutlinedInput-root": {
              height: "50px",
              borderRadius: 5,
            },
          }}
        >
          <Grid
            item
            sx={{
              top: "20%",
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 10,
              position: "fixed",
            }}
          >
            <Grid
              container
              justifyContent="center"
              alignItems="center"
              sx={{
                width: "100%",
                display: "flex",
                flexWrap: "wrap",
                boxSizing: "border-box",
              }}
            >
              <Grid
                container
                item
                justifyContent="center"
                xs={12}
                md={12}
                lg={8}
                xl={8}
                spacing={0}
              >
                <Grid item xs={4} md={5} lg={4} xl={4}>
                  <Paper
                    elevation={3}
                    sx={{
                      borderTopLeftRadius: "20px",
                      borderBottomLeftRadius: "20px",
                      borderTopRightRadius: "0px",
                      borderBottomRightRadius: "0px",
                      height: { xs: "auto", sm: "560px" },
                      backgroundColor: "rgb(242, 242, 242,0.7)",
                    }}
                  >
                    <Grid item xs={12} sx={{ p: 3 }}>
                      <Grid item xs={12}>
                        <Typography
                          sx={{
                            fontSize: "150%",
                            fontWeight: "bold",
                            color: "#000000",
                            textAlign: "center",
                          }}
                        >
                          Welcome to
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "180%",
                            fontWeight: "bold",
                            color: "#000000",
                            textAlign: "center",
                          }}
                        >
                          Xcmg Cloud Solutions
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sx={{ paddingLeft: 5, mt: 1.5 }}>
                        <RadioGroup
                          row
                          aria-label="member-type"
                          name="memberType"
                          value={selectedMemberType}
                          onChange={handleMemberTypeChange}
                        >
                          <FormControlLabel
                            value="customer"
                            control={<Radio style={{ color: "#004c97" }} />}
                            label={
                              <Typography
                                sx={{ fontSize: "1.2rem", color: "#000000" }}
                              >
                                Customer
                              </Typography>
                            }
                          />
                          <FormControlLabel
                            value="dealer"
                            control={<Radio style={{ color: "#004c97" }} />}
                            label={
                              <Typography
                                sx={{ fontSize: "1.2rem", color: "#000000" }}
                              >
                                Dealer
                              </Typography>
                            }
                          />
                          <FormControlLabel
                            value="OEM"
                            control={<Radio style={{ color: "#004c97" }} />}
                            label={
                              <Typography
                                sx={{ fontSize: "1.2rem", color: "#000000" }}
                              >
                                OEM
                              </Typography>
                            }
                          />
                        </RadioGroup>
                      </Grid>
                      <Grid
                        item
                        sx={{
                          mt: 3,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {/* <LoginLabels>Username</LoginLabels> */}
                        <TextField
                          autoComplete="off"
                          sx={{
                            width: "80%",
                          }}
                          value={username}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <Person
                                  style={{
                                    minWidth: "2rem",
                                    minHeight: "2rem",
                                    opacity: "1",
                                    color: "#004c97",
                                  }}
                                />
                              </InputAdornment>
                            ),
                          }}
                          placeholder={"Enter Username"}
                          onChange={(e) => setUsername(e.target.value)}
                        />
                      </Grid>
                      <Grid
                        item
                        sx={{
                          mt: 3,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {/* <LoginLabels>Password</LoginLabels> */}
                        <TextField
                          sx={{ width: "80%" }}
                          value={password}
                          autoComplete="off"
                          InputProps={{
                            endAdornment: (
                              <InputAdornment
                                position="end"
                                style={{ cursor: "pointer" }}
                                onClick={() =>
                                  setRevealPwd((prevState) => !prevState)
                                }
                              >
                                {revealPwd ? (
                                  <UnLock
                                    style={{
                                      minWidth: "2rem",
                                      minHeight: "2rem",
                                      opacity: "1",
                                      color: "#004c97",
                                    }}
                                  />
                                ) : (
                                  <Lock
                                    style={{
                                      minWidth: "2rem",
                                      minHeight: "2rem",
                                      opacity: "1",
                                      color: "#004c97",
                                    }}
                                  />
                                )}
                              </InputAdornment>
                            ),
                          }}
                          placeholder="Enter Password"
                          type={revealPwd ? "text" : "password"}
                          onChange={(e) => {
                            setPassword(e.target.value);
                          }}
                        />
                      </Grid>
                      <Grid
                        item
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          mt: 3,
                        }}
                      >
                        {/* Show the spinner if loading is true, otherwise show the Fab button */}
                        {loading ? (
                          <CircularProgress
                            size={24} // Adjust size as needed
                            sx={{
                              color: `${themes.Schwing.main}`, // Match the color with your theme
                            }}
                          />
                        ) : (
                          <Fab
                            variant="extended"
                            size="medium"
                            color="primary"
                            aria-label="log-in"
                            sx={{
                              width: 200,
                              backgroundColor: "#004c97",
                              boxShadow: 2, // Adjust shadow intensity if needed
                              borderRadius: 4,
                              "&:hover": {
                                backgroundColor: `${themes.Schwing.hover}`,
                              },
                              transition:
                                "background-color 0.3s ease, box-shadow 0.3s ease", // Smooth transition for hover effect
                            }}
                            disabled={loading} // Disable the button while loading
                            onClick={() => {
                              handleLogin(username, password);
                            }}
                          >
                            {loading ? "Logging In..." : "Log In"}{" "}
                            {/* Change text based on loading state */}
                          </Fab>
                        )}
                      </Grid>
                      <Grid
                        item
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          fontSize: "1.3rem",
                          mt: 4,
                        }}
                      >
                        <Grid sx={{ fontSize: "1.3rem", mr: 2 }}>
                          Forgot Password?
                        </Grid>

                        <Grid
                          sx={{
                            fontSize: "1.2rem",
                            cursor: "pointer",
                            color: "#004c97",
                            "&:hover": {
                              color: `${themes.Schwing.hover}`,
                              textDecoration: "underline",
                            },
                          }}
                          onClick={() => {
                            handleForgotPassword(username);
                          }}
                        >
                          Click here
                        </Grid>
                      </Grid>

                      <Grid sx={{ mt: 5 }}>
                        <Grid
                          sx={{
                            fontSize: "1rem",
                            textAlign: "center",
                            pb: 0.8,
                            borderBottom: "1px solid #004c97",
                          }}
                        >
                          Connect with us through
                        </Grid>

                        <Grid
                          sx={{
                            display: "flex",
                            justifyContent: "space-around",
                            alignItems: "flex-end",
                            borderTop: `1px solid #004c97`,
                          }}
                        >
                          <SocialMediaIcons
                            to="https://www.facebook.com/schwingstetterindia"
                            target="_blank"
                          >
                            <Facebook
                              sx={{
                                width: "37px !important",
                                height: "37px !important",
                                p: 1,
                                color: "#004c97",
                              }}
                            />
                          </SocialMediaIcons>
                          <SocialMediaIcons
                            to="https://twitter.com/SchwingIndia"
                            target="_blank"
                          >
                            <Twitter
                              sx={{
                                width: "37px !important",
                                height: "37px !important",
                                p: 1,
                                color: "#004c97",
                              }}
                            />
                          </SocialMediaIcons>
                          <SocialMediaIcons
                            to="https://www.instagram.com/schwingstetterindia/"
                            target="_blank"
                          >
                            <Instagram
                              sx={{
                                width: "37px !important",
                                height: "37px !important",
                                p: 1,
                                color: "#004c97",
                              }}
                            />
                          </SocialMediaIcons>
                          <SocialMediaIcons
                            target="_blank"
                            to="https://www.youtube.com/channel/UC0MRzuWQxflqda6Bvnybsag"
                          >
                            <YouTube
                              sx={{
                                width: "37px !important",
                                height: "37px !important",
                                p: 1,
                                color: "#004c97",
                              }}
                            />
                          </SocialMediaIcons>
                          <SocialMediaIcons
                            target="_blank"
                            to="https://www.linkedin.com/company/schwingstetterindia/mycompany/"
                          >
                            <LinkedIn
                              sx={{
                                width: "37px !important",
                                height: "37px !important",
                                p: 1,
                                color: "#004c97",
                              }}
                            />
                          </SocialMediaIcons>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>
                <Grid item xs={4} md={5} lg={4} xl={4}>
                  <Grid
                    sx={{
                      backgroundImage: `url(${LoginPageBackdrop})`,
                      borderTopRightRadius: "20px",
                      borderBottomRightRadius: "20px",
                    }}
                  >
                    <Paper
                      elevation={3}
                      sx={{
                        textAlign: "center",
                        color: theme.palette.text.secondary,
                        borderLeft: "none",
                        borderTopRightRadius: "20px",
                        borderBottomRightRadius: "20px",
                        borderTopLeftRadius: "0px",
                        borderBottomLeftRadius: "0px",
                        height: { xs: "auto", sm: "560px" },
                        backgroundColor: "rgb(0, 76, 151,0.9)",
                      }}
                    >
                      <img
                        src={XcmgLogo}
                        alt="Logo"
                        style={{
                          paddingTop: "10%",
                          height: 100,
                          width: 280,
                        }}
                      />
                      <Grid sx={{ pt: "2%" }}>
                        <Typography
                          sx={{
                            color: "#ffffff",
                            fontSize: "2rem",
                            fontFamily: "Times New Roman",
                            fontWeight: "bold",
                          }}
                        >
                          Solid to Succeed!
                        </Typography>
                        <Typography
                          sx={{
                            color: "#ffffff",
                            fontSize: "2rem",
                            fontFamily: "Times New Roman",
                            padding: "1%",
                            fontWeight: "bold",
                            mt: 15,
                          }}
                        >
                          Make Machine More Smart
                        </Typography>
                        <Typography
                          sx={{
                            color: "#ffffff",
                            fontSize: "2rem",
                            fontFamily: "Times New Roman",

                            fontWeight: "bold",
                          }}
                        >
                          With Xcmg Cloud!
                        </Typography>
                      </Grid>
                    </Paper>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default Login;
