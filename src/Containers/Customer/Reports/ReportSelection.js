import React, { useEffect, useState } from "react";
import { setDefaultCustomerData } from "../../../App/Features/setDefaultCustomer";
import { setDefaultData } from "../../../App/Features/setDefaultAsset";
import axios from "axios";
import { getStyle } from "../../../Utilities/DynamicTheme";
import { useDispatch, useSelector } from "react-redux";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import CustomerNavBar from "../../../Components/NavBars/Customer_NavBar";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import {
  ExcavatorDashTCBody,
  ExcavatorDashTCHeader,
} from "../../../Styles/Styles";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import CsvReportModal from "../../../Components/Customer/Reports/CsvReportModal";
import Footer from "../../../Components/Footer";
import Oem_Navbar from "../../../Components/NavBars/Oem_Navbar";

const ReportSelection = () => {
  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const machCode = useSelector((state) => state.defaultAsset.machCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const machModel = useSelector((state) => state.defaultAsset.machModel);
  const machSerial = useSelector((state) => state.defaultAsset.machSerial);
  const machType = useSelector((state) => state.defaultAsset.machType);
  const updatedOn = useSelector((state) => state.defaultAsset.updatedOn);
  const machName = useSelector((state) => state.defaultAsset.machName);
  const who = useSelector((state) => state.defaultAsset.who);

  const userId = useSelector((state) => state.defaultCustomer.userId);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const custName = useSelector((state) => state.defaultCustomer.custName);
  const userName = useSelector((state) => state.defaultCustomer.userName);

  const selectedTheme = getStyle(make);

  const [makeIp, setMakeIp] = useState(false);
  const [productIp, setProductIp] = useState(false);
  const [typeIp, setTypeIp] = useState(false);
  const [serialIp, setSerialIp] = useState(false);

  const [prodDisable, setProdDisable] = useState(true);
  const [typeDisable, setTypeDisable] = useState(true);
  const [serialDisable, setSerialDisable] = useState(true);

  const [makeList, setMakeList] = useState([]);
  const [productList, setProductList] = useState([]);
  const [typeList, setTypeList] = useState([]);
  const [serialList, setSerialList] = useState([]);
  const [reportList, setReportList] = useState([]);

  const dispatch = useDispatch();

  const changeMake = (event) => {
    let x = makeList.find((item) => item.label === event.target.value);

    dispatch(
      setDefaultData({
        productCode: productCode,
        machCode: machCode,
        make: x.label,
        machModel: machModel,
        machSerial: machSerial,
        machType: machType,
        updatedOn: updatedOn,
        machName: machName,
      })
    );
    dispatch(
      setDefaultCustomerData({
        userId: userId,
        custCode: custCode,
        custName: custName,
        userName: userName,
      })
    );
    const requestMachineModel = {
      json_type: "prod list",
      user_id: userId,
      cust_code: custCode,
      make: x.label,
      appn: "website",
    };
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/machine_name_list`,
        JSON.stringify(requestMachineModel),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        let dropData = JSON.parse(response.data).data.map((item) => ({
          prod_code: item.code,
          label: item.name,
        }));
        setProductList(dropData);
      });
    setProdDisable(false);
  };

  const changeProduct = (event) => {
    if (prodDisable === false) {
      let x = productList.find((item) => item.label === event.target.value);

      dispatch(
        setDefaultData({
          productCode: x.prod_code,
          machCode: machCode,
          make: make,
          machModel: x.label,
          machSerial: machSerial,
          machType: machType,
          updatedOn: updatedOn,
          machName: machName,
        })
      );
      dispatch(
        setDefaultCustomerData({
          userId: userId,
          custCode: custCode,
          custName: custName,
          userName: userName,
        })
      );
      const requestMachineType = {
        json_type: "mac type list",
        user_id: userId,
        cust_code: custCode,
        prod: x.prod_code,
        appn: "website",
      };
      axios
        .post(
          `https://customer-api.xcmgindia.com/RestServiceImpl.svc/machine_name_list`,
          JSON.stringify(requestMachineType),
          {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          }
        )
        .then((response) => {
          let dropData = JSON.parse(response.data).data.map((item) => ({
            label: item.name,
          }));
          setTypeList(dropData);
        });
      setTypeDisable(false);
    } else {
      alert("Select Machine Make");
    }
  };

  const changeType = (event) => {
    if (typeDisable === false) {
      let x = typeList.find((item) => item.label === event.target.value);
      dispatch(
        setDefaultData({
          productCode: productCode,
          machCode: machCode,
          make: make,
          machModel: machModel,
          machSerial: machSerial,
          machType: x.label,
          updatedOn: updatedOn,
          machName: machName,
        })
      );
      dispatch(
        setDefaultCustomerData({
          userId: userId,
          custCode: custCode,
          custName: custName,
          userName: userName,
        })
      );

      const requestMachineSerial = {
        json_type: "mac slno list",
        user_id: userId,
        cust_code: custCode,
        prod: productCode,
        mac_type: x.label,
        appn: "website",
      };
      axios
        .post(
          `https://customer-api.xcmgindia.com/RestServiceImpl.svc/machine_name_list`,
          JSON.stringify(requestMachineSerial),
          {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          }
        )
        .then((response) => {
          let dropData = JSON.parse(response.data).data.map((item) => ({
            label: item.name,
          }));
          setSerialList(dropData);
        });
      setSerialDisable(false);
    } else {
      alert("Select Machine Model");
    }
  };

  const changeSerial = (event) => {
    if (serialDisable === false) {
      let x = serialList.find((item) => item.label === event.target.value);

      dispatch(
        setDefaultData({
          productCode: productCode,
          machCode: machCode,
          make: make,
          machModel: machModel,
          machSerial: x.label,
          machType: machType,
          updatedOn: updatedOn,
          machName: machName,
        })
      );
      dispatch(
        setDefaultCustomerData({
          userId: userId,
          custCode: custCode,
          custName: custName,
          userName: userName,
        })
      );
      const requestReport = {
        json_type: "report list",
        prod: productCode,
        user_id: userId,
      };
      axios
        .post(
          `https://customer-api.xcmgindia.com/RestServiceImpl.svc/user_access`,
          JSON.stringify(requestReport),
          {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          }
        )
        .then((response) => {
          // console.log("changeSerial");
          console.log(JSON.parse(response.data));
          setReportList(JSON.parse(response.data));
        });
    } else {
      alert("Select Machine Type");
    }
  };

  const toggleMake = () => {
    if (makeIp === false) {
      setMakeIp(true);
    }
  };

  const toggleProduct = () => {
    if (productIp === false) {
      setProductIp(true);
    }
  };

  const toggleType = () => {
    if (typeIp === false) {
      setTypeIp(true);
    }
  };

  const toggleSerial = () => {
    if (serialIp === false) {
      setSerialIp(true);
    }
  };

  useEffect(() => {
    const requestMachineMake = {
      json_type: "make list",
      user_id: userId,
      cust_code: custCode,
      appn: "website",
    };
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/machine_name_list`,
        JSON.stringify(requestMachineMake),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        let dropData = JSON.parse(response.data).data.map((item) => ({
          label: item.name,
        }));
        setMakeList(dropData);
      });
  }, []);

  useEffect(() => {
    const requestReport = {
      json_type: "report list",
      prod: productCode,
      user_id: userId,
    };
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/user_access`,
        JSON.stringify(requestReport),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        setReportList(JSON.parse(response.data));
      });
  }, []);

  return (
    <Grid>
      {(who === "customer" || who === "Customer") && (
        <CustomerNavBar notification={true} />
      )}
      {(who === "Oem" || who === "OEM" || who === "oem") && <Oem_Navbar />}
      <Grid container justifyContent="center">
        <Grid container justifyContent="center" item xs={12}>
          <Paper
            elevation={3}
            sx={{
              width: "100%",
              padding: 1,
              m: 1,
              textAlign: "center",
              color: selectedTheme.fontColor,
              borderRadius: "0.5rem",
              backgroundColor: "#fff",
              height: 103,
            }}
          >
            <Grid container justifyContent="center">
              <Grid container justifyContent="right" item xs={12}>
                <Table size="small">
                  <TableBody>
                    <TableRow>
                      <ExcavatorDashTCHeader bordcolor={selectedTheme.main}>
                        Machine Make
                      </ExcavatorDashTCHeader>
                      <ExcavatorDashTCHeader bordcolor={selectedTheme.main}>
                        Machine Model
                      </ExcavatorDashTCHeader>
                      <ExcavatorDashTCHeader bordcolor={selectedTheme.main}>
                        Machine Model
                      </ExcavatorDashTCHeader>
                      <ExcavatorDashTCHeader>
                        Machine Serial No.
                      </ExcavatorDashTCHeader>
                    </TableRow>
                    <TableRow>
                      <ExcavatorDashTCBody
                        onClick={toggleMake}
                        bordcolor={selectedTheme.main}
                      >
                        {makeIp ? (
                          <FormControl sx={{ width: "70%" }}>
                            <Select
                              id="select-machine-name"
                              value={make}
                              onChange={changeMake}
                              size="small"
                              inputProps={{
                                sx: {
                                  fontSize: "1.5rem",
                                  fontFamily: "Times New Roman",
                                  minHeight: "1em !important",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  padding: 0.5,
                                },
                              }}
                            >
                              {makeList &&
                                makeList.map((option) => (
                                  <MenuItem
                                    key={option.label}
                                    value={option.label}
                                  >
                                    {option.label}
                                  </MenuItem>
                                ))}
                            </Select>
                          </FormControl>
                        ) : (
                          make
                        )}
                      </ExcavatorDashTCBody>
                      <ExcavatorDashTCBody
                        onClick={toggleProduct}
                        bordcolor={selectedTheme.main}
                      >
                        {productIp ? (
                          <FormControl sx={{ width: "70%" }}>
                            <Select
                              id="select-machine-name"
                              disabled={prodDisable}
                              value={machModel}
                              onChange={changeProduct}
                              size="small"
                              inputProps={{
                                sx: {
                                  fontSize: "1.5rem",
                                  fontFamily: "Times New Roman",
                                  minHeight: "1em !important",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  padding: 0.5,
                                },
                              }}
                            >
                              {productList &&
                                productList.map((option) => (
                                  <MenuItem
                                    key={option.label}
                                    value={(option.prod_code, option.label)}
                                  >
                                    {option.label}
                                  </MenuItem>
                                ))}
                            </Select>
                          </FormControl>
                        ) : (
                          machModel
                        )}
                      </ExcavatorDashTCBody>
                      <ExcavatorDashTCBody
                        onClick={toggleType}
                        bordcolor={selectedTheme.main}
                      >
                        {typeIp ? (
                          <FormControl sx={{ width: "70%" }}>
                            <Select
                              id="select-machine-name"
                              disabled={typeDisable}
                              value={machType}
                              onChange={changeType}
                              size="small"
                              inputProps={{
                                sx: {
                                  fontSize: "1.5rem",
                                  fontFamily: "Times New Roman",
                                  minHeight: "1em !important",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  padding: 0.5,
                                },
                              }}
                            >
                              {typeList &&
                                typeList.map((option) => (
                                  <MenuItem
                                    key={option.label}
                                    value={option.label}
                                  >
                                    {option.label}
                                  </MenuItem>
                                ))}
                            </Select>
                          </FormControl>
                        ) : (
                          machType
                        )}
                      </ExcavatorDashTCBody>
                      <ExcavatorDashTCBody onClick={toggleSerial}>
                        {serialIp ? (
                          <FormControl sx={{ width: "70%" }}>
                            <Select
                              id="select-machine-name"
                              disabled={serialDisable}
                              value={machSerial}
                              onChange={changeSerial}
                              size="small"
                              inputProps={{
                                sx: {
                                  fontSize: "1.5rem",
                                  fontFamily: "Times New Roman",
                                  minHeight: "1em !important",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  padding: 0.5,
                                },
                              }}
                            >
                              {serialList &&
                                serialList.map((option) => (
                                  <MenuItem
                                    key={option.label}
                                    value={option.label}
                                  >
                                    {option.label}
                                  </MenuItem>
                                ))}
                            </Select>
                          </FormControl>
                        ) : (
                          machSerial
                        )}
                      </ExcavatorDashTCBody>
                    </TableRow>
                  </TableBody>
                </Table>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
      <CsvReportModal reportList={reportList} />
      <Grid sx={{ mt: "30%" }}>
        <Footer />
      </Grid>
    </Grid>
  );
};

export default ReportSelection;
