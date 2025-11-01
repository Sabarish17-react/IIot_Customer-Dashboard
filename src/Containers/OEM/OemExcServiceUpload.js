import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Button,
  Checkbox,
  Grid,
  IconButton,
  Paper,
  Popover,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import axios from "axios";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import Papa from "papaparse";
import { Icon } from "@iconify/react";
import * as XLSX from "xlsx";

import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import Oem_Navbar from "../../Components/NavBars/Oem_Navbar";
import { getStyle } from "../../Utilities/DynamicTheme";
import { useLocation } from "react-router-dom";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../App/Features/setDefaultAsset";

const initiallyVisibleColumns = [
  "Mac Type",
  "SI No",
  "Current Hrs Mtr",
  "Next Service",
  "Next Due",
  "Last Service",
  "Last Service Date",
  "Last Service Tkt",
];

const columns = [
  { label: "Mac Type", id: "Mac Type" },
  { label: "SI No", id: "SI No" },
  { label: "Current Hrs Mtr", id: "Current Hrs Mtr" },
  { label: "Next Service", id: "Next Service" },
  { label: "Next Due", id: "Next Due" },
  { label: "Last Service", id: "Last Service" },
  { label: "Last Service Date", id: "Last Service Date" },
  { label: "Last Service Tkt", id: "Last Service Tkt" },
];

const OemExcServiceUpload = () => {
  const who = useSelector((state) => state.defaultAsset.who);

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [year, setYear] = useState(dayjs());
  const [visibleColumns, setVisibleColumns] = useState(initiallyVisibleColumns);
  const [anchorEl, setAnchorEl] = useState(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [maintananncedata, setMaintanancedata] = useState([]);
  const [searchData, setSearchData] = useState("");

  const make = useSelector((state) => state.defaultAsset.make);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);

  const dispatch = useDispatch();

  const location = useLocation();

  const { item } = location.state || {};

  const selectedTheme = getStyle(make);

  const MappingPurchase = () => {
    const csvData = [];
    const header = [
      "Mac Type",
      "SI No",
      "Current Hrs Mtr",
      "Next Service",
      "Next Due",
      "Last Service",
      "Last Service Date",
      "Last Service Tkt",
    ];
    csvData.push(header);

    maintananncedata.forEach((item) => {
      const csvRow = [
        item.mac_type,
        item.mac_sl,
        item.cur_hmr,
        item.next_ser,
        item.next_due,
        item.last_s_hmr,
        item.last_s_date,
        item.ticket,
      ];
      csvData.push(csvRow);
    });

    const xlsx = require("xlsx");
    const ws = xlsx.utils.aoa_to_sheet(csvData);
    const wb = xlsx.utils.book_new();
    xlsx.utils.book_append_sheet(wb, ws, "Sheet1");
    const wbout = xlsx.write(wb, { bookType: "xlsx", type: "array" });

    const blob = new Blob([wbout], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Mapping Purchase.xlsx";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleColumnToggle = (columnName) => {
    const updatedColumns = visibleColumns.includes(columnName)
      ? visibleColumns.filter((col) => col !== columnName)
      : [...visibleColumns, columnName];
    setVisibleColumns(updatedColumns);
  };

  const handlePopup = (event) => {
    setAnchorEl(event.currentTarget);
    setOpen(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setOpen(false);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleFileChangeUpload = (e) => {
    setLoading(true);

    let selectedFile = e.target.files[0];
    if (selectedFile) {
      let reader = new FileReader();

      reader.onload = (e) => {
        const fileData = e.target.result;

        // Read the Excel file data
        const workbook = XLSX.read(fileData, { type: "array" });
        const worksheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[worksheetName];

        const data = XLSX.utils.sheet_to_json(worksheet, {
          raw: false,
        });

        // Format date values in the data

        console.log(data);

        const parsedData = data.map((item) => ({
          mac_sl: item["Manufacturer Serial No."]
            ? item["Manufacturer Serial No."]
            : "",
          ticket: item["Last Service Tkt #"] ? item["Last Service Tkt #"] : "",
          last_s_date: item["Last Service Date"]
            ? item["Last Service Date"]
            : "",
          last_s_hmr: item["Last Service HMR"] ? item["Last Service HMR"] : "",
        }));

        console.log(parsedData);

        // UPDATE EXCEL FILE MAC SI START

        const updatedMappingPurchaseData = maintananncedata.map((item) => {
          const parsedItem = parsedData.find(
            (parsedItem) => parsedItem.mac_sl === item.mac_sl
          );

          if (parsedItem) {
            return {
              ...item,
              ticket: parsedItem.ticket,
              last_s_date: parsedItem.last_s_date,
              last_s_hmr: parsedItem.last_s_hmr,
            };
          }

          return item;
        });
        // UPDATE EXCEL FILE MAC SI END

        setMaintanancedata(updatedMappingPurchaseData);

        setLoading(false);
      };

      reader.readAsArrayBuffer(selectedFile);
    } else {
      alert("Select Inventory File");
    }
  };

  // console.log(
  //   rowsData.length > 0
  //     ? rowsData.filter((item) => item.bedate !== "")
  //     : rowsData
  // );

  //   const handleSaveButtonClick = (rowsData) => {

  //     console.log(payload);
  //   };

  const handleSaveButtonClick = (rowsData) => {
    setLoading(true);
    const splitdata = rowsData.map((item) => ({
      mac_code: item.mac_code,
      mac_sl: item.mac_sl,
      last_s_hmr: item.last_s_hmr,
      last_s_date: item.last_s_date,
      s_tkt: item.ticket,
    }));

    const payload = {
      json_type: "update overall maint data",
      // be_data:
      //   rowsData.length > 0
      //     ? splitdata.filter((item) => item.be_date !== "")
      //     : splitdata,
      data: splitdata,
    };
    console.log(JSON.stringify(payload));
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/p003_maintenance_due`,
        JSON.stringify(payload)
      )
      .then((res) => {
        console.log(res.data);
        if (JSON.parse(res.data).json_sts == "1") {
          alert(JSON.parse(res.data).error_msg);
          handleMappingPurchase();
          setLoading(false);
        } else {
          alert(JSON.parse(res.data).error_msg);
          setLoading(false);
        }
      });
  };

  const handleMappingPurchase = () => {
    setLoading(true);
    const payload = {
      json_type: "get overall maint data",
    };

    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/p003_maintenance_due`,
        JSON.stringify(payload)
      )
      .then((res) => {
        console.log(res.data);
        if (JSON.parse(res.data).json_sts == "1") {
          const data = JSON.parse(res.data).data.map((item) => ({
            mac_code: item.mac_code,
            mac_type: item.mac_type,
            mac_sl: item.mac_sl,
            cur_hmr: item.cur_hmr,
            next_ser: item.next_ser,
            next_due: item.next_due,
            last_s_hmr: item.last_s_hmr,
            last_s_date: item.last_s_date,
            ticket: item.s_tkt,
          }));
          setMaintanancedata(data);
          console.log(data);
          // //   const lastupd = JSON.parse(res.data).upd_on;
          // //   setLastUpdOn(lastupd);
          setLoading(false);
          // //   setModalOpen(false);
        } else {
          alert(JSON.parse(res.data).error_msg);
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    handleMappingPurchase();
  }, [year]);

  const filteredmappingpurchase = maintananncedata.filter((item) => {
    const rowValues = Object.values(item).join(" ").toLowerCase();
    return rowValues.includes(searchData.toLowerCase());
  });

  console.log(maintananncedata);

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
        })
      );
    }
  }, [item, who, dispatch]);

  useEffect(() => {
    if (item && who === "OEM") {
      dispatch(
        setDefaultData({
          productCode: item.prodcode.toUpperCase(),
          assignedCode: item.assignedCode,
          make: make,
          updatedOn: item.upd_on,
          who: who,
        })
      );
    }
  }, [item, who, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(resetAssignedCode());
    };
  }, [dispatch]);

  return (
    <React.Fragment>
      <Oem_Navbar notification={true} item={item} whoNav={who} />
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "80vh",
          }}
        >
          <CircularProgress size={120} />
        </Box>
      ) : (
        <>
          <Grid sx={{ padding: 1 }}>
            <Grid component={Paper} elevation={7} sx={{ padding: 1 }}>
              <Grid
                sx={{ display: "flex", justifyContent: "space-between" }}
                component={Paper}
              >
                <Grid sx={{ display: "flex", alignItems: "center" }}></Grid>
                <Grid
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    marginLeft: "13rem",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Times New Roman",
                      fontSize: "1.5rem",
                      fontWeight: "bold",
                      letterSpacing: 1.5,
                    }}
                  >
                    Service Update Details
                  </Typography>
                </Grid>
                <Grid>
                  <TextField
                    // variant="standard"
                    sx={{ padding: "5px", width: 300 }}
                    placeholder="Search"
                    onChange={(e) => {
                      setSearchData(e.target.value);
                      setPage(0);
                    }}
                    // InputProps={{
                    //   disableUnderline: true,
                    // }}
                    inputProps={{
                      style: {
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                        height: "8px",
                      },
                    }}
                    autoComplete="off"
                  />
                  <FilterAltIcon
                    sx={{ fontSize: "3rem", cursor: "pointer" }}
                    onClick={handlePopup}
                  />
                </Grid>
              </Grid>
              <TableContainer sx={{ height: "75vh", maxHeight: "75vh" }}>
                <Table stickyHeader aria-label="sticky table">
                  <TableHead>
                    <TableRow>
                      {columns
                        .filter((column) =>
                          visibleColumns.includes(column.label)
                        )
                        .map((column) => (
                          <TableCell
                            align={
                              column.label == "Current Hrs Mtr"
                                ? "right"
                                : column.label == "Last Service"
                                ? "right"
                                : "center"
                            }
                            key={column.id}
                            // id="monthTablepurchase"
                            sx={{
                              color: `${selectedTheme.fontColor}`,
                              backgroundColor: `${selectedTheme.main}`,
                              fontSize: "1.3rem",
                              fontWeight: "bold",
                              fontFamily: "Times New Roman",
                            }}
                          >
                            {" "}
                            {column.label}
                          </TableCell>
                        ))}
                      <TableCell
                        align="center"
                        id="monthTablepurchase"
                        sx={{
                          padding: 0,
                          width: "5%",
                          backgroundColor: `${selectedTheme.main}`,
                        }}
                      >
                        <Button
                          variant="contained"
                          component="label"
                          sx={{
                            textTransform: "capitalize",
                            backgroundColor: "#0059b3",
                            color: "white",
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                            borderRadius: "5px",
                            width: 70,
                            height: 35,
                            "&:hover": {
                              backgroundColor: "#0059b3",
                            },
                          }}
                          onClick={() =>
                            handleSaveButtonClick(maintananncedata)
                          }
                          // disabled={areAllBeDatesEmpty(filteredmappingpurchase)}
                        >
                          Save
                        </Button>
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredmappingpurchase
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((item, index) => {
                        return (
                          <TableRow key={index}>
                            {visibleColumns.includes("Mac Type") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                }}
                                align="center"
                                id="padding"
                              >
                                {item.mac_type}
                              </TableCell>
                            )}
                            {visibleColumns.includes("SI No") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                }}
                                align="center"
                                id="padding"
                              >
                                {item.mac_sl}
                              </TableCell>
                            )}
                            {visibleColumns.includes("Current Hrs Mtr") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                }}
                                align="right"
                                id="padding"
                              >
                                {item.cur_hmr}
                              </TableCell>
                            )}
                            {visibleColumns.includes("Next Service") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                }}
                                align="center"
                                id="padding"
                              >
                                {item.next_ser}
                              </TableCell>
                            )}
                            {visibleColumns.includes("Next Due") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                }}
                                align="center"
                                id="padding"
                              >
                                {item.next_due}
                              </TableCell>
                            )}
                            {visibleColumns.includes("Last Service") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                }}
                                align="right"
                                id="padding"
                              >
                                {item.last_s_hmr}
                              </TableCell>
                            )}

                            {visibleColumns.includes("Last Service Date") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                }}
                                align="center"
                                id="padding"
                              >
                                {item.last_s_date}
                              </TableCell>
                            )}

                            {visibleColumns.includes("Last Service Tkt") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                }}
                                align="center"
                                id="padding"
                              >
                                {item.ticket}
                              </TableCell>
                            )}

                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                padding: 0,
                              }}
                              align="center"
                              id="padding"
                            ></TableCell>
                            {/* <IconButton
                                onClick={() => handleSaveButtonClick([item])}
                                sx={{ color: "black" }}
                                disabled={
                                  !(
                                    item.ticket ||
                                    item.last_s_date ||
                                    item.last_s_hmr
                                  )
                                }
                              >
                                <Icon
                                  icon="material-symbols-light:save-sharp"
                                  style={{ fontSize: "2rem" }}
                                />
                              </IconButton>
                            </TableCell> */}
                          </TableRow>
                        );
                      })}
                  </TableBody>
                </Table>
              </TableContainer>
              <Grid sx={{ display: "flex", justifyContent: "space-between" }}>
                <Grid sx={{ display: "flex", alignItems: "center" }}>
                  <Button
                    variant="contained"
                    component="label"
                    htmlFor="fileInput2"
                    sx={{
                      textTransform: "capitalize",
                      backgroundColor: "#0059b3",
                      color: "white",
                      fontFamily: "Times New Roman",
                      fontSize: "1.2rem",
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
                      id="fileInput2"
                      accept="*"
                      onChange={handleFileChangeUpload}
                      multiple
                    />
                    Upload
                  </Button>
                </Grid>
                <Grid sx={{ display: "flex", alignItems: "center" }}>
                  <IconButton onClick={MappingPurchase}>
                    <FileDownloadIcon />
                  </IconButton>
                  <Grid>
                    <TablePagination
                      rowsPerPageOptions={[10, 25, 100]}
                      component="div"
                      count={filteredmappingpurchase.length}
                      rowsPerPage={rowsPerPage}
                      page={page}
                      onPageChange={handleChangePage}
                      onRowsPerPageChange={handleChangeRowsPerPage}
                      sx={{
                        ".MuiInputBase-root": {
                          fontSize: "1.1rem",
                          fontWeight: "600",
                          fontFamily:
                            'Times New Roman, "Times New Roman", Times, serif',
                        },
                        ".MuiTablePagination-toolbar": {
                          display: "flex",
                          alignItems: "right",
                        },
                        ".MuiTablePagination-displayedRows": {
                          fontSize: "1.1rem",
                          fontWeight: "600",
                          fontFamily:
                            'Times New Roman, "Times New Roman", Times, serif',
                        },

                        ".css-pdct74-MuiTablePagination-selectLabel": {
                          fontSize: "1.1rem",
                          fontWeight: "600",
                          fontFamily:
                            'Times New Roman, "Times New Roman", Times, serif',
                        },
                      }}
                    />
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "center",
            }}
          >
            <Paper
              style={{ width: "400px", maxHeight: "500px", overflowY: "auto" }}
            >
              {columns.map((column) => (
                <div
                  key={column.label}
                  style={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.34rem",
                    marginBottom: "10px",
                  }}
                >
                  <Checkbox
                    checked={visibleColumns.includes(column.label)}
                    onChange={() => handleColumnToggle(column.label)}
                  />
                  {column.label}
                </div>
              ))}
              <IconButton
                onClick={handleClose}
                sx={{ position: "absolute", color: "red", right: 2, top: 0 }}
              >
                <CloseRoundedIcon />
              </IconButton>
            </Paper>
          </Popover>
        </>
      )}
    </React.Fragment>
  );
};

export default OemExcServiceUpload;
