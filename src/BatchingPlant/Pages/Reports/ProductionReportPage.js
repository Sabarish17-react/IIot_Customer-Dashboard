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
import { useTheme } from "@mui/material/styles";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/joy/CircularProgress";
import Grid from "@mui/material/Grid";
import { ReportSelectorTablePaper, SelectorGrid } from "../../Styles/Styles";
import { themes } from "../../Theme/themes";
import axios from "axios";
import dayjs from "dayjs";
import { pickersLayoutClasses } from "@mui/x-date-pickers";
import PDFGenerator from "../../PDF/ProductionReport/ProductionReport";
import Context from "../../Container/MonthContext";
import { fetchPlants } from "../../../App/Features/PlantDropdownSlice";
import { useDispatch, useSelector } from "react-redux";
import { Helmet, HelmetProvider } from "react-helmet-async";

const ProductionReportPage = () => {
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(false);
  const [reportData, setReportData] = useState([]);
  const [pdfUrl, setPdfUrl] = useState(null);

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

  const maxDays = dayjs(from).subtract(-30, "day");

  const handlePlantChange = (event) => {
    const { value } = event.target;
    const selectedItem = inputs.find((item) => item.name === value);
    setPlantName({
      name: selectedItem.name,
      mCode: selectedItem.m_code,
      gCode: selectedItem.g_code,
    });
  };

  const getProductionReportData = () => {
    const params = {
      json_type: "production report",
      m_code: plantName.mCode || initialPlant.mCode, // Use initialPlant.mCode if plantName.mCode is null or empty
      g_code: plantName.gCode || initialPlant.gCode,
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
        const resp = JSON.parse(response.data);
        // console.log(resp);
        setReportData(resp);
        // console.log("data---------" + reportData);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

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

  async function handleDownloadPDF() {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "Schwing_ProductionReport.pdf";
    link.textContent = "Schwing_ProductionReport";
    link.click();
  }

  useEffect(() => {
    dispatch(fetchPlants());
  }, []);

  useEffect(() => {
    getProductionReportData();
  }, [plantName.name, to]);

  return (
    <HelmetProvider>
      <Context.Provider value={{ pdfUrlCh: pdfUrl, setPdfUrlCh: setPdfUrl }}>
        <Helmet>
          <title>Batching Plant - Production Report</title>
        </Helmet>
        <SelectorGrid item xs={12} sx={{ height: "100%" }}>
          {loading ? (
            <Grid sx={{ width: "100%", height: 900 }} className="center">
              <CircularProgress
                color="neutral"
                thickness={3}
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
                          colSpan={5}
                          sx={{
                            textAlign: "center",
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            borderBottom: `2px solid ${themes.bgColor.main}`,
                          }}
                        >
                          Production Detail Report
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
                            }}
                          >
                            Download
                          </Button>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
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
                <PDFGenerator reportData={reportData} from={from} to={to} />
              </ReportSelectorTablePaper>
            </Grid>
          )}
        </SelectorGrid>
      </Context.Provider>
    </HelmetProvider>
  );
};

export default ProductionReportPage;
