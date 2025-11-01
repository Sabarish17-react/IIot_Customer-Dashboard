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
import { getStyle } from "../../Utilities/DynamicTheme";
import { useSelector } from "react-redux";
import ActionModal from "./ActionModal";
import axios from "axios";
import CloseIcon from "@mui/icons-material/Close";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import CircleIcon from "@mui/icons-material/Circle";
import CircleOutlinedIcon from "@mui/icons-material/CircleOutlined";
import DownloadIcon from "@mui/icons-material/Download";
import Papa from "papaparse";
import CircularProgress from "@mui/material/CircularProgress";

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

export default function IotTable(props) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [open, setOpen] = React.useState(false);
  const [tableData, setTableData] = useState([]);
  const [prod_code, setProd_code] = useState("");
  const [cust_code, setCust_code] = useState("");
  const [table_name, setTable_name] = useState("");
  const [selectFilter, setSelectFilter] = useState("1 - 3 Days");
  const [loading, setLoading] = useState(false);
  const [searchMaterial, setSearchMaterial] = useState("");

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
      json_type: "get_today_data",
      prod_code:
        sessionStorage.getItem("iot_prod_code") == null
          ? productCode
          : sessionStorage.getItem("iot_prod_code"),
    };

    axios
      .post(
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/Machine_expiry",
        JSON.stringify(payload)
      )
      .then((res) => {
        if (JSON.parse(res.data).json_sts == "1") {
          const data = JSON.parse(res.data).data.map((item) => ({
            timestamp: item.timestamp,
            recd_time: item.recd_time,
            can_time: item.can_time,
            table_name: item.table_name,
            cust_name: item.cust_name,
            mac_type: item.mac_type,
            mac_sl: item.mac_sl,
            prod_code: item.prod_code,
            cust_code: item.cust_code,
            status: item.status,
            days: Math.abs(item.days),
          }));

          setTableData(data);
          setLoading(false);
        } else {
          setTableData([]);
        }
      })
      .catch((error) => {
        alert(error);
      });
  };

  const filteredDataExcel1 =
    tableData &&
    tableData.filter((item) => {
      const day = item.days; // Access the 'days' value from the item
      const rowValues = Object.values(item).join(" ").toLowerCase(); // Join all values in the row as a string

      // Filter logic based on the 'days' range for different selectFilter options
      const matchesDaysFilter =
        (selectFilter === "1 - 3 Days" && day >= 1 && day <= 3) ||
        (selectFilter === "4 - 10 Days" && day >= 4 && day <= 10) ||
        (selectFilter === "11 - 20 Days" && day >= 11 && day <= 20) ||
        (selectFilter === "21 - 45 Days" && day >= 21 && day <= 45) ||
        (selectFilter === "45 Above" && day > 45);

      // Check if the row values contain the searchMaterial
      const matchesSearch = rowValues.includes(searchMaterial.toLowerCase());

      // Return true only if both conditions are met
      return matchesDaysFilter && matchesSearch;
    });

  const count1to3 =
    tableData &&
    tableData.filter((item) => item.days >= 1 && item.days <= 3).length;
  const count4to10 =
    tableData &&
    tableData.filter((item) => item.days >= 4 && item.days <= 10).length;
  const count11to20 =
    tableData &&
    tableData.filter((item) => item.days >= 11 && item.days <= 20).length;
  const count21to45 =
    tableData &&
    tableData.filter((item) => item.days >= 21 && item.days <= 45).length;
  const countAbove45 =
    tableData && tableData.filter((item) => item.days > 45).length;

  useEffect(() => {
    getTableData(props.prod_code);
  }, [props.prod_code]);

  console.log(filteredDataExcel1);

  return (
    <div>
      <Grid
        sx={{
          paddingLeft: 20,
          paddingRight: 20,
          display: "flex",
          justifyContent: "space-evenly",
          alignItems: "center",
        }}
      >
        <Grid
          sx={{ border: `0.5px solid ${selectedTheme.main}`, width: 150 }}
        ></Grid>
        <Grid
          id="topheader"
          sx={{
            border: `2px solid ${selectedTheme.main}`,
            background: selectFilter == "1 - 3 Days" ? "#eff5f3" : "",
          }}
          onClick={() => {
            setSelectFilter("1 - 3 Days");
          }}
        >
          <Grid>1 - 3 Days</Grid>
          <Grid id="numberbox">{count1to3}</Grid>
        </Grid>
        <Grid
          id="topheader"
          sx={{
            border: `2px solid ${selectedTheme.main}`,
            background: selectFilter == "4 - 10 Days" ? "#eff5f3" : "",
          }}
          onClick={() => {
            setSelectFilter("4 - 10 Days");
          }}
        >
          <Grid>4 - 10 Days</Grid>
          <Grid id="numberbox">{count4to10}</Grid>
        </Grid>
        <Grid
          id="topheader"
          sx={{
            border: `2px solid ${selectedTheme.main}`,
            background: selectFilter == "11 - 20 Days" ? "#eff5f3" : "",
          }}
          onClick={() => {
            setSelectFilter("11 - 20 Days");
          }}
        >
          <Grid>11 - 20 Days</Grid>
          <Grid id="numberbox">{count11to20}</Grid>
        </Grid>
        <Grid
          id="topheader"
          sx={{
            border: `2px solid ${selectedTheme.main}`,
            background: selectFilter == "21 - 45 Days" ? "#eff5f3" : "",
          }}
          onClick={() => {
            setSelectFilter("21 - 45 Days");
          }}
        >
          <Grid>21 - 45 Days</Grid>
          <Grid id="numberbox">{count21to45}</Grid>
        </Grid>
        <Grid
          id="topheader"
          sx={{
            border: `2px solid ${selectedTheme.main}`,
            background: selectFilter == "45 Above" ? "#eff5f3" : "",
          }}
          onClick={() => {
            setSelectFilter("45 Above");
          }}
        >
          <Grid>45 Above</Grid>
          <Grid id="numberbox">{countAbove45}</Grid>
        </Grid>

        <Grid
          sx={{ border: `0.5px solid ${selectedTheme.main}`, width: 150 }}
        ></Grid>
      </Grid>
      <Paper sx={{ padding: 2 }}>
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
                <TableCell id="iottableHead">Machine Type</TableCell>
                <TableCell id="iottableHead">Machine Sl.No</TableCell>
                <TableCell id="iottableHead">Customer Name</TableCell>
                <TableCell id="iottableHead">Live Time</TableCell>
                <TableCell id="iottableHead">
                  Device Last Reporting Time
                </TableCell>
                <TableCell id="iottableHead">CAN Last Reporing Time</TableCell>
                <TableCell id="iottableHead">Mac Status</TableCell>
                <TableCell id="iottableHead"></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableCell id="iottablebody" colSpan={8} align="center">
                  {" "}
                  <CircularProgress />
                </TableCell>
              ) : (
                filteredDataExcel1
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((item) => {
                    return (
                      <TableRow>
                        <TableCell id="iottablebody">{item.mac_type}</TableCell>
                        <TableCell id="iottablebody">{item.mac_sl}</TableCell>
                        <TableCell id="iottablebody">
                          {item.cust_name}
                        </TableCell>
                        <TableCell id="iottablebody">
                          {item.timestamp}
                        </TableCell>
                        <TableCell id="iottablebody">
                          {item.recd_time}
                        </TableCell>
                        <TableCell id="iottablebody">{item.can_time}</TableCell>
                        <TableCell id="iottablebody" align="center">
                          {item.status == "1" ? (
                            <CircleIcon sx={{ color: "green" }} />
                          ) : (
                            <CircleOutlinedIcon />
                          )}
                        </TableCell>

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
                              setProd_code(item.prod_code);
                              setCust_code(item.cust_code);
                              setTable_name(item.table_name);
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
            <Grid
              sx={{
                display: "flex",
                alignItems: "center",
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
              }}
            >
              {" "}
              <CircleIcon sx={{ color: "green" }} /> : Active
            </Grid>
            <Grid
              sx={{
                display: "flex",
                alignItems: "center",
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
              }}
            >
              <CircleOutlinedIcon sx={{ color: "green" }} /> : Expiry
            </Grid>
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
          <ActionModal
            // modalMachineData={modalMachineData}
            // modalCustomerData={modalCustomerData}
            table_name={table_name}
            prod_code={prod_code}
            cust_code={cust_code}
            followup_id={props.action_type}
          />
        </Box>
      </Modal>
    </div>
  );
}
