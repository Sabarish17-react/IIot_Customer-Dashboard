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
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { getStyle } from "../../../Utilities/DynamicTheme";
import { useSelector } from "react-redux";
import { Icon } from "@iconify/react";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import Radio from "@mui/material/Radio";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import dayjs from "dayjs";
import Box from "@mui/material/Box";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import PreviewIcon from "@mui/icons-material/Preview";
import MenuItem from "@mui/material/MenuItem";

import Select from "@mui/material/Select";
import axios from "axios";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function AssetInformationModel(props) {
  const [driverDetailsEdit, setDriverDeteilsEdit] = useState(false);
  const [shiftInfoDetailsEdit, setShiftInfoDeteils] = useState(false);
  const [docStatus, setDocStatus] = useState(props.docstatus);
  const [docFile, setDocFile] = useState(null);
  const [noofShift, setNoofShift] = useState(props.noofshift);
  const [noday, setNoday] = useState(props.numday);
  const [nomonth, setNomonth] = useState(props.nummonth);
  const [noYear, setNoYear] = useState(props.numyear);
  const [ratedCapacity, setRatedCapacity] = useState(props.ratedCapacity);
  const [shiftmacName, setShiftMacName] = useState(props.mac_name);
  const [startTime1, setStartTime1] = useState(props.shift1.split("-")[0]);
  const [startTime2, setStartTime2] = useState(props.shift2.split("-")[0]);
  const [startTime3, setStartTime3] = useState(props.shift3.split("-")[0]);
  const [endTime1, setEndTime1] = useState(props.shift1.split("-")[1]);
  const [endTime2, setEndTime2] = useState(props.shift2.split("-")[1]);
  const [endTime3, setEndTime3] = useState(props.shift3.split("-")[1]);
  const [shiftDropDown, setShiftDropDown] = useState(false);

  const [dname, setDname] = useState(props.dname);
  const [dphoneNumber, setDphoneNumber] = useState(props.dphoneNumber);
  const [dmailId, setDMailId] = useState(props.dmailid);
  const [dlicenceno, setDlinceno] = useState(props.dliceneno);
  const [expanded1, setExpanded1] = React.useState(false);
  const [expanded2, setExpanded2] = React.useState(false);
  const [expanded3, setExpanded3] = React.useState(false);
  const [expanded4, setExpanded4] = React.useState("panel4");

  const make = useSelector((state) => state.defaultAsset).make;

  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const custName = useSelector((state) => state.defaultCustomer.custName);
  const userId = useSelector((state) => state.defaultCustomer.userId);

  const selectedTheme = getStyle(make);

  const handleChangedropDown = (panel) => (event, isExpanded) => {
    setExpanded1(isExpanded ? panel : false);
  };

  const handleChangeDocStatus = (event) => {
    setDocStatus(event.target.value);
  };

  const handleFileChange = (event) => {
    // setError(false);
    const files = event.target.files;
    const allowedFileTypes = ["image/jpeg", "image/png", "application/pdf"];
    const allowedFileSize = 2 * 1024 * 1024; // 2MB

    const selectedFilesArray = Array.from(files);

    const filteredFiles = selectedFilesArray.filter((file) => {
      // Check file size
      if (file.size > allowedFileSize) {
        alert(`File "${file.name}" exceeds 2MB. Upload file with size < 2MB`);

        return false;
      }

      // Check file type
      if (!allowedFileTypes.includes(file.type)) {
        alert(
          ` "${file.name}" has an invalid file type. Please select only PDF or Image Files.`
        );
        return false;
      }

      return true;
    });

    setDocFile(filteredFiles);
  };

  const handleChangenoshift = (event) => {
    setNoofShift(event.target.value);
  };
  // SHIFT INFO DETAILS EDIT
  const handleShiftInfoEdit = () => {
    const payload = {
      json_type: "edit shift_info",
      prod_code: props.prodcode,
      cust_code: props.custCode,
      table_name: props.tableName,
      mac_name: shiftmacName,
      day: noday,
      month: nomonth,
      year: noYear,
      rated_cap: ratedCapacity,
      shift_nos: noofShift,
      shift_1: startTime1 + "-" + endTime1,

      shift_2: startTime2 + "-" + endTime2,

      shift_3: startTime3 + "-" + endTime3,
      upd_by: userId,
    };

    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/IIoT__Configurator`,
        JSON.stringify(payload)
      )
      .then((response) => {
        const responseData = JSON.parse(response.data);
        console.log(responseData);
        if (JSON.parse(response.data).json_status == "1") {
          alert("Successfully Edited");
          setShiftInfoDeteils(!shiftInfoDetailsEdit);
          props.handleOpenInfo(
            props.prodcode,
            props.infoId,
            props.custCode,
            props.tableName
          );
        } else {
          alert(JSON.parse(response.data).error_msg);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  // SHIFT INFO DETAILS EDIT END

  const handleDriverDetailsEdit = () => {
    if (docFile) {
      docFile.forEach((file) => {
        const reader = new FileReader();

        reader.onload = function (e) {
          const base64String = e.target.result.split(",")[1];

          const fileObject = {
            name: file.name,
            base64: base64String,
          };

          const payload = {
            json_type: "edit driver_info",
            prod_code: props.prodcode,
            cust_code: props.custCode,
            table_name: props.tableName,
            driver_name: dname,
            mob_no: dphoneNumber,
            mail_id: dmailId,
            lic_no: dlicenceno,
            doc_sts: docStatus,
            lfile_name: fileObject.name,
            lfile: fileObject.base64,
            upd_by: userId,
          };
          console.log(payload);

          axios
            .post(
              `https://customer-api.xcmgindia.com/RestServiceImpl.svc/IIoT__Configurator`,
              JSON.stringify(payload)
            )
            .then((response) => {
              const responseData = JSON.parse(response.data);
              console.log(responseData);
              if (JSON.parse(response.data).json_status == "1") {
                alert("Successfully Edited");
                setDocStatus("No");
                setDriverDeteilsEdit(!driverDetailsEdit);
                props.handleOpenInfo(
                  props.prodcode,
                  props.infoId,
                  props.custCode,
                  props.tableName
                );
              } else {
                alert(JSON.parse(response.data).error_msg);
              }
            });
        };

        // Read the file as a data URL (base64)
        reader.readAsDataURL(file);
      });
    } else {
      const payload1 = {
        json_type: "edit driver_info",
        prod_code: props.prodcode,
        cust_code: props.custCode,
        table_name: props.tableName,
        driver_name: dname,
        mob_no: dphoneNumber,
        mail_id: dmailId,
        lic_no: dlicenceno,
        doc_sts: docStatus,
        lfile_name: "",
        lfile: "",
        upd_by: userId,
      };

      axios
        .post(
          `https://customer-api.xcmgindia.com/RestServiceImpl.svc/IIoT__Configurator`,
          JSON.stringify(payload1)
        )
        .then((response) => {
          const responseData = JSON.parse(response.data);
          console.log(responseData);
          if (JSON.parse(response.data).json_status == "1") {
            alert("Successfully Edited");
            setDriverDeteilsEdit(!driverDetailsEdit);
            props.handleOpenInfo(
              props.prodcode,
              props.infoId,
              props.custCode,
              props.tableName
            );
          } else {
            alert(JSON.parse(response.data).error_msg);
          }
        });
    }
  };

  const fileDownloadDocument = () => {
    axios
      .get(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/AssetFileDownload/${props.prodcode}/${props.tableName}`,
        { responseType: "blob" } // Set responseType to 'blob' to get binary data
      )
      .then((response) => {
        // Create a blob from the response data
        const blob = new Blob([response.data], {
          type: response.headers["content-type"],
        });

        // Create a link element
        const link = document.createElement("a");

        // Set the href attribute to a Blob URL
        link.href = window.URL.createObjectURL(blob);

        // Specify the file name
        link.download = props.dDocUpload; // You can set the desired filename here

        // Append the link to the document body
        document.body.appendChild(link);

        // Trigger a click on the link to start the download
        link.click();

        // Remove the link from the document
        document.body.removeChild(link);
      })
      .catch((error) => {
        console.error("Error downloading file:", error);
      });
  };

  return (
    <>
      <Grid>
        <Grid
          sx={{
            display: "flex",
            backgroundColor: `${selectedTheme.main}`,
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
              color: `${selectedTheme.fontColor}`,
              fontWeight: "bold",
            }}
          >
            Asset Information
          </Typography>
        </Grid>
        <br />
        <Grid>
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
                    Mac Type
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: "#e6e6e6",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      borderBottom: "3px solid #b3b3b3",
                      fontSize: "1.3rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.mactype}
                  </TableCell>
                  {/* <TableCell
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
                    Installation Date
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",

                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.3rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.instdate}
                  </TableCell> */}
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
                    Valid From
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.actveDate}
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
                    Mac SI.No
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.3rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.macsino}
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
                    Valid To
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.expiryDate}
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
                    Mac. Name
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.mac_name}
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
                  ></TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: "#e6e6e6",
                      // borderBottom: "1px solid black",
                      color: "black",
                      borderBottom: "3px solid #b3b3b3",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  ></TableCell>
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
                    Year of Manufacturing
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: "#e6e6e6",
                      // borderBottom: "1px solid black",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.yom}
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
                  ></TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: "#e6e6e6",
                      // borderBottom: "1px solid black",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  ></TableCell>
                </TableRow>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
        <br />

        <Accordion
          sx={{ backgroundColor: "#f2f2f2" }}
          expanded={expanded1 === "panel1"}
          onChange={handleChangedropDown("panel1")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ fontSize: "2rem" }} />}
            sx={{ borderBottom: `4px solid ${selectedTheme.main}` }}
          >
            <Grid container justifyContent="center" alignItems="center">
              <Typography
                sx={{
                  fontFamily: "Times New Roman",
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                }}
              >
                Dealer Details
              </Typography>
              {/* <hr
                  style={{
                    border: `2px solid ${selectedTheme.main}`,
                    width: "100%",
                  }}
                /> */}
            </Grid>
          </AccordionSummary>
          <AccordionDetails>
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
                      backgroundColor: "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.name}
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
                      backgroundColor: "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.code}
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
                      backgroundColor: "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.phoneno}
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
                    Mail Id
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.mailid}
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
                    Rigion
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.rigion}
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
                      backgroundColor: "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.state}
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
                      backgroundColor: "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.district}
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
                      backgroundColor: "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {props.pinCode}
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
                    sx={{
                      backgroundColor: "#e6e6e6",
                      // borderBottom: "1px solid black",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    colSpan={3}
                    align="left"
                  >
                    {props.address}
                  </TableCell>
                </TableRow>
              </Table>
            </TableContainer>
          </AccordionDetails>
        </Accordion>

        <Accordion
          sx={{ backgroundColor: "#f2f2f2" }}
          expanded={expanded2 === "panel2"}
        >
          <AccordionSummary
            expandIcon={
              <ExpandMoreIcon
                sx={{ fontSize: "2rem" }}
                onClick={() =>
                  setExpanded2(expanded2 === "panel2" ? false : "panel2")
                }
              />
            }
            sx={{ borderBottom: `4px solid ${selectedTheme.main}` }}
          >
            <Grid
              container
              direction="row"
              sx={{ display: "flex", alignItems: "center" }}
            >
              <Grid
                item
                sx={{
                  display: "flex",
                  flex: 2,
                  justifyContent: "center",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.5rem",
                    fontWeight: "bold",
                    paddingLeft: "5rem",
                  }}
                >
                  Shift Info
                </Typography>
              </Grid>
              <Grid
                item
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "20px",
                }}
              >
                <Tooltip title="Save">
                  {" "}
                  <Icon
                    style={{ cursor: "pointer" }}
                    icon="ic:baseline-save"
                    width="35"
                    height="35"
                    color="#4d4d00"
                    onClick={() => {
                      if (shiftInfoDetailsEdit) {
                        handleShiftInfoEdit();
                      } else {
                        alert("Do Any Edit");
                      }
                    }}
                  />
                </Tooltip>

                <Tooltip title="Edit">
                  {" "}
                  <Icon
                    style={{ cursor: "pointer" }}
                    icon="bxs:edit"
                    width="35"
                    height="35"
                    color="#4d4d00"
                    onClick={() => {
                      setShiftInfoDeteils(!shiftInfoDetailsEdit);
                    }}
                  />
                </Tooltip>
              </Grid>
              {/* <hr
                  style={{
                    border: `2px solid ${selectedTheme.main}`,
                    width: "100%",
                  }}
                /> */}
            </Grid>
          </AccordionSummary>
          <AccordionDetails>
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
                    Mac Name
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: shiftInfoDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {shiftInfoDetailsEdit ? (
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
                        defaultValue={shiftmacName}
                        onChange={(e) => {
                          setShiftMacName(e.target.value);
                        }}
                      />
                    ) : (
                      props.mac_name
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
                    No. of Shift
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: shiftInfoDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    colSpan={2}
                    align="center"
                  >
                    {shiftInfoDetailsEdit ? (
                      <Box>
                        <FormControl fullWidth>
                          <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            variant="standard"
                            value={noofShift}
                            onChange={(e) => setNoofShift(e.target.value)}
                            sx={{
                              fontSize: "1.3rem",
                              fontFamily: "Times New Roman",
                            }}
                            disableUnderline
                          >
                            <MenuItem value={1}>1</MenuItem>
                            <MenuItem value={2}>2</MenuItem>
                            <MenuItem value={3}>3</MenuItem>
                          </Select>
                        </FormControl>
                      </Box>
                    ) : (
                      props.noofshift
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
                    cumulative hours run in a day
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: shiftInfoDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {shiftInfoDetailsEdit ? (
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
                        defaultValue={noday}
                        onChange={(e) => {
                          setNoday(e.target.value);
                        }}
                      />
                    ) : (
                      props.numday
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
                    Shift 1
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: shiftInfoDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      borderRight: "1px solid black",
                      padding: 0,
                    }}
                    align="center"
                  >
                    {shiftInfoDetailsEdit ? (
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={["TimePicker"]}>
                          <TimePicker
                            disabled={
                              noofShift == "" || noofShift == "0" ? true : false
                            }
                            value={dayjs(startTime1, "HH:mm")}
                            onChange={(time) => {
                              // console.log(dayjs(time).format("hh:mm:A"));
                              setStartTime1(dayjs(time).format("hh:mm:A"));
                            }}
                            slotProps={{
                              textField: {
                                variant: "standard",

                                sx: {
                                  width: 150,
                                  fontSize: "3.2rem",
                                  paddingLeft: "2rem",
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
                        </DemoContainer>
                      </LocalizationProvider>
                    ) : (
                      props.shift1.split("-")[0]
                    )}
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: shiftInfoDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",

                      padding: 0,
                    }}
                    align="center"
                  >
                    {shiftInfoDetailsEdit ? (
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={["TimePicker"]}>
                          <TimePicker
                            disabled={
                              noofShift === "" || noofShift == "0"
                                ? true
                                : false
                            }
                            value={dayjs(endTime1, "HH:mm")}
                            onChange={(time) => {
                              // console.log(dayjs(time).format("hh:mm:A"));
                              setEndTime1(dayjs(time).format("hh:mm:A"));
                            }}
                            slotProps={{
                              textField: {
                                variant: "standard",

                                sx: {
                                  width: 150,
                                  paddingLeft: "2rem",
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
                        </DemoContainer>
                      </LocalizationProvider>
                    ) : (
                      props.shift1.split("-")[1]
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
                    cumulative days run in a month
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: shiftInfoDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {shiftInfoDetailsEdit ? (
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
                        value={nomonth}
                        onChange={(e) => {
                          setNomonth(e.target.value);
                        }}
                      />
                    ) : (
                      props.nummonth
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
                    Shift 2
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: shiftInfoDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color:
                        noofShift == "1" || noofShift == "" || noofShift == "0"
                          ? "#a6a6a6"
                          : "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      borderRight: "1px solid black",
                      padding: 0,
                    }}
                    align="center"
                  >
                    {shiftInfoDetailsEdit ? (
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={["TimePicker"]}>
                          <TimePicker
                            disabled={
                              noofShift == "1" ||
                              noofShift == "" ||
                              noofShift == "0"
                                ? true
                                : false
                            }
                            value={dayjs(startTime2, "HH:mm")}
                            onChange={(time) => {
                              // console.log(dayjs(time).format("hh:mm:A"));
                              setStartTime2(dayjs(time).format("hh:mm:A"));
                            }}
                            slotProps={{
                              textField: {
                                variant: "standard",

                                sx: {
                                  width: 150,
                                  fontSize: "3.2rem",
                                  paddingLeft: "2rem",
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
                        </DemoContainer>
                      </LocalizationProvider>
                    ) : (
                      props.shift2.split("-")[0]
                    )}
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: shiftInfoDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color:
                        noofShift == "1" || noofShift == "" || noofShift == "0"
                          ? "#a6a6a6"
                          : "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",

                      padding: 0,
                    }}
                    align="center"
                  >
                    {shiftInfoDetailsEdit ? (
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={["TimePicker"]}>
                          <TimePicker
                            disabled={
                              noofShift == "1" ||
                              noofShift == "" ||
                              noofShift == "0"
                                ? true
                                : false
                            }
                            value={dayjs(endTime2, "HH:mm")}
                            onChange={(time) => {
                              // console.log(dayjs(time).format("hh:mm:A"));
                              setEndTime2(dayjs(time).format("hh:mm:A"));
                            }}
                            slotProps={{
                              textField: {
                                variant: "standard",

                                sx: {
                                  width: 150,
                                  fontSize: "3.2rem",
                                  paddingLeft: "2rem",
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
                        </DemoContainer>
                      </LocalizationProvider>
                    ) : (
                      props.shift2.split("-")[1]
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
                    cumulative months run in a year
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: shiftInfoDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {shiftInfoDetailsEdit ? (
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
                        value={noYear}
                        onChange={(e) => {
                          setNoYear(e.target.value);
                        }}
                      />
                    ) : (
                      props.numyear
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
                    Shift 3
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: shiftInfoDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color:
                        noofShift == "1" ||
                        noofShift == "2" ||
                        noofShift == "" ||
                        noofShift == "0"
                          ? "#a6a6a6"
                          : "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      borderRight: "1px solid black",
                      padding: 0,
                    }}
                    align="center"
                  >
                    {shiftInfoDetailsEdit ? (
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={["TimePicker"]}>
                          <TimePicker
                            disabled={
                              noofShift == "1" ||
                              noofShift == "2" ||
                              noofShift == "" ||
                              noofShift == "0"
                                ? true
                                : false
                            }
                            value={dayjs(startTime3, "HH:mm")}
                            onChange={(time) => {
                              // console.log(dayjs(time).format("hh:mm:A"));
                              setStartTime3(dayjs(time).format("hh:mm:A"));
                            }}
                            slotProps={{
                              textField: {
                                variant: "standard",

                                sx: {
                                  width: 150,
                                  fontSize: "3.2rem",
                                  paddingLeft: "2rem",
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
                        </DemoContainer>
                      </LocalizationProvider>
                    ) : (
                      props.shift3.split("-")[0]
                    )}
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: shiftInfoDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color:
                        noofShift == "1" ||
                        noofShift == "2" ||
                        noofShift == "" ||
                        noofShift == "0"
                          ? "#a6a6a6"
                          : "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",

                      padding: 0,
                    }}
                    align="center"
                  >
                    {shiftInfoDetailsEdit ? (
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={["TimePicker"]}>
                          <TimePicker
                            disabled={
                              noofShift == "1" ||
                              noofShift == "2" ||
                              noofShift == "" ||
                              noofShift == "0"
                                ? true
                                : false
                            }
                            value={dayjs(endTime3, "HH:mm")}
                            onChange={(time) => {
                              // console.log(dayjs(time).format("hh:mm:A"));
                              setEndTime3(dayjs(time).format("hh:mm:A"));
                            }}
                            slotProps={{
                              textField: {
                                variant: "standard",

                                sx: {
                                  width: 150,
                                  fontSize: "3.2rem",
                                  paddingLeft: "2rem",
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
                        </DemoContainer>
                      </LocalizationProvider>
                    ) : (
                      props.shift3.split("-")[1]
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
                    Rated Capacity (% )
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: shiftInfoDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      // borderBottom: "1px solid black",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="left"
                  >
                    {shiftInfoDetailsEdit ? (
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
                        value={ratedCapacity}
                        onChange={(e) => {
                          setRatedCapacity(e.target.value);
                        }}
                      />
                    ) : (
                      props.ratedCapacity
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
                  ></TableCell>
                  <TableCell
                    colSpan={2}
                    sx={{
                      backgroundColor: "#e6e6e6",
                      // borderBottom: "1px solid black",
                      color: "black",
                      borderBottom: "3px solid #b3b3b3",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  ></TableCell>
                </TableRow>
              </Table>
            </TableContainer>{" "}
          </AccordionDetails>
        </Accordion>

        <Accordion
          sx={{ backgroundColor: "#f2f2f2" }}
          expanded={expanded3 === "panel3"}
        >
          <AccordionSummary
            expandIcon={
              <ExpandMoreIcon
                sx={{ fontSize: "2rem" }}
                onClick={() =>
                  setExpanded3(expanded3 === "panel3" ? false : "panel3")
                }
              />
            }
            sx={{ borderBottom: `4px solid ${selectedTheme.main}` }}
          >
            <Grid
              container
              direction="row"
              sx={{ display: "flex", alignItems: "center" }}
            >
              <Grid
                item
                sx={{
                  display: "flex",
                  flex: 2,
                  justifyContent: "center",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.5rem",
                    fontWeight: "bold",
                    paddingLeft: "6rem",
                  }}
                >
                  Driver /Operator Details
                </Typography>
              </Grid>
              <Grid
                item
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "20px",
                }}
              >
                <Tooltip title="Save">
                  {" "}
                  <Icon
                    style={{ cursor: "pointer" }}
                    icon="ic:baseline-save"
                    width="35"
                    height="35"
                    color="#4d4d00"
                    onClick={() => {
                      if (driverDetailsEdit) {
                        handleDriverDetailsEdit();
                      } else {
                        alert("Do Any Edit");
                      }
                    }}
                  />
                </Tooltip>

                <Tooltip title="Edit">
                  {" "}
                  <Icon
                    style={{ cursor: "pointer" }}
                    icon="bxs:edit"
                    width="35"
                    height="35"
                    color="#4d4d00"
                    onClick={() => {
                      setDriverDeteilsEdit(!driverDetailsEdit);
                    }}
                  />
                </Tooltip>
              </Grid>
              {/* <hr
                  style={{
                    border: `2px solid ${selectedTheme.main}`,
                    width: "100%",
                  }}
                /> */}
            </Grid>
          </AccordionSummary>
          <AccordionDetails>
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
                      // backgroundColor: "#e6e6e6",
                      backgroundColor: driverDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",

                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {driverDetailsEdit ? (
                      // <TextField variant="standard" fullWidth />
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
                        value={dname}
                        onChange={(e) => {
                          setDname(e.target.value);
                        }}
                      />
                    ) : (
                      props.dname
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
                    License No.
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: driverDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {driverDetailsEdit ? (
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
                        value={dlicenceno}
                        onChange={(e) => {
                          setDlinceno(e.target.value);
                        }}
                      />
                    ) : (
                      props.dliceneno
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
                    Phone No.
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: driverDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {driverDetailsEdit ? (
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
                        value={dphoneNumber}
                        onChange={(e) => {
                          setDphoneNumber(e.target.value);
                        }}
                      />
                    ) : (
                      props.dphoneNumber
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
                    Doc status
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: driverDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      borderBottom: "3px solid #b3b3b3",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 0,
                    }}
                    align="center"
                  >
                    <FormControl style={{ padding: 0 }}>
                      <RadioGroup
                        aria-labelledby="demo-radio-buttons-group-label"
                        value={docStatus}
                        onChange={handleChangeDocStatus}
                        name="radio-buttons-group"
                        row
                      >
                        <FormControlLabel
                          disabled={!driverDetailsEdit}
                          value="No"
                          control={<Radio />}
                          label={
                            <Typography
                              variant="h6"
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                fontWeight: "bold",
                              }}
                            >
                              No
                            </Typography>
                          }
                        />
                        <FormControlLabel
                          disabled={!driverDetailsEdit}
                          value="Yes"
                          control={<Radio />}
                          label={
                            <Typography
                              variant="h6"
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                                fontWeight: "bold",
                              }}
                            >
                              Yes
                            </Typography>
                          }
                        />
                      </RadioGroup>
                    </FormControl>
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
                    Mail Id
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: driverDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      // borderBottom: "1px solid black",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 1,
                    }}
                    align="right"
                  >
                    {driverDetailsEdit ? (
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
                        value={dmailId}
                        onChange={(e) => {
                          setDMailId(e.target.value);
                        }}
                      />
                    ) : (
                      props.dmailid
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
                    {" "}
                    Doc Upload
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: driverDetailsEdit
                        ? "#ffffff"
                        : "#e6e6e6",
                      // borderBottom: "1px solid black",
                      color: "black",
                      fontFamily: "Times New Roman",
                      // fontWeight: "bold",
                      fontSize: "1.4rem",
                      width: "30%",
                      padding: 0,
                    }}
                    align="center"
                  >
                    {docStatus === "Yes" ? (
                      driverDetailsEdit ? (
                        <Grid
                          sx={{ display: "flex", justifyContent: "center" }}
                        >
                          <Button
                            variant="contained"
                            component="label"
                            htmlFor="fileInput"
                            sx={{
                              textTransform: "capitalize",
                              backgroundColor: "#0059b3",
                              color: "white",
                              fontFamily: "Times New Roman",
                              fontSize: "1rem",
                              borderRadius: "5px",
                              width: 150,
                              height: 40,
                              "&:hover": {
                                backgroundColor: "rgb(0, 51, 102,0.5)",
                              },
                            }}
                          >
                            <input
                              style={{ display: "none" }}
                              type="file"
                              id="fileInput"
                              accept="*"
                              onChange={handleFileChange}
                              multiple
                            />
                            browse files
                          </Button>
                          <Grid>
                            {docFile &&
                              docFile.map((file) => {
                                return (
                                  <Typography key={file.name}>
                                    {file.name}
                                  </Typography>
                                );
                              })}
                          </Grid>
                        </Grid>
                      ) : (
                        <Grid
                          sx={{ display: "flex", justifyContent: "center" }}
                        >
                          <Grid>
                            <Icon icon="bx:file" width="25" height="25" />
                          </Grid>

                          <Grid sx={{ cursor: "pointer" }}>
                            <Typography
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                textDecoration: "underline",
                                color: "#0080ff",
                              }}
                              onClick={fileDownloadDocument}
                            >
                              {props.dDocUpload}
                            </Typography>
                          </Grid>
                        </Grid>
                      )
                    ) : (
                      ""
                    )}
                  </TableCell>
                </TableRow>
              </Table>
            </TableContainer>
          </AccordionDetails>
        </Accordion>

        <Accordion
          sx={{ backgroundColor: "#f2f2f2" }}
          expanded={expanded4 === "panel4"}
          onChange={() =>
            setExpanded4(expanded4 === "panel4" ? false : "panel4")
          }
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1bh-content"
            id="panel1bh-header"
            sx={{ borderBottom: `4px solid ${selectedTheme.main}` }}
          >
            <Grid container justifyContent="center" alignItems="center">
              <Typography
                sx={{
                  fontFamily: "Times New Roman",
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                }}
              >
                Invoice Details
              </Typography>
              {/* <hr
                  style={{
                    border: `2px solid ${selectedTheme.main}`,
                    width: "100%",
                  }}
                /> */}
            </Grid>
          </AccordionSummary>
          <AccordionDetails>
            {" "}
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell
                      sx={{
                        backgroundColor: `${selectedTheme.main}`,
                        color: `${selectedTheme.fontColor}`,
                        fontFamily: "Times New Roman",
                        //   fontWeight: "bold",
                        fontSize: "1.3rem",

                        padding: 1,
                      }}
                      align="center"
                    >
                      Invoice No
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: `${selectedTheme.main}`,
                        color: `${selectedTheme.fontColor}`,
                        fontFamily: "Times New Roman",
                        //   fontWeight: "bold",
                        fontSize: "1.3rem",

                        padding: 1,
                      }}
                      align="center"
                    >
                      Invoice Date
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: `${selectedTheme.main}`,
                        color: `${selectedTheme.fontColor}`,
                        fontFamily: "Times New Roman",
                        //   fontWeight: "bold",
                        fontSize: "1.3rem",

                        padding: 1,
                      }}
                      align="center"
                    >
                      Subscription Type
                    </TableCell>
                    {/* <TableCell
                      sx={{
                        backgroundColor: `${selectedTheme.main}`,
                        color: `${selectedTheme.fontColor}`,
                        fontFamily: "Times New Roman",
                        //   fontWeight: "bold",
                        fontSize: "1.3rem",

                        padding: 1,
                      }}
                      align="center"
                    >
                      Activation
                    </TableCell> */}
                    <TableCell
                      sx={{
                        backgroundColor: `${selectedTheme.main}`,
                        color: `${selectedTheme.fontColor}`,
                        fontFamily: "Times New Roman",
                        //   fontWeight: "bold",
                        fontSize: "1.3rem",

                        padding: 1,
                      }}
                      align="center"
                    >
                      Due On
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: `${selectedTheme.main}`,
                        color: `${selectedTheme.fontColor}`,
                        fontFamily: "Times New Roman",
                        //   fontWeight: "bold",
                        fontSize: "1.3rem",

                        padding: 1,
                      }}
                      align="center"
                    >
                      Basic Price
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: `${selectedTheme.main}`,
                        color: `${selectedTheme.fontColor}`,
                        fontFamily: "Times New Roman",
                        //   fontWeight: "bold",
                        fontSize: "1.3rem",

                        padding: 1,
                      }}
                      align="center"
                    >
                      GST
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: `${selectedTheme.main}`,
                        color: `${selectedTheme.fontColor}`,
                        fontFamily: "Times New Roman",
                        //   fontWeight: "bold",
                        fontSize: "1.3rem",
                        padding: 1,
                      }}
                      align="center"
                    >
                      Total
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {props.invoivedetails.map((item) => {
                    return (
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            borderBottom: "3px solid #b3b3b3",
                            backgroundColor: "#e6e6e6",
                          }}
                          align="center"
                        >
                          {item.invoiveno}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            borderBottom: "3px solid #b3b3b3",
                            backgroundColor: "#e6e6e6",
                          }}
                          align="center"
                        >
                          {item.invoicedate}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            borderBottom: "3px solid #b3b3b3",
                            backgroundColor: "#e6e6e6",
                          }}
                          align="center"
                        >
                          {item.subcriptype}
                        </TableCell>
                        {/* <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            borderBottom: "3px solid #b3b3b3",
                            backgroundColor: "#e6e6e6",
                          }}
                          align="center"
                        >
                          {item.activetion}
                        </TableCell> */}
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            borderBottom: "3px solid #b3b3b3",
                            backgroundColor: "#e6e6e6",
                          }}
                          align="center"
                        >
                          {item.duedate}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            borderBottom: "3px solid #b3b3b3",
                            backgroundColor: "#e6e6e6",
                          }}
                          align="center"
                        >
                          {item.basicprice}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            backgroundColor: "#e6e6e6",
                            borderBottom: "3px solid #b3b3b3",
                          }}
                          align="center"
                        >
                          {item.gst}
                          {/* {parseFloat(item.basicprice * 0.18)} */}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            backgroundColor: "#e6e6e6",
                            borderBottom: "3px solid #b3b3b3",
                          }}
                          align="center"
                        >
                          {Number(
                            (
                              parseFloat(item.basicprice) + parseFloat(item.gst)
                            ).toFixed(2)
                          )}
                          {/* {item.basicprice + item.gst} */}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </AccordionDetails>
        </Accordion>
      </Grid>
    </>
  );
}
