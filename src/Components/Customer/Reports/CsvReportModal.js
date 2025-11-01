import React, { useEffect, useState } from "react";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import CloseIcon from "@mui/icons-material/Close";
import FormControl from "@mui/material/FormControl";
import { CSVLink, CSVDownload } from "react-csv";
import { useSelector } from "react-redux";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { pickersLayoutClasses } from "@mui/x-date-pickers";
import { DateSelectBtn } from "../../../Styles/Styles";
import { getStyle } from "../../../Utilities/DynamicTheme";
import axios from "axios";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import dayjs from "dayjs";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 650,
  height: 600,
  bgcolor: "background.paper",
  borderRadius: `10px`,
  boxShadow: 24,
};

const CsvReportModal = (props) => {
  const make = useSelector((state) => state.defaultAsset.make);
  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const machCode = useSelector((state) => state.defaultAsset.machCode);
  const machModel = useSelector((state) => state.defaultAsset.machModel);
  const machSerial = useSelector((state) => state.defaultAsset.machSerial);

  const selectedTheme = getStyle(make);

  const [downloadReport, setDownloadReport] = useState(false);
  const [reportName, setReportName] = useState("Default");
  const [reportId, setReportId] = useState(null);
  const [selected, setSelected] = useState("Custom");
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [toggled, setToggled] = useState(false);

  const [headers, setHeaders] = useState({});
  const [headers1, setHeaders1] = useState([]);
  const [data, setData] = useState([]);
  const [downloadName, setDownloadName] = useState("");
  const [dataReady, setDataReady] = useState(false);

  const [error, setError] = useState("");
  const [dataLoading, setDataLoading] = useState(false);

  const fetchReportData = (id, val) => {
    setDataLoading(true);
    const requestParam = {
      prod: productCode,
      mac: machCode,
      json_type: "day",
      st_date: dayjs(fromDate).format("YYYY-MM-DD"),
      end_date: dayjs(toDate).format("YYYY-MM-DD"),
      r_id: id,
    };
    axios
      .post(
        `https://customer_api.xcmgindia.com/RestServiceImpl.svc/${productCode}_reports`,
        JSON.stringify(requestParam),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        let tempHeaders = JSON.parse(response.data).data[0].column_names[0];
        setData(JSON.parse(response.data).data[0].rowData);
        setHeaders(tempHeaders);
        let reportName =
          "SCS_" +
          machModel.replace(".", "_") +
          "_" +
          machSerial +
          "_" +
          JSON.parse(response.data).data[0].sheet_title;
        setDownloadName(reportName);
        setDataReady(true);
        let headers2 = [];
        for (let x in tempHeaders) {
          headers2.push({ label: tempHeaders[x], key: x });
        }
        setHeaders1(headers2);
        setReportName(val);
        setDataLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setDataLoading(false);
      });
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

  const handleToday = () => {
    setSelected("Today");
    setToggled(true);
  };
  const handleYesterday = () => {
    setSelected("Yesterday");
    setToggled(true);
  };
  const handleCurrentWeek = () => {
    setSelected("CurrentWeek");
    setToggled(true);
  };
  const handleLastSeven = () => {
    setSelected("LastSeven");
    setToggled(true);
  };
  const handleLastThree = () => {
    setSelected("LastThree");
    setToggled(true);
  };
  const handleCurrentMonth = () => {
    setSelected("CurrentMonth");
    setToggled(true);
  };
  const handlePreviousMonth = () => {
    setSelected("PreviousMonth");
    setToggled(true);
  };
  const handleCustom = () => {
    setSelected("Custom");
    setToggled(true);
  };

  if (selected == "Today" && toggled == true) {
    selectFrom(new Date(thisYear, thisMonth, thisDate, "00", "00", "00", "00"));
    selectTo(new Date());
    setToggled(false);
  } else if (selected == "Yesterday" && toggled == true) {
    selectFrom(
      new Date(thisYear, thisMonth, thisDate - 1, "00", "00", "00", "00")
    );
    selectTo(
      new Date(thisYear, thisMonth, thisDate - 1, "23", "59", "59", "00")
    );
    setToggled(false);
  } else if (selected == "CurrentWeek" && toggled == true) {
    selectFrom(
      new Date(thisYear, thisMonth, thisDate - thisDay, "00", "00", "00", "00")
    );
    selectTo(new Date(thisYear, thisMonth, thisDate, "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected == "LastSeven" && toggled == true) {
    selectFrom(
      new Date(thisYear, thisMonth, thisDate - 6, "00", "00", "00", "00")
    );
    selectTo(new Date(thisYear, thisMonth, thisDate, "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected == "LastThree" && toggled == true) {
    selectFrom(
      new Date(thisYear, thisMonth, thisDate - 2, "00", "00", "00", "00")
    );
    selectTo(new Date(thisYear, thisMonth, thisDate, "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected == "CurrentMonth" && toggled == true) {
    selectFrom(new Date(thisYear, thisMonth, "01", "00", "00", "00", "00"));
    selectTo(new Date(thisYear, thisMonth, thisDate));
    setToggled(false);
  } else if (selected == "PreviousMonth" && toggled == true) {
    selectFrom(new Date(thisYear, thisMonth - 1, "01", "00", "00", "00", "00"));
    selectTo(new Date(thisYear, thisMonth, "0", "23", "59", "59", "00"));
    setToggled(false);
  } else if (selected == "Custom" && toggled == true) {
    setToggled(false);
  }

  const handleOpenReport = (id, val) => {
    setDownloadReport(true);
    setReportId(id);
  };
  const handleCloseReport = () => {
    setDownloadReport(false);
  };

  useEffect(() => {
    if (reportId && fromDate && toDate) {
      setDataReady(false);
      fetchReportData(reportId);
    }
  }, [fromDate, toDate, reportId]);

  return (
    <Grid>
      <Modal open={downloadReport} onClose={handleCloseReport}>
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
                    handleCloseReport();
                  }}
                >
                  <CloseIcon style={{ color: `${selectedTheme.fontColor}` }} />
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
                    onClick={handleToday}
                  >
                    Today
                  </DateSelectBtn>
                  <DateSelectBtn
                    fontcolor={selectedTheme.fontColor}
                    bgcolor={selectedTheme.main}
                    hover={selectedTheme.hover}
                    onClick={handleYesterday}
                  >
                    Yesterday
                  </DateSelectBtn>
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
                    onClick={handleLastSeven}
                  >
                    Last 7 days
                  </DateSelectBtn>
                  <DateSelectBtn
                    fontcolor={selectedTheme.fontColor}
                    bgcolor={selectedTheme.main}
                    hover={selectedTheme.hover}
                    onClick={handleLastThree}
                  >
                    Last 3 days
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
                  <Grid style={{ marginTop: "15%" }}>
                    <Grid sx={{ fontSize: 20, mb: 1 }}>From:</Grid>
                    <Grid sx={{ width: "90%" }}>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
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
                          format="DD-MM-YYYY"
                          value={dayjs(fromDate)}
                          onChange={selectFrom}
                        />
                      </LocalizationProvider>
                    </Grid>
                  </Grid>
                  <Grid style={{ marginTop: "15%" }}>
                    <Grid sx={{ fontSize: 20, mb: 1 }}>To:</Grid>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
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
                        format="DD-MM-YYYY"
                        value={dayjs(toDate)}
                        onChange={selectTo}
                      />
                    </LocalizationProvider>
                  </Grid>
                </Grid>
                <Grid
                  item
                  xs={12}
                  sx={{
                    height: 270,
                    display: "flex",
                    justitifyContent: "space-around",
                    alignItems: "center",
                  }}
                >
                  <Grid item xs={6}>
                    <DateSelectBtn
                      fontcolor={selectedTheme.fontColor}
                      bgcolor={selectedTheme.main}
                      hover={selectedTheme.hover}
                      sx={{ width: 125 }}
                      onClick={handleCloseReport}
                    >
                      Cancel
                    </DateSelectBtn>
                  </Grid>
                  <Grid item xs={6}>
                    <CSVLink
                      style={{ color: "#000 !important" }}
                      data={data}
                      headers={headers1}
                      filename={downloadName}
                    >
                      <DateSelectBtn
                        fontcolor={selectedTheme.fontColor}
                        bgcolor={selectedTheme.main}
                        hover={selectedTheme.hover}
                        sx={{ width: 125 }}
                        disabled={!dataReady}
                      >
                        {!dataReady ? "Loading..." : "Download"}
                      </DateSelectBtn>
                    </CSVLink>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </Modal>
      <Grid container>
        <Grid
          container
          item
          justifyContent="center"
          xs={12}
          spacing={0}
          sx={{ paddingBottom: "2rem", paddingTop: "2rem" }}
        >
          {props.reportList &&
            props.reportList.map((item, i) => (
              <React.Fragment>
                <Grid
                  item
                  xs={6}
                  md={4}
                  lg={2}
                  sx={{
                    gap: 1,
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                  }}
                >
                  <Card
                    sx={{
                      width: 300,
                      border: `1px solid ${selectedTheme.main}`,
                      height: 60,
                      boxShadow: 1,
                    }}
                    key={i}
                    onClick={() => handleOpenReport(item.id, item.val)}
                  >
                    <CardActionArea
                      sx={{
                        fontSize: "1.5rem",
                        fontFamily: "Times New Roman",
                        height: "100%",
                        textAlign: "center",
                      }}
                      onClick={() => handleOpenReport(item.id, item.val)}
                    >
                      {item.val}
                    </CardActionArea>
                  </Card>
                </Grid>
              </React.Fragment>
            ))}
        </Grid>
      </Grid>
    </Grid>
  );
};

export default CsvReportModal;
