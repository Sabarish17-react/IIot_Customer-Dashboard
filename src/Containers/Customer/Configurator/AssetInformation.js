import React, { useState } from "react";
import Customer_NavBar from "../../../Components/NavBars/Customer_NavBar";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Grid,
  IconButton,
  InputAdornment,
  LinearProgress,
  Modal,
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
import { getStyle } from "../../../Utilities/DynamicTheme";
import ManageSearchIcon from "@mui/icons-material/ManageSearch";
import { useDispatch, useSelector } from "react-redux";
import { Person } from "@mui/icons-material";
import AssetInformationModel from "../Model/AssetInformationModel";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { useEffect } from "react";
import axios from "axios";
import { Icon } from "@iconify/react";
import setDefaultCustomer, {
  setDefaultCustomerData,
} from "../../../App/Features/setDefaultCustomer";
import setDefaultAsset, {
  setDefaultData,
} from "../../../App/Features/setDefaultAsset";
import Oem_Navbar from "../../../Components/NavBars/Oem_Navbar";
import Navbar from "../../../BatchingPlant/Shared/NavbarNew";
import { useLocation } from "react-router-dom";

const style = {
  position: "fixed",
  marginTop: "1rem",
  top: 0,
  left: "50%",
  boxShadow: 24,
  transform: "translate(-50%, 0)",
  width: "98%",
  maxHeight: 900,
  borderRadius: "10px",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 3,
  overflowY: "auto",
};

const cancelstyle = {
  position: "absolute",
  color: "red",
  right: 30,
  top: 27,
};

const initiallyVisibleColumns = [
  "SI No",
  "Mac.Type",
  "Mac.SI.No",
  "Mac.Name",
  //"Installation Date",
  "Valid Form",
  "Valid To",
  // "Mac.RegNo",
  // "Year of Manuf",
  "Last Update On",
];

export default function AssetInformation() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [openInfoModel, setInfoModel] = useState(false);
  const [assetTable, setAssetTable] = useState([]);
  const [visibleColumns, setVisibleColumns] = useState(initiallyVisibleColumns);
  const [anchorEl, setAnchorEl] = useState(null);
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [mactype, setMacType] = useState("");
  const [macsino, setMacSino] = useState("");
  const [macname, setMacName] = useState("");
  const [instDate, setInstDate] = useState("");
  const [actveDate, setActiveDate] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [yearOfManuf, setYearofManuf] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [rigion, setRigion] = useState("");
  const [state, setState] = useState("");
  const [mailId, setMailId] = useState("");
  const [district, setDistrict] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [address, setAdress] = useState("");
  const [numhday, setNumDay] = useState("");
  const [nummonth, setNumMonth] = useState("");
  const [numYear, setNumYear] = useState("");
  const [ratedCapacity, setRatedCapacity] = useState("");
  const [noshift, setNoShift] = useState("");
  const [shift1, setShift1] = useState("");
  const [shift2, setShift2] = useState("");
  const [shift3, setShift3] = useState("");
  // d means driver
  const [dname, setDname] = useState("");
  const [dlicenceno, setDlinceno] = useState("");
  const [dphoneNumber, setDphoneNumber] = useState("");
  const [dDocUpload, setDdocupload] = useState("");
  const [dmailId, setDMailId] = useState("");
  const [driverDocStatus, setDriverDocStatus] = useState("");
  const [invoiceDetails, setInVoiceDetails] = useState([]);
  const [prodcode, setProdCode] = useState("");
  const [infoId, setInfoId] = useState("");
  const [custcode, setCustCode] = useState("");
  const [tableName, setTableName] = useState("");
  const [modelLoading, setModelLoading] = useState(false);

  const dispatch = useDispatch();
  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const who = useSelector((state) => state.defaultAsset.who);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const location = useLocation();

  const { item } = location.state || {};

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

  const columns = [
    { label: "SI No", id: "siNo" },
    { label: "Mac.Type", id: "macType" },
    { label: "Mac.SI.No", id: "macSiNo" },
    { label: "Mac.Name", id: "macName" },
    // { label: "Installation Date", id: "installationDate" },
    { label: "Valid Form", id: "activationDate" },
    { label: "Valid To", id: "expiryDate" },
    { label: "Mac.RegNo", id: "macRegNo" },
    { label: "Year of Manuf", id: "yearOfManuf" },
    { label: "Last Update On", id: "lastUpdateOn" },
  ];

  const handleOpenInfo = (prodcode, infoid, custcode, tablename) => {
    setModelLoading(true);
    setInfoModel(true);
    setProdCode(prodcode);
    setInfoId(infoid);
    setCustCode(custcode);
    setTableName(tablename);
    // alert("click");
    const payload = {
      json_type: "asset info",
      prod_code: prodcode,
      info_id: infoid,
      cust_code: custcode,
      table_name: tablename,
    };
    console.log(payload);
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/IIoT__Configurator`,
        JSON.stringify(payload)
      )
      .then((response) => {
        const responseData = JSON.parse(response.data);
        console.log(responseData);
        if (responseData.json_status === "1") {
          const data = responseData.data[0];
          const dealer = responseData.dealer[0];
          const driver = responseData.driver[0];
          setMacType(data.mac_type);
          setInstDate(data.inst_date);
          setMacSino(data.mac_sl);
          setActiveDate(data.act_date);
          setMacName(data.mac_name);
          setExpiryDate(data.expiry_date);
          setYearofManuf(data.yom);
          setNumDay(data.day);
          setNumMonth(data.month);
          setNumYear(data.year);
          setRatedCapacity(data.rated_cap);
          setNoShift(data.shift_nos);
          setShift1(data.shift_1);
          setShift2(data.shift_2);
          setShift3(data.shift_3);
          setName(dealer.cust_name);
          setCode(dealer.cust_code);
          setPhone(dealer.mob_no);
          setMailId(dealer.mail_id);
          setRigion(dealer.region);
          setState(dealer.state);
          setDistrict(dealer.dist);
          setPinCode(dealer.pincode);
          setAdress(dealer.address);
          setDname(driver.driver_name);
          setDlinceno(driver.lic_no);
          setDMailId(driver.mail_id);
          setDphoneNumber(driver.mob_no);
          setDdocupload(driver.doc);
          setDriverDocStatus(driver.doc_sts);
          const invoiceDetails = responseData.invoice.map((item) => ({
            invoiveno: item.inv_no,
            invoicedate: item.inv_date,
            subcriptype: item.sub_type,
            activetion: item.act_date,
            duedate: item.due_date,
            basicprice: item.base_price,
            gst: item.gst,
          }));
          console.log(invoiceDetails);
          setInVoiceDetails(invoiceDetails);
          setModelLoading(false);
        } else {
          alert(JSON.parse(response.data).error_msg);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleCloseInfo = () => setInfoModel(false);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make, assignedCode);

  useEffect(() => {
    setLoading(true);
    const payload = {
      json_type: "asset information",
      cust_code: custCode,
      //   cust_code: "c0004",
    };
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/IIoT__Configurator`,
        JSON.stringify(payload)
      )
      .then((response) => {
        console.log(response.data);
        if (JSON.parse(response.data).json_status === "1") {
          const data = JSON.parse(response.data).data.map((item) => ({
            mactype: item.mac_type,
            macsino: item.mac_sl,
            macname: item.mac_name,
            instdate: item.inst_date,
            actvdate: item.act_date,
            expdate: item.expiry_date,
            macregno: item.mac_reg_no,
            yearofmanuf: item.yom,
            lupddate: item.upd_on,
            prodcode: item.prod_code,
            infoid: item.info_id,
            custcode: item.cust_code,
            tablename: item.table_name,
          }));
          setAssetTable(data);
          setLoading(false);
        } else {
          alert(JSON.parse(response.data).error_msg);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <>
      {assignedCode === "p001" ? (
        <Navbar />
      ) : (
        <Customer_NavBar item={item} whoNav={who} />
      )}

      <Grid sx={{ paddingLeft: "1rem", paddingRight: "1rem", mt: 1 }}>
        <Grid
          container
          item
          lg={12}
          sx={{
            display: "flex",
            backgroundColor: `${selectedTheme.main}`,
            height: "3rem",
            alignItems: "center",
            borderRadius: 1,

            flexDirection: "row",
          }}
        >
          <Grid lg={6.5} sx={{ textAlign: "right" }}>
            <Typography
              sx={{
                fontSize: "1.5rem",
                fontFamily: "Times New Roman",
                color: `${selectedTheme.fontColor}`,
                fontWeight: "bold",
              }}
            >
              Asset Information
            </Typography>
          </Grid>
          <Grid lg={5.5} sx={{ textAlign: "right", paddingRight: "1rem" }}>
            <TextField
              sx={{
                width: 520,
                height: 40,
                border: `1px solid ${selectedTheme.main}`,
                backgroundColor: "white",
                borderRadius: "18px",
              }}
              variant="standard"
              type="text"
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(0);
              }}
              placeholder="Search here.."
              autoComplete="off"
              InputProps={{
                disableUnderline: true,
                style: {
                  fontFamily: "Times New Roman",
                  fontSize: "1.15rem",
                  paddingLeft: "1rem",
                  marginTop: 1,
                },
                endAdornment: (
                  <InputAdornment position="end" sx={{ paddingRight: "1rem" }}>
                    <ManageSearchIcon
                      style={{
                        color: "black",
                        fontSize: "2rem",

                        opacity: "0.5",
                      }}
                    />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
        </Grid>
        {/* <Button >Toggle Columns</Button> */}

        <Grid sx={{ mt: 2 }}>
          <Paper>
            <TableContainer sx={{ padding: "5px", mt: 1, maxHeight: 725 }}>
              <Table stickyHeader aria-label="sticky table">
                <TableHead>
                  <TableRow>
                    {columns.map(
                      (column) =>
                        visibleColumns.includes(column.label) && (
                          <TableCell
                            key={column.label}
                            sx={{
                              backgroundColor: `${selectedTheme.main}`,
                              color: `${selectedTheme.fontColor}`,
                              fontFamily: "Times New Roman",
                              fontSize: "1.4rem",
                            }}
                            align="center"
                          >
                            {column.label}
                          </TableCell>
                        )
                    )}
                    <TableCell
                      sx={{
                        backgroundColor: `${selectedTheme.main}`,
                        color: `${selectedTheme.fontColor}`,
                        fontFamily: "Times New Roman",
                        fontSize: "2.5rem",
                        cursor: "pointer",
                        paddingLeft: 0,
                      }}
                      align="center"
                    >
                      <Icon
                        icon="mdi:table-filter"
                        width="25"
                        height="25"
                        onClick={handlePopup}
                      />
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={9} align="center" sx={{ padding: 4 }}>
                        <LinearProgress />
                      </TableCell>
                    </TableRow>
                  ) : (
                    assetTable
                      .filter((item) => {
                        const lowerCaseQuery = searchQuery.toLowerCase();
                        return Object.values(item).some(
                          (value) =>
                            typeof value === "string" &&
                            value.toLowerCase().includes(lowerCaseQuery)
                        );
                      })
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )

                      .map((item, index) => {
                        const sno = page * rowsPerPage + index + 1;
                        return (
                          <TableRow
                            key={index}
                            role="checkbox"
                            sx={{
                              borderBottom: "1px solid black",
                              "&:hover": {
                                backgroundColor: " #d9d9d9", // Set the desired background color for hover
                              },
                            }}
                          >
                            {visibleColumns.includes("SI No") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: "1px solid black",
                                }}
                                align="center"
                                id="padding"
                              >
                                {sno}
                              </TableCell>
                            )}

                            {visibleColumns.includes("Mac.Type") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: "1px solid black",
                                }}
                                align="left"
                                id="padding"
                              >
                                {item.mactype}
                              </TableCell>
                            )}

                            {visibleColumns.includes("Mac.SI.No") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: "1px solid black",
                                }}
                                align="left"
                                id="padding"
                              >
                                {item.macsino}
                              </TableCell>
                            )}

                            {visibleColumns.includes("Mac.Name") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: "1px solid black",
                                }}
                                align="left"
                                id="padding"
                              >
                                {item.macname}
                              </TableCell>
                            )}

                            {/* {visibleColumns.includes("Installation Date") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: "1px solid black",
                                }}
                                align="center"
                                id="padding"
                              >
                                {item.instdate}
                              </TableCell>
                            )} */}
                            {visibleColumns.includes("Valid Form") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: "1px solid black",
                                }}
                                align="center"
                                id="padding"
                              >
                                {item.actvdate}
                              </TableCell>
                            )}

                            {visibleColumns.includes("Valid To") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: "1px solid black",
                                }}
                                align="center"
                                id="padding"
                              >
                                {item.expdate}
                              </TableCell>
                            )}

                            {visibleColumns.includes("Mac.RegNo") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: "1px solid black",
                                }}
                                align="center"
                                id="padding"
                              >
                                {item.macregno}
                              </TableCell>
                            )}

                            {visibleColumns.includes("Year of Manuf") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: "1px solid black",
                                }}
                                align="center"
                                id="padding"
                              >
                                {item.yearofmanuf}
                              </TableCell>
                            )}

                            {visibleColumns.includes("Last Update On") && (
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: "1px solid black",
                                }}
                                align="center"
                                id="padding"
                              >
                                {item.lupddate}
                              </TableCell>
                            )}

                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                borderBottom: "1px solid black",
                              }}
                              align="center"
                              id="padding"
                            >
                              <Button
                                variant="contained"
                                sx={{
                                  height: "2rem",
                                  width: "5rem",
                                  borderBottom: "1px solid black",
                                }}
                                onClick={(e) => {
                                  handleOpenInfo(
                                    item.prodcode,
                                    item.infoid,
                                    item.custcode,
                                    item.tablename
                                  );

                                  dispatch(
                                    setDefaultData({
                                      make: make,
                                      assignedCode: item.prodcode,
                                      assetInfoid: item.infoid,
                                      assetTablename: item.tablename,
                                      machName: item.macname,
                                    }),

                                    setDefaultCustomerData({
                                      custCode: item.custcode,
                                    })
                                  );
                                }}
                              >
                                Info
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            <TablePagination
              rowsPerPageOptions={[10, 25, 100]}
              component="div"
              count={assetTable.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{
                ".MuiInputBase-root": {
                  fontSize: "1rem",
                  fontWeight: "600",
                  fontFamily:
                    'Times New Roman, "Times New Roman", Times, serif',
                },
                ".MuiTablePagination-toolbar": {
                  display: "flex",
                  alignItems: "right",
                },
                ".MuiTablePagination-displayedRows": {
                  fontSize: "1rem",
                  fontWeight: "600",
                  fontFamily:
                    'Times New Roman, "Times New Roman", Times, serif',
                },

                ".css-pdct74-MuiTablePagination-selectLabel": {
                  fontSize: "1rem",
                  fontWeight: "600",
                  fontFamily:
                    'Times New Roman, "Times New Roman", Times, serif',
                },
              }}
            />
          </Paper>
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
      {modelLoading ? (
        <Modal open={openInfoModel}>
          <Box sx={style}>
            <Grid sx={cancelstyle}>
              <IconButton onClick={handleCloseInfo}>
                <CloseRoundedIcon sx={{ color: "red", fontSize: "2rem" }} />
              </IconButton>
            </Grid>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "90vh",
              }}
            >
              <CircularProgress size={120} />
            </Box>
          </Box>
        </Modal>
      ) : (
        <Modal open={openInfoModel}>
          <Box sx={style}>
            <Grid sx={cancelstyle}>
              <IconButton onClick={handleCloseInfo}>
                <CloseRoundedIcon sx={{ color: "red", fontSize: "2rem" }} />
              </IconButton>
            </Grid>
            <AssetInformationModel
              mactype={mactype}
              instdate={instDate}
              macsino={macsino}
              actveDate={actveDate}
              mac_name={macname}
              expiryDate={expiryDate}
              yom={yearOfManuf}
              name={name}
              code={code}
              phoneno={phone}
              mailid={mailId}
              rigion={rigion}
              state={state}
              district={district}
              pinCode={pinCode}
              address={address}
              numday={numhday}
              nummonth={nummonth}
              numyear={numYear}
              ratedCapacity={ratedCapacity}
              noofshift={noshift}
              shift1={shift1}
              shift2={shift2}
              shift3={shift3}
              dname={dname}
              dmailid={dmailId}
              dphoneNumber={dphoneNumber}
              dliceneno={dlicenceno}
              dDocUpload={dDocUpload}
              docstatus={driverDocStatus}
              invoivedetails={invoiceDetails}
              prodcode={prodcode}
              infoId={infoId}
              custCode={custcode}
              tableName={tableName}
              handleOpenInfo={handleOpenInfo}
            />
          </Box>
        </Modal>
      )}
    </>
  );
}
