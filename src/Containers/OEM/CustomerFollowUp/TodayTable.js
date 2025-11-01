import {
  Box,
  Button,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Modal,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { getStyle } from "../../../Utilities/DynamicTheme";
import { useSelector } from "react-redux";
import axios from "axios";
import CloseIcon from "@mui/icons-material/Close";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import CircleIcon from "@mui/icons-material/Circle";
import CircleOutlinedIcon from "@mui/icons-material/CircleOutlined";
import DownloadIcon from "@mui/icons-material/Download";
import Papa from "papaparse";
import CircularProgress from "@mui/material/CircularProgress";
import ActionModal2 from "./ActionModal2";
import dayjs from "dayjs";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "95%",
  height: "95%",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
  overflow: "scroll",
};

export default function TodayTable(props) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [open, setOpen] = React.useState(false);
  const [tableData, setTableData] = useState([]);
  const [prod_code, setProd_code] = useState("");
  const [cust_code, setCust_code] = useState("");
  const [table_name, setTable_name] = useState("");
  const [selectFilter, setSelectFilter] = useState("91 Days Above");
  const [loading, setLoading] = useState(false);
  const [searchMaterial, setSearchMaterial] = useState("");
  const [act, setAct] = useState("");

  const productCode = useSelector((state) => state.defaultAsset.productCode);

  const covertcsvyettostartDesc = () => {
    const csvData = [];
    const header = [
      "Machine Type",
      "Machine Sl.No",
      "Customer Name",
      "Live Time",
      "Device Last Reporting Time",
      "	CAN Last Reporing Time",
      "Mac Status",
    ];
    csvData.push(header);

    filteredDataExcel1.forEach((item) => {
      const csvRow = [
        item.mac_type,
        item.mac_sl,
        item.cust_name,
        item.timestamp,
        item.recd_time,
        item.can_time,
        item.status == "1" ? "Active" : "Expiry",
      ];
      csvData.push(csvRow);
    });

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Iot Defect Machines Details.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const make = useSelector((state) => state.defaultAsset.make);

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const selectedTheme = getStyle(make);

  const getTableData = (code) => {
    setLoading(true);
    const payload = {
      json_type: "get machines",
      user_id: sessionStorage.getItem("cust_code"),
      prod_code:
        sessionStorage.getItem("iot_prod_code") == null
          ? productCode
          : sessionStorage.getItem("iot_prod_code"),
      type: Number(2),
    };

    axios
      .post(
        "https://customer_api.xcmgindia.com/RestServiceImpl.svc/Machine_expiry",
        JSON.stringify(payload)
      )
      .then((res) => {
        if (JSON.parse(res.data).json_sts == "1") {
          const data = JSON.parse(res.data).data.map((item) => ({
            id: item.id,
            imei: item.imei,
            type: item.type,
            sl: item.sl,
            p: item.p,
            m: item.m,
            c: item.c,
            cn: item.cn,
            dn: item.dn,
            sap: item.sap,
            sim: item.sim,
            idate: item.idate,
            adate: item.adate,
            edate: item.edate,
            cdate: item.cdate,
            wdate: item.wdate,
            tid: item.tid,
            act: item.ati,
            s: item.s,
          }));

          // const activeCount = data.filter((item) => item.s == 0).length;
          // const expiryCount = data.filter((item) => item.s == 1).length;

          // props.switchset(activeCount, expiryCount);

          setTableData(data);
          setLoading(false);
        }
      })
      .catch((error) => {
        alert(error);
      });
  };

  const today = dayjs();

  const dayDifference = today.diff(dayjs("2024-11-09"), "day");

  console.log(dayDifference);

  const filteredDataExcel1 = tableData.filter((item) => {
    const date = dayjs(item.edate); // Parse 'edate' as a date

    const dayDifference = today.diff(date, "day");

    const rowValues = Object.values(item).join(" ").toLowerCase();

    const matchesDaysFilter =
      (selectFilter === "91 Days Above" && dayDifference >= 91) ||
      (selectFilter === "31 Days to 90 Days" &&
        dayDifference >= 31 &&
        dayDifference <= 90) ||
      (selectFilter === "1 Days to 30 Days" &&
        dayDifference >= 1 &&
        dayDifference <= 30) ||
      (selectFilter === "Today to 30 Days" &&
        dayDifference <= 0 &&
        dayDifference >= -30) ||
      (selectFilter === "31 to 60 Days" &&
        dayDifference <= -31 &&
        dayDifference >= -60) ||
      (selectFilter === "61 to 90 Days" &&
        dayDifference <= -61 &&
        dayDifference >= -90);

    // Check if 'searchMaterial' is found within 'rowValues'
    const matchesSearch = rowValues.includes(searchMaterial.toLowerCase());

    // Return true only if both filter conditions are met
    return matchesDaysFilter && matchesSearch;
  });

  const count91DaysAbove = tableData.filter((item) => {
    // const dayDifference = today.diff(dayjs(item.edate), "day");
    const dayDifference = today.diff(dayjs(item.edate), "day");
    return dayDifference >= 91;
  }).length;

  const count31to90Days = tableData.filter((item) => {
    const dayDifference = today.diff(dayjs(item.edate), "day");
    return dayDifference >= 31 && dayDifference <= 90;
  }).length;

  const count11to30Days = tableData.filter((item) => {
    const dayDifference = today.diff(dayjs(item.edate), "day");
    return dayDifference >= 1 && dayDifference <= 30;
  }).length;

  const countTodayTo30Days = tableData.filter((item) => {
    const dayDifference = today.diff(dayjs(item.edate), "day");
    return dayDifference <= 0 && dayDifference >= -30;
  }).length;

  const count31to60Days = tableData.filter((item) => {
    const dayDifference = today.diff(dayjs(item.edate), "day");
    return dayDifference <= -31 && dayDifference >= -60;
  }).length;

  const count61to90Days = tableData.filter((item) => {
    const dayDifference = today.diff(dayjs(item.edate), "day");
    return dayDifference <= -61 && dayDifference >= -90;
  }).length;

  useEffect(() => {
    getTableData(props.prod_code);
  }, [props.prod_code]);

  console.log(filteredDataExcel1);

  return (
    <div>
      <Grid
        sx={{
          paddingLeft: 2,
          paddingRight: 2,
          display: "flex",
          justifyContent: "space-evenly",
          alignItems: "center",
        }}
      >
        <Grid
          sx={{ border: `0.5px solid ${selectedTheme.main}`, width: 10 }}
        ></Grid>
        <Grid
          id="topheader"
          sx={{
            border: `2px solid ${selectedTheme.main}`,
            background: selectFilter == "91 Days Above" ? "#eff5f3" : "",
          }}
          onClick={() => {
            setSelectFilter("91 Days Above");
          }}
        >
          <Grid sx={{ color: "red" }}>91 Days & Above</Grid>
          <Grid id="numberbox">{count91DaysAbove}</Grid>
        </Grid>
        <Grid
          id="topheader"
          sx={{
            border: `2px solid ${selectedTheme.main}`,
            background: selectFilter == "31 Days to 90 Days" ? "#eff5f3" : "",
          }}
          onClick={() => {
            setSelectFilter("31 Days to 90 Days");
          }}
        >
          <Grid sx={{ color: "red" }}>31 Days to 90 Days</Grid>
          <Grid id="numberbox">{count31to90Days}</Grid>
        </Grid>
        <Grid
          id="topheader"
          sx={{
            border: `2px solid ${selectedTheme.main}`,
            background: selectFilter == "1 Days to 30 Days" ? "#eff5f3" : "",
          }}
          onClick={() => {
            setSelectFilter("1 Days to 30 Days");
          }}
        >
          <Grid sx={{ color: "red" }}>1 Days to 30 Days</Grid>
          <Grid id="numberbox">{count11to30Days}</Grid>
        </Grid>
        <Grid
          id="topheader"
          sx={{
            border: `2px solid ${selectedTheme.main}`,
            background: selectFilter == "Today to 30 Days" ? "#eff5f3" : "",
          }}
          onClick={() => {
            setSelectFilter("Today to 30 Days");
          }}
        >
          <Grid sx={{ color: "green" }}>Today to 30 Days</Grid>
          <Grid id="numberbox">{countTodayTo30Days}</Grid>
        </Grid>
        <Grid
          id="topheader"
          sx={{
            border: `2px solid ${selectedTheme.main}`,
            background: selectFilter == "31 to 60 Days" ? "#eff5f3" : "",
          }}
          onClick={() => {
            setSelectFilter("31 to 60 Days");
          }}
        >
          <Grid sx={{ color: "green" }}>31 to 60 Days</Grid>
          <Grid id="numberbox">{count31to60Days}</Grid>
        </Grid>

        <Grid
          id="topheader"
          sx={{
            border: `2px solid ${selectedTheme.main}`,
            background: selectFilter == "61 to 90 Days" ? "#eff5f3" : "",
          }}
          onClick={() => {
            setSelectFilter("61 to 90 Days");
          }}
        >
          <Grid sx={{ color: "green" }}>61 to 90 Days</Grid>
          <Grid id="numberbox">{count61to90Days}</Grid>
        </Grid>

        <Grid
          sx={{ border: `0.5px solid ${selectedTheme.main}`, width: 10 }}
        ></Grid>
      </Grid>
      <Paper sx={{ mt: 1 }}>
        <Grid sx={{ display: "flex", justifyContent: "right" }}>
          <TextField
            sx={{ width: 400 }}
            fullWidth
            // variant="standard"
            placeholder="Search..."
            onChange={(e) => {
              setSearchMaterial(e.target.value);
            }}
            value={searchMaterial}
            // InputProps={{
            //   disableUnderline: true,
            // }}
            inputProps={{
              style: {
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
                height: "10px",
              },
            }}
            autoComplete="off"
          />
        </Grid>
        <TableContainer sx={{ mt: 1 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell id="iottableHead">IMEI</TableCell>
                <TableCell id="iottableHead">Mac.Type</TableCell>
                <TableCell id="iottableHead">Mac.Sl</TableCell>
                <TableCell id="iottableHead">Cust Name</TableCell>
                <TableCell id="iottableHead">Inst Date</TableCell>
                <TableCell id="iottableHead">Act Date</TableCell>
                <TableCell id="iottableHead">Exp Date </TableCell>
                <TableCell id="iottableHead">Cust SAP No</TableCell>
                <TableCell id="iottableHead">Comm Date</TableCell>
                <TableCell id="iottableHead">War End Date</TableCell>
                {/* <TableCell id="iottableHead">Sta</TableCell> */}
                <TableCell id="iottableHead"></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableCell id="iottablebody" colSpan={11} align="center">
                  {" "}
                  <CircularProgress />
                </TableCell>
              ) : (
                filteredDataExcel1
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((item) => {
                    return (
                      <TableRow>
                        <TableCell id="iottablebody">{item.imei}</TableCell>
                        <TableCell id="iottablebody">{item.type}</TableCell>
                        <TableCell id="iottablebody">{item.sl}</TableCell>
                        <TableCell id="iottablebody">{item.cn}</TableCell>
                        <TableCell id="iottablebody">{item.idate}</TableCell>
                        <TableCell id="iottablebody">{item.adate}</TableCell>
                        <TableCell id="iottablebody">{item.edate}</TableCell>
                        <TableCell id="iottablebody">{item.sap}</TableCell>
                        <TableCell id="iottablebody">{item.cdate}</TableCell>

                        <TableCell id="iottablebody" align="center">
                          {item.wdate}
                        </TableCell>
                        {/* <TableCell id="iottablebody">{item.s}</TableCell> */}

                        <TableCell id="iottablebody">
                          <Button
                            variant="contained"
                            sx={{
                              textTransform: "capitalize",
                              backgroundColor: "#3b5e51",
                              color: "white",
                              fontFamily: "Times New Roman",
                              fontWeight: "bold",
                              fontSize: "1.3rem",
                              borderRadius: "45px",

                              // width: 150,
                              height: 35,
                              "&:hover": {
                                backgroundColor: "black",
                              },
                            }}
                            onClick={() => {
                              setProd_code(item.p);
                              setCust_code(item.c);
                              setTable_name(item.m);
                              setAct(item.act);
                              // alert(item.act);
                              handleOpen();
                            }}
                          >
                            Action
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Grid
          sx={{
            display: "flex",
            justifyContent: "right",
            alignItems: "center",
          }}
        >
          <Grid
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              paddingRight: 10,
            }}
          >
            {/* <Grid
              sx={{
                display: "flex",
                alignItems: "center",
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
              }}
            >
              {" "}
              <CircleIcon sx={{ color: "green" }} /> : Active
            </Grid> */}
            {/* <Grid
              sx={{
                display: "flex",
                alignItems: "center",
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
              }}
            >
              <CircleOutlinedIcon sx={{ color: "green" }} /> : Expiry
            </Grid> */}
          </Grid>

          <Grid sx={{ cursor: "pointer" }}>
            <DownloadIcon
              sx={{ cursor: "pointer" }}
              onClick={() => {
                covertcsvyettostartDesc();
              }}
            />
          </Grid>
          <Grid>
            <TablePagination
              rowsPerPageOptions={[10, 25, 100]}
              component="div"
              count={filteredDataExcel1.length}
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
      </Paper>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Grid sx={{ position: "absolute", top: 5, right: 1 }}>
            <CloseIcon
              sx={{ fontSize: "2rem", color: "red", cursor: "pointer" }}
              onClick={() => {
                setOpen(false);
              }}
            />
          </Grid>
          <ActionModal2
            // modalMachineData={modalMachineData}
            // modalCustomerData={modalCustomerData}
            table_name={table_name}
            prod_code={
              prod_code
              // sessionStorage.getItem("iot_prod_code") == null
              //   ? productCode
              //   : sessionStorage.getItem("iot_prod_code")
            }
            cust_code={cust_code}
            parseid={act}
            followup_id={props.action_type}
          />
        </Box>
      </Modal>
    </div>
  );
}
