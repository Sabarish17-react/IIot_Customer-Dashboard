import React, { useEffect, useState } from "react";
import Tables from "@mui/material/Table";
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
import { useTheme } from "@mui/material/styles";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import { ReportSelectorTablePaper, SelectorGrid } from "../../Styles/Styles";
import { themes } from "../../Theme/themes";
import axios from "axios";
import CircularProgress from "@mui/joy/CircularProgress";
import dayjs from "dayjs";
import { pickersLayoutClasses } from "@mui/x-date-pickers";
import PDFGenerator from "../../PDF/NewBatchReport/BatchReport";
import Context from "../../Container/MonthContext";
import * as XLSX from "xlsx";
import { useDispatch, useSelector } from "react-redux";
import { fetchPlants } from "../../../App/Features/PlantDropdownSlice";
import { Helmet, HelmetProvider } from "react-helmet-async";

const BatchReportPage = (props) => {
  const [batchHeaderData, setBatchHeaderData] = useState([]);
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [progress, setProgress] = useState(false);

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

  const dispatch = useDispatch();

  const theme = useTheme();

  const handlePlantChange = (event) => {
    const { value } = event.target;
    const selectedItem = inputs.find((item) => item.name === value);
    setPlantName({
      name: selectedItem.name,
      mCode: selectedItem.m_code,
      gCode: selectedItem.g_code,
    });
  };

  const maxDays = sessionStorage.getItem("custFname") === "1" ? 31 : 3;
  const maxDate = from ? dayjs(from).add(maxDays, "day") : null;

  const getBatchReportData = () => {
    const params = {
      json_type: "batch report",
      m_code: plantName.mCode || initialPlant.mCode, // Use initialPlant.mCode if plantName.mCode is null or empty
      g_code: plantName.gCode || initialPlant.gCode,
      t_code: "T001",
      start: dayjs(from).format("YYYY-MM-DD"),
      end: dayjs(to).format("YYYY-MM-DD"),
      cust_f: sessionStorage.getItem("custFname"),
      user_id: userId,
    };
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
        let JsonData = JSON.parse(response.data);
        // console.log(JsonData);

        let batchHData = [];
        let batchReportData = [];

        for (let x in JsonData.data) {
          batchHData.push(JsonData.data[x]);
          for (let y in JsonData.data[x].data) {
            batchReportData.push(JsonData.data[x].data[y]);
          }
        }
        // console.log(batchHData);
        setBatchHeaderData(batchHData);

        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  const handleDwnld = () => {
    var workSheet = XLSX.utils.json_to_sheet(props.data);
    var workBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workBook, workSheet, "sheet1");
    XLSX.writeFile(workBook, `${props.downloadName}.XLSX`);
  };

  const loadPdf = async () => {
    // getBatchReportData();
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

  async function handleDownloadPDF() {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "Schwing_BatchReport.pdf";
    link.textContent = "Schwing_BatchReport";
    link.click();
  }

  useEffect(() => {
    dispatch(fetchPlants());
  }, []);

  useEffect(() => {
    getBatchReportData();
  }, [plantName.name, to]);

  return (
    <HelmetProvider>
      <Context.Provider value={{ pdfUrlCh: pdfUrl, setPdfUrlCh: setPdfUrl }}>
        <Helmet>
          <title>Batching Plant - Batch Report</title>
        </Helmet>
        <SelectorGrid
          item
          xs={12}
          sx={{ minHeight: "100%", maxHeight: "100%" }}
        >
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
            <Grid item xs={12} sx={{ fontSize: 25, height: "100%" }}>
              <ReportSelectorTablePaper elevation={3}>
                <TableContainer>
                  <Tables>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          colSpan={5}
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            borderBottom: `2px solid ${themes.bgColor.main}`,
                          }}
                        >
                          Batch Report
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell sx={{ width: "40%", borderBottom: "none" }}>
                          <FormControl sx={{ paddingTop: "8px" }} fullWidth>
                            <Select
                              displayEmpty
                              value={
                                plantName.name
                                  ? plantName.name
                                  : initialPlant.name
                              }
                              onChange={handlePlantChange}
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
                                              color: `${themes.bgColor.main} !important`,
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
                                value={from}
                                onChange={(newValue) => {
                                  setFrom(newValue);
                                }}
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
                            <DemoContainer components={["DatePicker"]}>
                              <DatePicker
                                openTo="day"
                                views={["day", "month", "year"]}
                                slotProps={{
                                  layout: {
                                    sx: {
                                      [`.${pickersLayoutClasses.contentWrapper}`]:
                                        {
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
                                              color: `${themes.bgColor.main} !important`,
                                            },
                                        },
                                    },
                                  },
                                }}
                                className="datepicker"
                                value={to}
                                defaultValue={from}
                                minDate={from}
                                maxDate={maxDate}
                                onChange={(newValue) => {
                                  setTo(newValue);
                                }}
                                label="Select to Date"
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        </TableCell>
                        <TableCell sx={{ width: "10%", borderBottom: "none" }}>
                          <Button
                            disabled={progress ? true : false}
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
                        <TableCell sx={{ width: "10%", borderBottom: "none" }}>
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
                              // handleDwnld();
                            }}
                          >
                            Download
                          </Button>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Tables>
                </TableContainer>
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
                <PDFGenerator batchHeaderData={batchHeaderData} />
              </ReportSelectorTablePaper>
            </Grid>
          )}
        </SelectorGrid>
      </Context.Provider>
    </HelmetProvider>
  );
};

export default BatchReportPage;
