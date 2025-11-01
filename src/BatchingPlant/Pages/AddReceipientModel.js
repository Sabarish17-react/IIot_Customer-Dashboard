import {
  Button,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import axios from "axios";
import { getStyle } from "../../Utilities/DynamicTheme";

export default function AddReceipientModel(props) {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [emilId, setEmailId] = useState("");
  const [verifyUpdate, setVerifyUpdate] = useState("");
  const [recepientData, setReceipientData] = useState([]);
  const [editId, setEditId] = useState("");

  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const productCode = useSelector((state) => state.defaultAsset.productCode);

  console.log(recepientData);

  const handleUpdateValue = () => {
    const payload = {
      json_type: "new user",
      user_type: "edit",
      cust_code: custCode,
      name: name,
      phone_no: phoneNumber,
      id: editId,
      mail_id: emilId,
      upd_by: userId,
    };
    console.log(payload);
    axios
      .post(
        `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_basicdata`,
        JSON.stringify(payload)
      )
      .then((res) => {
        console.log(res.data);
        const data = res.data;

        if (data == "success") {
          alert(data);
          getuserDatareceipintlist();
          setName("");
          setEmailId("");
          setPhoneNumber("");
        } else {
          alert(data);
          getuserDatareceipintlist();
        }
      });
  };

  const handleASubmitRecipienValue = () => {
    const payload = {
      json_type: "new user",
      user_type: "new",
      cust_code: custCode,
      name: name,
      phone_no: phoneNumber,
      id: "0",
      mail_id: emilId,
      upd_by: userId,
    };
    console.log(payload);
    axios
      .post(
        `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_basicdata`,
        JSON.stringify(payload)
      )
      .then((res) => {
        console.log(res.data);
        const data = res.data;

        if (data == "success") {
          alert(data);
          getuserDatareceipintlist();
          setName("");
          setEmailId("");
          setPhoneNumber("");
        } else {
          alert(data);
          getuserDatareceipintlist();
        }
      });
  };

  const handleDeleteRecipienValue = (id) => {
    const payload = {
      json_type: "new user",
      user_type: "delete",
      cust_code: custCode,
      id: id,
      upd_by: userId,
    };
    console.log(payload);
    axios
      .post(
        `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_basicdata`,
        JSON.stringify(payload)
      )
      .then((res) => {
        console.log(res.data);
        const data = res.data;

        if (data == "success") {
          alert(data);
          getuserDatareceipintlist();
          setName("");
          setEmailId("");
          setPhoneNumber("");
        } else {
          alert(data);
          getuserDatareceipintlist();
        }
      });
  };

  const getuserDatareceipintlist = () => {
    const payload = { json_type: "get userdata list", cust_code: custCode };

    axios
      .post(
        `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_basicdata`,
        JSON.stringify(payload)
      )
      .then((res) => {
        console.log(res.data);

        const data = JSON.parse(res.data).map((item) => ({
          id: item.id,
          mname: item.name,
          number: item.phone_no,
          mail: item.mail_id,
        }));

        setReceipientData(data);
      });
  };

  useEffect(() => {
    getuserDatareceipintlist();
  }, []);

  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make, productCode);
  return (
    <>
      <Grid sx={{ padding: 3 }}>
        <Grid sx={{ display: "flex", justifyContent: "center" }}>
          <Typography
            sx={{
              fontFamily: "Times New Roman",
              fontSize: "1.5rem",
              // fontWeight: "bold",
            }}
          >
            Add Recipient
          </Typography>
        </Grid>
        <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
        <Grid sx={{ padding: 3 }}>
          <Grid sx={{ display: "flex", alignItems: "center", mt: "13px" }}>
            <Grid sx={{ width: 300 }}>
              <Typography
                sx={{
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                }}
              >
                Name
              </Typography>
            </Grid>
            <Grid sx={{ width: "100%" }}>
              <TextField
                fullWidth
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
                // variant="standard"
                sx={{ padding: 0 }}
                placeholder="Name"
                inputProps={{
                  style: {
                    fontSize: "1.3rem",
                    fontFamily: "Times New Roman",
                    height: "15px",
                  },
                }}
                autoComplete="off"
              />
            </Grid>
          </Grid>
          <Grid sx={{ display: "flex", alignItems: "center", mt: "13px" }}>
            <Grid sx={{ width: 300 }}>
              <Typography
                sx={{
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                }}
              >
                Phone Number
              </Typography>
            </Grid>
            <Grid sx={{ width: "100%" }}>
              <TextField
                fullWidth
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value);
                }}
                // variant="standard"
                type="number"
                sx={{ padding: 0 }}
                placeholder="Phone Number"
                inputProps={{
                  style: {
                    fontSize: "1.3rem",
                    fontFamily: "Times New Roman",
                    height: "15px",
                  },
                }}
                autoComplete="off"
              />
            </Grid>
          </Grid>
          <Grid sx={{ display: "flex", alignItems: "center", mt: "13px" }}>
            <Grid sx={{ width: 300 }}>
              <Typography
                sx={{
                  fontSize: "1.3rem",
                  fontFamily: "Times New Roman",
                }}
              >
                Email Id
              </Typography>
            </Grid>
            <Grid sx={{ width: "100%" }}>
              <TextField
                fullWidth
                value={emilId}
                onChange={(e) => {
                  setEmailId(e.target.value);
                }}
                // variant="standard"
                sx={{ padding: 0 }}
                placeholder="Email Id"
                inputProps={{
                  style: {
                    fontSize: "1.3rem",
                    fontFamily: "Times New Roman",
                    height: "15px",
                  },
                }}
                autoComplete="off"
              />
            </Grid>
          </Grid>
        </Grid>

        <Grid sx={{ display: "flex", justifyContent: "center", mt: "15px" }}>
          <Button
            variant="contained"
            sx={{
              width: "25rem",
              height: "2.5rem",
              textTransform: "capitalize",
              fontFamily: "Times New Roamn",
              fontSize: "1.3rem",
            }}
            onClick={() => {
              if (verifyUpdate == "update") {
                handleUpdateValue();
              } else {
                handleASubmitRecipienValue();
              }
            }}
          >
            Submit
          </Button>
          <br />
        </Grid>

        <br />
        <Grid sx={{ display: "flex", justifyContent: "center" }}>
          <Typography
            sx={{
              fontFamily: "Times New Roman",
              fontSize: "1.5rem",
              // fontWeight: "bold",
            }}
          >
            Registered Recipients
          </Typography>
        </Grid>
        <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
        <Paper sx={{ padding: 1 }}>
          <TableContainer sx={{ height: "25vh", maxHeight: "25vh" }}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: `${selectedTheme.main}` }}>
                  <TableCell
                    id="headavail"
                    align="center"
                    sx={{
                      color: `${selectedTheme.fontColor}`,
                    }}
                  >
                    Name
                  </TableCell>
                  <TableCell
                    id="headavail"
                    align="center"
                    sx={{
                      color: `${selectedTheme.fontColor}`,
                    }}
                  >
                    Phone Number
                  </TableCell>
                  <TableCell
                    id="headavail"
                    align="center"
                    sx={{
                      color: `${selectedTheme.fontColor}`,
                    }}
                  >
                    Email Id
                  </TableCell>
                  <TableCell
                    id="headavail"
                    align="center"
                    sx={{
                      color: `${selectedTheme.fontColor}`,
                    }}
                  ></TableCell>
                  <TableCell
                    id="headavail"
                    align="center"
                    sx={{
                      color: `${selectedTheme.fontColor}`,
                    }}
                  ></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {recepientData.map((item) => {
                  return (
                    <TableRow>
                      <TableCell id="bodyavail" align="left">
                        {item.mname}
                      </TableCell>
                      <TableCell id="bodyavail" align="center">
                        {item.number}
                      </TableCell>
                      <TableCell id="bodyavail" align="center">
                        {item.mail}
                      </TableCell>
                      <TableCell
                        id="bodyavail"
                        align="center"
                        sx={{ padding: 0 }}
                      >
                        <Button
                          variant="contained"
                          sx={{
                            width: "7rem",
                            height: "2.1rem",
                            textTransform: "capitalize",
                            fontFamily: "Times New Roamn",
                            fontSize: "1.3rem",
                          }}
                          onClick={() => {
                            setName(item.mname);
                            setPhoneNumber(item.number);
                            setEmailId(item.mail);
                            setVerifyUpdate("update");
                            setEditId(item.id);
                          }}
                        >
                          update
                        </Button>
                      </TableCell>
                      <TableCell
                        id="bodyavail"
                        align="center"
                        sx={{ padding: 0 }}
                      >
                        <Button
                          variant="contained"
                          sx={{
                            width: "7rem",
                            height: "2.1rem",
                            textTransform: "capitalize",
                            fontFamily: "Times New Roamn",
                            fontSize: "1.3rem",
                            color: "white",
                            backgroundColor: "#ff3333",
                            "&:hover": {
                              backgroundColor: "#ff3333", // Change to the desired hover color
                            },
                          }}
                          onClick={() => {
                            handleDeleteRecipienValue(item.id);
                          }}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>
    </>
  );
}
