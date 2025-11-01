import Grid from "@mui/material/Grid";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import React, { useEffect, useState } from "react";
import Customer_NavBar from "../../../Components/NavBars/Customer_NavBar";
import { useDispatch, useSelector } from "react-redux";
import { getStyle } from "../../../Utilities/DynamicTheme";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { setDefaultData } from "../../../App/Features/setDefaultAsset";
import { setDefaultCustomerData } from "../../../App/Features/setDefaultCustomer";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import TableFilter from "react-table-filter";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import { Paper } from "@mui/material";
import Footer from "../../../Components/Footer";
import Oem_Navbar from "../../../Components/NavBars/Oem_Navbar";

const AssetSelection = (props) => {
  const { list } = useParams();

  // const navigate = useNavigate();
  const dispatch = useDispatch();

  const make = useSelector((state) => state.defaultAsset.make);
  const equipCode = useSelector((state) => state.defaultAsset.equipCode);
  const who = useSelector((state) => state.defaultAsset.who);

  const userId = useSelector((state) => state.defaultCustomer.userId);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const custName = useSelector((state) => state.defaultCustomer.custName);
  const userName = useSelector((state) => state.defaultCustomer.userName);

  const selectedTheme = getStyle(make);

  const [errMessage, setErrorMessage] = useState("");
  const [dataLoading, setDataLoading] = useState(false);

  const [rows, setRows] = useState([]);

  const filterUpdated = (newData, filtersObject) => {
    setRows(newData);
  };

  const elementsHtml = rows.map((item, index) => {
    return (
      <TableRow
        onClick={(ev) =>
          viewRunningInfo(
            ev,
            item.prod_name,
            item.mac_type,
            item.mac_sl,
            item.mac_name,
            item.prod,
            item.mac,
            item.upd_on
          )
        }
        key={"row_" + index}
        style={{ cursor: "pointer" }}
      >
        <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
          {item.prod_name}
        </TableCell>
        <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
          {item.mac_type}
        </TableCell>
        <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
          {item.mac_sl}
        </TableCell>
        <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
          {item.mac_name}
        </TableCell>
        <TableCell align="center" sx={{ fontSize: "1.25rem", display: "none" }}>
          {item.prod}
        </TableCell>
        <TableCell align="center" sx={{ fontSize: "1.25rem", display: "none" }}>
          {item.mac}
        </TableCell>
        <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
          {item.upd_on}
        </TableCell>
      </TableRow>
    );
  });

  const viewRunningInfo = (
    ev,
    mach_model,
    mach_type,
    mach_sl,
    mach_name,
    prod_code,
    mach_code,
    upd_on
  ) => {
    dispatch(
      setDefaultData({
        productCode: prod_code,
        machCode: mach_code,
        make: make,
        machModel: mach_model,
        machSerial: mach_sl,
        machType: mach_type,
        updatedOn: upd_on,
        machName: mach_name,
        equipCode: equipCode,
        who: who,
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

    // if (prod_code == "P003") {
    //   navigate(`/ExcavatorDash`);
    // } else if (prod_code == "P007") {
    //   navigate(`/StPumpDash`);
    // }

    ev.preventDefault();
  };

  useEffect(() => {
    setDataLoading(true);
    const requestParam = {
      appn: "website",
      json_type: "asset list",
      cust_code: custCode,
      make: make,
      user_id: userId,
      active: list,
    };
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/product_details`,
        JSON.stringify(requestParam),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        setRows(JSON.parse(response.data).data);
        setDataLoading(false);
      })
      .catch((error) => {
        setErrorMessage(error.message);
        setDataLoading(false);
      });
  }, []);

  return (
    <Grid>
      {(who === "customer" || who === "Customer") && (
        <Customer_NavBar notification={false} />
      )}
      {(who === "Oem" || who === "OEM" || who === "oem") && <Oem_Navbar />}
      <Grid
        sx={{
          width: "100%",
          minHeight: 915,
          maxHeight: 2000,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "space-between",
        }}
      >
        <Grid container justifyContent="center" sx={{ mb: "40px", p: 1 }}>
          <Grid container justifyContent={"center"} item xs={12} spacing={3}>
            <Grid item xs={12} md={12} lg={12}>
              <Card
                sx={{
                  display: "flex",
                  "& .MuiTableCell-head": {
                    fontWeight: "bold",
                  },
                  "& .MuiTableCell-root": {
                    borderBottom: `1px solid ${selectedTheme.main}`,
                  },
                }}
              >
                {rows.length ? (
                  <TableContainer component={Paper}>
                    <Table className="basic-table" size="medium">
                      <TableHead
                        sx={{
                          backgroundColor: `${selectedTheme.main}`,
                        }}
                      >
                        <TableFilter
                          rows={rows}
                          onFilterUpdate={filterUpdated}
                          style={{ color: `${selectedTheme.fontColor}` }}
                        >
                          <TableCell
                            sx={{
                              fontSize: "1.25rem",
                              color: `${selectedTheme.fontColor}`,
                            }}
                            align="center"
                            key="prod_name"
                            filterkey="prod_name"
                            className="cell"
                            casesensitive={"true"}
                            showsearch={"true"}
                          >
                            Product
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.25rem",
                              color: `${selectedTheme.fontColor}`,
                            }}
                            align="center"
                            key="mac_type"
                            filterkey="mac_type"
                            className="cell"
                          >
                            Model
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.25rem",
                              color: `${selectedTheme.fontColor}`,
                            }}
                            align="center"
                            key="mac_ser"
                            filterkey="mac_ser"
                            className="cell"
                          >
                            Serial
                          </TableCell>

                          <TableCell
                            sx={{
                              fontSize: "1.25rem",
                              color: `${selectedTheme.fontColor}`,
                            }}
                            align="center"
                            key="mac_name"
                            filterkey="mac_name"
                            className="cell"
                          >
                            Name
                          </TableCell>

                          <TableCell
                            sx={{
                              fontSize: "1.25rem",
                              color: `${selectedTheme.fontColor}`,
                            }}
                            align="center"
                            key="tot_odo"
                            filterkey="tot_odo"
                            className="cell"
                          >
                            Updated On
                          </TableCell>
                        </TableFilter>
                      </TableHead>
                      <TableBody>{elementsHtml}</TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <Grid item xs={12}>
                    <Paper
                      elevation={3}
                      sx={{ width: "100%", textAlign: "center", p: 3 }}
                    >
                      Loading ...
                    </Paper>
                  </Grid>
                )}
              </Card>
            </Grid>
          </Grid>
        </Grid>
        <Grid>
          <Footer />
        </Grid>
      </Grid>
    </Grid>
  );
};

export default AssetSelection;
