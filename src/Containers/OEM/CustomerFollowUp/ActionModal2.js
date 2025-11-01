import {
  Autocomplete,
  Button,
  Grid,
  Modal,
  Paper,
  Popover,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { Icon } from "@iconify/react";
import axios from "axios";
import { useSVGOverlay } from "react-leaflet/SVGOverlay";

const dropdownlist = [
  {
    bucket: "No Response",
    id: "0",
  },
  {
    bucket: "Customer Delayed",
    id: "1",
  },

  {
    bucket: "Not Interested",
    id: "2",
  },
  {
    bucket: "Interested",
    id: "3",
  },
];

export default function ActionModal2(props) {
  const [mac_type, setMac_type] = useState("");
  const [mac_sl, setmac_sl] = useState("");
  const [inst_date, setinst_date] = useState("");
  const [exp_date, setexp_date] = useState("");
  const [com_date, setcom_date] = useState("");
  const [wty_date, setwty_date] = useState("");
  const [events_date, setevents_date] = useState("");
  const [lat, setlat] = useState("");
  const [lng, setlng] = useState("");
  const [state, setstate] = useState("");
  const [district, setdistrict] = useState("");
  const [region, setregion] = useState("");
  const [modalCustomerData, setModalCustomerData] = useState([]);
  const [placeName, setPlaceName] = useState("");
  const [followup, setSelectFllowUp] = useState(
    props.followup && props.followup
  );
  const [followupId, setSelectFllowUpId] = useState(
    props.followup_id && props.followup_id
  );
  const [expectDate, setExpectDate] = useState("");
  const [nextFollowUpDate, setNextFollwUpDate] = useState(
    props.date && dayjs(props.date)
  );
  const [remarks, setRemarks] = useState(props.remarks && props.remarks);
  const [open1, setOpen1] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const [history, setHistory] = useState([]);
  const [hoverRemarks, setHoverRemarks] = useState("");
  const [hoverComDate, setHoverCompDate] = useState("");

  sessionStorage.setItem("wheretab", props.followup_id);

  const handlePopup = (event) => {
    setAnchorEl(event.currentTarget);
    setOpen1(true);
  };

  const handleClose1 = () => {
    setAnchorEl(null);
    setOpen1(false);
  };

  const getModalData = () => {
    const payload = {
      json_type: "get_model_data",
      prod_code: props.prod_code,
      mac: props.table_name,
      cust_code: props.cust_code,
    };

    axios
      .post(
        "https://customer_api.xcmgindia.com/RestServiceImpl.svc/Machine_expiry",
        JSON.stringify(payload)
      )
      .then((res) => {
        if (JSON.parse(res.data).json_sts == "1") {
          if (JSON.parse(res.data).data.length > 0) {
            const parsedData = JSON.parse(res.data).data[0];
            const mac_type1 = parsedData.mac_type;
            const mac_sl1 = parsedData.mac_sl;
            const inst_date1 = parsedData.inst_date;
            const exp_date1 = parsedData.exp_date;
            const com_date1 = parsedData.com_date;
            const wty_date1 = parsedData.wty_date;
            const events_date1 = parsedData.events_date;
            const lat1 = parsedData.lat;
            const lng1 = parsedData.lng;
            const state1 = parsedData.state;
            const district1 = parsedData.district;
            const region1 = parsedData.region;

            getPlaceFromLatLng(lat1, lng1);

            setMac_type(mac_type1);
            setmac_sl(mac_sl1);
            setinst_date(inst_date1);
            setexp_date(exp_date1);
            setcom_date(com_date1);
            setwty_date(wty_date1);
            setevents_date(events_date1);
            setlat(lat1);
            setlng(lng1);
            setstate(state1);
            setdistrict(district1);
            setregion(region1);
          }

          const cust = JSON.parse(res.data).data1.map((item) => ({
            flag: item.flag,
            name: item.name,
            mob: item.mob,
            mail: item.mail,
            dob: item.dob,
          }));

          setModalCustomerData(cust);
        } else {
          alert(JSON.parse(res.data).error_msg);
        }
      })
      .catch((error) => {
        alert(error);
      });
  };

  const handelSubmit = () => {
    const payload = {
      json_type: "save_action",
      prod_code: props.prod_code,
      mac: props.table_name,
      id: props.parseid ? props.parseid : "",
      action_id:
        followup == "No Response"
          ? "5"
          : followup == "Customer Delayed"
          ? "6"
          : followup == "Not Interested"
          ? "7"
          : followup == "Interested"
          ? "8"
          : "",
      follow_up_date:
        followup == "Customer Delayed" || followup == "Interested"
          ? dayjs(nextFollowUpDate).format("YYYY-MM-DD")
          : "",
      // expected_com_date: dayjs(nextFollowUpDate).format("YYYY-MM-DD"),
      remarks: remarks,
      created_by: sessionStorage.getItem("cust_code"),
      created_by_name: sessionStorage.getItem("custname"),
      type: "2",
    };

    axios
      .post(
        "https://customer_api.xcmgindia.com/RestServiceImpl.svc/Machine_expiry",
        JSON.stringify(payload)
      )
      .then((res) => {
        if (JSON.parse(res.data).json_sts == "1") {
          alert(JSON.parse(res.data).error_msg);
          setSelectFllowUp("");
          setSelectFllowUpId("");
          setExpectDate("");
          setNextFollwUpDate("");
          setRemarks("");
          window.location.reload();
        } else {
          alert(JSON.parse(res.data).error_msg);
        }
      })
      .catch((error) => {
        alert(error);
      });
  };

  const getHistory = () => {
    const payload = {
      json_type: "get_history",
      prod_code: props.prod_code,
      mac: props.table_name,
      type: "2",
    };

    axios
      .post(
        "https://customer_api.xcmgindia.com/RestServiceImpl.svc/Machine_expiry",
        JSON.stringify(payload)
      )
      .then((res) => {
        if (JSON.parse(res.data).json_sts == "1") {
          const data = JSON.parse(res.data).data.map((item) => ({
            follow_up: item.follow_up,
            follow_up_date: item.follow_up_date,
            completed_date: item.completed_date,
            completed_by: item.completed_by,
            remark: item.remarks,
          }));

          setHistory(data);
        }
      })
      .catch((error) => {
        alert(error);
      });
  };

  const getPlaceFromLatLng = async (lat, lng) => {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`;

    try {
      const response = await axios.get(url);
      const placeName = response.data.display_name; // The place name

      console.log(response);
      setPlaceName(placeName); // Set the place name to state
    } catch (error) {
      console.error("Error fetching place data:", error);
      // setError("Error occurred");
    }
  };

  useEffect(() => {
    getModalData();
    getHistory();
  }, []);

  return (
    <div>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={12} md={12} lg={12} xl={7}>
          <Grid sx={{ display: "flex", gap: 2 }}>
            <Grid id="topheadpaper" component={Paper}>
              <Grid sx={{ display: "flex", justifyContent: "center" }}>
                IoT Expiry Date
              </Grid>
              <Grid
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  fontWeight: "bold",
                }}
              >
                {exp_date}
              </Grid>
            </Grid>
            <Grid id="topheadpaper" component={Paper}>
              <Grid sx={{ display: "flex", justifyContent: "center" }}>
                Warrenty Date
              </Grid>
              <Grid
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  fontWeight: "bold",
                }}
              >
                {wty_date}
              </Grid>
            </Grid>
          </Grid>
          <br />
          <Grid sx={{ display: "flex", gap: 2 }}>
            <Grid id="topheadpaper" component={Paper}>
              <Grid sx={{ display: "flex", justifyContent: "center" }}>
                Last Reporting Time
              </Grid>
              <Grid
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  fontWeight: "bold",
                }}
              >
                {events_date}
              </Grid>
            </Grid>
            <Grid id="topheadpaper" component={Paper}>
              <Grid sx={{ display: "flex", justifyContent: "center" }}>
                Last Known Location
              </Grid>
              <Grid
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  fontSize: "17px",
                  fontWeight: "bold",
                }}
              >
                {placeName}
              </Grid>
            </Grid>
          </Grid>
          <br />
          <Grid>
            <Table>
              <TableRow>
                <TableCell id="heade2" align="center">
                  Customer Information
                </TableCell>
              </TableRow>
            </Table>
            <TableContainer sx={{ height: 200 }}>
              <Table stickyHeader aria-label="sticky table">
                <TableHead>
                  <TableRow>
                    <TableCell id="heade3" align="center">
                      Name
                    </TableCell>
                    <TableCell id="heade3" align="center">
                      Mobile
                    </TableCell>
                    <TableCell id="heade3" align="center">
                      Email
                    </TableCell>
                    <TableCell id="heade3" align="center">
                      DOB
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {modalCustomerData.map((item) => {
                    return (
                      <TableRow>
                        <TableCell id="body3" align="center">
                          {item.name}
                        </TableCell>
                        <TableCell id="body3" align="center">
                          {item.mob}
                          <Icon
                            icon="logos:whatsapp-icon"
                            width="1.2em"
                            height="1.2em"
                          />
                        </TableCell>
                        <TableCell id="body3" align="center">
                          {item.mail}
                        </TableCell>
                        <TableCell id="body3" align="center">
                          {item.dob}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
          <br />
          <Grid component={Paper}>
            <Grid>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell
                        id="heade2"
                        align="center"
                        colSpan={4}
                        sx={{ borderBottom: "none" }}
                      >
                        Follow Up
                      </TableCell>
                    </TableRow>
                  </TableHead>
                </Table>
              </TableContainer>
            </Grid>
            <br />
            <Grid sx={{ paddingLeft: 3, paddingRight: 3 }}>
              <Grid sx={{ display: "flex", gap: "2%" }}>
                <Grid>
                  <Grid
                    sx={{
                      fontSize: "1.3rem",
                      fontFamily: "Times New Roman",
                      color: "gray",
                    }}
                  >
                    Follow Up
                  </Grid>
                  <Grid>
                    <Autocomplete
                      disablePortal
                      disableClearable
                      sx={{ width: 300 }}
                      fullWidth
                      id="combo-box-demo-2"
                      options={dropdownlist}
                      getOptionLabel={(option) => option.bucket || followup}
                      value={followup}
                      onChange={(e, value) => {
                        setSelectFllowUp(value.bucket);
                        setSelectFllowUpId(value.id);
                      }}
                      renderInput={(params) => (
                        <TextField
                          placeholder="Select Follow Up"
                          {...params}
                          //variant="standard"
                          InputProps={{
                            ...params.InputProps,
                            disableUnderline: true,
                            // inputProps: { tabIndex: getTabIndex(2, 0) },
                          }}
                          inputProps={{
                            ...params.inputProps,
                            style: {
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                            },
                          }}
                        />
                      )}
                      PaperComponent={({ children }) => (
                        <Paper
                          style={{
                            fontSize: "1.2rem",
                            fontFamily: "Times New Roman",
                          }}
                        >
                          {children}
                        </Paper>
                      )}
                    />
                  </Grid>
                </Grid>
                <Grid>
                  {/* <Grid
                      sx={{
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                        color: "gray",
                      }}
                    >
                      Expect Date
                    </Grid>
                    <Grid>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          format="YYYY-MM-DD"
                          views={["year", "month", "day"]}
                          value={expectDate}
                          // minDate={dayjs("2019-01-01")}
                          // maxDate={dayjs()}
                          onChange={(date) => {
                            setExpectDate(date);
                            // sessionStorage.setItem(
                            //   "year",
                            //   dayjs(date).format("YYYY")
                            // );
                          }}
                          slotProps={{
                            textField: {
                              // variant: "standard",
  
                              sx: {
                                fontSize: "3.2rem",
                                marginRight: 2,
                              },
                              InputProps: {
                                disableUnderline: true,
                                sx: {
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                },
                              },
                            },
                          }}
                        />
                      </LocalizationProvider>
                    </Grid> */}
                </Grid>
                {followup == "Customer Delayed" || followup == "Interested" ? (
                  <Grid>
                    <Grid
                      sx={{
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                        color: "gray",
                      }}
                    >
                      Next Follow Com UpDate
                    </Grid>
                    <Grid>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          format="YYYY-MM-DD"
                          views={["year", "month", "day"]}
                          value={nextFollowUpDate}
                          // minDate={dayjs("2019-01-01")}
                          // maxDate={dayjs()}
                          onChange={(date) => {
                            setNextFollwUpDate(date);
                            // sessionStorage.setItem(
                            //   "year",
                            //   dayjs(date).format("YYYY")
                            // );
                          }}
                          slotProps={{
                            textField: {
                              // variant: "standard",

                              sx: {
                                fontSize: "3.2rem",
                                marginRight: 2,
                              },
                              InputProps: {
                                disableUnderline: true,
                                sx: {
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                },
                              },
                            },
                          }}
                        />
                      </LocalizationProvider>
                    </Grid>
                  </Grid>
                ) : (
                  ""
                )}
              </Grid>
              <br />
              <Grid>
                <Grid
                  sx={{
                    fontSize: "1.3rem",
                    fontFamily: "Times New Roman",
                    color: "gray",
                  }}
                >
                  Remarks
                </Grid>
                <Grid>
                  <TextField
                    fullWidth
                    // variant="standard"
                    multiline
                    placeholder="Enter Remarks"
                    onChange={(e) => {
                      if (e.target.value.length <= 200) {
                        setRemarks(e.target.value);
                      }
                    }}
                    value={remarks}
                    // InputProps={{
                    //   disableUnderline: true,
                    // }}
                    inputProps={{
                      style: {
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                      },
                    }}
                    autoComplete="off"
                  />
                </Grid>
              </Grid>
              <br />
              <Grid sx={{ display: "flex", justifyContent: "center" }}>
                <Button
                  variant="contained"
                  sx={{
                    textTransform: "capitalize",
                    backgroundColor: "#3b5e51",
                    color: "white",
                    fontFamily: "Times New Roman",
                    fontWeight: "bold",
                    fontSize: "1.3rem",

                    // width: 150,
                    height: 35,
                    "&:hover": {
                      backgroundColor: "black",
                    },
                  }}
                  onClick={() => {
                    if (followup == "" || followup == undefined) {
                      alert("Select Follow Up");
                    } else if (
                      (followup == "Customer Delayed" ||
                        followup == "Interested") &&
                      (nextFollowUpDate == "" || nextFollowUpDate == undefined)
                    ) {
                      alert("Choose NextFollw Up Date");
                    } else if (remarks == "" || remarks == undefined) {
                      alert("Write Remarks");
                    } else {
                      handelSubmit();
                    }
                  }}
                >
                  Submit
                </Button>
              </Grid>
              <br />
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} sm={12} md={12} lg={12} xl={5}>
          <Grid>
            <Paper>
              <TableContainer>
                <Table>
                  <TableHead>
                    {/* <TableRow>
                      <TableCell id="heade2" align="center" colSpan={4}>
                        Customer Information
                      </TableCell>
                    </TableRow> */}
                    <TableRow>
                      <TableCell id="heade2" align="center" colSpan={2}>
                        Machine Information
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell id="bodyside">Machine Type</TableCell>
                      <TableCell id="bodyside">{mac_type}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell id="bodyside">Machine Sl.No</TableCell>
                      <TableCell id="bodyside">{mac_sl}</TableCell>
                    </TableRow>
                    {/* <TableRow>
                        <TableCell id="bodyside">Customer Name</TableCell>
                        <TableCell id="bodyside">919979009057</TableCell>
                      </TableRow> */}
                    <TableRow>
                      <TableCell id="bodyside">IoT Installation Date</TableCell>
                      <TableCell id="bodyside">{inst_date}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell id="bodyside">Commissioning Date</TableCell>
                      <TableCell id="bodyside">{com_date}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell id="bodyside">IoT Expiry Date</TableCell>
                      <TableCell id="bodyside">{exp_date}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell id="bodyside">Warranty Date</TableCell>
                      <TableCell id="bodyside">{wty_date}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>
          <br />
          <Grid>
            <Paper>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell id="heade2" align="center" colSpan={3}>
                        History
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell id="heade3">Date</TableCell>
                      <TableCell id="heade3">Follow Up Call</TableCell>
                      <TableCell id="heade3">Follow Up By</TableCell>
                    </TableRow>
                    {history &&
                      history.map((item) => {
                        return (
                          <TableRow>
                            <TableCell
                              id="bodyside"
                              onMouseEnter={(e) => {
                                handlePopup(e);
                                setHoverRemarks(item.remark);
                                setHoverCompDate(item.completed_by);
                              }}
                              // onMouseLeave={handleClose1}
                              sx={{ cursor: "pointer" }}
                            >
                              {item.follow_up_date}
                            </TableCell>
                            <TableCell id="bodyside">
                              {item.follow_up}
                            </TableCell>
                            <TableCell id="bodyside">
                              {item.completed_by}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>
        </Grid>
      </Grid>

      <Popover
        open={open1}
        anchorEl={anchorEl}
        onClose={handleClose1}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      >
        <Paper
          style={{ width: "400px", maxHeight: "500px", overflowY: "auto" }}
        >
          <Grid sx={{ padding: 2 }}>
            <Grid sx={{ fontFamily: "Times New Roman", fontSize: "1.3rem" }}>
              Excepted com Date : {hoverComDate}
            </Grid>
            <Grid sx={{ fontFamily: "Times New Roman", fontSize: "1.3rem" }}>
              Remarks: {hoverRemarks}
            </Grid>
          </Grid>
        </Paper>
      </Popover>
    </div>
  );
}
