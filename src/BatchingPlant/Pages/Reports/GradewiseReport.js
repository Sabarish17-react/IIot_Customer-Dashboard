import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/joy/CircularProgress";
import Grid from "@mui/material/Grid";
import { ReportSelectorTablePaper, SelectorGrid } from "../../Styles/Styles";
import { themes } from "../../Theme/themes";
import axios from "axios";
import { pickersLayoutClasses } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import Context from "../../Container/MonthContext";
import { useDispatch, useSelector } from "react-redux";
import { fetchPlants } from "../../../App/Features/PlantDropdownSlice";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import SchwingLogo from "../../Images/Schwing_Stetter_Logo.png";
import PDFGenerator from "../../PDF/GradeWiseReport/GrdewiseReportPage";

const tableHeadings = [
  {
    bno: "Material",
    bdate: "Set Weight",
    cid: "Actual Weight",
    rid: "Difference in Kgs",
    qty: "Difference in %",
  },
];

const GradewiseReport = () => {
  const [reportData, setReportData] = useState([]);
  const [recId, setRecId] = useState("");
  const [recIdname, setRecIdName] = useState("");
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [recIdList, setRecIdList] = useState([]);
  const [recIdNamelist, setRecNamelist] = useState([]);

  const inputs = useSelector((state) => state.fetchAllPlants.data);
  const plantOne = useSelector((state) => state.fetchAllPlants.plant);
  const g_code = useSelector((state) => state.fetchAllPlants.gCode);
  const pName = useSelector((state) => state.fetchAllPlants.pName);
  const initialPlant = { name: pName, mCode: plantOne, gCode: g_code };
  const [plantName, setPlantName] = useState({
    name: "",
    mCode: "",
    gCode: "",
  });
  const userId = useSelector((state) => state.defaultCustomer.userId);

  const handlePlantChange = (event) => {
    const { value } = event.target;
    const selectedItem = inputs.find((item) => item.name === value);
    setPlantName({
      name: selectedItem.name,
      mCode: selectedItem.m_code,
      gCode: selectedItem.g_code,
    });
  };

  const getRecipeList = () => {
    const params = {
      json_type: "recipe list date based",
      m_code: plantName.mCode || initialPlant.mCode, // Use initialPlant.mCode if plantName.mCode is null or empty
      g_code: plantName.gCode || initialPlant.gCode,
      start: dayjs(from).format("YYYY-MM-DD"),
      end: dayjs(to).format("YYYY-MM-DD"),
    };
    console.log(params);
    setLoading(true);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_masters",
        params,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        const JsonData = JSON.parse(response.data);
        const data = [];
        for (let i in JsonData.data) {
          data.push(JsonData.data[i]);
        }
        console.log(data);
        setRecIdList(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  const getReceipeNameBasedList = () => {
    const params = {
      json_type: "recipe name list date based",
      m_code: plantName.mCode || initialPlant.mCode, // Use initialPlant.mCode if plantName.mCode is null or empty
      g_code: plantName.gCode || initialPlant.gCode,
      recipe_id: recId,
      start: dayjs(from).format("YYYY-MM-DD"),
      end: dayjs(to).format("YYYY-MM-DD"),
    };
    console.log(params);
    setLoading(true);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_masters",
        params,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        const JsonData = JSON.parse(response.data);
        const data = [];
        for (let i in JsonData.data) {
          data.push(JsonData.data[i]);
        }
        console.log(data);
        setRecNamelist(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  const getReportData = () => {
    const params = {
      json_type: "gradewise report",
      m_code: plantName.mCode || initialPlant.mCode,
      g_code: plantName.mCode || initialPlant.gCode,
      recipe_code: recId,
      start: dayjs(from).format("YYYY-MM-DD"),
      end: dayjs(to).format("YYYY-MM-DD"),
      recipe_name: recIdname,
      cust_f: sessionStorage.getItem("custFname"),
      user_id: userId,
    };
    console.log(params);
    setLoading(true);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_reports",
        params,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        const JsonData = JSON.parse(response.data);
        console.log(JsonData);
        setReportData(JsonData);
        //handleGeneratePDF();
        setLoading(false);
      });
  };

  // const handleGeneratePDF = async () => {
  //   const pdfDoc = await PDFDocument.create();
  //   const fontSize = 8.5;
  //   const pageWidth = 595;
  //   const pageHeight = 842;
  //   const title = "Schwing Stetter (India) Pvt. ltd.";

  //   const fromDate = dayjs(from).format("DD-MM-YYYY");
  //   const toDate = dayjs(to).format("DD-MM-YYYY");

  //   const data = reportData.data || [];
  //   console.log(data);
  //   for (let i in reportData.data) {
  //     data.push(reportData.data[i]);
  //   }
  //   console.log(data);

  //   const x = 30;
  //   const y = pageHeight - (tableHeadings.length - 2) * fontSize;

  //   const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  //   const pageCount = Math.ceil(data.length / 15);
  //   let rowY = pageHeight - (tableHeadings.length - 2) * fontSize;
  //   let rowY2 = y;
  //   let rowY3 = y;
  //   const imageBytes = await fetch(SchwingLogo).then((res) =>
  //     res.arrayBuffer()
  //   );

  //   const image = await pdfDoc.embedPng(imageBytes);

  //   for (let i = 0; i < pageCount; i++) {
  //     const startIndex = i * 27;
  //     const endIndex = Math.min(startIndex + 27, data.length);
  //     const pageData = data.slice(startIndex, endIndex);
  //     console.log(pageData);

  //     if (pageData.length > 0) {
  //       rowY2 = 650;
  //       let page = pdfDoc.addPage([pageWidth, pageHeight]);
  //       let pageRowY = rowY2 + 12;

  //       for (const element of pageData) {
  //         for (const insideelement of pageData[0].data) {
  //           console.log(insideelement.batch_no);
  //           page.drawText(insideelement.batch_no.toString(), {
  //             x: x + 22,
  //             y: pageRowY,
  //             font,
  //             size: fontSize,
  //           });
  //           page.drawText(insideelement.batch_date.toString(), {
  //             x: x + 122,
  //             y: pageRowY,
  //             font,
  //             size: fontSize,
  //           });
  //           page.drawText(insideelement.st.toString(), {
  //             x: x + 236,
  //             y: pageRowY,
  //             font,
  //             size: fontSize,
  //           });

  //           page.drawText(insideelement.et.toString(), {
  //             x: x + 355,
  //             y: pageRowY,
  //             font,
  //             size: fontSize,
  //           });

  //           page.drawText(insideelement.prod_qty.toString(), {
  //             x: x + 470,
  //             y: pageRowY,
  //             font,
  //             size: fontSize,
  //           });
  //           pageRowY -= 25;
  //         }
  //         tableHeadings &&
  //           tableHeadings.forEach((header, rowIndex) => {
  //             rowY3 = y - (rowIndex + 20) * fontSize;
  //             rowY = y - (rowIndex + 16.2) * fontSize;

  //             page.drawText(pageData[0].recipe_grade.toString(), {
  //               x: x + 80,
  //               y: rowY,
  //               font,
  //               size: fontSize + 3,
  //             });
  //             page.drawText("Recipe Name : ", {
  //               x: x,
  //               y: rowY,
  //               font,
  //               size: fontSize + 3,
  //             });

  //             page.drawText(header.bno.toString(), {
  //               x: x + 18,
  //               y: rowY3,
  //               font,
  //               size: fontSize + 2,
  //             });
  //             page.drawText(header.bdate.toString(), {
  //               x: x + 132,
  //               y: rowY3,
  //               font,
  //               size: fontSize + 2,
  //             });
  //             page.drawText(header.cid.toString(), {
  //               x: x + 220,
  //               y: rowY3,
  //               font,
  //               size: fontSize + 2,
  //             });
  //             page.drawText(header.rid.toString(), {
  //               x: x + 340,
  //               y: rowY3,
  //               font,
  //               size: fontSize + 2,
  //             });
  //             page.drawText(header.qty.toString(), {
  //               x: x + 455,
  //               y: rowY3,
  //               font,
  //               size: fontSize + 2,
  //             });
  //           });
  //       }
  //       page.drawText("Total Material Consumption Recipe Wise", {
  //         x: 185,
  //         y: 775,
  //         size: 13,
  //         font,
  //       });
  //       page.drawText("Plant Sl No.:", {
  //         x: 50,
  //         y: 757,
  //         size: 12,
  //         font,
  //       });
  //       page.drawText(reportData.plant_sl, {
  //         x: 130,
  //         y: 757,
  //         size: 12,
  //         font,
  //       });
  //       page.drawText("Plant Name:", {
  //         x: 50,
  //         y: 740,
  //         size: 12,
  //         font,
  //       });
  //       page.drawText(reportData.plant_type, {
  //         x: 130,
  //         y: 740,
  //         size: 12,
  //         font,
  //       });
  //       page.drawText("From :", {
  //         x: 400,
  //         y: 757,
  //         size: 12,
  //         font,
  //       });
  //       page.drawText(fromDate.toString(), {
  //         x: 470,
  //         y: 757,
  //         size: 12,
  //         font,
  //       });
  //       page.drawText("To :", {
  //         x: 400,
  //         y: 740,
  //         size: 12,
  //         font,
  //       });
  //       page.drawText(toDate.toString(), {
  //         x: 470,
  //         y: 740,
  //         size: 12,
  //         font,
  //       });

  //       page.drawText(title, {
  //         x: 170,
  //         y: 800,
  //         size: 18,
  //         font,
  //       });

  //       page.drawImage(image, {
  //         x: 50,
  //         y: 800,
  //         width: 20,
  //         height: 20,
  //       });

  //       page.drawLine({
  //         start: { x: 116, y: pageRowY + 18 },
  //         end: { x: 116, y: rowY3 + 13.5 },
  //         thickness: 0.1,
  //         color: rgb(0.5, 0.5, 0.5),
  //         opacity: 0.75,
  //       });
  //       page.drawLine({
  //         start: { x: 232, y: pageRowY + 18 },
  //         end: { x: 232, y: rowY3 + 13.5 },
  //         thickness: 0.1,
  //         color: rgb(0.5, 0.5, 0.5),
  //         opacity: 0.75,
  //       });
  //       page.drawLine({
  //         start: { x: 348, y: pageRowY + 18 },
  //         end: { x: 348, y: rowY3 + 13.5 },
  //         thickness: 0.1,
  //         color: rgb(0.5, 0.5, 0.5),
  //         opacity: 0.75,
  //       });

  //       page.drawLine({
  //         start: { x: 464, y: pageRowY + 18 },
  //         end: { x: 464, y: rowY3 + 13.5 },
  //         thickness: 0.1,
  //         color: rgb(0.5, 0.5, 0.5),
  //         opacity: 0.75,
  //       });
  //       page.drawLine({
  //         start: { x: 25, y: rowY3 - 5 },
  //         end: { x: 570, y: rowY3 - 5 },
  //         thickness: 1,
  //         color: rgb(0.5, 0.5, 0.5),
  //         opacity: 0.75,
  //       });
  //       page.drawLine({
  //         start: { x: 25, y: rowY3 + 13 },
  //         end: { x: 570, y: rowY3 + 13 },
  //         thickness: 1,
  //         color: rgb(0.5, 0.5, 0.5),
  //         opacity: 0.75,
  //       });
  //       page.drawLine({
  //         start: { x: 570, y: rowY3 + 13.5 },
  //         end: { x: 570, y: pageRowY + 18 },
  //         thickness: 1,
  //         color: rgb(0.5, 0.5, 0.5),
  //         opacity: 0.75,
  //       });
  //       page.drawLine({
  //         start: { x: 25, y: rowY3 + 13.5 },
  //         end: { x: 25, y: pageRowY + 18 },
  //         thickness: 1,
  //         color: rgb(0.5, 0.5, 0.5),
  //         opacity: 0.75,
  //       });
  //       page.drawLine({
  //         start: { x: 25, y: pageRowY + 18 },
  //         end: { x: 570, y: pageRowY + 18 },
  //         thickness: 1,
  //         color: rgb(0.5, 0.5, 0.5),
  //         opacity: 0.75,
  //       });
  //     }
  //   }

  //   // Save the PDF
  //   const pdfBytes = await pdfDoc.save();

  //   setPdfUrl(
  //     URL.createObjectURL(new Blob([pdfBytes], { type: "application/pdf" }))
  //   );

  //   const pdfURL = URL.createObjectURL(
  //     new Blob([pdfBytes], { type: "application/pdf" })
  //   );
  //   setProgress(true);
  //   const iframe = document.createElement("iframe");
  //   iframe.width = 1000;
  //   iframe.height = 765;
  //   iframe.style.position = "absolute";
  //   iframe.style.top = 0;
  //   iframe.style.left = 0;
  //   iframe.style.bottom = 0;
  //   iframe.style.right = 0;
  //   iframe.style.borderRadius = "10px";
  //   iframe.src = pdfURL;
  //   iframe.src = pdfURL;
  //   const oldIframe = document.querySelector("iframe");
  //   if (oldIframe) {
  //     oldIframe.remove();
  //   }
  //   const pdfContainer = document.getElementById("pdf-container");
  //   pdfContainer.appendChild(iframe);
  //   setProgress(false);
  // };
  async function handleDownloadPDF() {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "Schwing_DMM_Recipe_Cons.pdf";
    link.textContent = "Schwing_DMM_Recipe_Cons";
    link.click();
  }

  const loadPdf = async () => {
    setProgress(true);
    const iframe = document.createElement("iframe");
    iframe.width = 1000;
    iframe.height = 765;
    iframe.style.position = "absolute";
    iframe.style.top = 0;
    iframe.style.left = 0;
    iframe.style.bottom = 0;
    iframe.style.right = 0;
    iframe.style.borderRadius = "10px";
    iframe.src = pdfUrl;
    iframe.src = pdfUrl;
    const oldIframe = document.querySelector("iframe");
    if (oldIframe) {
      oldIframe.remove();
    }
    const pdfContainer = document.getElementById("pdf-container");
    pdfContainer.appendChild(iframe);
    setProgress(false);
  };

  const dispatch = useDispatch();

  const maxDays = dayjs(from).subtract(-30, "day");

  useEffect(() => {
    dispatch(fetchPlants());
  }, []);

  useEffect(() => {
    if ((from, to)) {
      getRecipeList();
    }
  }, [plantName.name, from, to]);

  useEffect(() => {
    if (to && recId) {
      getReceipeNameBasedList();
    }
  }, [to, recId]);
  useEffect(() => {
    if (to && recIdname) {
      getReportData();
    }
  }, [to, recIdname]);

  return (
    <HelmetProvider>
      <Context.Provider value={{ pdfUrlCh: pdfUrl, setPdfUrlCh: setPdfUrl }}>
        <Helmet>
          <title>Batching Plant - Consumption Report</title>
        </Helmet>
        <SelectorGrid item xs={12} sx={{ height: "100%" }}>
          {loading ? (
            <Grid sx={{ width: "100%", height: 900 }} className="center">
              <CircularProgress
                color="neutral"
                thickness={5}
                value={66}
                variant="plain"
                sx={{ "--CircularProgress-size": "200px", opacity: 0.6 }}
              >
                Loading
              </CircularProgress>
            </Grid>
          ) : (
            <Grid item xs={12} sx={{ fontSize: 25 }}>
              <ReportSelectorTablePaper elevation={3}>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          colSpan={7}
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            borderBottom: `2px solid ${themes.bgColor.main}`,
                          }}
                        >
                          Recipe Gradewise Report
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell sx={{ width: "20%", borderBottom: "none" }}>
                          <FormControl sx={{ paddingTop: "8px" }} fullWidth>
                            <Select
                              displayEmpty
                              value={
                                plantName.name
                                  ? plantName.name
                                  : initialPlant.name
                              }
                              onChange={(e) => {
                                handlePlantChange(e);
                                // getReportData();
                              }}
                            >
                              <MenuItem disabled value="">
                                <em>Select Plant Name</em>
                              </MenuItem>

                              {inputs &&
                                inputs.map((item, key) => (
                                  <MenuItem key={key} value={item.name}>
                                    {item.name}
                                  </MenuItem>
                                ))}
                            </Select>
                          </FormControl>
                        </TableCell>
                        <TableCell sx={{ width: "15%", borderBottom: "none" }}>
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={["DatePicker"]}>
                              <DatePicker
                                openTo="day"
                                views={["day", "month", "year"]}
                                slotProps={{
                                  layout: {
                                    sx: {
                                      [`.${pickersLayoutClasses.toolBar}`]: {
                                        "& .MuiInputBase-input-MuiOutlinedInput-input":
                                          {
                                            fontSize: "5rem !important",
                                          },
                                      },
                                      [`.${pickersLayoutClasses.contentWrapper}`]:
                                        {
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
                                              color: `${themes.login.main} !important`,
                                            },
                                          "& .MuiInputBase-input-MuiOutlinedInput-input":
                                            {
                                              fontSize: "5rem !important",
                                            },
                                        },
                                    },
                                  },
                                }}
                                className="datepickerConsumption"
                                value={from}
                                onChange={(newValue) => setFrom(newValue)}
                                label="Select From Date"
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        </TableCell>
                        <TableCell sx={{ width: "15%", borderBottom: "none" }}>
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={["DatePicker"]}>
                              <DatePicker
                                openTo="day"
                                views={["day", "month", "year"]}
                                slotProps={{
                                  layout: {
                                    sx: {
                                      [`.${pickersLayoutClasses.toolBar}`]: {
                                        "& .MuiInputBase-input-MuiOutlinedInput-input":
                                          {
                                            fontSize: "5rem !important",
                                          },
                                      },
                                      [`.${pickersLayoutClasses.contentWrapper}`]:
                                        {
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
                                              color: `${themes.login.main} !important`,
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
                                value={to}
                                defaultValue={from}
                                minDate={from}
                                maxDate={maxDays}
                                onChange={(newValue) => setTo(newValue)}
                                label="Select to Date"
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        </TableCell>
                        <TableCell sx={{ width: "20%", borderBottom: "none" }}>
                          <FormControl sx={{ paddingTop: "8px" }} fullWidth>
                            <Select
                              displayEmpty
                              value={recId}
                              onChange={(e) => {
                                setRecId(e.target.value);
                                console.log(e.target.value);
                              }}
                              MenuProps={{
                                sx: {
                                  "& .MuiPopover-paper": {
                                    height: 350,
                                  },
                                },
                              }}
                            >
                              <MenuItem disabled value="">
                                <em>Select Recipe ID</em>
                              </MenuItem>
                              {/* <MenuItem value={"All"}>All</MenuItem> */}
                              {recIdList.map((item, key) => (
                                <MenuItem
                                  key={key}
                                  value={
                                    item.recipe_id.length > 0
                                      ? item.recipe_id
                                      : null
                                  }
                                >
                                  {item.recipe_id.length > 0
                                    ? item.recipe_id
                                    : null}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </TableCell>
                        <TableCell sx={{ width: "20%", borderBottom: "none" }}>
                          <FormControl sx={{ paddingTop: "8px" }} fullWidth>
                            <Select
                              displayEmpty
                              value={recIdname}
                              onChange={(e) => {
                                setRecIdName(e.target.value);
                                console.log(e.target.value);
                              }}
                              MenuProps={{
                                sx: {
                                  "& .MuiPopover-paper": {
                                    height: 350,
                                  },
                                },
                              }}
                            >
                              <MenuItem disabled value="">
                                <em>Select Grade ID</em>
                              </MenuItem>
                              <MenuItem value={"All"}>All</MenuItem>
                              {/* <MenuItem value={"All"}>All</MenuItem> */}
                              {recIdNamelist.map((item, key) => (
                                <MenuItem
                                  key={key}
                                  value={
                                    item.recipe_name.length > 0
                                      ? item.recipe_name
                                      : null
                                  }
                                >
                                  {item.recipe_name.length > 0
                                    ? item.recipe_name
                                    : null}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </TableCell>

                        <TableCell sx={{ width: "5%", borderBottom: "none" }}>
                          <Button
                            sx={{
                              minWidth: 128.23,
                              textTransform: "capitalize",
                              fontSize: "1.5rem",
                              color: "white",
                              fontFamily: `${themes.font.family}`,
                              backgroundColor: `${themes.main.color1}`,
                              "&:hover": {
                                backgroundColor: `${themes.bgColor.hover}`,
                              },
                            }}
                            onClick={() => {
                              //handleGeneratePDF();
                              loadPdf();
                            }}
                          >
                            {progress ? (
                              <CircularProgress color="inherit" />
                            ) : (
                              "View Pdf"
                            )}
                          </Button>
                        </TableCell>
                        <TableCell sx={{ width: "5%", borderBottom: "none" }}>
                          <Button
                            sx={{
                              textTransform: "capitalize",
                              fontSize: "1.5rem",
                              color: "white",
                              fontFamily: `${themes.font.family}`,
                              backgroundColor: `${themes.main.color1}`,
                              "&:hover": {
                                backgroundColor: `${themes.bgColor.hover}`,
                              },
                            }}
                            onClick={() => {
                              handleDownloadPDF();
                            }}
                          >
                            Download
                          </Button>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </ReportSelectorTablePaper>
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
                    marginLeft: "26%",
                  }}
                ></div>
              </Grid>
              <PDFGenerator reportData={reportData} from={from} to={to} />
            </Grid>
          )}
        </SelectorGrid>
      </Context.Provider>
    </HelmetProvider>
  );
};

export default GradewiseReport;
