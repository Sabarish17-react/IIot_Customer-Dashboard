import {
  Box,
  Button,
  FormControl,
  Grid,
  MenuItem,
  Modal,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";
import CircularProgress from "@mui/joy/CircularProgress";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import axios from "axios";
import dayjs from "dayjs";
import React from "react";
import { useState } from "react";
import jsPDF from "jspdf";
import imgwhite from "../../../../Images/download__1_-removebg-preview.png";
import { useEffect } from "react";
import Papa from "papaparse";
import { useDispatch, useSelector } from "react-redux";
import MachineNameSelection from "../../Dashboard/MachineNameSelection";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import { DateSelectBtn } from "../../../../Styles/Styles";
import CloseIcon from "@mui/icons-material/Close";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { useLocation } from "react-router-dom";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 650,
  height: 500,
  bgcolor: "background.paper",
  borderRadius: `10px`,
  boxShadow: 24,
};

const SlmBatchReport = () => {
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);
  const currentMonth = dayjs(from).startOf("month");
  const maxDays = currentMonth.endOf("month");
  const [batchDetails, SetBatchDetails] = useState([]);
  const [open, setOpen] = useState(false);
  const [machineTypeSlNo, setMachineTypeSlNo] = useState([]);
  const [selected, setSelected] = useState("Custom");
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [toggled, setToggled] = useState(false);
  const [loading, setLoading] = useState(false);
  const make = useSelector((state) => state.defaultAsset.make);
  const who = useSelector((state) => state.defaultAsset.who);
  const assignedCode = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make);
  const [enableCalender, setEnableCalender] = useState(false);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [itemList, setItemList] = useState("");
  const [changeItem, setChangeItem] = useState("");

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const handleClose = () => setModalOpen(false);
  const handleCalenderOpen = (id) => {
    setModalOpen(true);
  };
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
  const getDataFromLocalStorage = () => {
    const data = localStorage.getItem("rowsData");

    // Log the raw data retrieved from localStorage
    console.log("Raw data from localStorage:", data);

    if (!data) {
      console.warn("No data found in localStorage for key 'rowsData'");
      return [];
    }

    try {
      const parsedData = JSON.parse(data);

      // Log the parsed data to verify it's correct
      console.log("Parsed data from localStorage:", parsedData);

      return parsedData;
    } catch (error) {
      console.error("Failed to parse JSON from localStorage:", error);
      return [];
    }
  };

  useEffect(() => {
    const storedData = getDataFromLocalStorage();
    // Log the storedData to ensure it's correct before setting it to state
    console.log("Stored data to set in state:", storedData);
    if (storedData.length > 0) {
      setItemList(storedData);
    }
  }, []);

  const changeMachine = (value) => {
    console.log(value);
    setChangeItem(value);
  };

  const url =
    "https://smartrack-api.schwingcloud.com/RestServiceImpl.svc/p002_reports";

  const handlePdfRender = (e) => {
    var MprodCode =
      who === "customer"
        ? item.prod_code.toUpperCase()
        : item.assignedCode.toUpperCase();
    var MmacCode = item.mac_code.toUpperCase();
    setLoading(true);
    const params = {
      json_type: "batch data",
      prod: MprodCode,
      mac: MmacCode,
      st_date: dayjs(fromDate).format("YYYY-MM-DD"),
      end_date: dayjs(toDate).format("YYYY-MM-DD"),
      r_id: "r01",
    };

    axios
      .post(url, params, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        const JsonData = JSON.parse(res.data).data;
        console.log(res.data);
        SetBatchDetails(JsonData);
        let JsonDataMac = JSON.parse(res.data);
        setMachineTypeSlNo(JsonDataMac);
        handleDataPush(JsonData, JsonDataMac);
        setLoading(false);
        setModalOpen(false);
      })
      .catch((error) => {
        console.error("Error: ", error);
      });
    setOpen(true);
  };

  var date = new Date();
  var thisMonth = "" + date.getMonth();
  var thisDate = "" + date.getDate();
  var thisDay = "" + date.getDay();
  var thisYear = "" + date.getFullYear();

  const selectFrom = (date) => {
    setFromDate(date);
  };

  const selectTo = (date) => {
    setToDate(date);
  };

  const handleCurrentWeek = () => {
    setSelected("CurrentWeek");
    setToggled(true);
    setEnableCalender(false);
  };
  const handleLastSeven = () => {
    setSelected("LastSeven");
    setToggled(true);
    setEnableCalender(false);
  };
  const handlePrevWeek = () => {
    setSelected("LastWeek");
    setToggled(true);
    setEnableCalender(false);
  };
  const handleCurrentMonth = () => {
    setSelected("CurrentMonth");
    setToggled(true);
    setEnableCalender(false);
  };
  const handlePreviousMonth = () => {
    setSelected("PreviousMonth");
    setToggled(true);
    setEnableCalender(false);
  };
  const handleCurrentYear = () => {
    setSelected("CurrentYear");
    setToggled(true);
    setEnableCalender(false);
  };
  const handlePrevYear = () => {
    setSelected("PreviousYear");
    setToggled(true);
    setEnableCalender(false);
  };
  const handleCustom = () => {
    setSelected("Custom");
    setToggled(true);
    setEnableCalender(true);
  };

  if (selected === "CurrentWeek" && toggled === true) {
    selectFrom(
      new Date(thisYear, thisMonth, thisDate - thisDay, "00", "00", "00", "00")
    );
    selectTo(new Date(thisYear, thisMonth, thisDate, "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected === "LastWeek" && toggled === true) {
    // Assuming a week starts from Sunday (0) to Saturday (6)
    const lastSunday = new Date(
      thisYear,
      thisMonth,
      thisDate - thisDay - 7,
      "00",
      "00",
      "00",
      "00"
    );
    const lastSaturday = new Date(
      thisYear,
      thisMonth,
      thisDate - thisDay - 1,
      "23",
      "59",
      "59",
      "00"
    );

    selectFrom(lastSunday);
    selectTo(lastSaturday);
    setToggled(false);
  } else if (selected === "LastSeven" && toggled === true) {
    selectFrom(
      new Date(thisYear, thisMonth, thisDate - 6, "00", "00", "00", "00")
    );
    selectTo(new Date(thisYear, thisMonth, thisDate, "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected === "LastThree" && toggled === true) {
    selectFrom(
      new Date(thisYear, thisMonth, thisDate - 2, "00", "00", "00", "00")
    );
    selectTo(new Date(thisYear, thisMonth, thisDate, "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected === "CurrentMonth" && toggled === true) {
    selectFrom(new Date(thisYear, thisMonth, "01", "00", "00", "00", "00"));
    selectTo(new Date(thisYear, thisMonth, thisDate));
    setToggled(false);
  } else if (selected === "PreviousMonth" && toggled === true) {
    selectFrom(new Date(thisYear, thisMonth - 1, "01", "00", "00", "00", "00"));
    selectTo(new Date(thisYear, thisMonth, "0", "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected === "CurrentYear" && toggled === true) {
    setFrom(new Date(thisYear, "01", "00", "00", "00", "00"));
    setTo(new Date(thisYear, "0", "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected === "PreviousYear" && toggled === true) {
    setFrom(new Date(thisYear - 1, "01", "00", "00", "00", "00"));
    setTo(new Date(thisYear, "0", "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected === "Custom" && toggled === true) {
    setToggled(false);
  }

  const handleDataPush = (batchDetails, machineTypeSlNo) => {
    console.log(batchDetails);
    const customPageSize = {
      width: 210,
      height: 297, // A4 height
    };

    const doc = new jsPDF({
      unit: "mm",
      format: [customPageSize.width, customPageSize.height],
    });

    // Set the custom font as the active font
    doc.setFont("Times New Roman");
    doc.setFontSize(16);
    if (batchDetails.length > 0) {
      for (let i = 0; i < batchDetails.length; i++) {
        // Add a new page for each iteration (you can adjust the number of pages as needed)
        if (i !== 0) {
          doc.addPage();
        }
        if (
          batchDetails[i].m_5 === "" ||
          batchDetails[i].m_6 === "" ||
          batchDetails[i].m_7 === "" ||
          batchDetails[i].m_8 === ""
        ) {
          doc.addImage(imgwhite, "JPEG", 0, -15, 50, 50);
          {
            const text = "Schwing Stetter (India) Pvt. Ltd.";
            const x = 60;
            const y = 12;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(18);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
            const lineX1 = 10; // X-coordinate of the starting point
            const lineY1 = 50; // Y-coordinate of the starting point
            const lineX2 = 200; // X-coordinate of the ending point
            const lineY2 = 50; // Y-coordinate of the ending point
            doc.setDrawColor(0); // R
            doc.setDrawColor(0); // G
            doc.setDrawColor(0); // B

            // Set the line width (adjust this value to change the thickness)
            doc.setLineWidth(0.01);
            doc.line(lineX1, lineY1, lineX2, lineY2);

            const lineX3 = 10; // X-coordinate of the starting point
            const lineY3 = 98; // Y-coordinate of the starting point
            const lineX4 = 200; // X-coordinate of the ending point
            const lineY4 = 98; // Y-coordinate of the ending point
            doc.setDrawColor(0); // R
            doc.setDrawColor(0); // G
            doc.setDrawColor(0); // B

            // Set the line width (adjust this value to change the thickness)
            doc.setLineWidth(0.1);
            doc.line(lineX3, lineY3, lineX4, lineY4);
            if (
              batchDetails[i].m_5 === "" ||
              batchDetails[i].m_6 === "" ||
              batchDetails[i].m_7 === "" ||
              batchDetails[i].m_8 === ""
            ) {
              const lineX5 = 10; // X-coordinate of the starting point
              const lineY5 = 170; // Y-coordinate of the starting point
              const lineX6 = 200; // X-coordinate of the ending point
              const lineY6 = 170; // Y-coordinate of the ending point
              doc.setDrawColor(0); // R
              doc.setDrawColor(0); // G
              doc.setDrawColor(0); // B

              // Set the line width (adjust this value to change the thickness)
              doc.setLineWidth(0.1);
              doc.line(lineX5, lineY5, lineX6, lineY6);
            } else {
              const lineX5 = 10; // X-coordinate of the starting point
              const lineY5 = 170; // Y-coordinate of the starting point
              const lineX6 = 230; // X-coordinate of the ending point
              const lineY6 = 170; // Y-coordinate of the ending point
              doc.setDrawColor(0); // R
              doc.setDrawColor(0); // G
              doc.setDrawColor(0); // B

              // Set the line width (adjust this value to change the thickness)
              doc.setLineWidth(0.1);
              doc.line(lineX5, lineY5, lineX6, lineY6);
            }

            const lineX7 = 10; // X-coordinate of the starting point
            const lineY7 = 198; // Y-coordinate of the starting point
            const lineX8 = 200; // X-coordinate of the ending point
            const lineY8 = 198; // Y-coordinate of the ending point
            doc.setDrawColor(0); // R
            doc.setDrawColor(0); // G
            doc.setDrawColor(0); // B

            // Set the line width (adjust this value to change the thickness)
            doc.setLineWidth(0.1);
            doc.line(lineX7, lineY7, lineX8, lineY8);

            const lineX0 = 10; // X-coordinate of the starting point
            const lineY0 = 280; // Y-coordinate of the starting point
            const lineX01 = 200; // X-coordinate of the ending point
            const lineY02 = 280; // Y-coordinate of the ending point
            doc.setDrawColor(0); // R
            doc.setDrawColor(0); // G
            doc.setDrawColor(0); // B

            // Set the line width (adjust this value to change the thickness)
            doc.setLineWidth(0.1);
            doc.line(lineX0, lineY0, lineX01, lineY02);
          }

          {
            const text = "Batch Report";
            const x = 85;
            const y = 20;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }

          {
            const text = "Machine Type";
            const x = 10;
            const y = 30;
            const offset = 0.1; // Adjust the offset as needed
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + machineTypeSlNo.mac_type;
            const x = 50;
            const y = 30;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Machine Sl.No";
            const x = 110;
            const y = 30;
            const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + machineTypeSlNo.mac_sl;
            const x = 150;
            const y = 30;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "From";
            const x = 10;
            const y = 40;
            doc.setFontSize(16);
            const offset = 0.1; // Adjust the offset as needed
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + dayjs(fromDate).format("YYYY-MM-DD");
            const x = 50;
            const y = 40;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "To";
            const x = 110;
            const y = 40;
            doc.setFontSize(16);
            const offset = 0.1; // Adjust the offset as needed
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + dayjs(toDate).format("YYYY-MM-DD");
            const x = 150;
            const y = 40;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Batch No";
            const x = 10;
            const y = 60;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].b_no;
            const x = 50;
            const y = 60;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Start";
            const x = 10;
            const y = 70;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].b_st;
            const x = 50;
            const y = 70;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Operator";
            const x = 10;
            const y = 80;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].op_id;
            const x = 50;
            const y = 80;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Recipe";
            const x = 10;
            const y = 90;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].recp_na;
            const x = 50;
            const y = 90;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Date";
            const x = 110;
            const y = 60;
            doc.setFontSize(16);
            const offset = 0.1; // Adjust the offset as needed
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].b_date;
            const x = 150;
            const y = 60;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "End";
            const x = 110;
            const y = 70;
            doc.setFontSize(16);
            const offset = 0.1; // Adjust the offset as needed
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].b_ed;
            const x = 150;
            const y = 70;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Dest";
            const x = 110;
            const y = 80;
            doc.setFontSize(16);
            const offset = 0.1; // Adjust the offset as needed
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].dest;
            const x = 150;
            const y = 80;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Prod.Qty(Cu.m)";
            const x = 110;
            const y = 90;
            doc.setFontSize(16);
            const offset = 0.1; // Adjust the offset as needed
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].vol;
            const x = 150;
            const y = 90;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Product";
            const x = 25;
            const y = 110;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].m_1;
            const x = 25;
            const y = 120;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].m_2;
            const x = 25;
            const y = 130;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].m_3;
            const x = 25;
            const y = 140;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].m_4;
            const x = 25;
            const y = 150;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].m_5;
            const x = 25;
            const y = 160;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Target";
            const x = 90;
            const y = 110;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].t_1;
            const x = 90;
            const y = 120;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].t_2;
            const x = 90;
            const y = 130;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].t_3;
            const x = 90;
            const y = 140;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].t_4;
            const x = 90;
            const y = 150;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          if (batchDetails[i].m_5 === "") {
            const text = "";
            const x = 90;
            const y = 150;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          } else {
            const text = batchDetails[i].t_5;
            const x = 90;
            const y = 160;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
          }

          {
            const text = "Actual";
            const x = 155;
            const y = 110;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].a_1;
            const x = 155;
            const y = 120;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].a_2;
            const x = 155;
            const y = 130;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].a_3;
            const x = 155;
            const y = 140;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].a_4;
            const x = 155;
            const y = 150;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          if (batchDetails[i].m_5 === "") {
            const text = "";
            const x = 155;
            const y = 150;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
          } else {
            const text = batchDetails[i].a_5;
            const x = 155;
            const y = 160;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Total (Kg)";
            const x = 25;
            const y = 180;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].tot_tar.toString();
            const x = 90;
            const y = 180;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].tot_act.toString();
            const x = 155;
            const y = 180;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Total (M3)";
            const x = 25;
            const y = 190;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].tot_tar_m;
            const x = 90;
            const y = 190;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].tot_act_m;
            const x = 155;
            const y = 190;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Copyrights @ SCHWING Stetter";
            const x = 122;
            const y = 285;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
        } else {
          doc.addImage(imgwhite, "JPEG", 0, -15, 50, 50);
          {
            const text = "Schwing Stetter (India) Pvt. Ltd.";
            const x = 60;
            const y = 12;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(18);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
            const lineX1 = 10; // X-coordinate of the starting point
            const lineY1 = 50; // Y-coordinate of the starting point
            const lineX2 = 200; // X-coordinate of the ending point
            const lineY2 = 50; // Y-coordinate of the ending point
            doc.setDrawColor(0); // R
            doc.setDrawColor(0); // G
            doc.setDrawColor(0); // B

            // Set the line width (adjust this value to change the thickness)
            doc.setLineWidth(0.01);
            doc.line(lineX1, lineY1, lineX2, lineY2);

            const lineX3 = 10; // X-coordinate of the starting point
            const lineY3 = 98; // Y-coordinate of the starting point
            const lineX4 = 200; // X-coordinate of the ending point
            const lineY4 = 98; // Y-coordinate of the ending point
            doc.setDrawColor(0); // R
            doc.setDrawColor(0); // G
            doc.setDrawColor(0); // B

            // Set the line width (adjust this value to change the thickness)
            doc.setLineWidth(0.1);
            doc.line(lineX3, lineY3, lineX4, lineY4);

            const lineX5 = 10; // X-coordinate of the starting point
            const lineY5 = 170; // Y-coordinate of the starting point
            const lineX6 = 200; // X-coordinate of the ending point
            const lineY6 = 170; // Y-coordinate of the ending point
            doc.setDrawColor(0); // R
            doc.setDrawColor(0); // G
            doc.setDrawColor(0); // B

            // Set the line width (adjust this value to change the thickness)
            doc.setLineWidth(0.1);
            doc.line(lineX5, lineY5, lineX6, lineY6);

            const lineX7 = 10; // X-coordinate of the starting point
            const lineY7 = 198; // Y-coordinate of the starting point
            const lineX8 = 200; // X-coordinate of the ending point
            const lineY8 = 198; // Y-coordinate of the ending point
            doc.setDrawColor(0); // R
            doc.setDrawColor(0); // G
            doc.setDrawColor(0); // B

            // Set the line width (adjust this value to change the thickness)
            doc.setLineWidth(0.1);
            doc.line(lineX7, lineY7, lineX8, lineY8);

            const lineX0 = 10; // X-coordinate of the starting point
            const lineY0 = 280; // Y-coordinate of the starting point
            const lineX01 = 200; // X-coordinate of the ending point
            const lineY02 = 280; // Y-coordinate of the ending point
            doc.setDrawColor(0); // R
            doc.setDrawColor(0); // G
            doc.setDrawColor(0); // B

            // Set the line width (adjust this value to change the thickness)
            doc.setLineWidth(0.1);
            doc.line(lineX0, lineY0, lineX01, lineY02);
          }

          {
            const text = "BATCH REPORT";
            const x = 80;
            const y = 20;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }

          {
            const text = "Machine Type";
            const x = 10;
            const y = 30;
            const offset = 0.1; // Adjust the offset as needed
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": MT30";
            const x = 50;
            const y = 30;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Machine Sl.No";
            const x = 110;
            const y = 30;
            const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": 20";
            const x = 150;
            const y = 30;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "From";
            const x = 10;
            const y = 40;
            doc.setFontSize(16);
            const offset = 0.1; // Adjust the offset as needed
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": 20/09/2022";
            const x = 50;
            const y = 40;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "TO";
            const x = 110;
            const y = 40;
            doc.setFontSize(16);
            const offset = 0.1; // Adjust the offset as needed
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": 20/09/2022";
            const x = 150;
            const y = 40;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Batch No";
            const x = 10;
            const y = 60;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].b_no;
            const x = 50;
            const y = 60;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Start";
            const x = 10;
            const y = 70;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].b_st;
            const x = 50;
            const y = 70;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Operator";
            const x = 10;
            const y = 80;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].op_id;
            const x = 50;
            const y = 80;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Recipe";
            const x = 10;
            const y = 90;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].recp_na;
            const x = 50;
            const y = 90;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Date";
            const x = 110;
            const y = 60;
            doc.setFontSize(16);
            const offset = 0.1; // Adjust the offset as needed
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].b_date;
            const x = 150;
            const y = 60;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "End";
            const x = 110;
            const y = 70;
            doc.setFontSize(16);
            const offset = 0.1; // Adjust the offset as needed
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].b_ed;
            const x = 150;
            const y = 70;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Dest";
            const x = 110;
            const y = 80;
            doc.setFontSize(16);
            const offset = 0.1; // Adjust the offset as needed
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].dest;
            const x = 150;
            const y = 80;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Prod.Qty(Cu.m)";
            const x = 110;
            const y = 90;
            doc.setFontSize(16);
            const offset = 0.1; // Adjust the offset as needed
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = ": " + batchDetails[i].vol;
            const x = 150;
            const y = 90;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Product";
            const x = 25;
            const y = 110;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].m_1;
            const x = 25;
            const y = 120;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].m_2;
            const x = 25;
            const y = 130;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].m_3;
            const x = 25;
            const y = 140;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].m_4;
            const x = 25;
            const y = 150;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].m_5;
            const x = 25;
            const y = 160;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].m_6;
            const x = 25;
            const y = 170;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].m_7;
            const x = 25;
            const y = 180;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].m_8;
            const x = 25;
            const y = 190;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Target";
            const x = 90;
            const y = 110;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].t_1;
            const x = 90;
            const y = 120;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].t_2;
            const x = 90;
            const y = 130;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].t_3;
            const x = 90;
            const y = 140;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].t_4;
            const x = 90;
            const y = 150;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].t_5;
            const x = 90;
            const y = 160;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
          }
          {
            const text = batchDetails[i].t_6;
            const x = 90;
            const y = 170;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
          }
          {
            const text = batchDetails[i].t_7;
            const x = 90;
            const y = 180;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
          }
          {
            const text = batchDetails[i].t_8;
            const x = 90;
            const y = 190;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
          }

          {
            const text = "Actual";
            const x = 155;
            const y = 110;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].a_1;
            const x = 155;
            const y = 120;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].a_2;
            const x = 155;
            const y = 130;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].a_3;
            const x = 155;
            const y = 140;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].a_4;
            const x = 155;
            const y = 150;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].a_5;
            const x = 155;
            const y = 160;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].a_6;
            const x = 155;
            const y = 170;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].a_7;
            const x = 155;
            const y = 180;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].a_8;
            const x = 155;
            const y = 190;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Total (Kg)";
            const x = 25;
            const y = 210;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].tot_tar.toString();
            const x = 90;
            const y = 210;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].tot_act.toString();
            const x = 155;
            const y = 210;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Total (M3)";
            const x = 25;
            const y = 220;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].tot_tar_m;
            const x = 90;
            const y = 220;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = batchDetails[i].tot_act_m;
            const x = 155;
            const y = 220;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          {
            const text = "Copyrights @ SCHWING Stetter";
            const x = 122;
            const y = 285;
            const offset = 0.05; // Adjust the offset as needed
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
        }
      }
    } else {
      const text = "Data is not Available";
      const x = 70;
      const y = 100;
      const offset = 0.05; // Adjust the offset as needed
      doc.setFontSize(25);
      doc.text(text, x, y);
      doc.text(text, x + offset, y + offset);
    }

    const pdfDataUri = doc.output("datauristring");

    document.getElementById("pdf-iframe").src = pdfDataUri;
  };

  return (
    <Grid>
      <>
        <Modal open={modalOpen} onClose={handleClose}>
          <Box sx={style}>
            <Grid container sx={{ width: "100%", height: "100%" }}>
              <Grid
                item
                xs={12}
                sx={{
                  backgroundColor: `${selectedTheme.main}`,
                  borderTopLeftRadius: `5px`,
                  borderTopRightRadius: `5px`,
                  color: `${selectedTheme.fontColor}`,
                  fontSize: 20,
                  height: 60,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Grid item xs={11} textAlign={"center"}>
                  Generate
                </Grid>
                <Grid item xs={1}>
                  <Button
                    sx={{
                      borderRadius: "20px",
                      minWidth: "10px",
                      "&:hover": { backgroundColor: `${selectedTheme.hover}` },
                    }}
                    onClick={() => {
                      handleClose();
                    }}
                  >
                    <CloseIcon
                      style={{ color: `${selectedTheme.fontColor}` }}
                    />
                  </Button>
                </Grid>
              </Grid>
              <Grid
                item
                xs={12}
                sx={{
                  mt: 0.8,
                  mb: 0.8,
                  pl: 1,
                  pr: 1,
                  display: "flex",
                  justifyContent: "space-around",
                }}
              >
                <Grid item={6}>
                  <FormControl>
                    <DateSelectBtn
                      fontcolor={selectedTheme.fontColor}
                      bgcolor={selectedTheme.main}
                      hover={selectedTheme.hover}
                      onClick={handleCurrentWeek}
                    >
                      Current Week
                    </DateSelectBtn>
                    <DateSelectBtn
                      fontcolor={selectedTheme.fontColor}
                      bgcolor={selectedTheme.main}
                      hover={selectedTheme.hover}
                      onClick={handlePrevWeek}
                    >
                      Previous Week
                    </DateSelectBtn>
                    <DateSelectBtn
                      fontcolor={selectedTheme.fontColor}
                      bgcolor={selectedTheme.main}
                      hover={selectedTheme.hover}
                      onClick={handleLastSeven}
                    >
                      Last 7 days
                    </DateSelectBtn>
                    <DateSelectBtn
                      fontcolor={selectedTheme.fontColor}
                      bgcolor={selectedTheme.main}
                      hover={selectedTheme.hover}
                      onClick={handleCurrentMonth}
                    >
                      Current Month
                    </DateSelectBtn>
                    <DateSelectBtn
                      fontcolor={selectedTheme.fontColor}
                      bgcolor={selectedTheme.main}
                      hover={selectedTheme.hover}
                      onClick={handlePreviousMonth}
                    >
                      Previous Month
                    </DateSelectBtn>
                    <DateSelectBtn
                      fontcolor={selectedTheme.fontColor}
                      bgcolor={selectedTheme.main}
                      hover={selectedTheme.hover}
                      onClick={handleCustom}
                    >
                      Custom
                    </DateSelectBtn>
                  </FormControl>
                </Grid>
                <Grid item xs={6}>
                  <Grid item xs={12} style={{ position: "relative" }}>
                    <Grid>
                      <Grid sx={{ fontSize: 20, mt: 6 }}>From:</Grid>
                      <Grid sx={{ width: "90%" }}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          {enableCalender === true ? (
                            <DatePicker
                              slotProps={{
                                layout: {
                                  sx: {
                                    [`.${pickersLayoutClasses.contentWrapper}`]:
                                      {
                                        "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                          {
                                            fontSize: "1.1rem",
                                          },
                                        "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                          {
                                            fontSize: "1rem",
                                          },
                                        "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                          {
                                            fontSize: "1rem",
                                            fontWeight: "bold",
                                            color: `${selectedTheme.main}`,
                                          },
                                      },
                                  },
                                },
                              }}
                              format="YYYY/MM/DD"
                              value={dayjs(fromDate)}
                              onChange={selectFrom}
                            />
                          ) : (
                            <DatePicker
                              disabled
                              slotProps={{
                                layout: {
                                  sx: {
                                    [`.${pickersLayoutClasses.contentWrapper}`]:
                                      {
                                        "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                          {
                                            fontSize: "1.1rem",
                                          },
                                        "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                          {
                                            fontSize: "1rem",
                                          },
                                        "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                          {
                                            fontSize: "1rem",
                                            fontWeight: "bold",
                                            color: `${selectedTheme.main}`,
                                          },
                                      },
                                  },
                                },
                              }}
                              format="YYYY/MM/DD"
                              value={dayjs(fromDate)}
                              onChange={selectFrom}
                            />
                          )}
                        </LocalizationProvider>
                      </Grid>
                    </Grid>
                    <Grid style={{ marginTop: 5 }}>
                      <Grid sx={{ fontSize: 20, mb: 1 }}>To:</Grid>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        {enableCalender === true ? (
                          <DatePicker
                            slotProps={{
                              layout: {
                                sx: {
                                  [`.${pickersLayoutClasses.contentWrapper}`]: {
                                    "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                      {
                                        fontSize: "1.1rem",
                                      },
                                    "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                      {
                                        fontSize: "1rem",
                                      },
                                    "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                      {
                                        fontSize: "1rem",
                                        fontWeight: "bold",
                                        color: `${selectedTheme.main}`,
                                      },
                                  },
                                },
                              },
                            }}
                            format="YYYY/MM/DD"
                            value={dayjs(toDate)}
                            onChange={selectTo}
                          />
                        ) : (
                          <DatePicker
                            disabled
                            slotProps={{
                              layout: {
                                sx: {
                                  [`.${pickersLayoutClasses.contentWrapper}`]: {
                                    "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                      {
                                        fontSize: "1.1rem",
                                      },
                                    "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                      {
                                        fontSize: "1rem",
                                      },
                                    "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                      {
                                        fontSize: "1rem",
                                        fontWeight: "bold",
                                        color: `${selectedTheme.main}`,
                                      },
                                  },
                                },
                              },
                            }}
                            format="YYYY/MM/DD"
                            value={dayjs(toDate)}
                            onChange={selectTo}
                          />
                        )}
                      </LocalizationProvider>
                    </Grid>
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    sx={{
                      height: 170,
                      display: "flex",
                      justitifyContent: "space-around",
                      alignItems: "center",
                      mt: 1,
                    }}
                  >
                    <Grid item xs={6}>
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        sx={{ width: 125 }}
                        onClick={handleClose}
                      >
                        Cancel
                      </DateSelectBtn>
                    </Grid>
                    <Grid item xs={6}>
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        sx={{ width: 125 }}
                        onClick={() => {
                          handlePdfRender();
                        }}
                      >
                        {loading === true ? <CircularProgress /> : "View Pdf"}
                      </DateSelectBtn>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Modal>
      </>
      <Grid item xs={12} sx={{ fontSize: 25, height: "100%" }}>
        <Paper>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell
                    colSpan={5}
                    sx={{
                      textAlign: "center",
                      fontSize: "2rem",
                      fontWeight: "bold",
                      borderBottom: "2px solid black",
                      fontFamily: "Times New Roman",
                    }}
                  >
                    Batch Report
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell sx={{ width: "25%", borderBottom: "none" }}>
                    <FormControl sx={{ paddingTop: "8px" }} fullWidth>
                      <Select
                        displayEmpty
                        value={changeItem}
                        onChange={(e) => changeMachine(e.target.value)}
                      >
                        <MenuItem disabled value="">
                          <em>Select Machine Name</em>
                        </MenuItem>
                        {itemList &&
                          itemList.map((item, key) => (
                            <MenuItem key={key} value={item.mac_code}>
                              {item.mac_name}
                            </MenuItem>
                          ))}
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "25%",
                      borderBottom: "none",
                    }}
                  >
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DemoContainer components={["DatePicker"]}>
                        <DatePicker
                          disabled
                          openTo="day"
                          format="YYYY/MM/DD"
                          slotProps={{
                            layout: {
                              sx: {
                                [`.${pickersLayoutClasses.toolBar}`]: {
                                  "& .MuiInputBase-input-MuiOutlinedInput-input":
                                    {
                                      fontSize: "5rem !important",
                                    },
                                },

                                [`.${pickersLayoutClasses.contentWrapper}`]: {
                                  "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                    {
                                      fontSize: "1rem !important",
                                    },
                                  "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                    {
                                      fontSize: "1rem !important",
                                    },
                                  "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                    {
                                      fontSize: "1rem !important",
                                      fontWeight: "bold !important",
                                      color: "GrayText",
                                    },
                                  "& .MuiInputBase-input-MuiOutlinedInput-input":
                                    {
                                      fontSize: "5rem !important",
                                    },
                                },
                              },
                            },
                          }}
                          className="datepicker"
                          value={dayjs(fromDate)}
                          onChange={selectFrom}
                          label="Select From Date"
                        />
                      </DemoContainer>
                    </LocalizationProvider>
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "25%",
                      borderBottom: "none",
                    }}
                  >
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DemoContainer components={["DatePicker"]}>
                        <DatePicker
                          disabled
                          openTo="day"
                          format="YYYY/MM/DD"
                          slotProps={{
                            layout: {
                              sx: {
                                [`.${pickersLayoutClasses.contentWrapper}`]: {
                                  "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                    {
                                      fontSize: "1.1rem !important",
                                    },
                                  "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                    {
                                      fontSize: "1rem !important",
                                    },
                                  "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                    {
                                      fontSize: "1rem !important",
                                      fontWeight: "bold !important",
                                      color: "GrayText",
                                    },
                                },
                              },
                            },
                          }}
                          className="datepicker"
                          value={dayjs(toDate)}
                          onChange={selectTo}
                          label="Select to Date"
                        />
                      </DemoContainer>
                    </LocalizationProvider>
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ width: "10%", borderBottom: "none" }}
                  >
                    <Tooltip title="View Calender">
                      <CalendarMonthIcon
                        onClick={handleCalenderOpen}
                        sx={{
                          width: "50px",
                          height: "50px",
                          color: selectedTheme.main,
                          mt: 1,
                          cursor: "pointer",
                        }}
                      />
                    </Tooltip>
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ width: "10%", borderBottom: "none" }}
                  >
                    <Button
                      disabled
                      sx={{
                        textTransform: "capitalize",
                        fontSize: "1.5rem",
                        color: selectedTheme.fontColor,
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                        whiteSpace: "nowrap",
                        "&:hover": {
                          backgroundColor: selectedTheme.hover,
                        },
                      }}
                    >
                      Excel Download
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
        {open === true ? (
          <Grid
            item
            xs={12}
            sx={{ height: "100%", marginTop: "1rem" }}
            className="center"
          >
            <div
              id="pdf-container"
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
                marginLeft: "14%",
              }}
            >
              <iframe
                id="pdf-iframe"
                title="Generated PDF"
                width="1200"
                height="790px"
                frameBorder="0"
                style={{ borderRadius: 20 }}
              ></iframe>
            </div>
          </Grid>
        ) : (
          ""
        )}
      </Grid>
    </Grid>
  );
};

export default SlmBatchReport;
