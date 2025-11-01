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

const tableHeadings = [
  {
    bno: "Sl No.",
    bdate: "Date",
    cid: "Truck ID",
    rid: "Total Trips",
    qty: "Conc. Transported",
  },
];

const TruckwiseReport = () => {
  const [reportData, setReportData] = useState([]);
  const [truckId, setTruckId] = useState("");
  const [from, setFrom] = useState(dayjs());
  const [to, setTo] = useState(dayjs());
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [truckIdList, setTruckIdList] = useState([]);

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

  const getTruckList = (toDate) => {
    setTruckId("");
    const params = {
      json_type: "truck list date based",
      m_code: plantName.mCode || initialPlant.mCode, // Use initialPlant.mCode if plantName.mCode is null or empty
      g_code: plantName.gCode || initialPlant.gCode,
      start: dayjs(from).format("YYYY-MM-DD"),
      end: dayjs(toDate).format("YYYY-MM-DD"),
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
        console.log(JsonData);
        const data = [];
        for (let i in JsonData.data) {
          data.push(JsonData.data[i]);
        }
        setTruckIdList(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  const getReportData = (id) => {
    const params = {
      json_type: "truckwise report",
      m_code: plantName.mCode || initialPlant.mCode,
      g_code: plantName.mCode || initialPlant.gCode,
      truck_id: id,
      start: dayjs(from).format("YYYY-MM-DD"),
      end: dayjs(to).format("YYYY-MM-DD"),
      cust_f: sessionStorage.getItem("custFname"),
      user_id: userId,
    };
    console.log(JSON.stringify(params));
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

        setLoading(false);
      });
  };

  let CustomerLogo;
  let logo, drawWidth, drawHeight; // Define these variables at a higher scope

  if (sessionStorage.getItem("logo") === "1") {
    if (userId === "L1976") {
      CustomerLogo = `${process.env.PUBLIC_URL}/CustomerLogo/C1991_0.jpeg`;
    } else if (userId === "L1709") {
      CustomerLogo = `${process.env.PUBLIC_URL}/CustomerLogo/C1706_0.jpeg`;
    }
  }

  const handleGeneratePDF = async () => {
    const pdfDoc = await PDFDocument.create();
    const fontSize = 8.5;
    const pageWidth = 595;
    const pageHeight = 842;
    const title = "Schwing Stetter (India) Pvt. ltd.";

    const fromDate = dayjs(from).format("DD-MM-YYYY");
    const toDate = dayjs(to).format("DD-MM-YYYY");

    const data = [];
    for (let i in reportData.data) {
      data.push(reportData.data[i]);
    }

    const x = 70;
    const y = pageHeight - (tableHeadings.length - 2) * fontSize;

    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const pageCount = Math.ceil(data.length / 15);
    let rowY = pageHeight - (tableHeadings.length - 2) * fontSize;
    let rowY2 = y;
    let rowY3 = y;
    const imageBytes = await fetch(SchwingLogo).then((res) =>
      res.arrayBuffer()
    );

    const image = await pdfDoc.embedPng(imageBytes);

    if (CustomerLogo) {
      const imageBytes2 = await fetch(CustomerLogo).then((res) =>
        res.arrayBuffer()
      );
      let imageWidth, imageHeight;

      if (CustomerLogo.endsWith(".png")) {
        logo = await pdfDoc.embedPng(imageBytes2);
        const pngDims = logo.scale(1); // Get the natural size
        imageWidth = pngDims.width;
        imageHeight = pngDims.height;
      } else if (
        CustomerLogo.endsWith(".jpeg") ||
        CustomerLogo.endsWith(".jpg")
      ) {
        logo = await pdfDoc.embedJpg(imageBytes2);
        const jpgDims = logo.scale(1); // Get the natural size
        imageWidth = jpgDims.width;
        imageHeight = jpgDims.height;
      } else {
        throw new Error("The input is not a PNG or JPG file!");
      }
      const targetWidth = 110;
      const targetHeight = 75;

      const aspectRatio = imageWidth / imageHeight;

      if (imageWidth > imageHeight) {
        // Wider than tall
        drawWidth = targetWidth;
        drawHeight = targetWidth / aspectRatio;
      } else {
        // Taller than wide or square
        drawHeight = targetHeight;
        drawWidth = targetHeight * aspectRatio;
      }
    }

    let slno = 1;
    for (let i = 0; i < pageCount; i++) {
      const startIndex = i * 27;
      const endIndex = Math.min(startIndex + 27, data.length);
      const pageData = data.slice(startIndex, endIndex);

      if (pageData.length > 0) {
        rowY2 = 650;
        let page = pdfDoc.addPage([pageWidth, pageHeight]);
        let pageRowY = rowY2 + 12;

        for (const element of pageData) {
          page.drawText(slno.toString(), {
            //i need to display index from 1 to n for each row
            x: x + 22,
            y: pageRowY,
            font,
            size: fontSize,
          });
          page.drawText(element.date.toString(), {
            x: x + 110,
            y: pageRowY,
            font,
            size: fontSize,
          });
          page.drawText(element.number_of_times.toString(), {
            x: x + 236,
            y: pageRowY,
            font,
            size: fontSize,
          });

          page.drawText(element.total_qty.toString(), {
            x: x + 355,
            y: pageRowY,
            font,
            size: fontSize,
          });

          // page.drawText(element.total_qty.toString(), {
          //   x: x + 470,
          //   y: pageRowY,
          //   font,
          //   size: fontSize,
          // });
          pageRowY -= 24;
          slno++;
        }
        page.drawText("Total Material Consumption Recipe Wise", {
          x: 185,
          y: 775,
          size: 13,
          font,
        });
        page.drawText("Plant Sl No.:", {
          x: 50,
          y: 757,
          size: 12,
          font,
        });
        page.drawText(reportData.plant_sl, {
          x: 130,
          y: 757,
          size: 12,
          font,
        });
        page.drawText("Plant Name:", {
          x: 50,
          y: 740,
          size: 12,
          font,
        });
        page.drawText(reportData.plant_type, {
          x: 130,
          y: 740,
          size: 12,
          font,
        });
        page.drawText("From :", {
          x: 400,
          y: 757,
          size: 12,
          font,
        });
        page.drawText(fromDate.toString(), {
          x: 470,
          y: 757,
          size: 12,
          font,
        });
        page.drawText("To :", {
          x: 400,
          y: 740,
          size: 12,
          font,
        });
        page.drawText(toDate.toString(), {
          x: 470,
          y: 740,
          size: 12,
          font,
        });
        tableHeadings &&
          tableHeadings.forEach((header, rowIndex) => {
            rowY3 = y - (rowIndex + 20) * fontSize;
            rowY = y - (rowIndex + 16.2) * fontSize;

            page.drawText(reportData.data[0].truck_id.toString(), {
              x: x + 55,
              y: rowY,
              font,
              size: fontSize + 3,
            });
            page.drawText("Truck ID : ", {
              x: x,
              y: rowY,
              font,
              size: fontSize + 3,
            });

            page.drawText(header.bno.toString(), {
              x: x + 18,
              y: rowY3,
              font,
              size: fontSize + 2,
            });
            page.drawText(header.bdate.toString(), {
              x: x + 115,
              y: rowY3,
              font,
              size: fontSize + 2,
            });
            page.drawText(header.rid.toString(), {
              x: x + 220,
              y: rowY3,
              font,
              size: fontSize + 2,
            });
            page.drawText(header.qty.toString(), {
              x: x + 325,
              y: rowY3,
              font,
              size: fontSize + 2,
            });
            // page.drawText(header.cid.toString(), {
            //   x: x + 445,
            //   y: rowY3,
            //   font,
            //   size: fontSize + 2,
            // });
          });

        page.drawText(title, {
          x: 170,
          y: 800,
          size: 18,
          font,
        });

        page.drawImage(image, {
          x: 20,
          y: 800,
          width: 100,
          height: 30,
        });

        if (sessionStorage.getItem("logo") === "1" && logo) {
          page.drawImage(logo, {
            x: 490,
            y: 770,
            width: drawWidth,
            height: drawHeight,
          });
        }

        page.drawLine({
          start: { x: 65, y: pageRowY + 18 },
          end: { x: 65, y: rowY3 + 13.5 },
          thickness: 0.1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
        page.drawLine({
          start: { x: 140, y: pageRowY + 18 },
          end: { x: 140, y: rowY3 + 13.5 },
          thickness: 0.1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
        page.drawLine({
          start: { x: 260, y: pageRowY + 18 },
          end: { x: 260, y: rowY3 + 13.5 },
          thickness: 0.1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });

        page.drawLine({
          start: { x: 370, y: pageRowY + 18 },
          end: { x: 370, y: rowY3 + 13.5 },
          thickness: 0.1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
        page.drawLine({
          start: { x: 65, y: rowY3 - 5 },
          end: { x: 500, y: rowY3 - 5 },
          thickness: 1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
        page.drawLine({
          start: { x: 65, y: rowY3 + 13 },
          end: { x: 500, y: rowY3 + 13 },
          thickness: 1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
        page.drawLine({
          start: { x: 500, y: rowY3 + 13.5 },
          end: { x: 500, y: pageRowY + 18 },
          thickness: 1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
        // page.drawLine({
        //   start: { x: 65, y: rowY3 + 13.5 },
        //   end: { x: 65, y: pageRowY + 18 },
        //   thickness: 1,
        //   color: rgb(0.5, 0.5, 0.5),
        //   opacity: 0.75,
        // });
        page.drawLine({
          start: { x: 65, y: pageRowY + 18 },
          end: { x: 500, y: pageRowY + 18 },
          thickness: 1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
      }
    }

    // Save the PDF
    const pdfBytes = await pdfDoc.save();

    setPdfUrl(
      URL.createObjectURL(new Blob([pdfBytes], { type: "application/pdf" }))
    );

    const pdfURL = URL.createObjectURL(
      new Blob([pdfBytes], { type: "application/pdf" })
    );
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
    iframe.src = pdfURL;
    iframe.src = pdfURL;
    const oldIframe = document.querySelector("iframe");
    if (oldIframe) {
      oldIframe.remove();
    }
    const pdfContainer = document.getElementById("pdf-container");
    pdfContainer.appendChild(iframe);
    setProgress(false);
  };

  async function handleDownloadPDF() {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "Schwing_DMM_Recipe_Cons.pdf";
    link.textContent = "Schwing_DMM_Recipe_Cons";
    link.click();
  }

  const dispatch = useDispatch();

  const maxDays = dayjs(from).subtract(-30, "day");

  useEffect(() => {
    dispatch(fetchPlants());
  }, []);

  useEffect(() => {
    setTruckId("");
    setTruckIdList([]);
    if (from != null) {
      getTruckList(to);
    }
  }, [plantName.name, from]);

  // useEffect(() => {
  //   getReportData();
  // }, [to, truckId]);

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
                          colSpan={6}
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            borderBottom: `2px solid ${themes.bgColor.main}`,
                          }}
                        >
                          Truckwise Report
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell sx={{ width: "25%", borderBottom: "none" }}>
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

                        <TableCell
                          sx={{
                            width: "20%",
                            borderBottom: "none",
                          }}
                        >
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
                        <TableCell
                          sx={{
                            width: "20%",
                            borderBottom: "none",
                          }}
                        >
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer
                              sx={{ width: "100%" }}
                              components={["DatePicker"]}
                            >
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
                                onChange={(newValue) => {
                                  setTo(newValue);
                                  getTruckList(newValue);
                                }}
                                label="Select to Date"
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        </TableCell>
                        <TableCell sx={{ width: "25%", borderBottom: "none" }}>
                          <FormControl sx={{ paddingTop: "8px" }} fullWidth>
                            <Select
                              displayEmpty
                              value={truckId}
                              onChange={(e) => {
                                setTruckId(e.target.value);
                                getReportData(e.target.value);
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
                                <em>Select Truck ID</em>
                              </MenuItem>
                              {/* <MenuItem value={"All"}>All</MenuItem> */}
                              {truckIdList.map((item, key) => (
                                <MenuItem
                                  key={key}
                                  value={
                                    item.name.length > 0 ? item.name : null
                                  }
                                >
                                  {item.name.length > 0 ? item.name : null}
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
                              handleGeneratePDF();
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
              {/* <PDFGenerator reportData={reportData} from={from} to={to} /> */}
            </Grid>
          )}
        </SelectorGrid>
      </Context.Provider>
    </HelmetProvider>
  );
};

export default TruckwiseReport;
