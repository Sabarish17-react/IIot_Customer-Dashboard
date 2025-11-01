import {
  Box,
  Button,
  Checkbox,
  FormControl,
  Grid,
  IconButton,
  MenuItem,
  Modal,
  Paper,
  Popover,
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
import { InfoOutlined } from "@mui/icons-material";
import ActionModal2 from "./ActionModal2";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

const style1 = {
  position: "absolute",
  top: "30%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "auto",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};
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

const initiallyVisibleColumns = [
  "IMEI",
  "Machine Type",
  "Machine Sl.No",
  "Cust Name",
  "Ins Date",
  "Act Date",
  "Exp Date",
  //"Cust Sap No",
  //"Comm Date",
  "War End Date",
  //"Created By",
  "Excepted com Date",
  //"Status",
  "Remarks",
  "",
];

const columns = [
  { label: "IMEI", id: "IMEI" },
  { label: "Machine Type", id: "Machine Type" },
  { label: "Machine Sl.No", id: "Machine Sl.No" },
  { label: "Cust Name", id: "Cust Name" },
  { label: "Ins Date", id: "Ins Date" },
  { label: "Act Date", id: "Act Date" },
  { label: "Exp Date", id: "Exp Date" },
  { label: "Cust Sap No", id: "Cust Sap No" },
  { label: "Comm Date", id: "Comm Date" },
  { label: "War End Date", id: "War End Date" },
  { label: "Created By", id: "Created By" },
  { label: "Excepted com Date", id: "Excepted com Date" },
  { label: "Status", id: "Status" },
  { label: "Remarks", id: "Remarks" },
  { label: "", id: "" },
];

export default function ActionsTable2(props) {
  const [visibleColumns, setVisibleColumns] = useState(initiallyVisibleColumns);
  const [anchorEl, setAnchorEl] = useState(null);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [open, setOpen] = React.useState(false);
  const [open1, setOpen1] = React.useState(false);
  const [tableData, setTableData] = useState([]);
  const [prod_code, setProd_code] = useState(
    sessionStorage.getItem("iot_prod_code")
  );
  const [cust_code, setCust_code] = useState("");
  const [table_name, setTable_name] = useState("");
  const [date, setDate] = useState("");
  const [remarks, setRemarks] = useState("");
  const [parseId, setParseId] = useState("");
  const [searchMaterial, setSearchMaterial] = useState("");
  const [selectFilter, setSelectFilter] = useState("1 - 3 Days");
  const [remarkModal, setRemarksModal] = useState(false);
  const [writeRemark, setWriteRemark] = useState("");

  const handlePopup = (event) => {
    setAnchorEl(event.currentTarget);
    setOpen1(true);
  };

  const handleClose1 = () => {
    setAnchorEl(null);
    setOpen1(false);
  };

  const handleColumnToggle = (columnName) => {
    const updatedColumns = visibleColumns.includes(columnName)
      ? visibleColumns.filter((col) => col !== columnName)
      : [...visibleColumns, columnName];
    setVisibleColumns(updatedColumns);
  };

  const handleClose4 = () => {
    setRemarksModal(false);
  };

  const productCode = useSelector((state) => state.defaultAsset.productCode);

  const covertcsvyettostartDesc = () => {
    const csvData = [];
    const header = [
      "Machine Type",
      "Machine Sl.No",
      "Customer Name",
      "Follow Up Date",
      "Excepted com Date",
      "Status",
      "Remarks",
    ];
    csvData.push(header);

    filteredDataExcel1.forEach((item) => {
      const csvRow = [
        item.mac_type,
        item.mac_sl,
        item.cust_name,
        item.follow_up_date,
        item.excepted_com_date,
        item.status == "1" ? "Active" : "Expiry",
        item.remarks,
      ];
      csvData.push(csvRow);
    });

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Actions Details.csv";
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
    const payload = {
      json_type: "get_action",
      action_id:
        props.action_type == "1"
          ? "6"
          : props.action_type == "2"
          ? "7"
          : props.action_type == "3"
          ? "8"
          : "",
      // prod_code: code == "" ? productCode : code,
      prod_code:
        sessionStorage.getItem("iot_prod_code") == null
          ? props.prod_code
          : sessionStorage.getItem("iot_prod_code"),
    };

    axios
      .post(
        "https://customer_api.xcmgindia.com/RestServiceImpl.svc/Machine_expiry",
        JSON.stringify(payload)
      )
      .then((res) => {
        if (JSON.parse(res.data).json_sts == "1") {
          const data = JSON.parse(res.data).data.map((item) => ({
            mac_type: item.mac_type,
            mac_sl: item.mac_sl,
            prod_code: item.prod_code,
            cust_code: item.cust_code,
            cust_name: item.cust_name,
            status: item.status,
            expiry_date: item.expiry_date,
            follow_up_date: item.follow_up_date,
            excepted_com_date: item.excepted_com_date,
            remarks: item.remarks,
            created_by: item.created_by,
            created_at: item.created_at,
            table_name: item.table_name,
            id: item.id,
            wrty_date: item.wrty_date,
            com_date: item.com_date,
            inst_date: item.inst_date,
            act_date: item.act_date,
            sap_no: item.sap_no,
            sim_no: item.sim_no,
            imei: item.imei,
          }));

          setTableData(data);
        }
      })
      .catch((error) => {
        alert(error);
      });
  };

  const filteredDataExcel1 = tableData.filter((item) => {
    const rowValues = Object.values(item).join(" ").toLowerCase();
    return rowValues.includes(searchMaterial.toLowerCase());
  });

  //   const filteredDataExcel1 = tableData.filter((item) => {
  //     const day = item.days; // Access the 'num' value from the item

  //     // Filter logic based on the 'num' value for different ranges
  //     if (selectFilter == "1 - 3 Days" && day >= 1 && day <= 3) {
  //       return true;
  //     } else if (selectFilter == "4 - 10 Days" && day >= 4 && day <= 10) {
  //       return true;
  //     } else if (selectFilter == "11 - 20 Days" && day >= 11 && day <= 20) {
  //       return true;
  //     } else if (selectFilter == "21 - 45 Days" && day >= 21 && day <= 45) {
  //       return true;
  //     } else if (selectFilter == "45 Above" && day > 45) {
  //       return true;
  //     }
  //     return false; // Return false if the item doesn't match any range
  //   });

  const count1to3 = tableData.filter(
    (item) => item.days >= 1 && item.days <= 3
  ).length;
  const count4to10 = tableData.filter(
    (item) => item.days >= 4 && item.days <= 10
  ).length;
  const count11to20 = tableData.filter(
    (item) => item.days >= 11 && item.days <= 20
  ).length;
  const count21to45 = tableData.filter(
    (item) => item.days >= 21 && item.days <= 45
  ).length;
  const countAbove45 = tableData.filter((item) => item.days > 45).length;

  useEffect(() => {
    getTableData(props.prod_code);
    // filterDataByTimeRange("24hrs");
  }, [props.prod_code]);

  console.log(filteredDataExcel1);

  return (
    <div>
      {/* <Grid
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
        </Grid> */}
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
          <FilterAltIcon
            sx={{ fontSize: "3rem", cursor: "pointer" }}
            onClick={handlePopup}
          />
        </Grid>

        <TableContainer sx={{ mt: 1 }}>
          <Table>
            <TableHead>
              <TableRow>
                {columns
                  .filter(
                    (column) =>
                      visibleColumns.includes(column.label) &&
                      !(
                        props.action_type == "2" &&
                        column.label === "Excepted com Date"
                      )
                  )
                  .map((column) => (
                    <TableCell id="iottableHead" key={column.id}>
                      {column.label}
                    </TableCell>
                  ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredDataExcel1
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item) => {
                  return (
                    <TableRow key={item.id}>
                      {visibleColumns.includes("IMEI") && (
                        <TableCell id="iottablebody" align="center">
                          {item.imei}
                        </TableCell>
                      )}
                      {visibleColumns.includes("Machine Type") && (
                        <TableCell id="iottablebody">{item.mac_type}</TableCell>
                      )}
                      {visibleColumns.includes("Machine Sl.No") && (
                        <TableCell id="iottablebody">{item.mac_sl}</TableCell>
                      )}
                      {visibleColumns.includes("Cust Name") && (
                        <TableCell id="iottablebody">
                          {item.cust_name}
                        </TableCell>
                      )}
                      {visibleColumns.includes("Ins Date") && (
                        <TableCell id="iottablebody">
                          {item.inst_date}
                        </TableCell>
                      )}
                      {visibleColumns.includes("Act Date") && (
                        <TableCell id="iottablebody">{item.act_date}</TableCell>
                      )}
                      {visibleColumns.includes("Exp Date") && (
                        <TableCell id="iottablebody">
                          {item.expiry_date}
                        </TableCell>
                      )}
                      {visibleColumns.includes("Cust Sap No") && (
                        <TableCell id="iottablebody">{item.sap_no}</TableCell>
                      )}
                      {visibleColumns.includes("Comm Date") && (
                        <TableCell id="iottablebody">{item.com_date}</TableCell>
                      )}
                      {visibleColumns.includes("War End Date") && (
                        <TableCell id="iottablebody">
                          {item.wrty_date}
                        </TableCell>
                      )}
                      {visibleColumns.includes("Created By") && (
                        <TableCell id="iottablebody">
                          {item.created_by} {item.created_at}
                        </TableCell>
                      )}
                      {visibleColumns.includes("Excepted com Date") &&
                        props.action_type != "2" && (
                          <TableCell id="iottablebody">
                            {item.excepted_com_date}
                          </TableCell>
                        )}
                      {visibleColumns.includes("Status") && (
                        <TableCell id="iottablebody" align="center">
                          {item.status == "1" ? (
                            <CircleIcon sx={{ color: "green" }} />
                          ) : (
                            <CircleOutlinedIcon />
                          )}
                        </TableCell>
                      )}
                      {visibleColumns.includes("Remarks") && (
                        <TableCell id="iottablebody">
                          <InfoOutlined
                            onClick={() => {
                              setRemarksModal(true);
                              setWriteRemark(item.remarks);
                            }}
                          />
                        </TableCell>
                      )}

                      {visibleColumns.includes("") && (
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
                              height: 35,
                              "&:hover": {
                                backgroundColor: "black",
                              },
                            }}
                            onClick={() => {
                              setProd_code(item.prod_code);
                              setCust_code(item.cust_code);
                              setTable_name(item.table_name);
                              setRemarks(item.remarks);
                              setDate(item.excepted_com_date);
                              setParseId(item.id);
                              handleOpen();
                            }}
                          >
                            Action
                          </Button>
                        </TableCell>
                      )}
                    </TableRow>
                  );
                })}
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
          {/* <Grid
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
          </Grid> */}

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
            prod_code={prod_code}
            cust_code={cust_code}
            date={date}
            remarks={remarks}
            followup={
              props.action_type == "1"
                ? "Customer Delayed"
                : props.action_type == "2"
                ? "Not Interested"
                : props.action_type == "3"
                ? "Interested"
                : "History"
            }
            followup_id={props.action_type}
            parseid={parseId}
            // follow_up = {}
          />
        </Box>
      </Modal>

      <Modal
        open={remarkModal}
        onClose={handleClose4}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style1}>
          <Grid sx={{ fontSize: "1.3rem", fontFamily: "Times New Roman" }}>
            {writeRemark}
          </Grid>
        </Box>
      </Modal>

      <Popover
        open={open1}
        anchorEl={anchorEl}
        onClose={handleClose1}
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
            onClick={handleClose1}
            sx={{ position: "absolute", color: "red", right: 2, top: 0 }}
          >
            <CloseRoundedIcon />
          </IconButton>
        </Paper>
      </Popover>
    </div>
  );
}
