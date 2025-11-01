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
import PDFGenerator from "../../PDF/ConsumptionReport/ConsumptionReport";
import Context from "../../Container/MonthContext";
import { useDispatch, useSelector } from "react-redux";
import { fetchPlants } from "../../../App/Features/PlantDropdownSlice";
import { Helmet, HelmetProvider } from "react-helmet-async";

const ConsumptionReportPage = () => {
  const [reportData, setReportData] = useState([]);
  const [custId, setCustId] = useState("");
  const [custList, setCustList] = useState([]);
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);

  const custCode = sessionStorage.getItem("Batch_cCode");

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

  const handleChangeCustId = (event) => {
    setCustId(event.target.value);
  };

  const handlePlantChange = (event) => {
    const { value } = event.target;
    const selectedItem = inputs.find((item) => item.name === value);
    setPlantName({
      name: selectedItem.name,
      mCode: selectedItem.m_code,
      gCode: selectedItem.g_code,
    });
  };

  const getCustomerId = (toDate) => {
    setCustId("");
    setCustList([]);
    const params = {
      json_type: "customer list date based",
      c_code: `${custCode}`,
      m_code: plantName.mCode || initialPlant.mCode, // Use initialPlant.mCode if plantName.mCode is null or empty
      g_code: plantName.gCode || initialPlant.gCode,
      start: dayjs(from).format("YYYY-MM-DD"),
      end: dayjs(toDate).format("YYYY-MM-DD"),
      cust_f: sessionStorage.getItem("custFname"),
      user_id: userId,
    };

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
        //console.log("Inputs--------------------------------" + response.data);
        const JsonData = JSON.parse(response.data);
        let data = [];
        for (let x in JsonData.data) {
          data.push(JsonData.data[x]);
        }
        setCustList(data);
        //console.log(data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const getReportData = () => {
    const params = {
      json_type: "consumption report",
      m_code: plantName.mCode || initialPlant.mCode,
      g_code: plantName.gCode || initialPlant.gCode,
      start: dayjs(from).format("YYYY-MM-DD"),
      end: dayjs(to).format("YYYY-MM-DD"),
      cust_id: custId,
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
        //console.log(resp);
        setReportData(resp);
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
    link.download = "Schwing_ConsumptionReport.pdf";
    link.textContent = "Schwing_ConsumptionReport";
    link.click();
  }

  useEffect(() => {
    dispatch(fetchPlants());
  }, []);

  useEffect(() => {
    getCustomerId(to);
  }, [plantName.name]);

  useEffect(() => {
    if (to && custId) {
      getReportData();
    }
  }, [to, custId]);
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
                          Material Consumption Report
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
                                onChange={(newValue) => {
                                  setTo(newValue);
                                  getCustomerId(newValue);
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
                              value={custId}
                              onChange={handleChangeCustId}
                              MenuProps={{
                                disableScrollLock: true,
                                sx: {
                                  "& .MuiPopover-paper": {
                                    height: 350,
                                  },
                                },
                              }}
                            >
                              <MenuItem disabled value="">
                                <em>Select Customer ID</em>
                              </MenuItem>
                              <MenuItem value={"Consolidated"}>
                                Consolidated
                              </MenuItem>
                              <MenuItem value={"All"}>All</MenuItem>
                              {custList.map((item, key) => (
                                <MenuItem
                                  key={key}
                                  value={
                                    item.cust_id.length > 0
                                      ? item.cust_id
                                      : null
                                  }
                                >
                                  {item.cust_id.length > 0
                                    ? item.cust_id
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

export default ConsumptionReportPage;
