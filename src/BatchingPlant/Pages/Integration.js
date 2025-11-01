import React, { useEffect, useState } from "react";
import Navbar from "../Shared/NavbarNew";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  Modal,
  Paper,
  Radio,
  RadioGroup,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
  TextField,
  CircularProgress,
  IconButton,
  InputAdornment,
  Autocomplete,
} from "@mui/material";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { themes } from "../Theme/themes";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { orderBy } from "lodash";
import axios from "axios";
import InfoIcon from "@mui/icons-material/Info";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../App/Features/setDefaultAsset";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "99%",
  height: "98%",
  bgcolor: "background.paper",

  boxShadow: 24,
};

const columns = [
  {
    label: "Order No",
  },
  {
    label: "Plant Code",
  },
  {
    label: "Cust. Code",
  },
  {
    label: "Site Code",
  },
  {
    label: "Ord.Date",
  },
  {
    label: "Ord.Todate",
  },
  {
    label: "Receipe Id",
  },
  {
    label: "Qty",
  },
  {
    label: "Load sent Qty",
  },
  // {
  //   label: "Ord .sts",
  // },
  {
    label: "Info",
  },
];

const columns2 = [
  {
    label: "Customer Id",
  },
  {
    label: "Order Id",
  },
  {
    label: "Plant Id",
  },
  {
    label: "Batch No",
  },
  {
    label: "Batch Time",
  },
  {
    label: "Quantity",
  },
  {
    label: "Do Status",
  },
  {
    label: "Actions",
  },
  {
    label: "Info",
  },
];

const Integration = () => {
  const currentDate = dayjs(); // Get the current date using dayjs
  const startOfMonth = dayjs().startOf("month"); // Get the start of the current Month using dayjs
  const [from, setFrom] = useState(startOfMonth);
  const [to, setTo] = useState(currentDate);
  const [radioValue, setRadioValue] = useState("order date");
  const [overallTabledetails, setOveralltableDetails] = useState([]);
  const [modalOpen, setMoadalOpen] = useState(false);
  const [modalOpen2, setMoadalOpen2] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(9);
  const [page2, setPage2] = useState(0);
  const [rowsPerPage2, setRowsPerPage2] = useState(9);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOverallData, setmodalOverallData] = useState({});
  const [keyValueData, setKeyValueData] = useState([]);
  const [plantIddetails, setplantIdDetails] = useState([]);
  const [plantIddetails2, setplantIdDetails2] = useState([]);
  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);
  const [value, setValue] = React.useState("1");
  const [customerID, setCustomerId] = useState([]);
  const [custNamelist, setCustNameList] = useState("");
  const [orderID, setOrderID] = useState([]);
  const [orderlist, setOrderList] = useState("");
  const [from2, setFrom2] = useState(startOfMonth);
  const [to2, setTo2] = useState(currentDate);
  const [consumptiondetails, setConsumptionDetails] = useState([]);
  const [modalConsumpdata1, setconsumpModalData1] = useState([]);
  const [modalConsumpdata2, setconsumpModalData2] = useState([]);
  const [loading, setLoading] = useState(false);

  const who = useSelector((state) => state.defaultAsset.who);
  const make = useSelector((state) => state.defaultAsset.make);

  const location = useLocation();
  const dispatch = useDispatch();

  const { item } = location.state || {};
  console.log(JSON.stringify(item));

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

  // const maxDays = dayjs(from).subtract(-2, "day");
  const handleChange = (event, newValue) => {
    setValue(newValue);
    setOrderList("");
    setCustNameList("");
    setOrderID([]);
    setCustomerId([]);
    setConsumptionDetails([]);
  };
  const handleRadioButton = (value) => {
    setRadioValue(value);
    setOveralltableDetails([]);
    setPage(0);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage2(parseInt(event.target.value, 9));
    setPage2(0);
  };

  const handleChangePage2 = (event, newPage) => {
    setPage2(newPage);
  };

  const handleChangeRowsPerPage2 = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getOverallDetails = () => {
    setOveralltableDetails([]);
    const payload = {
      json_type: "order data",
      st: dayjs(from).format("YYYY-MM-DD"),
      et: dayjs(to).format("YYYY-MM-DD"),
      type: radioValue,
    };
    console.log(payload);
    setLoading2(true);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/integration__data",
        payload,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        console.log(response.data);

        if (JSON.parse(response.data).json_sts === "1") {
          let detils = JSON.parse(response.data).data;
          setOveralltableDetails(detils);
          setLoading2(false);
        }
      });
  };

  const handleSearchDetails = () => {
    setPage(0);
    setOveralltableDetails([]);
    getOverallDetails();
  };

  const handleModalClick = (orderId) => {
    setMoadalOpen(true);

    const modalOverViewData = {
      json_type: "over view data",
      order_id: orderId,
    };

    console.log(modalOverViewData);
    setLoading1(true);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/integration__data",
        modalOverViewData,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        console.log(response.data);

        if (JSON.parse(response.data).json_sts === "1") {
          let overDet1 = JSON.parse(response.data);
          setmodalOverallData(overDet1);

          let overDet2 = JSON.parse(response.data).data;
          setKeyValueData(overDet2);

          let overDet3 = JSON.parse(response.data).data1;
          setplantIdDetails(overDet3);

          let overDet4 = JSON.parse(response.data).data2;
          setplantIdDetails2(overDet4);
          console.log(overDet4);
        }
        setLoading1(false);
      });
  };

  const handleClose = () => {
    setMoadalOpen(false);
    setmodalOverallData([]);
    setKeyValueData([]);
    setplantIdDetails([]);
    setplantIdDetails2([]);
  };
  const handleClose2 = () => {
    setMoadalOpen2(false);
    setconsumpModalData1([]);
  };

  const handleSearchDetailsConsumption = (orderlist) => {
    let payload = {
      json_type: "batch_data",
      order_id: orderlist,
    };

    if (custNamelist !== "All" && orderlist !== "All") {
      payload = {
        ...payload,
        st: from2 ? from2.format("YYYY-MM-DD") : "",
        et: to2 ? to2.format("YYYY-MM-DD") : "",
      };
    }

    console.log(payload);
    setLoading(true);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/integration__data",
        payload,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        console.log(response.data);

        if (JSON.parse(response.data).json_sts === "1") {
          let details = JSON.parse(response.data).data;
          setConsumptionDetails(details);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  };

  const handleCustomerChange = (event, newValue) => {
    setOrderID([]);
    setOrderList("");
    setConsumptionDetails([]);
    setCustNameList(newValue);

    getOrderList(newValue);
  };

  const getOrderList = (custID) => {
    setOrderList("");
    const payload = {
      json_type: "jsworder no",
      cust_id: custID,
    };
    console.log(payload);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_masters",
        payload,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        console.log(response.data);
        const responseData = JSON.parse(response.data);
        if (responseData.json_sts === "1") {
          let details = responseData.data.map((item) => item.order_no);
          setOrderID(details);
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  };
  const handleOrderChange = (event, newValue) => {
    setOrderList(newValue);
  };

  const handleModalOpen2 = (orderId, batchNo) => {
    setMoadalOpen2(true);

    const modalOverViewData2 = {
      json_type: "get do data",
      order_id: orderId,
      batch_no: batchNo,
    };

    console.log(modalOverViewData2);
    setLoading1(true);
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/integration__data",
        modalOverViewData2,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        console.log(response.data);
        const data = JSON.parse(response.data);

        if (data.json_sts === "1") {
          let overDet1 = data.data[0]; // Assuming you want the first item
          setconsumpModalData1(overDet1);
          console.log(overDet1);
        }
        setLoading1(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading1(false);
      });
  };

  useEffect(() => {
    getOverallDetails();
  }, [radioValue]);

  useEffect(() => {
    if (value === "2") {
      const payload = {
        json_type: "jswcustomer list",
        start: "",
        end: "",
      };
      console.log(payload);
      axios
        .post(
          "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_masters",
          payload,
          {
            headers: {
              "Content-Type": "application/text",
            },
          }
        )
        .then((response) => {
          console.log(response.data);
          const responseData = JSON.parse(response.data);
          if (responseData.json_sts === "1") {
            let details = responseData.data.map((item) => item.cust_name);
            setCustomerId(details);
          }
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    }
  }, [value]);

  return (
    <React.Fragment>
      <Navbar item={item} whoNav={who} />

      <Modal
        sx={{ overflow: "auto" }}
        open={modalOpen}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Grid
            item
            container
            direction="row"
            justifyContent="center"
            spacing={2}
            sx={{
              paddingLeft: "1rem",
              paddingRight: "1rem",
              paddingTop: "3rem",
            }}
          >
            <Grid item xs={12} md={4} lg={4}>
              <Paper elevation={4}>
                <TableContainer sx={{ height: 860, overflow: "auto" }}>
                  <Table>
                    <TableBody>
                      {modalOverallData && (
                        <>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "40%",
                                borderBottom: "1px solid #003366",
                                lineHeight: 1,
                                fontWeight: "bold",
                                // backgroundColor: "#003366",
                                // color: "#fff",
                              }}
                            >
                              Order No
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "60%",
                                borderBottom: "1px solid #003366",
                                lineHeight: 1,
                                textAlign: "right",
                              }}
                            >
                              {modalOverallData.ord_no}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "40%",
                                lineHeight: 1,
                                color: "#000",
                                borderBottom: "1px solid #003366",
                                fontWeight: "bold",
                              }}
                            >
                              Plant Code
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "60%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                textAlign: "right",
                              }}
                            >
                              {modalOverallData.plnt_code}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "40%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                fontWeight: "bold",
                              }}
                            >
                              Customer Code
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "60%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                textAlign: "right",
                              }}
                            >
                              {modalOverallData.cust_code}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "40%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                fontWeight: "bold",
                              }}
                            >
                              Customer Name
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "60%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                textAlign: "right",
                              }}
                            >
                              {modalOverallData.cust_name}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "40%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                fontWeight: "bold",
                              }}
                            >
                              Customer Address
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "60%",
                                lineHeight: 1.5,
                                borderBottom: "1px solid #003366",
                                textAlign: "right",
                              }}
                            >
                              {modalOverallData.cust_add}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "40%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                fontWeight: "bold",
                              }}
                            >
                              Site Code
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "60%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                textAlign: "right",
                              }}
                            >
                              {modalOverallData.site_code}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "40%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                fontWeight: "bold",
                              }}
                            >
                              Site Add
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "60%",
                                lineHeight: 1.5,
                                borderBottom: "1px solid #003366",
                                textAlign: "right",
                              }}
                            >
                              {modalOverallData.site_add}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "40%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                fontWeight: "bold",
                              }}
                            >
                              Order Date
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "60%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                textAlign: "right",
                              }}
                            >
                              {modalOverallData.ord_date}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "40%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                fontWeight: "bold",
                              }}
                            >
                              Order Todate
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "60%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                textAlign: "right",
                              }}
                            >
                              {modalOverallData.ord_todate}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "40%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                fontWeight: "bold",
                              }}
                            >
                              Order Quantity
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "60%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                textAlign: "right",
                              }}
                            >
                              {modalOverallData.ord_qty}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "40%",
                                lineHeight: 1,
                                borderBottom: "1px solid #003366",
                                fontWeight: "bold",
                              }}
                            >
                              SSI Received Time
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.4rem",
                                width: "60%",
                                lineHeight: 1,
                                borderBottom: "2px solid #003366",
                                textAlign: "right",
                              }}
                            >
                              {modalOverallData.recived_date}
                            </TableCell>
                          </TableRow>
                        </>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4} lg={4}>
              <Paper>
                <Grid
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                ></Grid>
                <Grid>
                  {/* <TableContainer>
                    <Table></Table>
                  </TableContainer> */}
                  <TableContainer sx={{ height: 860, overflow: "auto" }}>
                    <Table stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.4rem",
                              backgroundColor: "#003366",
                              color: "#fff",
                              width: "50%",
                            }}
                          >
                            Material Name
                          </TableCell>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.4rem",
                              backgroundColor: "#003366",
                              textAlign: "center",
                              width: "50%",
                              color: "#fff",
                            }}
                          >
                            Value
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                              fontWeight: "bold",
                              width: "50%",
                              borderBottom: "1px solid #003366",
                              lineHeight: 1,
                            }}
                          >
                            RECEIPE_ ID
                          </TableCell>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.3rem",
                              textAlign: "right",
                              width: "50%",
                              borderBottom: "1px solid #003366",
                              lineHeight: 1,
                            }}
                          >
                            {modalOverallData.recipe_id}
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                              fontWeight: "bold",
                              width: "50%",
                              borderBottom: "1px solid #003366",
                              lineHeight: 1,
                            }}
                          >
                            RECEIPE_ NAME
                          </TableCell>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.3rem",
                              width: "50%",
                              textAlign: "right",
                              lineHeight: 1,
                              borderBottom: "1px solid #003366",
                            }}
                          >
                            {modalOverallData.recipe_name}
                          </TableCell>
                        </TableRow>
                        {keyValueData &&
                          keyValueData.map((item) => (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.2rem",
                                  fontWeight: "bold",
                                  width: "50%",
                                  borderBottom: "1px solid #003366",
                                }}
                              >
                                {item.key}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  textAlign: "right",
                                  width: "50%",
                                  borderBottom: "1px solid #003366",
                                  paddingRight: "20px",
                                }}
                              >
                                {item.Value}
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4} lg={4}>
              <Paper>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            color: "#fff",
                            backgroundColor: "#003366",
                            width: "30%",
                          }}
                        >
                          Plant Id
                        </TableCell>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            color: "#fff",
                            backgroundColor: "#003366",
                            width: "30%",
                          }}
                        >
                          Status
                        </TableCell>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            color: "#fff",
                            backgroundColor: "#003366",
                            width: "40%",
                          }}
                        >
                          Transition Time
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {plantIddetails &&
                        plantIddetails.map((item) => (
                          <TableRow>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                width: "30%",
                                borderBottom: "2px solid #003366",
                              }}
                            >
                              {item.type} / {item.plnt_sl_no}
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                textAlign: "center",
                                width: "30%",
                                borderBottom: "2px solid #003366",
                              }}
                            >
                              {item.trans === "" ? "-" : item.trans}{" "}
                            </TableCell>
                            <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                width: "40%",
                                borderBottom: "2px solid #003366",
                              }}
                            >
                              {item.trans_time}
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </TableContainer>
                <TableContainer sx={{ mt: 1 }}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            color: "#fff",
                            backgroundColor: "#003366",
                            width: "20%",
                          }}
                        >
                          Plant Id
                        </TableCell>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            color: "#fff",
                            backgroundColor: "#003366",
                            width: "20%",
                          }}
                        >
                          Trip Id
                        </TableCell>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            color: "#fff",
                            backgroundColor: "#003366",
                            width: "40%",
                          }}
                        >
                          Batch
                        </TableCell>
                        <TableCell
                          sx={{
                            fontFamily: "Times New Roman",
                            fontSize: "1.3rem",
                            color: "#fff",
                            backgroundColor: "#003366",
                            width: "20%",
                          }}
                        >
                          Qty
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    {plantIddetails2.length > 0 ? (
                      <TableBody>
                        {plantIddetails2 &&
                          plantIddetails2.map((item) => (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: "1px solid #003366",
                                  width: "20%",
                                }}
                              >
                                {item.plant_type} / {item.plant_sl_no}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  textAlign: "center",
                                  width: "20%",
                                  borderBottom: "1px solid #003366",
                                }}
                              >
                                {item.batch_no}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: "1px solid #003366",
                                  width: "20%",
                                }}
                              >
                                {item.b_date}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.3rem",
                                  borderBottom: "1px solid #003366",
                                  width: "20%",
                                }}
                              >
                                {item.qty}
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    ) : (
                      <TableBody>
                        <TableRow>
                          <TableCell
                            colSpan={4}
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.3rem",
                              color: "red",
                              textAlign: "center",
                            }}
                          >
                            No Data available
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    )}
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          </Grid>
          <IconButton
            style={{ position: "absolute", top: "0", right: "0" }}
            onClick={handleClose}
          >
            <CloseIcon
              sx={{
                width: "1.5em",
                height: "1.5em",
                color: "red",
              }}
            />
          </IconButton>
        </Box>
      </Modal>
      <Modal
        sx={{ overflow: "auto" }}
        open={modalOpen2}
        onClose={handleClose2}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Grid
            item
            container
            direction="row"
            justifyContent="center"
            spacing={2}
            sx={{
              paddingLeft: "1rem",
              paddingRight: "1rem",
              paddingTop: "3rem",
            }}
          >
            <Grid item xs={12} md={5} lg={5.5}>
              <Paper elevation={4}>
                <TableContainer sx={{ height: 860, overflow: "auto" }}>
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          colSpan={2}
                          sx={{
                            textAlign: "center",
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            backgroundColor: "#003366",
                            color: "#fff",
                          }}
                        >
                          Batch Data
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {loading1 ? (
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
                      ) : modalConsumpdata1 ? (
                        <>
                          {modalConsumpdata1.Source !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Source
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Source}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Source_Plant !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Source Plant
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Source_Plant}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.BP_ID !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                BP ID
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.BP_ID}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.TRIP_ID !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Trip ID
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.TRIP_ID}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.TRUCK_NO !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Truck No
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.TRUCK_NO}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.SO_NO !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                SO NO
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.SO_NO}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.TRANSPORTER_CODE !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Transporter Code
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.TRANSPORTER_CODE}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.TRANSPORTER_NAME !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Transporter Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.TRANSPORTER_NAME}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.QTY !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Quantity
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.QTY}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.INCOTERM !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Incoterm
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.INCOTERM}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.LR_NO !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                LR NO
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.LR_NO}
                              </TableCell>
                            </TableRow>
                          )}

                          {modalConsumpdata1.Doc_Ref !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Doc Ref
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Doc_Ref}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.SHIPMENT_TYPE !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Shipment Type
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.SHIPMENT_TYPE}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.SPECIAL_PROCESSING !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Special Processing
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.SPECIAL_PROCESSING}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.DRIVER_NAME !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Driver Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.DRIVER_NAME}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.BatchDateTime !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Batch DateTime
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.BatchDateTime}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.DRIVER_NUMBER !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Driver Number
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.DRIVER_NUMBER}
                              </TableCell>
                            </TableRow>
                          )}
                        </>
                      ) : (
                        <TableRow>
                          <TableCell
                            colSpan={2}
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.8rem",
                              color: "red",
                              textAlign: "center",
                            }}
                          >
                            No data available
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
            <Grid item xs={12} md={5} lg={5.5}>
              <Paper>
                <TableContainer sx={{ height: 860, overflow: "auto" }}>
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          colSpan={2}
                          sx={{
                            textAlign: "center",
                            fontFamily: "Times New Roman",
                            fontSize: "1.5rem",
                            backgroundColor: "#003366",
                            color: "#fff",
                          }}
                        >
                          Material Data
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {loading1 ? (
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
                      ) : modalConsumpdata1 ? (
                        <>
                          {modalConsumpdata1.Aggregate1Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Aggregate1 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Aggregate1Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Aggregate1Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Aggregate1 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Aggregate1Value}
                              </TableCell>
                            </TableRow>
                          )}

                          {modalConsumpdata1.Aggregate2Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Aggregate2 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Aggregate2Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Aggregate2Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Aggregate2 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Aggregate2Value}
                              </TableCell>
                            </TableRow>
                          )}

                          {modalConsumpdata1.Aggregate3Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Aggregate3 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Aggregate3Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Aggregate3Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Aggregate3 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Aggregate3Value}
                              </TableCell>
                            </TableRow>
                          )}

                          {modalConsumpdata1.Aggregate4Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Aggregate4 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Aggregate4Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Aggregate4Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Aggregate4 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Aggregate4Value}
                              </TableCell>
                            </TableRow>
                          )}

                          {modalConsumpdata1.Aggregate5Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Aggregate5 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Aggregate5Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Aggregate5Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Aggregate5 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Aggregate5Value}
                              </TableCell>
                            </TableRow>
                          )}

                          {modalConsumpdata1.Aggregate6Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Aggregate6 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Aggregate6Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Aggregate6Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Aggregate6 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Aggregate6Value}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Cement1Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Cement1 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Cement1Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Cement1Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Cement1 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Cement1Value}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Cement2Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Cement2 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Cement2Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Cement2Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Cement2 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Cement2Value}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Cement3Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Cement3 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Cement3Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Cement3Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Cement3 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Cement3Value}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Cement4Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Cement4 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Cement4Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Cement4Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Cement4 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Cement4Value}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Cement5Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Cement5 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Cement5Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Cement5Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Cement5 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Cement5Value}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Cement6Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Cement6 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Cement6Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Cement6Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Cement6 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Cement6Value}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Water1Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Water1 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Water1Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Water1Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                Water1 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Water1Value}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Water2Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Water2 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Water2Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Water2Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Water2 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Water2Value}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Additive1Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Additive1 Name
                              </TableCell>

                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Additive1Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Additive1Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Additive1 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Additive1Value}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Additive2Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Additive2Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Additive2Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Additive2Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Additive2 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Additive2Value}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Additive3Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Additive3 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Additive3Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Additive3Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Additive3 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Additive3Value}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Additive4Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Additive4 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Additive4Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Additive4Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Additive4 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Additive4Value}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Additive5Name !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Additive5 Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Additive5Name}
                              </TableCell>
                            </TableRow>
                          )}
                          {modalConsumpdata1.Additive5Value !== "" && (
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "40%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  fontWeight: "bold",
                                  // backgroundColor: "#003366",
                                  // color: "#fff",
                                }}
                              >
                                Additive5 Value
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontFamily: "Times New Roman",
                                  fontSize: "1.4rem",
                                  width: "60%",
                                  borderBottom: "1px solid #003366",
                                  lineHeight: 1,
                                  textAlign: "left",
                                }}
                              >
                                {modalConsumpdata1.Additive5Value}
                              </TableCell>
                            </TableRow>
                          )}
                        </>
                      ) : (
                        <TableRow>
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.8rem",
                              color: "red",
                              textAlign: "center",
                            }}
                          >
                            No data available
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          </Grid>
          <IconButton
            style={{ position: "absolute", top: "0", right: "0" }}
            onClick={handleClose2}
          >
            <CloseIcon
              sx={{
                width: "1.5em",
                height: "1.5em",
                color: "red",
              }}
            />
          </IconButton>
        </Box>
      </Modal>

      <Box
        sx={{
          width: "90%",
          display: "flex",
          justifyContent: "left",
          paddingLeft: "20px",
        }}
      >
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="wrapped label tabs example"
          centered // This will align the tabs to the center
          textColor="primary"
          indicatorColor="primary"
        >
          <Tab
            value="1"
            label="Order Data"
            sx={{ fontSize: "1.25rem" }} // Increase font size
          />
          <Tab
            value="2"
            label="Consumption Data"
            sx={{ fontSize: "1.25rem", paddingLeft: "20px" }} // Increase font size
          />
        </Tabs>
      </Box>

      {value === "1" ? (
        <React.Fragment>
          <Grid
            item
            xs={12}
            style={{
              marginTop: "2rem",
              marginLeft: "1rem",
              marginRight: "1rem",
            }}
          >
            <Grid item xs={12}>
              <Paper elevation={4}>
                <TableContainer>
                  <Table>
                    <TableBody>
                      <TableRow
                        sx={{
                          display: "flex",
                          justifyContent: "space-around",
                          alignItems: "center",
                          alignContent: "center",
                          borderBottom: "none",
                        }}
                      >
                        <TableCell sx={{ borderBottom: "none" }}>
                          <FormControl>
                            <RadioGroup
                              value={radioValue}
                              row
                              aria-labelledby="demo-row-radio-buttons-group-label"
                              name="row-radio-buttons-group"
                              onChange={(e) => {
                                handleRadioButton(e.target.value);
                              }}
                            >
                              <FormControlLabel
                                sx={{
                                  "& .MuiTypography-root": {
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.5rem",
                                  },
                                }}
                                value="order date"
                                control={<Radio />}
                                label="Order Date"
                              />
                              <FormControlLabel
                                sx={{
                                  "& .MuiTypography-root": {
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.5rem",
                                  },
                                }}
                                value="received date"
                                control={<Radio />}
                                label="Received Date"
                              />
                            </RadioGroup>
                          </FormControl>
                        </TableCell>
                        <TableCell sx={{ borderBottom: "none" }}>
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={["DatePicker"]}>
                              <DatePicker
                                openTo="day"
                                views={["year", "month", "day"]}
                                format="DD-MM-YYYY"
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
                                              color: `${themes.bgColor.main} !important`,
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
                                onChange={(newValue) => {
                                  setFrom(newValue);
                                }}
                                label="Select From Date"
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        </TableCell>
                        <TableCell sx={{ borderBottom: "none" }}>
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={["DatePicker"]}>
                              <DatePicker
                                openTo="day"
                                views={["year", "month", "day"]}
                                slotProps={{
                                  layout: {
                                    sx: {
                                      [`.${pickersLayoutClasses.contentWrapper}`]:
                                        {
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
                                              color: `${themes.bgColor.main} !important`,
                                            },
                                        },
                                    },
                                  },
                                }}
                                className="datepicker"
                                value={to}
                                defaultValue={from}
                                format="DD-MM-YYYY"
                                // minDate={from}
                                // maxDate={maxDays}
                                onChange={(newValue) => {
                                  setTo(newValue);
                                }}
                                label="Select to Date"
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        </TableCell>
                        <TableCell sx={{ borderBottom: "none" }}>
                          <Button
                            onClick={handleSearchDetails}
                            sx={{
                              width: "100%",
                              textTransform: "capitalize",
                              fontSize: "1.5rem",
                              color: "white",
                              fontFamily: `${themes.font.family}`,
                              backgroundColor: `${themes.main.color1}`,
                              "&:hover": {
                                backgroundColor: `${themes.bgColor.hover}`,
                              },
                            }}
                          >
                            Get Data
                          </Button>
                        </TableCell>
                        <TableCell sx={{ borderBottom: "none" }}>
                          <TextField
                            sx={{
                              width: 300,
                              height: 40,
                              border: `1px solid #003366`,
                              borderRadius: "10px",
                            }}
                            variant="standard"
                            type="text"
                            placeholder="Search Here...."
                            value={searchQuery}
                            onChange={(e) => {
                              setSearchQuery(e.target.value);
                              setPage(0);
                              setPage2(0);
                            }}
                            autoComplete="off"
                            InputProps={{
                              disableUnderline: true,
                              endAdornment: (
                                <InputAdornment position="end">
                                  <SearchIcon />
                                </InputAdornment>
                              ),
                              style: {
                                fontFamily: "Times New Roman",
                                fontSize: "1.2rem",
                                paddingLeft: "2rem",
                                // paddingTop: "0.5rem",
                              },
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          </Grid>

          {loading2 ? (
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
            <Grid item xs={12} sx={{ mt: 2, mr: 1, ml: 1 }}>
              <Paper elevation={4}>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        {columns.map((item) => (
                          <TableCell
                            sx={{
                              fontFamily: "Times New Roman",
                              fontSize: "1.5rem",
                              backgroundColor: "#003366",
                              color: "#fff",
                            }}
                          >
                            {item.label}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    {overallTabledetails.length > 0 ? (
                      <TableBody>
                        {overallTabledetails &&
                          overallTabledetails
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
                            .map((item) => (
                              <TableRow key={item.ord_no}>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #003366",
                                  }}
                                >
                                  {item.ord_no}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #003366",
                                  }}
                                >
                                  {item.plnt_code}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #003366",
                                  }}
                                >
                                  {item.cust_code}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #003366",
                                  }}
                                >
                                  {item.site_code}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #003366",
                                  }}
                                >
                                  {item.ord_date}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #003366",
                                  }}
                                >
                                  {item.ord_todate}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #003366",
                                  }}
                                >
                                  {item.recipe_id}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #003366",
                                  }}
                                >
                                  {item.ord_qty}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #003366",
                                  }}
                                >
                                  {item.load}
                                </TableCell>
                                {/* <TableCell
                              sx={{
                                fontFamily: "Times New Roman",
                                fontSize: "1.3rem",
                                borderBottom: "1px solid #003366",
                              }}
                            >
                              {item.ord_sts}
                            </TableCell> */}
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                    borderBottom: "1px solid #003366",
                                  }}
                                >
                                  <InfoIcon
                                    onClick={() => {
                                      handleModalClick(item.ord_no);
                                    }}
                                    style={{ cursor: "pointer" }}
                                  />
                                </TableCell>
                              </TableRow>
                            ))}
                      </TableBody>
                    ) : (
                      <TableBody>
                        <TableRow>
                          <TableCell
                            colSpan={10}
                            style={{
                              textAlign: "center",
                              fontFamily: "Times New Roman",
                              fontSize: "1.5rem",
                              letterSpacing: 1.2,
                              color: "red",
                            }}
                          >
                            No data available
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    )}
                  </Table>
                </TableContainer>
                <TablePagination
                  component="div"
                  rowsPerPageOptions={["9", "18", "27"]}
                  count={overallTabledetails.length}
                  page={page}
                  onPageChange={handleChangePage}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                />
              </Paper>
            </Grid>
          )}
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Grid item xs={12} md={12} lg={12} sx={{ mt: 2, ml: 1, mr: 1 }}>
            <Paper elevation={4}>
              <TableContainer>
                <Table>
                  <TableBody>
                    <TableRow
                      sx={{
                        display: "flex",
                        justifyContent: "space-around",
                        alignItems: "center",
                        alignContent: "center",
                        borderBottom: "none",
                      }}
                    >
                      <TableCell sx={{ borderBottom: "none" }}>
                        <Autocomplete
                          options={customerID}
                          value={custNamelist}
                          getOptionLabel={(option) => option}
                          onChange={handleCustomerChange}
                          sx={{ width: 300 }}
                          renderInput={(params) => (
                            <TextField {...params} label="Customer Id" />
                          )}
                        />
                      </TableCell>
                      <TableCell sx={{ borderBottom: "none" }}>
                        <Autocomplete
                          options={orderID}
                          value={orderlist}
                          getOptionLabel={(option) => option}
                          sx={{ width: 300 }}
                          onChange={handleOrderChange}
                          renderInput={(params) => (
                            <TextField {...params} label="Order Id" />
                          )}
                        />
                      </TableCell>
                      <TableCell sx={{ borderBottom: "none" }}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DemoContainer components={["DatePicker"]}>
                            <DatePicker
                              openTo="day"
                              views={["year", "month", "day"]}
                              format="DD-MM-YYYY"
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
                                            color: `${themes.bgColor.main} !important`,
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
                              value={from2}
                              onChange={(newValue) => {
                                setFrom2(newValue);
                              }}
                              label="Select From Date"
                              disabled={
                                custNamelist === "All" && orderlist === "All"
                              }
                            />
                          </DemoContainer>
                        </LocalizationProvider>
                      </TableCell>
                      <TableCell sx={{ borderBottom: "none" }}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DemoContainer components={["DatePicker"]}>
                            <DatePicker
                              openTo="day"
                              views={["year", "month", "day"]}
                              slotProps={{
                                layout: {
                                  sx: {
                                    [`.${pickersLayoutClasses.contentWrapper}`]:
                                      {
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
                                            color: `${themes.bgColor.main} !important`,
                                          },
                                      },
                                  },
                                },
                              }}
                              className="datepicker"
                              value={to2}
                              defaultValue={from2}
                              format="DD-MM-YYYY"
                              // minDate={from}
                              // maxDate={maxDays}
                              onChange={(newValue) => {
                                setTo2(newValue);
                              }}
                              label="Select to Date"
                              disabled={
                                custNamelist === "All" && orderlist === "All"
                              }
                            />
                          </DemoContainer>
                        </LocalizationProvider>
                      </TableCell>
                      <TableCell sx={{ borderBottom: "none" }}>
                        <Button
                          onClick={() => {
                            handleSearchDetailsConsumption(orderlist);
                          }}
                          sx={{
                            width: "100%",
                            textTransform: "capitalize",
                            fontSize: "1.5rem",
                            color: "white",
                            fontFamily: `${themes.font.family}`,
                            backgroundColor: `${themes.main.color1}`,
                            "&:hover": {
                              backgroundColor: `${themes.bgColor.hover}`,
                            },
                          }}
                        >
                          Get Data
                        </Button>
                      </TableCell>
                      <TableCell sx={{ borderBottom: "none" }}>
                        <TextField
                          sx={{
                            width: 300,
                            height: 40,
                            border: `1px solid #003366`,
                            borderRadius: "10px",
                          }}
                          variant="standard"
                          type="text"
                          placeholder="Search Here...."
                          value={searchQuery}
                          onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setPage(0);
                          }}
                          autoComplete="off"
                          InputProps={{
                            disableUnderline: true,
                            endAdornment: (
                              <InputAdornment position="end">
                                <SearchIcon />
                              </InputAdornment>
                            ),
                            style: {
                              fontFamily: "Times New Roman",
                              fontSize: "1.2rem",
                              paddingLeft: "2rem",
                              // paddingTop: "0.5rem",
                            },
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>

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
            <Grid item xs={12} md={12} lg={12} sx={{ mt: 2, ml: 1, mr: 1 }}>
              <Paper elevation={4}>
                <TableContainer sx={{ height: 690, overflow: "auto" }}>
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        {columns2.map((item) => (
                          <TableCell
                            sx={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              backgroundColor: "#003366",
                              color: "#fff",
                            }}
                          >
                            {item.label}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    {consumptiondetails.length > 0 ? (
                      <TableBody>
                        {consumptiondetails &&
                          consumptiondetails
                            .filter((item) => {
                              const lowerCaseQuery = searchQuery.toLowerCase();
                              return Object.values(item).some(
                                (value) =>
                                  typeof value === "string" &&
                                  value.toLowerCase().includes(lowerCaseQuery)
                              );
                            })
                            .slice(
                              page2 * rowsPerPage2,
                              page2 * rowsPerPage2 + rowsPerPage2
                            )
                            .map((item) => (
                              <TableRow>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  {item.order_id}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  {item.cust_id}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  {item.plant_type} / {item.plant_slno}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  {item.batch_no}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  {item.b_date}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  {item.qty}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  {item.sts}
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  <IconButton sx={{ padding: 0 }}>
                                    <Button
                                      variant="contained"
                                      sx={{
                                        padding: 0.7,
                                      }}
                                    >
                                      Repush
                                    </Button>
                                  </IconButton>
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontFamily: "Times New Roman",
                                    fontSize: "1.3rem",
                                  }}
                                >
                                  <IconButton sx={{ padding: 0 }}>
                                    <InfoIcon
                                      onClick={() => {
                                        handleModalOpen2(
                                          item.order_id,
                                          item.batch_no
                                        );
                                      }}
                                      sx={{
                                        width: "1.2em",
                                        height: "1.2em",
                                        padding: 0,
                                        color: "#003366",
                                      }}
                                    />
                                  </IconButton>
                                </TableCell>
                              </TableRow>
                            ))}
                      </TableBody>
                    ) : (
                      <TableBody>
                        <TableRow>
                          <TableCell
                            colSpan={7}
                            sx={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              color: "red",
                              textAlign: "center",
                            }}
                          >
                            No Data available
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    )}
                  </Table>
                </TableContainer>
                <TablePagination
                  component="div"
                  rowsPerPageOptions={["9", "18", "27"]}
                  count={consumptiondetails.length}
                  page={page2}
                  onPageChange={handleChangePage2}
                  rowsPerPage={rowsPerPage2}
                  onRowsPerPageChange={handleChangeRowsPerPage2}
                />
              </Paper>
            </Grid>
          )}
        </React.Fragment>
      )}
    </React.Fragment>
  );
};

export default Integration;
