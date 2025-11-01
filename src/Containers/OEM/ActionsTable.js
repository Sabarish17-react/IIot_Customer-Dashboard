import {
  Box,
  Button,
  FormControl,
  Grid,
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
import { InfoOutlined } from "@mui/icons-material";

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

const dummyData = [
  {
    machineType: "Excavator",
    machineSerialNo: "EXC12345",
    customerName: "John Deere",
    liveTime: "12 hours",
    deviceLastReportingTime: "2024-10-16 14:30",
    canLastReportingTime: "2024-10-16 14:25",
  },
  {
    machineType: "Bulldozer",
    machineSerialNo: "BLD67890",
    customerName: "Caterpillar",
    liveTime: "8 hours",
    deviceLastReportingTime: "2024-10-16 13:00",
    canLastReportingTime: "2024-10-16 12:55",
  },
  {
    machineType: "Crane",
    machineSerialNo: "CRN54321",
    customerName: "Komatsu",
    liveTime: "15 hours",
    deviceLastReportingTime: "2024-10-16 15:00",
    canLastReportingTime: "2024-10-16 14:45",
  },
  {
    machineType: "Loader",
    machineSerialNo: "LOD98765",
    customerName: "Hitachi",
    liveTime: "10 hours",
    deviceLastReportingTime: "2024-10-16 12:15",
    canLastReportingTime: "2024-10-16 12:10",
  },
  {
    machineType: "Loader",
    machineSerialNo: "LOD98765",
    customerName: "Hitachi",
    liveTime: "10 hours",
    deviceLastReportingTime: "2024-10-16 12:15",
    canLastReportingTime: "2024-10-16 12:10",
  },
  {
    machineType: "Loader",
    machineSerialNo: "LOD98765",
    customerName: "Hitachi",
    liveTime: "10 hours",
    deviceLastReportingTime: "2024-10-16 12:15",
    canLastReportingTime: "2024-10-16 12:10",
  },
  {
    machineType: "Loader",
    machineSerialNo: "LOD98765",
    customerName: "Hitachi",
    liveTime: "10 hours",
    deviceLastReportingTime: "2024-10-16 12:15",
    canLastReportingTime: "2024-10-16 12:10",
  },
];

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

export default function ActionsTable(props) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [filteredData, setFilteredData] = useState(dummyData);

  const [hoverTag, setHoverTag] = useState("1 - 3 days");
  const [open, setOpen] = React.useState(false);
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
      action_id: props.action_type,
      // prod_code: code == "" ? productCode : code,
      prod_code:
        sessionStorage.getItem("iot_prod_code") == null
          ? props.prod_code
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
          }));

          setTableData(data);
        } else {
          setTableData([]);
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
        </Grid>
        <TableContainer sx={{ mt: 1 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell id="iottableHead">Machine Type</TableCell>
                <TableCell id="iottableHead">Machine Sl.No</TableCell>
                <TableCell id="iottableHead">Cust Name</TableCell>
                <TableCell id="iottableHead">Created By</TableCell>
                <TableCell id="iottableHead">Excepted com Date</TableCell>
                <TableCell id="iottableHead">Status</TableCell>
                <TableCell id="iottableHead">Remarks</TableCell>
                <TableCell id="iottableHead"></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredDataExcel1
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item) => {
                  return (
                    <TableRow>
                      <TableCell id="iottablebody">{item.mac_type}</TableCell>
                      <TableCell id="iottablebody">{item.mac_sl}</TableCell>
                      <TableCell id="iottablebody">{item.cust_name}</TableCell>
                      <TableCell id="iottablebody">
                        {item.created_by} {item.created_at}
                      </TableCell>
                      <TableCell id="iottablebody">
                        {item.excepted_com_date}
                      </TableCell>
                      <TableCell id="iottablebody" align="center">
                        {item.status == "1" ? (
                          <CircleIcon sx={{ color: "green" }} />
                        ) : (
                          <CircleOutlinedIcon />
                        )}
                      </TableCell>
                      <TableCell id="iottablebody">
                        <InfoOutlined
                          onClick={() => {
                            setRemarksModal(true);
                            setWriteRemark(item.remarks);
                          }}
                        />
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
                            setRemarks(item.remarks);
                            setDate(item.excepted_com_date);
                            setParseId(item.id);
                            handleOpen();
                          }}
                        >
                          Action
                        </Button>
                      </TableCell>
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
            date={date}
            remarks={remarks}
            followup={
              props.action_type == "1"
                ? "Configuration Issue"
                : props.action_type == "2"
                ? "Engineer Visit Needed"
                : props.action_type == "3"
                ? "HardWare Failure"
                : "Others"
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
    </div>
  );
}
