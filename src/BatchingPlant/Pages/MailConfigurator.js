import React, { useEffect, useState } from "react";

import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
  MenuItem,
  Modal,
  Paper,
  Radio,
  RadioGroup,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import DeleteSharpIcon from "@mui/icons-material/DeleteSharp";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider, TimePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";

import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { CancelOutlined } from "@mui/icons-material";

import CloseIcon from "@mui/icons-material/Close";

import axios from "axios";
import AddReceipientModel from "./AddReceipientModel";

import { getStyle } from "../../Utilities/DynamicTheme";
import Navbar from "../Shared/NavbarNew";
import { useLocation } from "react-router-dom";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../App/Features/setDefaultAsset";

const chooseTypeArray = [
  { type: "Hour Based" },
  { type: "Shift Based" },
  { type: "Batch Wise Production Qty" },
  { type: "Trip Based To Customer" },
  { type: "Alarms" },
  { type: "Maintanance" },
  { type: "Material Consumption" },
];

const shiftName = [{ type: "shift1" }, { type: "shift2" }, { type: "shift3" }];

const style = {
  position: "absolute",
  top: "40%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 1300,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  borderRadius: 3,
};
const stylecontactDetails = {
  position: "absolute",
  top: "30%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 1300,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  borderRadius: 3,
  padding: 2,
};

const YesNo = {
  position: "absolute",
  top: "30%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 700,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  borderRadius: 3,
  padding: 5,
};

const intervalTime = [
  { time: "Hourse" },
  { time: "1" },
  { time: "2" },
  { time: "3" },
  { time: "4" },
  { time: "5" },
  { time: "6" },
  { time: "7" },
  { time: "8" },
  { time: "9" },
  { time: "10" },
  { time: "11" },
  { time: "12" },
  { time: "13" },
  { time: "14" },
  { time: "15" },
  { time: "16" },
  { time: "17" },
  { time: "18" },
  { time: "19" },
  { time: "20" },
  { time: "21" },
  { time: "22" },
  { time: "23" },
  { time: "24" },
];

const mailType = [{ type: "Allways" }, { type: "Only During Production" }];

export default function MailConfigurator() {
  const [chooseType, setChooseType] = useState("Hour Based");
  const [selectRadio, setSelectRadio] = useState("both");
  const [selectPlantName, setSelectPlantName] = useState(null);
  const [selectPlantType, setSelectPlantType] = useState(null);
  const [selectPlantSino, setSelectPlantSino] = useState(null);
  const [selectReceipient, setSelectReceipient] = useState([]);
  const [selectReceipientJoin, setSelectReceipientJoin] = useState("");
  const [selectEvents, setSelectEvents] = useState("");
  const [material, setMaterial] = useState("");
  const [selectIntervel, setSelectIntervel] = useState("Hourse");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [mailId, setMailId] = useState("");
  const [startTime, setStartTime] = useState("");
  const [selectShift, setSelectShift] = useState("");
  const [customer, setCustomer] = useState("");
  const [selectalarms, setSelectAlarms] = useState("");
  const [endTime, setEndTime] = useState("");
  const [mailCategory, setMailGeotory] = useState("Allways");
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [open, setOpen] = React.useState(false);
  const [openContactDetails, setOpenContactDetails] = React.useState(false);
  const [totalSms, setTotalSms] = useState("");
  const [sendSms, setSendSms] = useState("");
  const [pendSms, setPendSms] = useState("");
  const [totalMail, setTotalMail] = useState("");
  const [sendMail, setSendMail] = useState("");
  const [pendMail, setPendMail] = useState("");
  const [dailySms, setDailySms] = useState("");
  const [dailyMail, setDailyMail] = useState("");
  const [monthlySms, setMonthlySms] = useState("");
  const [monthlyMail, setMonthlyMail] = useState("");
  const [yearlySms, setYearlysms] = useState("");
  const [yearlyMail, setYearlyMail] = useState("");
  const [activeServicedata, setActiveServicedata] = useState([]);
  const [plantNames, setPlantNames] = useState([]);
  const [receipients, setReceients] = useState([]);
  const [addModelReceipientData, setAddReceipientData] = useState([]);
  const [contactName, setContactName] = useState("");
  const [contactPhoneNumber, setContactPhoneNumber] = useState("");
  const [contactMailId, setContactMailId] = useState("");
  const [customerNames, setCustomerNames] = useState([]);
  const [alarmsName, setAlarmsName] = useState([]);
  const [eventsName, setEventsName] = useState([]);
  const [materialNames, setMaterialNames] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [openYesNo, setOpenYesNo] = useState(false);

  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const inputs = useSelector((state) => state.fetchAllPlants.data);
  const plantOne = useSelector((state) => state.defaultAsset.machCode);

  const who = useSelector((state) => state.defaultAsset.who);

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

  const handleOpen = () => {
    setOpen(true);
    userDataAdd();
  };
  const handleClose = () => setOpen(false);

  const handleOpenContactDetails = () => setOpenContactDetails(true);
  const handleCloseContactDetails = () => setOpenContactDetails(false);

  const make = useSelector((state) => state.defaultAsset.make);
  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const selectedTheme = getStyle(make, productCode);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
  const checkedIcon = <CheckBoxIcon fontSize="small" />;

  const handleRadioChangeEdit = (event) => {
    const newValue = event.target.value;
    // If "Both" button is clicked, set the variable to hold an array of values
    if (newValue === "both") {
      setSelectRadio("both");
    } else {
      // For other buttons, set the variable to hold a single value
      setSelectRadio(newValue);
    }
  };

  const handleReceipnt = (value) => {
    setSelectReceipient(value);
    // const formattedData = value.map((item) => item.type);
    // const filteredData = formattedData.filter(Boolean);
    // // Join the non-empty values with a comma
    // const joinedData = filteredData.join(",");
    // // console.log(joinedData);
    // setSelectReceipientJoin(joinedData);
  };

  const handleAdd = () => {
    if (chooseType == "Hour Based") {
      const payload = {
        json_type: "hour based service",
        process: "new",
        cust_code: custCode,
        plant_type: selectPlantType,
        plant_slno: selectPlantSino,
        sms_mail: selectRadio,
        day: "1",
        msg_start: dayjs(startTime).format("hh:mm "),
        msg_end: dayjs(endTime).format("hh:mm "),
        msg_interval: selectIntervel,
        upd_by: userId,
        logic: mailCategory,
        data: selectReceipient,
      };
      console.log(payload);
      console.log(JSON.stringify(payload));

      axios
        .post(
          `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_configuration`,
          JSON.stringify(payload)
        )
        .then((res) => {
          console.log(res.data);

          const data = res.data;

          if (data == "success") {
            alert(data);
            window.location.reload();
          } else {
            alert(data);
          }
        });
    } else if (chooseType == "Shift Based") {
      const payload = {
        json_type: "shift based service",
        process: "new",
        cust_code: custCode,
        plant_type: selectPlantType,
        plant_slno: selectPlantSino,
        sms_mail: selectRadio,
        msg_start: dayjs(startTime).format("hh:mm "),
        msg_end: dayjs(endTime).format("hh:mm "),
        upd_by: userId,
        data: selectReceipient,
      };
      console.log(payload);
      console.log(JSON.stringify(payload));

      axios
        .post(
          `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_configuration`,
          JSON.stringify(payload)
        )
        .then((res) => {
          console.log(res.data);

          const data = res.data;

          if (data == "success") {
            alert(data);
            window.location.reload();
          } else {
            alert(data);
          }
        });
    } else if (chooseType == "Batch Wise Production Qty") {
      const payload = {
        json_type: "batch based service",
        process: "new",
        cust_code: custCode,
        plant_type: selectPlantType,
        plant_slno: selectPlantSino,
        sms_mail: selectRadio,
        upd_by: userId,
        data: selectReceipient,
      };
      console.log(payload);
      console.log(JSON.stringify(payload));

      axios
        .post(
          `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_configuration`,
          JSON.stringify(payload)
        )
        .then((res) => {
          console.log(res.data);

          const data = res.data;

          if (data == "success") {
            alert(data);
            window.location.reload();
          } else {
            alert(data);
          }
        });
    } else if (chooseType == "Trip Based To Customer") {
      const payload = {
        json_type: "trip based service to customer",
        process: "new",
        cust_code: custCode,
        plant_type: selectPlantType,
        plant_slno: selectPlantSino,
        refer_id: custCode,
        sms_mail: selectRadio,
        upd_by: userId,
        data: selectReceipient,
      };
      console.log(payload);
      console.log(JSON.stringify(payload));

      axios
        .post(
          `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_configuration`,
          JSON.stringify(payload)
        )
        .then((res) => {
          console.log(res.data);

          const data = res.data;

          if (data == "success") {
            alert(data);
            window.location.reload();
          } else {
            alert(data);
          }
        });
    } else if (chooseType == "Alarms") {
      const payload = {
        json_type: "alarm based service",
        process: "new",
        cust_code: custCode,
        plant_type: selectPlantType,
        plant_slno: selectPlantSino,
        refer_id: custCode,
        alarm_desc: selectalarms,
        sms_mail: selectRadio,
        upd_by: userId,
        data: selectReceipient,
      };
      console.log(payload);
      console.log(JSON.stringify(payload));

      axios
        .post(
          `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_configuration`,
          JSON.stringify(payload)
        )
        .then((res) => {
          console.log(res.data);

          const data = res.data;

          if (data == "success") {
            alert(data);
            window.location.reload();
          } else {
            alert(data);
          }
        });
    } else if (chooseType == "Maintanance") {
      const payload = {
        json_type: "hour based service",
        process: "new",
        cust_code: custCode,
        plant_type: selectPlantType,
        plant_slno: selectPlantSino,
        sms_mail: selectRadio,
        day: "1",
        msg_start: dayjs(startTime).format("hh:mm "),
        msg_end: dayjs(endTime).format("hh:mm "),
        msg_interval: selectIntervel,
        upd_by: userId,
        logic: mailCategory,
        data: selectReceipient,
      };
      console.log(payload);
      console.log(JSON.stringify(payload));
      // Not work in Api

      // axios
      //   .post(
      //     `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_configuration`,
      //     JSON.stringify(payload)
      //   )
      //   .then((res) => {
      //     console.log(res.data);

      //     const data = res.data;

      //     if (data == "success") {
      //       alert(data);
      //       window.location.reload();
      //     } else {
      //       alert(data);
      //     }
      //   });
    } else if (chooseType == "Material Consumption") {
      const payload = {
        json_type: "material based service",
        process: "new",
        cust_code: custCode,
        plant_type: selectPlantType,
        plant_slno: selectPlantSino,
        refer_id: custCode,
        msg_start: dayjs(startTime).format("hh:mm "),
        msg_end: dayjs(endTime).format("hh:mm "),
        sms_mail: selectRadio,
        upd_by: userId,
        data: selectReceipient,
      };
      console.log(payload);
      console.log(JSON.stringify(payload));

      axios
        .post(
          `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_configuration`,
          JSON.stringify(payload)
        )
        .then((res) => {
          console.log(res.data);

          const data = res.data;

          if (data == "success") {
            alert(data);
            window.location.reload();
          } else {
            alert(data);
          }
        });
    }
  };

  const handelgetUserNameDetail = (values, length) => {
    // Assuming you only need the first element
    var i = length - 1;

    const payload = {
      json_type: "get user name detail",
      cust_code: custCode,
      id: values[i].id,
      // id: "84",
      name: values[i].name,
    };

    axios
      .post(
        `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_basicdata`,
        JSON.stringify(payload)
      )
      .then((res) => {
        console.log(res.data);

        const ph = JSON.parse(res.data)[0]
          ? JSON.parse(res.data)[0].phone_no
          : "";
        const mail = JSON.parse(res.data)[0]
          ? JSON.parse(res.data)[0].mail_id
          : "";

        // Assuming setPhoneNumber and setMailId are useState setters

        setPhoneNumber(
          (prevPhoneNumber) =>
            prevPhoneNumber + (prevPhoneNumber ? ", " : "") + ph
        );
        setMailId((prevMailId) => prevMailId + (prevMailId ? ", " : "") + mail);
      });
  };

  const handleDelete = (id) => {
    const payload = {
      json_type: "delete the service",
      cust_code: custCode,
      upd_by: userId,
      data: [{ id: id }],
    };

    axios
      .post(
        `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_configuration`,
        JSON.stringify(payload)
      )
      .then((res) => {
        console.log(res.data);

        const data = res.data;

        if (data == "success") {
          alert(data);
          ConsumptionPrediction();
        } else {
          alert(data);
          ConsumptionPrediction();
        }
      });
  };

  // MASTER DATA START

  const ConsumptionPrediction = () => {
    const payload = {
      json_type: "get configured service",
      cust_code: custCode,
    };

    axios
      .post(
        `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_configuration`,
        JSON.stringify(payload)
      )
      .then((res) => {
        console.log(res.data);

        const dailySms = JSON.parse(res.data).mail[0].s_day;
        const monsms = JSON.parse(res.data).mail[0].s_month;
        const yearsms = JSON.parse(res.data).mail[0].s_year;
        const dailymail = JSON.parse(res.data).mail[0].m_day;
        const monnmail = JSON.parse(res.data).mail[0].m_month;
        const yearmail = JSON.parse(res.data).mail[0].m_year;

        const data = JSON.parse(res.data).data.map((item) => ({
          temp: item.temp,
          id: item.id,
          cust_code: item.cust_code,
          plant_Type: item.plant_type,
          plantSino: item.plant_slno,
          sms_mail: item.sms_mail,
          msg_start: item.msg_start,
          msg_inter: item.msg_interval,
          msg_end: item.msg_end,
          ph: item.ph,
          mail: item.mail,
          name: item.name,
          name_id: item.name_id,
        }));

        // const plantName = JSON.parse(res.data).data.map((item) => ({
        //   plant_Type: item.plant_type,
        //   plantSino: item.plant_slno,
        // }));

        // setPlantNames(plantName);

        setActiveServicedata(data);

        setDailySms(dailySms);
        setMonthlySms(monsms);
        setYearlysms(yearsms);
        setDailyMail(dailymail);
        setMonthlyMail(monnmail);
        setYearlyMail(yearmail);
      });
  };
  const userDataAdd = () => {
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

        setAddReceipientData(data);
      });
  };

  const userNamelist = () => {
    const payload = { json_type: "get user name list", cust_code: custCode };

    axios
      .post(
        `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_basicdata`,
        JSON.stringify(payload)
      )
      .then((res) => {
        console.log(res.data);

        const receipentName = JSON.parse(res.data).map((item) => ({
          name: item.name,
          id: item.id,
        }));
        setReceients(receipentName);
      });
  };

  const avilableBalance = () => {
    const payload = { json_type: "get msg count", cust_code: custCode };

    axios
      .post(
        `https://iot-api.schwingcloud.com/SAP_api.svc/SMS_and_Mail_basicdata`,
        JSON.stringify(payload)
      )
      .then((res) => {
        const totalsms = JSON.parse(res.data)[0].sms;
        const smssend = JSON.parse(res.data)[0].sms_sent;
        const smspend = JSON.parse(res.data)[0].sms_pending;
        const mail = JSON.parse(res.data)[0].mail;
        const mailsend = JSON.parse(res.data)[0].mail_sent;
        const mailpend = JSON.parse(res.data)[0].mail_pending;

        setTotalSms(totalsms);
        setSendSms(smssend);
        setPendSms(smspend);
        setTotalMail(mail);
        setSendMail(mailsend);
        setPendMail(mailpend);
      });
  };
  // MASTER DATA END

  useEffect(() => {
    userNamelist();
    avilableBalance();
    ConsumptionPrediction();
  }, []);

  const filtereddataactiveservice = activeServicedata.filter((item) => {
    const rowValues = Object.values(item).join(" ").toLowerCase();
    return rowValues.includes(searchData.toLowerCase());
  });

  useEffect(() => {
    const payload = {
      json_type: "plant name",
      c_code: custCode,
    };
    console.log(payload);

    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_masters",
        payload,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        const JsonData = JSON.parse(response.data);
        console.log(JsonData);
        const plantName = JsonData.data.map((item) => ({
          plant_Type: item.mac_type,
          plantSino: item.mac_sl,
        }));

        setPlantNames(plantName);
      });
  }, []);

  return (
    <>
      <Navbar item={item} whoNav={who} />

      <Grid sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
        <Typography
          sx={{
            fontFamily: "Times New Roman",
            fontSize: "1.5rem",
            fontWeight: "bold",
          }}
        >
          Mail/Sms Application
        </Typography>
      </Grid>
      <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
      <Grid container>
        <Grid item xs={12} sm={12} md={12} lg={4} xl={4}>
          <Grid sx={{ padding: 1 }}>
            <Grid component={Paper} sx={{ padding: 1 }} elevation={5}>
              <Grid sx={{ display: "flex", justifyContent: "center" }}>
                <Typography
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.5rem",
                    // fontWeight: "bold",
                  }}
                >
                  Available Balance
                </Typography>
              </Grid>
              <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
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
                      ></TableCell>
                      <TableCell
                        id="headavail"
                        align="center"
                        sx={{
                          color: `${selectedTheme.fontColor}`,
                        }}
                      >
                        SMS
                      </TableCell>
                      <TableCell
                        id="headavail"
                        align="center"
                        sx={{
                          color: `${selectedTheme.fontColor}`,
                        }}
                      >
                        Mail
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell id="bodyavail" align="left">
                        Total(SMS/Mail)
                      </TableCell>
                      <TableCell id="bodyavail" align="center">
                        {totalSms}
                      </TableCell>
                      <TableCell id="bodyavail" align="center">
                        {totalMail}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell id="bodyavail" align="left">
                        Consumed(SMS/Mail)
                      </TableCell>
                      <TableCell id="bodyavail" align="center">
                        {sendSms}
                      </TableCell>
                      <TableCell id="bodyavail" align="center">
                        {sendMail}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell id="bodyavail" align="left">
                        Remaining(SMS/Mail)
                      </TableCell>
                      <TableCell id="bodyavail" align="center">
                        {pendSms}
                      </TableCell>
                      <TableCell id="bodyavail" align="center">
                        {pendMail}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} sm={12} md={12} lg={8} xl={8}>
          <Grid sx={{ padding: 1 }}>
            <Grid component={Paper} sx={{ padding: 1 }} elevation={5}>
              {" "}
              <Grid sx={{ display: "flex", justifyContent: "center" }}>
                <Typography
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.5rem",
                    // fontWeight: "bold",
                  }}
                >
                  Consumption Prediction
                </Typography>
              </Grid>
              <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
              <TableContainer sx={{ height: "25vh", maxHeight: "25vh" }}>
                <Table>
                  <TableRow sx={{ backgroundColor: `${selectedTheme.main}` }}>
                    <TableCell
                      id="headavail"
                      align="center"
                      colSpan={2}
                      sx={{
                        color: `${selectedTheme.fontColor}`,
                      }}
                    >
                      Daily
                    </TableCell>
                    <TableCell
                      id="headavail"
                      align="center"
                      colSpan={2}
                      sx={{
                        color: `${selectedTheme.fontColor}`,
                      }}
                    >
                      Monthly
                    </TableCell>
                    <TableCell
                      id="headavail"
                      align="center"
                      colSpan={2}
                      sx={{
                        color: `${selectedTheme.fontColor}`,
                      }}
                    >
                      Yearly
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell id="headavailBottom" align="center">
                      SMS
                    </TableCell>
                    <TableCell id="headavailBottom" align="center">
                      Mail
                    </TableCell>
                    <TableCell id="headavailBottom" align="center">
                      SMS
                    </TableCell>
                    <TableCell id="headavailBottom" align="center">
                      Mail
                    </TableCell>
                    <TableCell id="headavailBottom" align="center">
                      SMS
                    </TableCell>
                    <TableCell id="headavailBottom" align="center">
                      Mail
                    </TableCell>
                  </TableRow>
                  <TableBody>
                    <TableRow>
                      <TableCell id="bodyavail" align="center">
                        {dailySms}
                      </TableCell>
                      <TableCell id="bodyavail" align="center">
                        {dailyMail}
                      </TableCell>
                      <TableCell id="bodyavail" align="center">
                        {monthlySms}
                      </TableCell>
                      <TableCell id="bodyavail" align="center">
                        {monthlyMail}
                      </TableCell>
                      <TableCell id="bodyavail" align="center">
                        {yearlySms}
                      </TableCell>
                      <TableCell id="bodyavail" align="center">
                        {yearlyMail}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <Grid container sx={{ marginBottom: 5 }}>
        <Grid item xs={12} sm={12} md={12} lg={4} xl={4}>
          <Grid sx={{ padding: 1 }}>
            <Grid component={Paper} sx={{ padding: 1 }} elevation={5}>
              <Grid
                sx={{ display: "flex", justifyContent: "center", padding: 0 }}
              >
                <Typography
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.5rem",
                    // fontWeight: "bold",
                    padding: 0,
                  }}
                >
                  {chooseType} Service
                </Typography>
              </Grid>
              <hr style={{ border: `1px solid ${selectedTheme.main}` }} />

              <Grid sx={{ display: "flex", justifyContent: "space-between" }}>
                {" "}
                <Grid>
                  <FormControl>
                    <RadioGroup
                      row
                      aria-labelledby="demo-row-radio-buttons-group-label"
                      name="row-radio-buttons-group"
                      value={selectRadio}
                      onChange={handleRadioChangeEdit} // Handle radio button changes
                    >
                      <FormControlLabel
                        value="sms"
                        control={<Radio />}
                        label={
                          <Typography
                            variant="h6"
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                            }}
                          >
                            SMS
                          </Typography>
                        }
                      />
                      <FormControlLabel
                        value="mail"
                        control={<Radio />}
                        label={
                          <Typography
                            variant="h6"
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                            }}
                          >
                            Mail
                          </Typography>
                        }
                      />
                      <FormControlLabel
                        value="both"
                        control={
                          <Radio
                          // checked={
                          //   selectRadio &&
                          //   selectRadio.includes("sms") &&
                          //   selectRadio.includes("mail")
                          // }
                          />
                        }
                        label={
                          <Typography
                            variant="h6"
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                            }}
                          >
                            Both
                          </Typography>
                        }
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid>{" "}
                <Grid>
                  <Autocomplete
                    sx={{ width: 300 }}
                    fullWidth
                    disablePortal
                    disableClearable
                    id="combo-box-demo-2"
                    options={chooseTypeArray}
                    getOptionLabel={(option) => option.type || chooseType}
                    value={chooseType}
                    onChange={(e, value) => {
                      setChooseType(value.type);
                    }}
                    renderInput={(params) => (
                      <TextField
                        placeholder="Based Type"
                        {...params}
                        variant="standard"
                        InputProps={{
                          ...params.InputProps,
                          //disableUnderline: true,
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
                      <Paper>
                        <Typography
                          style={{
                            fontSize: "1.2rem",
                            fontFamily: "Times New Roman",
                            fontWeight: "bold",
                          }}
                        >
                          {" "}
                          {children}
                        </Typography>
                      </Paper>
                    )}
                  />
                </Grid>{" "}
              </Grid>

              <Grid sx={{ padding: "30px" }}>
                <Grid sx={{ display: "flex", alignItems: "center" }}>
                  <Grid sx={{ width: 300 }}>
                    <Typography
                      sx={{
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                      }}
                    >
                      Plant Name
                    </Typography>
                  </Grid>
                  <Grid sx={{ width: "100%" }}>
                    <Autocomplete
                      fullWidth
                      disablePortal
                      disableClearable
                      id="combo-box-demo-2"
                      options={plantNames}
                      getOptionLabel={(option) =>
                        option.plant_Type + "-" + option.plantSino ||
                        selectPlantName
                      }
                      value={selectPlantName}
                      onChange={(e, value) => {
                        setSelectPlantName(value);
                        setSelectPlantType(value.plant_Type);
                        setSelectPlantSino(value.plantSino);
                      }}
                      renderInput={(params) => (
                        <TextField
                          placeholder="Plant Name"
                          {...params}
                          //variant="standard"
                          InputProps={{
                            ...params.InputProps,
                            //disableUnderline: true,
                            // inputProps: { tabIndex: getTabIndex(2, 0) },
                          }}
                          inputProps={{
                            ...params.inputProps,
                            style: {
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              padding: 0,
                            },
                          }}
                        />
                      )}
                      PaperComponent={({ children }) => (
                        <Paper>
                          <Typography
                            style={{
                              fontSize: "1.2rem",
                              fontFamily: "Times New Roman",
                              fontWeight: "bold",
                            }}
                          >
                            {" "}
                            {children}
                          </Typography>
                        </Paper>
                      )}
                    />
                  </Grid>
                </Grid>
                {chooseType == "Shift Based" ||
                chooseType == "Material Consumption" ? (
                  <Grid
                    sx={{ display: "flex", alignItems: "center", mt: "13px" }}
                  >
                    <Grid sx={{ width: 300 }}>
                      <Typography
                        sx={{
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                        }}
                      >
                        shift
                      </Typography>
                    </Grid>
                    <Grid sx={{ width: "100%" }}>
                      <Autocomplete
                        fullWidth
                        disablePortal
                        disableClearable
                        id="combo-box-demo-2"
                        options={shiftName}
                        getOptionLabel={(option) => option.type || selectShift}
                        value={selectShift}
                        onChange={(e, value) => {
                          setSelectShift(value.type);
                        }}
                        renderInput={(params) => (
                          <TextField
                            placeholder="Shift"
                            {...params}
                            //variant="standard"
                            InputProps={{
                              ...params.InputProps,
                              //disableUnderline: true,
                              // inputProps: { tabIndex: getTabIndex(2, 0) },
                            }}
                            inputProps={{
                              ...params.inputProps,
                              style: {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                padding: 0,
                              },
                            }}
                          />
                        )}
                        PaperComponent={({ children }) => (
                          <Paper>
                            <Typography
                              style={{
                                fontSize: "1.2rem",
                                fontFamily: "Times New Roman",
                                fontWeight: "bold",
                              }}
                            >
                              {" "}
                              {children}
                            </Typography>
                          </Paper>
                        )}
                      />
                    </Grid>
                  </Grid>
                ) : (
                  ""
                )}

                {chooseType == "Material Consumption" ? (
                  <Grid
                    sx={{ display: "flex", alignItems: "center", mt: "13px" }}
                  >
                    <Grid sx={{ width: 300 }}>
                      <Typography
                        sx={{
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                        }}
                      >
                        Material
                      </Typography>
                    </Grid>
                    <Grid sx={{ width: "100%" }}>
                      <Autocomplete
                        fullWidth
                        disablePortal
                        disableClearable
                        id="combo-box-demo-2"
                        options={materialNames}
                        getOptionLabel={(option) => option.type || material}
                        value={material}
                        onChange={(e, value) => {
                          setMaterial(value.type);
                        }}
                        renderInput={(params) => (
                          <TextField
                            placeholder="Material"
                            {...params}
                            //variant="standard"
                            InputProps={{
                              ...params.InputProps,
                              //disableUnderline: true,
                              // inputProps: { tabIndex: getTabIndex(2, 0) },
                            }}
                            inputProps={{
                              ...params.inputProps,
                              style: {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                padding: 0,
                              },
                            }}
                          />
                        )}
                        PaperComponent={({ children }) => (
                          <Paper>
                            <Typography
                              style={{
                                fontSize: "1.2rem",
                                fontFamily: "Times New Roman",
                                fontWeight: "bold",
                              }}
                            >
                              {" "}
                              {children}
                            </Typography>
                          </Paper>
                        )}
                      />
                    </Grid>
                  </Grid>
                ) : (
                  ""
                )}

                {chooseType == "Maintanance" ? (
                  <Grid
                    sx={{ display: "flex", alignItems: "center", mt: "13px" }}
                  >
                    <Grid sx={{ width: 300 }}>
                      <Typography
                        sx={{
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                        }}
                      >
                        Events
                      </Typography>
                    </Grid>
                    <Grid sx={{ width: "100%" }}>
                      <Autocomplete
                        fullWidth
                        disablePortal
                        disableClearable
                        id="combo-box-demo-2"
                        options={eventsName}
                        getOptionLabel={(option) => option.type || selectEvents}
                        value={selectEvents}
                        onChange={(e, value) => {
                          setSelectEvents(value.type);
                        }}
                        renderInput={(params) => (
                          <TextField
                            placeholder="Eventes"
                            {...params}
                            //variant="standard"
                            InputProps={{
                              ...params.InputProps,
                              //disableUnderline: true,
                              // inputProps: { tabIndex: getTabIndex(2, 0) },
                            }}
                            inputProps={{
                              ...params.inputProps,
                              style: {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                padding: 0,
                              },
                            }}
                          />
                        )}
                        PaperComponent={({ children }) => (
                          <Paper>
                            <Typography
                              style={{
                                fontSize: "1.2rem",
                                fontFamily: "Times New Roman",
                                fontWeight: "bold",
                              }}
                            >
                              {" "}
                              {children}
                            </Typography>
                          </Paper>
                        )}
                      />
                    </Grid>
                  </Grid>
                ) : (
                  ""
                )}

                {chooseType == "Alarms" ? (
                  <Grid
                    sx={{ display: "flex", alignItems: "center", mt: "13px" }}
                  >
                    <Grid sx={{ width: 300 }}>
                      <Typography
                        sx={{
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                        }}
                      >
                        Alarms
                      </Typography>
                    </Grid>
                    <Grid sx={{ width: "100%" }}>
                      <Autocomplete
                        fullWidth
                        disablePortal
                        disableClearable
                        id="combo-box-demo-2"
                        options={alarmsName}
                        getOptionLabel={(option) => option.type || selectalarms}
                        value={selectalarms}
                        onChange={(e, value) => {
                          setSelectAlarms(value.type);
                        }}
                        renderInput={(params) => (
                          <TextField
                            placeholder="Alarms"
                            {...params}
                            //variant="standard"
                            InputProps={{
                              ...params.InputProps,
                              //disableUnderline: true,
                              // inputProps: { tabIndex: getTabIndex(2, 0) },
                            }}
                            inputProps={{
                              ...params.inputProps,
                              style: {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                padding: 0,
                              },
                            }}
                          />
                        )}
                        PaperComponent={({ children }) => (
                          <Paper>
                            <Typography
                              style={{
                                fontSize: "1.2rem",
                                fontFamily: "Times New Roman",
                                fontWeight: "bold",
                              }}
                            >
                              {" "}
                              {children}
                            </Typography>
                          </Paper>
                        )}
                      />
                    </Grid>
                  </Grid>
                ) : (
                  ""
                )}

                {chooseType == "Trip Based To Customer" ? (
                  <Grid
                    sx={{ display: "flex", alignItems: "center", mt: "13px" }}
                  >
                    <Grid sx={{ width: 300 }}>
                      <Typography
                        sx={{
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                        }}
                      >
                        Customer
                      </Typography>
                    </Grid>
                    <Grid sx={{ width: "100%" }}>
                      <Autocomplete
                        fullWidth
                        disablePortal
                        disableClearable
                        id="combo-box-demo-2"
                        options={customerNames}
                        getOptionLabel={(option) => option.type || customer}
                        value={customer}
                        onChange={(e, value) => {
                          setCustomer(value.type);
                        }}
                        renderInput={(params) => (
                          <TextField
                            placeholder="Plant Name"
                            {...params}
                            //variant="standard"
                            InputProps={{
                              ...params.InputProps,
                              //disableUnderline: true,
                              // inputProps: { tabIndex: getTabIndex(2, 0) },
                            }}
                            inputProps={{
                              ...params.inputProps,
                              style: {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                padding: 0,
                              },
                            }}
                          />
                        )}
                        PaperComponent={({ children }) => (
                          <Paper>
                            <Typography
                              style={{
                                fontSize: "1.2rem",
                                fontFamily: "Times New Roman",
                                fontWeight: "bold",
                              }}
                            >
                              {" "}
                              {children}
                            </Typography>
                          </Paper>
                        )}
                      />
                    </Grid>
                  </Grid>
                ) : (
                  ""
                )}

                <Grid
                  sx={{ display: "flex", alignItems: "center", mt: "13px" }}
                >
                  <Grid sx={{ width: 300 }}>
                    <Typography
                      sx={{
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                      }}
                    >
                      Receipient
                    </Typography>
                  </Grid>
                  <Grid
                    sx={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <Autocomplete
                      fullWidth
                      multiple
                      id="checkboxes-tags-demo"
                      options={receipients}
                      disableCloseOnSelect
                      getOptionLabel={(option) => option.name}
                      value={selectReceipient}
                      onChange={(e, value) => {
                        handleReceipnt(value);
                        console.log(value);
                        if (value && value.length > 0) {
                          handelgetUserNameDetail(value, value.length);
                        }
                      }}
                      renderOption={(props, option, { selected }) => (
                        <li {...props}>
                          <Checkbox
                            icon={icon}
                            checkedIcon={checkedIcon}
                            style={{ fontWeight: "bold" }}
                            checked={selected}
                          />
                          {option.name}
                        </li>
                      )}
                      renderInput={(params) => (
                        <TextField
                          // variant="standard"
                          placeholder="Receipient"
                          {...params}
                          InputProps={{
                            ...params.InputProps,
                            // disableUnderline: true,
                          }}
                          inputProps={{
                            ...params.inputProps,
                            style: {
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                              padding: 0,
                            },
                          }}
                        />
                      )}
                      PaperComponent={({ children }) => (
                        <Paper>
                          <Typography
                            style={{
                              fontSize: "1.2rem",
                              fontFamily: "Times New Roman",
                              fontWeight: "bold",
                            }}
                          >
                            {" "}
                            {children}
                          </Typography>
                        </Paper>
                      )}
                    />
                    <PersonAddIcon
                      style={{ fontSize: "2rem", cursor: "pointer" }}
                      onClick={() => {
                        handleOpen();
                      }}
                    />
                  </Grid>
                </Grid>

                {selectRadio == "mail" || selectRadio == "both" ? (
                  <Grid
                    sx={{ display: "flex", alignItems: "center", mt: "13px" }}
                  >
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
                        // variant="standard"
                        value={mailId}
                        onChange={(e) => {
                          setMailId(e.target.value);
                        }}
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
                ) : (
                  ""
                )}
                {selectRadio == "sms" || selectRadio == "both" ? (
                  <Grid
                    sx={{ display: "flex", alignItems: "center", mt: "13px" }}
                  >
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
                ) : (
                  ""
                )}

                {chooseType == "Shift Based" ||
                chooseType == "Batch Wise Production Qty" ||
                chooseType == "Trip Based To Customer" ||
                chooseType == "Alarms" ||
                chooseType == "Maintanance" ||
                chooseType == "Material Consumption" ? (
                  ""
                ) : (
                  <Grid
                    sx={{ display: "flex", alignItems: "center", mt: "13px" }}
                  >
                    <Grid sx={{ width: 300 }}>
                      <Typography
                        sx={{
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                        }}
                      >
                        Time Interval
                      </Typography>
                    </Grid>
                    <Grid sx={{ width: "100%" }}>
                      <Autocomplete
                        fullWidth
                        disablePortal
                        disableClearable
                        id="combo-box-demo-2"
                        options={intervalTime}
                        getOptionLabel={(option) =>
                          option.time || selectIntervel
                        }
                        value={selectIntervel}
                        onChange={(e, value) => {
                          setSelectIntervel(value.time);
                        }}
                        renderInput={(params) => (
                          <TextField
                            placeholder="Time Interval"
                            {...params}
                            // variant="standard"
                            InputProps={{
                              ...params.InputProps,
                              //disableUnderline: true,
                              // inputProps: { tabIndex: getTabIndex(2, 0) },
                            }}
                            inputProps={{
                              ...params.inputProps,
                              style: {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                padding: 0,
                              },
                            }}
                          />
                        )}
                        PaperComponent={({ children }) => (
                          <Paper>
                            <Typography
                              style={{
                                fontSize: "1.2rem",
                                fontFamily: "Times New Roman",
                                fontWeight: "bold",
                              }}
                            >
                              {" "}
                              {children}
                            </Typography>
                          </Paper>
                        )}
                      />
                    </Grid>
                  </Grid>
                )}

                {chooseType == "Batch Wise Production Qty" ||
                chooseType == "Trip Based To Customer" ||
                chooseType == "Alarms" ||
                chooseType == "Maintanance" ? (
                  ""
                ) : (
                  <Grid
                    sx={{ display: "flex", alignItems: "center", mt: "5px" }}
                  >
                    <Grid sx={{ width: 300 }}>
                      <Typography
                        sx={{
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                        }}
                      >
                        Start Time
                      </Typography>
                    </Grid>
                    <Grid sx={{ width: "100%", overflow: "hidden" }}>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer
                          components={["TimePicker"]}
                          sx={{ overflow: "hidden" }}
                        >
                          <TimePicker
                            value={dayjs(startTime)}
                            onChange={(time) => {
                              console.log(dayjs(time).format("hh:mm A"));
                              setStartTime(time);
                            }}
                            slotProps={{
                              textField: {
                                // variant: "standard",

                                sx: {
                                  width: "100%",

                                  fontSize: "3.2rem",
                                },
                                InputProps: {
                                  // disableUnderline: true,

                                  sx: {
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                    height: "50px",
                                  },
                                },
                              },
                            }}
                          />
                        </DemoContainer>
                      </LocalizationProvider>
                    </Grid>
                  </Grid>
                )}

                {chooseType == "Batch Wise Production Qty" ||
                chooseType == "Trip Based To Customer" ||
                chooseType == "Alarms" ||
                chooseType == "Maintanance" ? (
                  ""
                ) : (
                  <Grid
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mt: "5px",
                      padding: 0,
                    }}
                  >
                    <Grid sx={{ width: 300 }}>
                      <Typography
                        sx={{
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                        }}
                      >
                        End Time
                      </Typography>
                    </Grid>
                    <Grid sx={{ width: "100%" }}>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer
                          components={["TimePicker"]}
                          sx={{ overflow: "hidden" }}
                        >
                          <TimePicker
                            value={dayjs(endTime)}
                            onChange={(time) => {
                              console.log(dayjs(time).format("hh:mm A"));
                              setEndTime(time);
                            }}
                            slotProps={{
                              textField: {
                                //variant: "standard",

                                sx: {
                                  width: "100%",
                                  fontSize: "3.2rem",
                                },
                                InputProps: {
                                  // disableUnderline: true,

                                  sx: {
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                    height: "50px",
                                  },
                                },
                              },
                            }}
                          />
                        </DemoContainer>
                      </LocalizationProvider>
                    </Grid>
                  </Grid>
                )}

                {chooseType == "Shift Based" ||
                chooseType == "Batch Wise Production Qty" ||
                chooseType == "Trip Based To Customer" ||
                chooseType == "Alarms" ||
                chooseType == "Maintanance" ||
                chooseType == "Material Consumption" ? (
                  ""
                ) : (
                  <Grid
                    sx={{ display: "flex", alignItems: "center", mt: "13px" }}
                  >
                    <Grid sx={{ width: 300 }}>
                      <Typography
                        sx={{
                          fontSize: "1.3rem",
                          fontFamily: "Times New Roman",
                        }}
                      >
                        Mail Category
                      </Typography>
                    </Grid>
                    <Grid sx={{ width: "100%" }}>
                      <Autocomplete
                        fullWidth
                        disablePortal
                        disableClearable
                        id="combo-box-demo-2"
                        options={mailType}
                        getOptionLabel={(option) => option.type || mailCategory}
                        value={mailCategory}
                        onChange={(e, value) => {
                          setMailGeotory(value.type);
                        }}
                        renderInput={(params) => (
                          <TextField
                            placeholder="Mail Category"
                            {...params}
                            // variant="standard"
                            InputProps={{
                              ...params.InputProps,
                              //disableUnderline: true,
                              // inputProps: { tabIndex: getTabIndex(2, 0) },
                            }}
                            inputProps={{
                              ...params.inputProps,
                              style: {
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                padding: 0,
                              },
                            }}
                          />
                        )}
                        PaperComponent={({ children }) => (
                          <Paper>
                            <Typography
                              style={{
                                fontSize: "1.2rem",
                                fontFamily: "Times New Roman",
                                fontWeight: "bold",
                              }}
                            >
                              {" "}
                              {children}
                            </Typography>
                          </Paper>
                        )}
                      />
                    </Grid>
                  </Grid>
                )}

                <Grid
                  sx={{ display: "flex", justifyContent: "center", mt: "50px" }}
                >
                  <Button
                    disabled={
                      chooseType === "Hour Based"
                        ? selectPlantName === null ||
                          selectReceipient.length <= 0 ||
                          mailId === "" ||
                          phoneNumber === "" ||
                          selectIntervel === "" ||
                          startTime === "" ||
                          endTime === "" ||
                          mailCategory === ""
                        : chooseType === "Shift Based"
                        ? selectPlantName === null ||
                          selectReceipient.length <= 0 ||
                          startTime === "" ||
                          endTime === ""
                        : chooseType === "Batch Wise Production Qty"
                        ? selectPlantName === null ||
                          selectReceipient.length <= 0 ||
                          mailId === "" ||
                          phoneNumber === ""
                        : chooseType === "Trip Based To Customer"
                        ? selectPlantName === null ||
                          selectReceipient.length <= 0 ||
                          mailId === "" ||
                          phoneNumber === ""
                        : chooseType === "Alarms"
                        ? selectPlantName === null ||
                          selectReceipient.length <= 0 ||
                          mailId === "" ||
                          phoneNumber === ""
                        : chooseType === "Maintanance"
                        ? selectPlantName === null ||
                          selectReceipient.length <= 0 ||
                          mailId === "" ||
                          phoneNumber === ""
                        : chooseType === "Material Consumption"
                        ? selectPlantName === null ||
                          selectReceipient.length <= 0 ||
                          mailId === "" ||
                          phoneNumber === "" ||
                          startTime === "" ||
                          endTime === ""
                        : false // Default case: button is not disabled
                    }
                    variant="contained"
                    sx={{
                      width: "17rem",
                      height: "2.5rem",
                      textTransform: "capitalize",
                      fontFamily: "Times New Roamn",
                      fontSize: "1.3rem",
                    }}
                    onClick={() => {
                      setOpenYesNo(true);
                    }}
                  >
                    Add
                  </Button>
                  <br />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} sm={12} md={12} lg={8} xl={8}>
          <Grid sx={{ padding: 1 }}>
            <Grid
              component={Paper}
              sx={{ padding: 1 }}
              // height: "65vh"
              elevation={5}
            >
              <Grid sx={{ display: "flex", alignItems: "center" }}>
                <Grid
                  sx={{
                    width: "55%",
                    display: "flex",
                    justifyContent: "right",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",
                      // fontWeight: "bold",
                    }}
                  >
                    Active Services
                  </Typography>
                </Grid>

                <Grid
                  sx={{
                    width: "45%",
                    display: "flex",
                    justifyContent: "right",
                  }}
                >
                  <TextField
                    variant="standard"
                    sx={{ padding: 0 }}
                    placeholder="Search ..."
                    value={searchData}
                    onChange={(e) => {
                      setSearchData(e.target.value);
                    }}
                    inputProps={{
                      style: {
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                        padding: 3,
                      },
                    }}
                    InputProps={
                      {
                        // disableUnderline: true,
                      }
                    }
                    autoComplete="off"
                  />
                </Grid>
              </Grid>
              <hr style={{ border: `1px solid ${selectedTheme.main}` }} />

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: `${selectedTheme.main}` }}>
                      {/* <TableCell
                        id="headavail"
                        align="center"
                        sx={{
                          padding: "10px",
                          color: `${selectedTheme.fontColor}`,
                        }}
                      >
                        <Checkbox sx={{ padding: "1px" }} />
                      </TableCell> */}
                      <TableCell
                        id="headavail"
                        align="center"
                        sx={{
                          color: `${selectedTheme.fontColor}`,
                        }}
                      >
                        Plant Type
                      </TableCell>
                      <TableCell
                        id="headavail"
                        align="center"
                        sx={{
                          color: `${selectedTheme.fontColor}`,
                        }}
                      >
                        Plant SI No
                      </TableCell>
                      <TableCell
                        id="headavail"
                        align="left"
                        sx={{
                          color: `${selectedTheme.fontColor}`,
                        }}
                      >
                        Service Type
                      </TableCell>
                      <TableCell
                        id="headavail"
                        align="center"
                        sx={{
                          color: `${selectedTheme.fontColor}`,
                        }}
                      >
                        Service
                      </TableCell>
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
                        Start Time
                      </TableCell>
                      <TableCell
                        id="headavail"
                        align="center"
                        sx={{
                          color: `${selectedTheme.fontColor}`,
                        }}
                      >
                        End Time
                      </TableCell>
                      <TableCell
                        id="headavail"
                        align="center"
                        sx={{
                          color: `${selectedTheme.fontColor}`,
                        }}
                      >
                        {/* <DeleteSharpIcon sx={{ padding: 0 }} /> */}
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filtereddataactiveservice
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((item) => {
                        return (
                          <TableRow>
                            {/* <TableCell
                              id="bodyavail"
                              align="center"
                              sx={{ padding: "9px" }}
                            >
                              <Checkbox sx={{ padding: 0 }} />
                            </TableCell> */}
                            <TableCell
                              id="bodyavail"
                              align="center"
                              sx={{ padding: "9px" }}
                            >
                              {item.plant_Type}
                            </TableCell>
                            <TableCell
                              id="bodyavail"
                              align="center"
                              sx={{ padding: "9px" }}
                            >
                              {item.plantSino}
                            </TableCell>
                            <TableCell
                              id="bodyavail"
                              align="left"
                              sx={{ padding: "9px" }}
                            >
                              {item.temp}
                            </TableCell>
                            <TableCell
                              id="bodyavail"
                              align="center"
                              sx={{ padding: "9px" }}
                            >
                              {item.sms_mail}
                            </TableCell>
                            <TableCell
                              id="bodyavail"
                              align="center"
                              sx={{
                                padding: "9px",
                                cursor: "pointer",
                                color: "blue",
                              }}
                              onClick={() => {
                                handleOpenContactDetails();
                                setContactMailId(item.mail);
                                setContactName(item.name);
                                setContactPhoneNumber(item.ph);
                              }}
                            >
                              {item.name}
                            </TableCell>
                            <TableCell
                              id="bodyavail"
                              align="center"
                              sx={{ padding: "9px" }}
                            >
                              {item.msg_start == "" ? "NA" : item.msg_start}
                            </TableCell>
                            <TableCell
                              id="bodyavail"
                              align="center"
                              sx={{ padding: "9px" }}
                            >
                              {item.msg_end == "" ? "NA" : item.msg_end}
                            </TableCell>
                            <TableCell
                              id="bodyavail"
                              align="center"
                              sx={{ padding: "9px" }}
                            >
                              <DeleteSharpIcon
                                sx={{
                                  padding: 0,
                                  fontSize: "1.8rem",
                                  cursor: "pointer",
                                }}
                                onClick={() => {
                                  handleDelete(item.id);
                                }}
                              />
                            </TableCell>
                          </TableRow>
                        );
                      })}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination
                rowsPerPageOptions={[10, 25, 100]}
                component="div"
                count={filtereddataactiveservice.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                sx={{
                  ".MuiInputBase-root": {
                    fontSize: "1.1rem",
                    fontWeight: "600",
                    fontFamily:
                      'Times New Roman, "Times New Roman", Times, serif',
                  },
                  ".MuiTablePagination-toolbar": {
                    display: "flex",
                    alignItems: "right",
                  },
                  ".MuiTablePagination-displayedRows": {
                    fontSize: "1.1rem",
                    fontWeight: "600",
                    fontFamily:
                      'Times New Roman, "Times New Roman", Times, serif',
                  },

                  ".css-pdct74-MuiTablePagination-selectLabel": {
                    fontSize: "1.1rem",
                    fontWeight: "600",
                    fontFamily:
                      'Times New Roman, "Times New Roman", Times, serif',
                  },
                }}
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <div>
        <Modal
          open={openContactDetails}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={stylecontactDetails}>
            <Grid>
              <CloseIcon
                sx={{
                  top: 20,
                  right: 20,
                  position: "absolute",
                  fontSize: "2rem",
                  color: "red",
                  cursor: "pointer",
                }}
                onClick={() => {
                  handleCloseContactDetails();
                }}
              />
            </Grid>
            <Grid sx={{ display: "flex", justifyContent: "center" }}>
              <Typography
                sx={{
                  fontFamily: "Times New Roman",
                  fontSize: "1.5rem",
                  // fontWeight: "bold",
                }}
              >
                Contact Details
              </Typography>
            </Grid>
            <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
            <Paper>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: `${selectedTheme.main}` }}>
                      <TableCell
                        id="headavail"
                        align="center"
                        sx={{
                          padding: "20px",
                          color: `${selectedTheme.fontColor}`,
                          width: "33.33%",
                        }}
                      >
                        Name
                      </TableCell>
                      <TableCell
                        id="headavail"
                        align="center"
                        sx={{
                          padding: "20px",
                          color: `${selectedTheme.fontColor}`,
                          width: "33.33%",
                        }}
                      >
                        Email Id
                      </TableCell>
                      <TableCell
                        id="headavail"
                        align="center"
                        sx={{
                          padding: "20px",
                          color: `${selectedTheme.fontColor}`,
                          width: "33.33%",
                        }}
                      >
                        Phone number
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        id="bodyavail"
                        align="center"
                        sx={{ padding: "9px" }}
                      >
                        {contactName}
                      </TableCell>
                      <TableCell
                        id="bodyavail"
                        align="center"
                        sx={{ padding: "9px" }}
                      >
                        {contactMailId}
                      </TableCell>
                      <TableCell
                        id="bodyavail"
                        align="center"
                        sx={{ padding: "9px" }}
                      >
                        {contactPhoneNumber}
                      </TableCell>
                    </TableRow>
                  </TableHead>
                </Table>
              </TableContainer>
            </Paper>
          </Box>
        </Modal>
      </div>
      <div>
        <Modal
          open={open}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <Grid>
              <CloseIcon
                sx={{
                  top: 20,
                  right: 20,
                  position: "absolute",
                  fontSize: "2rem",
                  color: "red",
                  cursor: "pointer",
                }}
                onClick={() => {
                  handleClose();
                  userNamelist();
                }}
              />
            </Grid>
            <AddReceipientModel
              data={addModelReceipientData}
              fun={userDataAdd}
            />
          </Box>
        </Modal>
      </div>

      <div>
        <Modal
          open={openYesNo}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={YesNo}>
            <Grid>
              <Grid sx={{ display: "flex", justifyContent: "center" }}>
                <Typography
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.5rem",
                  }}
                >
                  An Email/SMS notification will be send to you at an interval{" "}
                  of 8 Hour between {dayjs(startTime).format("hh:mm A")} to{" "}
                  {dayjs(endTime).format("hh:mm A")} !
                </Typography>
              </Grid>
              <br />
              <Grid sx={{ display: "flex", justifyContent: "center", gap: 10 }}>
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
                    setOpenYesNo(false);
                  }}
                >
                  No
                </Button>
                <Button
                  variant="contained"
                  sx={{
                    width: "7rem",
                    height: "2.1rem",
                    textTransform: "capitalize",
                    fontFamily: "Times New Roamn",
                    fontSize: "1.3rem",
                    color: "white",
                    backgroundColor: "#00b300",
                    "&:hover": {
                      backgroundColor: "#00b300", // Change to the desired hover color
                    },
                  }}
                  onClick={() => {
                    handleAdd();
                  }}
                >
                  Yes
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Modal>
      </div>
    </>
  );
}
