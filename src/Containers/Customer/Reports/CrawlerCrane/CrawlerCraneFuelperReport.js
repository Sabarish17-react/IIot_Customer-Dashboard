import {
  Button,
  CircularProgress,
  FormControl,
  Grid,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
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
import { useLocation } from "react-router-dom";
import { setDefaultData } from "../../../../App/Features/setDefaultAsset";

const CrawlerCraneFuelPerReport = () => {
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);
  const [progress, setProgress] = useState(false);
  const [open, setOpen] = useState(false);
  const [downloadButtonOpen, SetDownloadButtonOpen] = useState(false);
  const [fuelReportDetails, setFuelReportDetails] = useState("");
  const [machineListDetails, setMachineListDetails] = useState([]);
  const [machineList, setMachineList] = useState("");
  const [machineTypeSlNo, setMachineTypeSlNo] = useState([]);
  const [itemList, setItemList] = useState("");
  const [changeItem, setChangeItem] = useState("");
  const currentMonth = dayjs(from).startOf("month");
  const maxDays = currentMonth.endOf("month");
  const who = useSelector((state) => state.defaultAsset.who);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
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

  const url =
    "https://customer-api.xcmgindia.com/RestServiceImpl.svc/P012_reports";

  const url1 =
    "https://customer-api.xcmgindia.com/RestServiceImpl.svc/machine_name_list";

  const handlePdfRender = () => {
    var MprodCode =
      who === "customer"
        ? item.prod_code.toUpperCase()
        : item.assignedCode.toUpperCase();
    var MmacCode = item.mac_code.toUpperCase();
    const params = {
      prod: MprodCode,
      mac: MmacCode,
      json_type: "day",
      st_date: dayjs(from).format("YYYY-MM-DD"),
      end_date: dayjs(to).format("YYYY-MM-DD"),
      r_id: "R08",
    };
    axios

      .post(url, params, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        const JsonData = JSON.parse(res.data);
        // console.log(JsonData);
        const rowData = JsonData.data[0].rowData;
        setFuelReportDetails(rowData);
        setMachineTypeSlNo(JsonData);
        handleDataPush(rowData, JsonData);
      })
      .catch((error) => {
        console.error("Error: ", error);
      });
    setOpen(true);
    SetDownloadButtonOpen(true);
  };

  const handleDataPush = (fuelReportDetails, machineTypeSlNo) => {
    console.log(machineTypeSlNo);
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
    if (fuelReportDetails.length > 0) {
      for (let i = 0; i < fuelReportDetails.length; i += itemsPerPage) {
        if (pageCounter > 0) {
          doc.addPage();
        }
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
          const text = "Fuel Report";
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
        {
          const text = ": " + dayjs(from).format("YYYY-MM-DD");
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
          const text = ": " + dayjs(to).format("YYYY-MM-DD");
          const x = 150;
          const y = 40;
          //const offset = 0.1; // Adjust the offset as needed
          doc.setFontSize(12);
          doc.text(text, x, y);
          //doc.text(text, x + offset, y + offset);
        }
        {
          const text = "Date";
          const x = 20;
          const y = 60;
          const offset = 0.1;
          doc.setFontSize(16);
          doc.text(text, x, y);
          doc.text(text, x + offset, y + offset);
        }
        {
          const text = "Fuel Cons(L)";
          const x = 80;
          const y = 60;
          const offset = 0.1;
          doc.setFontSize(16);
          doc.text(text, x, y);
          doc.text(text, x + offset, y + offset);
        }
        {
          const text = "Fuel Rfl(L)";
          const x = 140;
          const y = 60;
          const offset = 0.1;
          doc.setFontSize(16);
          doc.text(text, x, y);
          doc.text(text, x + offset, y + offset);
        }
        {
          const text = "Run Hours";
          const x = 190;
          const y = 60;
          const offset = 0.1;
          doc.setFontSize(16);
          doc.text(text, x, y);
          doc.text(text, x + offset, y + offset);
        }
        for (
          let j = i;
          j < i + itemsPerPage && j < fuelReportDetails.length;
          j++
        ) {
          const item = fuelReportDetails[j];

          const textX = 20;
          const textY = 70 + (j % itemsPerPage) * 13;

          doc.setFontSize(12);
          doc.text(item.Dat_0.toString(), textX, textY);
          doc.text(item.Dat_1.toString(), textX + 90, textY);
          doc.text(item.Dat_2.toString(), textX + 146, textY);
          doc.text(item.Dat_2.toString(), textX + 194, textY);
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
    const csvData = [];
    const header = ["Date", "Fuel Cons", "Fuel Refill", "Run Hrs"];
    csvData.push(header);

    fuelReportDetails &&
      fuelReportDetails.forEach((item, index) => {
        const rowData = [item.Dat_0, item.Dat_1, item.Dat_2, item.Dat_3];
        csvData.push(rowData);
      });

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "CrawlerCrane Fuel Report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Grid>
      <Grid item xs={12} sx={{ fontSize: 25, height: "100%" }}>
        <Paper elevation={3}>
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
                    Fuel Performance Report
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
                          value={from}
                          maxDate={dayjs()}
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
                      width: "25%",
                      borderBottom: "none",
                    }}
                  >
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DemoContainer components={["DatePicker"]}>
                        <DatePicker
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
                          value={to}
                          defaultValue={from}
                          minDate={from}
                          maxDate={dayjs()}
                          onChange={(newValue) => {
                            setTo(newValue);
                          }}
                          label="Select to Date"
                        />
                      </DemoContainer>
                    </LocalizationProvider>
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ width: "10%", borderBottom: "none" }}
                  >
                    <Button
                      disabled={progress ? true : false}
                      sx={{
                        minWidth: 128.23,
                        textTransform: "capitalize",
                        fontSize: "1.5rem",
                        color: "black",
                        fontFamily: "Times New Roman",
                        backgroundColor: "#EDBD10",
                        "&:hover": {
                          backgroundColor: "#f2cb40",
                        },
                      }}
                      onClick={(e) => {
                        {
                          from === null || from === undefined
                            ? alert(
                                "Select the from Date and To Date to click View Pdf"
                              )
                            : handlePdfRender();
                        }
                      }}
                    >
                      {progress ? (
                        <CircularProgress color="inherit" />
                      ) : (
                        "View Pdf"
                      )}
                    </Button>
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ width: "10%", borderBottom: "none" }}
                  >
                    {downloadButtonOpen === true ? (
                      <Button
                        sx={{
                          textTransform: "capitalize",
                          fontSize: "1.5rem",
                          color: "black",
                          fontFamily: "Times New Roman",
                          backgroundColor: "#EDBD10",
                          whiteSpace: "nowrap",
                          "&:hover": {
                            backgroundColor: "#f2cb40",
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
                          color: "black",
                          fontFamily: "Times New Roman",
                          backgroundColor: "#EDBD10",
                          whiteSpace: "nowrap",
                          "&:hover": {
                            backgroundColor: "#f2cb40",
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

export default CrawlerCraneFuelPerReport;
