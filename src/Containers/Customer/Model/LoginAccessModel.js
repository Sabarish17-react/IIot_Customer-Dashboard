import {
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  Grid,
  MenuItem,
  Paper,
  Select,
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { getStyle } from "../../../Utilities/DynamicTheme";
import axios from "axios";

// const countryCodes = [
//   { code: "IN", label: "India", phone: "91" },
//   { code: "DE", label: "Germany", phone: "49" },
//   { code: "IT", label: "Italy", phone: "39" },
//   { code: "CN", label: "China", phone: "86" },
//   { code: "GB", label: "United Kingdom", phone: "44" },
//   { code: "US", label: "United States", phone: "1" },
// ];
const countryCodes = [
  { name: "India", dial_code: "+91", code: "IN" },
  { name: "China", dial_code: "+86", code: "CN" },
  { name: "United States", dial_code: "+1", code: "US" },
  { name: "Germany", dial_code: "+49", code: "DE" },
  { name: "South Africa", dial_code: "+27", code: "ZA" },
  { name: "United Kingdom", dial_code: "+44", code: "GB" },
  { name: "Austria", dial_code: "+43", code: "AT" },
  { name: "Brazil", dial_code: "+55", code: "BR" },
];
export default function LoginAccessModel(props) {
  const [userName, setUserName] = useState(props.username);
  const [mailId, setMailId] = useState(props.mailid);
  const [PhoneNumber, setPhoneNumber] = useState(props.phonenumber);
  const [countryCode, setCountryCode] = useState("+91");
  const [checkboxValues, setCheckboxValues] = useState({
    maps: false,
    fuel: false,
    horse: false,
    temperature: false,
    assetInformation: false,
    loginCreation: false,
  });

  const make = useSelector((state) => state.defaultAsset).make;
  const selectedTheme = getStyle(make);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const custName = useSelector((state) => state.defaultCustomer.custName);
  const userId = useSelector((state) => state.defaultCustomer.userId);

  // Handle checkbox change
  const handleCheckboxChange = (checkboxName) => (event) => {
    setCheckboxValues({
      ...checkboxValues,
      [checkboxName]: event.target.checked,
    });
  };

  const handleUpdate = () => {
    if (isValidEmail(mailId)) {
      const payload = {
        json_type: "update",
        user_name: userName,
        mail_id: mailId,
        phon_num: countryCode + " " + PhoneNumber,
        page_access: [checkboxValues],
        code: props.custCode,
      };
      console.log(payload);
      // axios
      //   .post(
      //     `https://protect-de.mimecast.com/s/tlJHCoZ3LvSrm8J8U1Iplw?domain=smartrack-api.schwingcloud.com`,
      //     JSON.stringify(payload)
      //   )
      //   .then((response) => {
      //     console.log(response.data);
      //   })
      //   .catch((error) => {
      //     console.log(error);
      //   });
    } else {
      alert("In Valid Mail Id...");
    }
  };

  const isValidEmail = (email) => {
    // Regular expression for a simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = (e) => {
    const newMailId = e.target.value;
    setMailId(newMailId);
  };

  return (
    <>
      <Grid>
        <Grid
          sx={{
            justifyContent: "center",
            display: "flex",
            backgroundColor: `${selectedTheme.main}`,
            height: "3rem",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              fontFamily: "Times New Roman",
              fontSize: "1.5rem",
              color: `${selectedTheme.fontColor}`,
              fontWeight: "bold",
            }}
          >
            Login Access
          </Typography>
        </Grid>
        <br />
        <Grid>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell
                  align="center"
                  sx={{
                    width: "33.33%",
                    fontFamily: "Times New Roman",
                    fontSize: "1.4rem",
                    borderBottom: "none",
                    fontWeight: "bold",
                  }}
                >
                  Username
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    width: "33.33%",
                    fontFamily: "Times New Roman",
                    fontSize: "1.4rem",
                    borderBottom: "none",
                    fontWeight: "bold",
                  }}
                >
                  Mail Id
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    width: "33.33%",
                    fontFamily: "Times New Roman",
                    fontSize: "1.4rem",
                    borderBottom: "none",
                    fontWeight: "bold",
                  }}
                >
                  Phone Number
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell
                  sx={{
                    width: "33.33%",
                    borderBottom: "none",
                  }}
                >
                  <TextField
                    fullWidth
                    variant="standard"
                    value={userName}
                    InputProps={{
                      style: {
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                        backgroundColor: "#f2f2f2",
                      },
                    }}
                    // onChange={(e) => {
                    //   setUserName(e.target.value);
                    // }}
                    disabled
                  />
                </TableCell>
                <TableCell
                  sx={{
                    width: "40%",
                    borderBottom: "none",
                  }}
                >
                  <TextField
                    fullWidth
                    variant="standard"
                    value={mailId}
                    type="email"
                    helperText={
                      mailId === "" ? "Error: Mail ID is required" : ""
                    }
                    InputProps={{
                      style: {
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                      },
                    }}
                    onChange={handleEmailChange}
                  />
                </TableCell>
                <TableCell
                  sx={{
                    width: "33.33%",
                    borderBottom: "none",
                  }}
                >
                  <Grid
                    sx={{
                      display: "flex",
                      alignContent: "bottom",
                      gap: "20px",
                    }}
                  >
                    {" "}
                    <FormControl>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        variant="standard"
                        value={countryCode}
                        onChange={(e) => {
                          setCountryCode(e.target.value);
                        }}
                        sx={{
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                          width: 60,
                        }}
                        disableUnderline
                      >
                        {countryCodes.map((country) => (
                          <MenuItem
                            key={country.dial_code}
                            value={country.dial_code}
                          >
                            {country.dial_code}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <TextField
                      fullWidth
                      variant="standard"
                      value={PhoneNumber}
                      InputProps={{
                        style: {
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                        },
                      }}
                      onChange={(e) => {
                        const newValue = e.target.value.replace(/\D/g, ""); // Remove non-numeric characters
                        if (/^\d{0,10}$/.test(newValue)) {
                          setPhoneNumber(newValue);
                        }
                      }}
                    />
                  </Grid>
                </TableCell>
              </TableRow>
            </TableHead>
          </Table>
          <br />

          <Grid container spacing={2}>
            <Grid item xs={12} lg={6}>
              <Paper sx={{ padding: 1 }}>
                <Grid
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    backgroundColor: `${selectedTheme.main}`,
                    height: "3rem",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    sx={{
                      color: `${selectedTheme.fontColor}`,
                      fontFamily: "Times New Roman",
                      fontSize: "1.4rem",
                      fontWeight: "bold",
                    }}
                  >
                    Page Access
                  </Typography>
                </Grid>
                <Grid sx={{ paddingLeft: "2rem", padding: 3 }}>
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={checkboxValues.maps}
                          onChange={handleCheckboxChange("maps")}
                        />
                      }
                      label={<Typography variant="h6">Maps</Typography>}
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={checkboxValues.fuel}
                          onChange={handleCheckboxChange("fuel")}
                        />
                      }
                      label={<Typography variant="h6">Fuel</Typography>}
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={checkboxValues.horse}
                          onChange={handleCheckboxChange("horse")}
                        />
                      }
                      label={<Typography variant="h6">Horse</Typography>}
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={checkboxValues.temperature}
                          onChange={handleCheckboxChange("temperature")}
                        />
                      }
                      label={<Typography variant="h6">Temperature</Typography>}
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={checkboxValues.assetInformation}
                          onChange={handleCheckboxChange("assetInformation")}
                        />
                      }
                      label={
                        <Typography variant="h6">Asset Information</Typography>
                      }
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={checkboxValues.loginCreation}
                          onChange={handleCheckboxChange("loginCreation")}
                        />
                      }
                      label={
                        <Typography variant="h6">Login Creation</Typography>
                      }
                    />
                  </FormGroup>
                </Grid>
              </Paper>
            </Grid>

            <Grid item xs={12} lg={6}>
              <Paper sx={{ padding: 1 }}>
                <Grid sx={{ justifyContent: "center", display: "flex" }}>
                  Under Dev
                </Grid>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        <br />

        <Grid sx={{ justifyContent: "center", display: "flex" }}>
          <Button
            sx={{
              width: 420,
              height: 40,
              textTransform: "capitalize",
              fontFamily: "Times New Roman",
              fontSize: "1.3rem",
              "&:hover": {
                backgroundColor: "#0099ff", // Set the desired background color for hover
              },
            }}
            variant="contained"
            onClick={handleUpdate}
          >
            Update
          </Button>
        </Grid>
      </Grid>
    </>
  );
}
