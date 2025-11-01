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
import Radio from "@mui/joy/Radio";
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
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { DateSelectBtn } from "../../../../Styles/Styles";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import CloseIcon from "@mui/icons-material/Close";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";
import { useLocation } from "react-router-dom";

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
const ExcavatorRunHrsReport = () => {
  const [from, setFrom] = useState(dayjs());
  const [to, setTo] = useState(null);
  const [open, setOpen] = useState(false);
  const [downloadButtonOpen, SetDownloadButtonOpen] = useState(false);
  const [runHoursReportDetails, setRunHoursReportDetails] = useState("");
  const [machineTypeSlNo, setMachineTypeSlNo] = useState([]);
  const currentMonth = dayjs(from).startOf("year");
  const maxDays = currentMonth.endOf("year");
  const [selected, setSelected] = useState("Custom");
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [toggled, setToggled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [liveCode, setLiveCode] = useState("");

  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [selectedValue, setSelectedValue] = React.useState("a");
  const [enableCalender, setEnableCalender] = useState(false);
  const who = useSelector((state) => state.defaultAsset.who);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const [itemList, setItemList] = useState("");
  const [changeItem, setChangeItem] = useState("");

  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access i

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

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };
  const handleClose = () => setModalOpen(false);
  const handleCalenderOpen = (id) => {
    setModalOpen(true);
  };

  const url =
    "https://customer-api.xcmgindia.com/RestServiceImpl.svc/P003_reports";

  const handlePdfRender = () => {
    if (selectedValue === "a") {
      var MprodCode =
        who === "customer"
          ? item.prod_code.toUpperCase()
          : item.assignedCode.toUpperCase();
      var MmacCode = item.mac_code.toUpperCase();
      var MliveCode = item.live_table;
      //setLiveCode(MliveCode.toUpperCase());
      setLoading(true);
      const params = {
        prod: MprodCode,
        mac: MmacCode,
        json_type: "day",
        st_date: dayjs(fromDate).format("YYYY-MM-DD"),
        end_date: dayjs(toDate).format("YYYY-MM-DD"),
        r_id: "R07",
      };
      axios

        .post(url, params, {
          headers: {
            "Content-Type": "application/text",
          },
        })
        .then((res) => {
          const JsonData = JSON.parse(res.data);
          //console.log(JsonData);
          const rowData = JsonData.data[0].rowData;
          setRunHoursReportDetails(rowData);
          setMachineTypeSlNo(JsonData);
          setLiveCode(MliveCode.toUpperCase());
          handleDataPush(rowData, JsonData);
          setLoading(false);
          setModalOpen(false);
        })
        .catch((error) => {
          console.error("Error: ", error);
        });
      setLiveCode(MliveCode.toUpperCase());
      setOpen(true);
      SetDownloadButtonOpen(true);
    } else {
      var MprodCode =
        who === "customer"
          ? item.prod_code.toUpperCase()
          : item.assignedCode.toUpperCase();
      var MmacCode = item.mac_code.toUpperCase();
      var MliveCode = item.live_table;
      setLoading(true);
      //setLiveCode(MliveCode.toUpperCase());
      const params = {
        prod: MprodCode,
        mac: MmacCode,
        json_type: "year",
        st_date: dayjs(currentMonth).format("YYYY-MM-DD"),
        r_id: "R07",
      };
      axios

        .post(url, params, {
          headers: {
            "Content-Type": "application/text",
          },
        })
        .then((res) => {
          const JsonData = JSON.parse(res.data);
          //console.log(JsonData);
          const rowData = JsonData.data[0].rowData;
          setRunHoursReportDetails(rowData);
          setMachineTypeSlNo(JsonData);
          setLiveCode(MliveCode.toUpperCase());
          handleDataPush(rowData, JsonData);
          setLoading(false);
          setModalOpen(false);
        })
        .catch((error) => {
          console.error("Error: ", error);
        });
      setLiveCode(MliveCode.toUpperCase());
      setOpen(true);
      SetDownloadButtonOpen(true);
    }
  };

  useEffect(() => {
    if (liveCode) {
      // MliveCode is available, proceed to render the PDF
      handlePdfRender(liveCode);
    }
  }, [liveCode]);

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

  const handleDataPush = (runHoursReportDetails, machineTypeSlNo) => {
    const customPageSize = {
      width: 210,
      height: 297, // A4 height
    };

    const doc = new jsPDF({
      unit: "mm",
      format: [customPageSize.width, customPageSize.height],
    });

    doc.setFont("Times New Roman");
    doc.setFontSize(16);

    const itemsPerPage = 15;
    let pageCounter = 0;
    if (runHoursReportDetails.length > 0) {
      for (let i = 0; i < runHoursReportDetails.length; i += itemsPerPage) {
        if (pageCounter > 0) {
          doc.addPage();
        }
        if (liveCode === "E001" || liveCode === "E003") {
          if (selectedValue === "a") {
            doc.addImage(imgwhite, "JPEG", 0, -15, 50, 50);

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
            doc.setLineWidth(0.01);
            doc.line(lineX1, lineY1, lineX2, lineY2);

            const lineX3 = 10; // X-coordinate of the starting point
            const lineY3 = 265; // Y-coordinate of the starting point
            const lineX4 = 200; // X-coordinate of the ending point
            const lineY4 = 265; // Y-coordinate of the ending point
            doc.setDrawColor(0); // R
            doc.setDrawColor(0); // G
            doc.setDrawColor(0); // B
            doc.setLineWidth(0.01);
            doc.line(lineX3, lineY3, lineX4, lineY4);

            {
              const text = "Run Hours Report";
              const x = 75;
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
            if (selectedValue === "a") {
              {
                const text = ": " + dayjs(fromDate).format("YYYY-MM-DD");
                const x = 50;
                const y = 40;
                //const offset = 0.1; // Adjust the offset as needed
                doc.setFontSize(12);
                doc.text(text, x, y);
                //doc.text(text, x + offset, y + offset);
              }
            } else {
              const text = ": " + dayjs(currentMonth).format("YYYY-MM-DD");
              const x = 50;
              const y = 40;
              //const offset = 0.1; // Adjust the offset as needed
              doc.setFontSize(12);
              doc.text(text, x, y);
              //doc.text(text, x + offset, y + offset);}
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
            if (selectedValue === "a") {
              {
                const text = ": " + dayjs(toDate).format("YYYY-MM-DD");
                const x = 150;
                const y = 40;
                //const offset = 0.1; // Adjust the offset as needed
                doc.setFontSize(12);
                doc.text(text, x, y);
                //doc.text(text, x + offset, y + offset);
              }
            } else {
              const text = ": " + dayjs(maxDays).format("YYYY-MM-DD");
              const x = 150;
              const y = 40;
              //const offset = 0.1; // Adjust the offset as needed
              doc.setFontSize(12);
              doc.text(text, x, y);
              //doc.text(text, x + offset, y + offset);
            }
            if (selectedValue === "a") {
              {
                const text = "Date";
                const x = 10;
                const y = 60;
                const offset = 0.1;
                doc.setFontSize(16);
                doc.text(text, x, y);
                doc.text(text, x + offset, y + offset);
              }
            } else {
              {
                const text = "Month";
                const x = 10;
                const y = 60;
                const offset = 0.1;
                doc.setFontSize(16);
                doc.text(text, x, y);
                doc.text(text, x + offset, y + offset);
              }
            }
            {
              const text = "ON Hours";
              const x = 40;
              const y = 60;
              const offset = 0.1;
              doc.setFontSize(16);
              doc.text(text, x, y);
              doc.text(text, x + offset, y + offset);
            }
            {
              const text = "OFF Hours";
              const x = 70;
              const y = 60;
              const offset = 0.1;
              doc.setFontSize(16);
              doc.text(text, x, y);
              doc.text(text, x + offset, y + offset);
            }
            {
              const text = "H(M)";
              const x = 100;
              const y = 60;
              const offset = 0.1;
              doc.setFontSize(16);
              doc.text(text, x, y);
              doc.text(text, x + offset, y + offset);
            }
            {
              const text = "S(M)";
              const x = 120;
              const y = 60;
              const offset = 0.1;
              doc.setFontSize(16);
              doc.text(text, x, y);
              doc.text(text, x + offset, y + offset);
            }
            {
              const text = "L(M)";
              const x = 140;
              const y = 60;
              const offset = 0.1;
              doc.setFontSize(16);
              doc.text(text, x, y);
              doc.text(text, x + offset, y + offset);
            }
            {
              const text = "B(M)";
              const x = 160;
              const y = 60;
              const offset = 0.1;
              doc.setFontSize(16);
              doc.text(text, x, y);
              doc.text(text, x + offset, y + offset);
            }
            {
              const text = "Idle Hours";
              const x = 180;
              const y = 60;
              const offset = 0.1;
              doc.setFontSize(16);
              doc.text(text, x, y);
              doc.text(text, x + offset, y + offset);
            }
            for (
              let j = i;
              j < i + itemsPerPage && j < runHoursReportDetails.length;
              j++
            ) {
              const item = runHoursReportDetails[j];

              const textX = 10;
              const textY = 70 + (j % itemsPerPage) * 13;

              doc.setFontSize(12);
              doc.text(item.Dat_0.toString(), textX, textY);
              doc.text(item.Dat_1.toString(), textX + 52, textY, {
                align: "right",
              });
              doc.text(item.Dat_2.toString(), textX + 85, textY, {
                align: "right",
              });
              doc.text(item.Dat_3.toString(), textX + 102, textY, {
                align: "right",
              });
              doc.text(item.Dat_4.toString(), textX + 121, textY, {
                align: "right",
              });
              doc.text(item.Dat_5.toString(), textX + 141, textY, {
                align: "right",
              });
              doc.text(item.Dat_6.toString(), textX + 161, textY, {
                align: "right",
              });
              doc.text(item.Dat_7.toString(), textX + 193, textY, {
                align: "right",
              });
            }
            pageCounter++;
            {
              const text = "Copyrights @ SCHWING Stetter";
              const x = 120;
              const y = 270;
              const offset = 0.05;
              doc.setFontSize(16);
              doc.text(text, x, y);
              doc.text(text, x + offset, y + offset);
            }
          } else {
            doc.addImage(imgwhite, "JPEG", 0, -15, 50, 50);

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
            doc.setLineWidth(0.01);
            doc.line(lineX1, lineY1, lineX2, lineY2);

            const lineX3 = 10; // X-coordinate of the starting point
            const lineY3 = 265; // Y-coordinate of the starting point
            const lineX4 = 200; // X-coordinate of the ending point
            const lineY4 = 265; // Y-coordinate of the ending point
            doc.setDrawColor(0); // R
            doc.setDrawColor(0); // G
            doc.setDrawColor(0); // B
            doc.setLineWidth(0.01);
            doc.line(lineX3, lineY3, lineX4, lineY4);

            {
              const text = "Run Hours Report";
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
            if (selectedValue === "a") {
              {
                const text = ": " + dayjs(fromDate).format("YYYY-MM-DD");
                const x = 50;
                const y = 40;
                //const offset = 0.1; // Adjust the offset as needed
                doc.setFontSize(12);
                doc.text(text, x, y);
                //doc.text(text, x + offset, y + offset);
              }
            } else {
              const text = ": " + dayjs(currentMonth).format("YYYY-MM-DD");
              const x = 50;
              const y = 40;
              //const offset = 0.1; // Adjust the offset as needed
              doc.setFontSize(12);
              doc.text(text, x, y);
              //doc.text(text, x + offset, y + offset);}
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
            if (selectedValue === "a") {
              {
                const text = ": " + dayjs(toDate).format("YYYY-MM-DD");
                const x = 150;
                const y = 40;
                //const offset = 0.1; // Adjust the offset as needed
                doc.setFontSize(12);
                doc.text(text, x, y);
                //doc.text(text, x + offset, y + offset);
              }
            } else {
              const text = ": " + dayjs(maxDays).format("YYYY-MM-DD");
              const x = 150;
              const y = 40;
              //const offset = 0.1; // Adjust the offset as needed
              doc.setFontSize(12);
              doc.text(text, x, y);
              //doc.text(text, x + offset, y + offset);
            }
            if (selectedValue === "a") {
              {
                const text = "Date";
                const x = 20;
                const y = 60;
                const offset = 0.1;
                doc.setFontSize(16);
                doc.text(text, x, y);
                doc.text(text, x + offset, y + offset);
              }
            } else {
              {
                const text = "Month";
                const x = 20;
                const y = 60;
                const offset = 0.1;
                doc.setFontSize(16);
                doc.text(text, x, y);
                doc.text(text, x + offset, y + offset);
              }
            }
            {
              const text = "ON Hours";
              const x = 85;
              const y = 60;
              const offset = 0.1;
              doc.setFontSize(16);
              doc.text(text, x, y);
              doc.text(text, x + offset, y + offset);
            }
            {
              const text = "OFF Hours";
              const x = 155;
              const y = 60;
              const offset = 0.1;
              doc.setFontSize(16);
              doc.text(text, x, y);
              doc.text(text, x + offset, y + offset);
            }
            for (
              let j = i;
              j < i + itemsPerPage && j < runHoursReportDetails.length;
              j++
            ) {
              const item = runHoursReportDetails[j];

              const textX = 20;
              const textY = 70 + (j % itemsPerPage) * 13;

              doc.setFontSize(12);
              doc.text(item.Dat_0.toString(), textX, textY);
              doc.text(item.Dat_1.toString(), textX + 87, textY, {
                align: "right",
              });
              doc.text(item.Dat_2.toString(), textX + 160, textY, {
                align: "right",
              });
            }
            pageCounter++;
            {
              const text = "Copyrights @ SCHWING Stetter";
              const x = 120;
              const y = 270;
              const offset = 0.05;
              doc.setFontSize(16);
              doc.text(text, x, y);
              doc.text(text, x + offset, y + offset);
            }
          }
        } else {
          doc.addImage(imgwhite, "JPEG", 0, -15, 50, 50);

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
          doc.setLineWidth(0.01);
          doc.line(lineX1, lineY1, lineX2, lineY2);

          const lineX3 = 10; // X-coordinate of the starting point
          const lineY3 = 265; // Y-coordinate of the starting point
          const lineX4 = 200; // X-coordinate of the ending point
          const lineY4 = 265; // Y-coordinate of the ending point
          doc.setDrawColor(0); // R
          doc.setDrawColor(0); // G
          doc.setDrawColor(0); // B
          doc.setLineWidth(0.01);
          doc.line(lineX3, lineY3, lineX4, lineY4);

          {
            const text = "Run Hours Report";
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
          if (selectedValue === "a") {
            {
              const text = ": " + dayjs(fromDate).format("YYYY-MM-DD");
              const x = 50;
              const y = 40;
              //const offset = 0.1; // Adjust the offset as needed
              doc.setFontSize(12);
              doc.text(text, x, y);
              //doc.text(text, x + offset, y + offset);
            }
          } else {
            const text = ": " + dayjs(currentMonth).format("YYYY-MM-DD");
            const x = 50;
            const y = 40;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);}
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
          if (selectedValue === "a") {
            {
              const text = ": " + dayjs(toDate).format("YYYY-MM-DD");
              const x = 150;
              const y = 40;
              //const offset = 0.1; // Adjust the offset as needed
              doc.setFontSize(12);
              doc.text(text, x, y);
              //doc.text(text, x + offset, y + offset);
            }
          } else {
            const text = ": " + dayjs(maxDays).format("YYYY-MM-DD");
            const x = 150;
            const y = 40;
            //const offset = 0.1; // Adjust the offset as needed
            doc.setFontSize(12);
            doc.text(text, x, y);
            //doc.text(text, x + offset, y + offset);
          }
          if (selectedValue === "a") {
            {
              const text = "Date";
              const x = 20;
              const y = 60;
              const offset = 0.1;
              doc.setFontSize(16);
              doc.text(text, x, y);
              doc.text(text, x + offset, y + offset);
            }
          } else {
            {
              const text = "Month";
              const x = 20;
              const y = 60;
              const offset = 0.1;
              doc.setFontSize(16);
              doc.text(text, x, y);
              doc.text(text, x + offset, y + offset);
            }
          }
          {
            const text = "ON Hours";
            const x = 85;
            const y = 60;
            const offset = 0.1;
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          {
            const text = "OFF Hours";
            const x = 155;
            const y = 60;
            const offset = 0.1;
            doc.setFontSize(16);
            doc.text(text, x, y);
            doc.text(text, x + offset, y + offset);
          }
          for (
            let j = i;
            j < i + itemsPerPage && j < runHoursReportDetails.length;
            j++
          ) {
            const item = runHoursReportDetails[j];

            const textX = 20;
            const textY = 70 + (j % itemsPerPage) * 13;

            doc.setFontSize(12);
            doc.text(item.Dat_0.toString(), textX, textY);
            doc.text(item.Dat_1.toString(), textX + 87, textY, {
              align: "right",
            });
            doc.text(item.Dat_2.toString(), textX + 160, textY, {
              align: "right",
            });
          }
          pageCounter++;
          {
            const text = "Copyrights @ SCHWING Stetter";
            const x = 120;
            const y = 270;
            const offset = 0.05;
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
    // Display the generated PDF in the iframe

    document.getElementById("pdf-iframe").src = pdfDataUri;
  };

  const convertToCSV = () => {
    if (selectedValue === "a") {
      if (liveCode === "E001" || liveCode === "E003") {
        const csvData = [];
        const header = [
          "Date",
          "On Hrs",
          "Off Hrs",
          "H Mode",
          "S Mode",
          "L Mode",
          "B Mode",
          "Idle Hrs",
        ];
        csvData.push(header);

        runHoursReportDetails &&
          runHoursReportDetails.forEach((item, index) => {
            const rowData = [
              item.Dat_0,
              item.Dat_1,
              item.Dat_2,
              item.Dat_3,
              item.Dat_4,
              item.Dat_5,
              item.Dat_6,
              item.Dat_7,
            ];
            csvData.push(rowData);
          });

        const csv = Papa.unparse(csvData);
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Exc Run Hrs Report.csv";
        a.click();
        URL.revokeObjectURL(url);
      } else {
        const csvData = [];
        const header = ["Date", "On Hrs", "Off Hrs"];
        csvData.push(header);

        runHoursReportDetails &&
          runHoursReportDetails.forEach((item, index) => {
            const rowData = [item.Dat_0, item.Dat_1, item.Dat_2];
            csvData.push(rowData);
          });

        const csv = Papa.unparse(csvData);
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Exc Run Hrs Report.csv";
        a.click();
        URL.revokeObjectURL(url);
      }
    } else {
      if (liveCode === "E001" || liveCode === "E003") {
        const csvData = [];
        const header = [
          "Month",
          "On Hrs",
          "Off Hrs",
          "H Mode",
          "S Mode",
          "L Mode",
          "B Mode",
          "Idle Hrs",
        ];
        csvData.push(header);

        runHoursReportDetails &&
          runHoursReportDetails.forEach((item, index) => {
            const rowData = [
              item.Dat_0,
              item.Dat_1,
              item.Dat_2,
              item.Dat_3,
              item.Dat_4,
              item.Dat_5,
              item.Dat_6,
              item.Dat_7,
            ];
            csvData.push(rowData);
          });

        const csv = Papa.unparse(csvData);
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Exc Run Hrs Report.csv";
        a.click();
        URL.revokeObjectURL(url);
      } else {
        const csvData = [];
        const header = ["Date", "On Hrs", "Off Hrs"];
        csvData.push(header);

        runHoursReportDetails &&
          runHoursReportDetails.forEach((item, index) => {
            const rowData = [item.Dat_0, item.Dat_1, item.Dat_2];
            csvData.push(rowData);
          });

        const csv = Papa.unparse(csvData);
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Exc Run Hrs Report.csv";
        a.click();
        URL.revokeObjectURL(url);
      }
    }
  };

  const chunkArray = (arr, chunkSize) => {
    const pages = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      pages.push(arr.slice(i, i + chunkSize));
    }
    return pages;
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
                    {selectedValue === "b" ? (
                      <DateSelectBtn
                        disabled
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handleCurrentWeek}
                      >
                        Current Week
                      </DateSelectBtn>
                    ) : (
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handleCurrentWeek}
                      >
                        Current Week
                      </DateSelectBtn>
                    )}
                    {selectedValue === "b" ? (
                      <DateSelectBtn
                        disabled
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handlePrevWeek}
                      >
                        Previous Week
                      </DateSelectBtn>
                    ) : (
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handlePrevWeek}
                      >
                        Previous Week
                      </DateSelectBtn>
                    )}
                    {selectedValue === "b" ? (
                      <DateSelectBtn
                        disabled
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handleLastSeven}
                      >
                        Last 7 days
                      </DateSelectBtn>
                    ) : (
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handleLastSeven}
                      >
                        Last 7 days
                      </DateSelectBtn>
                    )}
                    {selectedValue === "b" ? (
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handleCurrentYear}
                      >
                        Current Year
                      </DateSelectBtn>
                    ) : (
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handleCurrentMonth}
                      >
                        Current Month
                      </DateSelectBtn>
                    )}
                    {selectedValue === "b" ? (
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handlePrevYear}
                      >
                        Previous Year
                      </DateSelectBtn>
                    ) : (
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        onClick={handlePreviousMonth}
                      >
                        Previous Month
                      </DateSelectBtn>
                    )}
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
                      <Box sx={{ display: "flex", gap: 5, mt: 1 }}>
                        <Radio
                          checked={selectedValue === "a"}
                          onChange={handleChange}
                          value="a"
                          name="radio-buttons"
                          slotProps={{ input: { "aria-label": "A" } }}
                          label="Day"
                          size="lg"
                        />

                        <Radio
                          checked={selectedValue === "b"}
                          onChange={handleChange}
                          value="b"
                          name="radio-buttons"
                          slotProps={{ input: { "aria-label": "B" } }}
                          label="Month"
                          size="lg"
                        />
                      </Box>
                    </Grid>
                    {selectedValue === "a" ? (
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
                    ) : (
                      ""
                    )}
                    {selectedValue === "a" ? (
                      <Grid style={{ marginTop: 5 }}>
                        <Grid sx={{ fontSize: 20, mb: 1 }}>To:</Grid>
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
                              value={dayjs(toDate)}
                              onChange={selectTo}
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
                              value={dayjs(toDate)}
                              onChange={selectTo}
                            />
                          )}
                        </LocalizationProvider>
                      </Grid>
                    ) : (
                      ""
                    )}
                    {selectedValue === "b" ? (
                      <Grid sx={{ width: "90%", mt: "28%" }}>
                        <Grid sx={{ fontSize: 20, mb: 1 }}>Year</Grid>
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
                              format="YYYY"
                              openTo="year"
                              views={["year"]}
                              value={dayjs(currentMonth)}
                              onChange={setFrom}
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
                              format="YYYY"
                              openTo="year"
                              views={["year"]}
                              value={dayjs(currentMonth)}
                              onChange={setFrom}
                            />
                          )}
                        </LocalizationProvider>
                      </Grid>
                    ) : (
                      ""
                    )}
                  </Grid>

                  <Grid
                    item
                    xs={12}
                    sx={{
                      height: 170,
                      display: "flex",
                      justitifyContent: "space-around",
                      alignItems: "center",
                      mt: selectedValue === "a" ? 1 : 7.2,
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
                    colSpan={6}
                    sx={{
                      textAlign: "center",
                      fontSize: "2rem",
                      fontWeight: "bold",
                      borderBottom: "2px solid black",
                      fontFamily: "Times New Roman",
                    }}
                  >
                    Run Hours Report
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell sx={{ width: "30%", borderBottom: "none" }}>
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
                    align="center"
                    sx={{ width: "10%", borderBottom: "none", pb: 1 }}
                  >
                    <Button
                      sx={{
                        minWidth: 128.23,
                        textTransform: "capitalize",
                        fontSize: "1.5rem",
                        color: selectedTheme.fontColor,
                        fontFamily: "Times New Roman",
                        backgroundColor: selectedTheme.main,
                      }}
                    >
                      {selectedValue === "a" ? "Day" : "Month"}
                    </Button>
                  </TableCell>
                  {selectedValue === "a" ? (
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
                  ) : (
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
                            format="YYYY"
                            openTo="year"
                            views={["year"]}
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
                            value={dayjs(currentMonth)}
                            onChange={setFrom}
                            label="Select From Date"
                          />
                        </DemoContainer>
                      </LocalizationProvider>
                    </TableCell>
                  )}

                  {selectedValue === "a" ? (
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
                  ) : (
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
                            format="YYYY"
                            openTo="year"
                            views={["year"]}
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
                            value={dayjs(maxDays)}
                            label="Select to Date"
                          />
                        </DemoContainer>
                      </LocalizationProvider>
                    </TableCell>
                  )}

                  <TableCell
                    align="center"
                    sx={{ width: "20%", borderBottom: "none" }}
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
                    sx={{ width: "20%", borderBottom: "none" }}
                  >
                    {downloadButtonOpen === true ? (
                      <Button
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
                        onClick={convertToCSV}
                      >
                        Excel Download
                      </Button>
                    ) : (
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
                    )}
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
export default ExcavatorRunHrsReport;
