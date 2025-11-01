import Grid from "@mui/material/Grid";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import React, { useEffect, useState } from "react";
import Customer_NavBar from "../../../Components/NavBars/Customer_NavBar";
import { useDispatch, useSelector } from "react-redux";
import { getStyle } from "../../../Utilities/DynamicTheme";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { setDefaultData } from "../../../App/Features/setDefaultAsset";
import { setDefaultCustomerData } from "../../../App/Features/setDefaultCustomer";
import Card from "@mui/material/Card";
import Footer from "../../../Components/Footer";
import Typography from "@mui/material/Typography";
import TableFilter from "react-table-filter";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import {
  Box,
  CircularProgress,
  IconButton,
  Paper,
  TablePagination,
  Tooltip,
} from "@mui/material";
import Oem_Navbar from "../../../Components/NavBars/Oem_Navbar";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import Papa from "papaparse";
import { Icon, InlineIcon } from "@iconify/react";
const MachineSelection = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access it

  const productCode = useSelector((state) => state.defaultAsset.productCode);

  const make = useSelector((state) => state.defaultAsset.make);

  const who = useSelector((state) => state.defaultAsset.who);

  const userId = useSelector((state) => state.defaultCustomer.userId);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);

  const selectedTheme = getStyle(make);

  const [error, setError] = useState("");
  const [dataLoading, setDataLoading] = useState(false);
  const [rows, setRows] = useState([]);

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const paginatedRows = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const filterUpdated = (newData, filtersObject) => {
    setRows(newData);
    saveDataToLocalStorage(newData);
  };

  const saveDataToLocalStorage = (data) => {
    localStorage.setItem("rowsData", JSON.stringify(data));
  };

  useEffect(() => {
    if (item) {
      dispatch(
        setDefaultData({
          productCode: item.assign.toUpperCase(),
          assignedCode: item.prod_code.toUpperCase(),
          make: item.mac_make,
          updatedOn: item.upd_on,
          who: who,
        })
      );
    }
  }, [item]);

  const elementsHtmlforrenderDefaultTable =
    paginatedRows &&
    paginatedRows.map((item, index) => {
      return (
        <TableRow
          sx={{
            transition:
              "transform 0.1s ease-in-out, box-shadow 0.3s ease-in-out", // Smooth transition effects
            "&:hover": {
              transform: "scale(1.01)", // Slightly enlarges the card on hover
              backgroundColor: `${selectedTheme.light}`,
            },
          }}
          onClick={(ev) => {
            const assignedCode = item.prod_code.toUpperCase(); // assign

            dispatch(
              setDefaultData({
                productCode: item.assign.toUpperCase(),
                assignedCode: assignedCode,
                make: item.mac_make,
                updatedOn: item.upd_on,
                who: who,
              })
            );
            if (item.prod_code.toUpperCase() === "P002") {
              navigate("/SlmDash", { state: { item } });
            } else if (item.prod_code.toUpperCase() === "P003") {
              navigate("/ExcavatorDash", { state: { item } });
            } else if (item.prod_code.toUpperCase() === "P005") {
              navigate("/SmartTrackDash", { state: { item } });
            } else if (item.prod_code.toUpperCase() === "P007") {
              navigate("/StPumpDash2", { state: { item } });
            } else if (assignedCode === "P004") {
              navigate("/BoomPumpDash2", { state: { item } });
            } else if (assignedCode === "P008") {
              navigate("/WheelLoaderDash", { state: { item } });
            } else if (assignedCode === "P012") {
              navigate("/CrawlerCraneDash", { state: { item } });
            } else if (assignedCode === "P013") {
              navigate("/PilingRigDash", { state: { item } });
            } else if (assignedCode === "P019") {
              navigate("/ReachStackerDash", { state: { item } });
            } else if (assignedCode === "P009") {
              navigate("/HDDdash", { state: { item } });
            } else if (item.prod_code.toUpperCase() === "P021") {
              navigate("/BasicTrackDash", { state: { item } });
            }
          }}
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
            {item.mac_ser}
          </TableCell>

          <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
            {item.yom === "" ? "-" : item.yom}
          </TableCell>
          <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
            {item.mac_name}
          </TableCell>
          <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
            {item.run_hrs}
          </TableCell>
          <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
            {item.fuel}
          </TableCell>
          <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
            {item.tot_odo}
          </TableCell>
          <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
            {item.ignition === "0" ? (
              <PowerSettingsNewIcon
                style={{
                  color: "red",
                }}
              />
            ) : (
              <PowerSettingsNewIcon
                style={{
                  color: "#008064",
                }}
              />
            )}
          </TableCell>
          <TableCell colSpan={2} align="center" sx={{ fontSize: "1.25rem" }}>
            {item.upd_on}
          </TableCell>
          <TableCell
            align="center"
            sx={{ fontSize: "1.25rem", display: "none" }}
          >
            {item.prod_code.toUpperCase()}
          </TableCell>
          <TableCell
            align="center"
            sx={{ fontSize: "1.25rem", display: "none" }}
          >
            {item.mac_code.toUpperCase()}
          </TableCell>
        </TableRow>
      );
    });
  const elementsHtmlrenderTableForP001AndP017 =
    rows &&
    rows.map((item, index) => {
      return (
        <TableRow
          onClick={(ev) => {
            const assignedCode = item.prod_code.toUpperCase(); // assign
            dispatch(
              setDefaultData({
                productCode: item.assign.toUpperCase(),
                assignedCode: assignedCode,
                make: item.mac_make,
                updatedOn: item.upd_on,
                who: who,
              })
            );
            if (assignedCode.toUpperCase() == "P001") {
              navigate(`/BatchingPlant/Dashboard`, { state: { item } });
            } else if (assignedCode.toUpperCase() == "P017") {
              navigate(`/weighBridge/WeighingDetails`);
            }
          }}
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
            {item.mac_ser}
          </TableCell>

          {/* <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
            {item.yom}
          </TableCell> */}
          <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
            {item.mac_name}
          </TableCell>
          <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
            {item.run_hrs}
          </TableCell>
          {/* <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
            {item.fuel}
          </TableCell> */}
          {/* <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
            {item.tot_odo}
          </TableCell> */}
          {/* <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
            {item.ignition}
          </TableCell> */}
          <TableCell align="center" sx={{ fontSize: "1.25rem" }}>
            {item.upd_on}
          </TableCell>
          <TableCell
            align="center"
            sx={{ fontSize: "1.25rem", display: "none" }}
          >
            {item.prod_code.toUpperCase()}
          </TableCell>
          <TableCell
            align="center"
            sx={{ fontSize: "1.25rem", display: "none" }}
          >
            {item.mac_code.toUpperCase()}
          </TableCell>
        </TableRow>
      );
    });

  const renderTableForP001AndP017 = () => {
    return (
      <TableContainer component={Paper} elevation={3}>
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
                key="run_hrs"
                filterkey="run_hrs"
                className="cell"
              >
                Run Hrs
              </TableCell>

              <TableCell
                sx={{
                  fontSize: "1.25rem",
                  color: `${selectedTheme.fontColor}`,
                }}
                align="center"
                key="upd_on"
                filterkey="upd_on"
                className="cell"
              >
                Update On
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "1.25rem",
                  color: `${selectedTheme.fontColor}`,
                  display: "none",
                }}
                align="center"
                key="prod_code"
                filterkey="prod_code"
                className="cell"
              >
                Product Code
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "1.25rem",
                  color: `${selectedTheme.fontColor}`,
                  display: "none",
                }}
                align="center"
                key="mac_code"
                filterkey="mac_code"
                className="cell"
              >
                Machine Code
              </TableCell>
            </TableFilter>
          </TableHead>
          <TableBody>{elementsHtmlrenderTableForP001AndP017}</TableBody>
        </Table>
      </TableContainer>
    );
  };
  const renderDefaultTable = () => {
    return (
      <TableContainer component={Paper} elevation={3}>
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
                key="mac_yom"
                filterkey="mac_yom"
                className="cell"
              >
                YoM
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
                key="run_hrs"
                filterkey="run_hrs"
                className="cell"
              >
                Run Hrs
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "1.25rem",
                  color: `${selectedTheme.fontColor}`,
                }}
                align="center"
                key="fuel"
                filterkey="fuel"
                className="cell"
              >
                Fuel in (%)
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
                Odometer
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "1.25rem",
                  color: `${selectedTheme.fontColor}`,
                }}
                align="center"
                key="ignition"
                filterkey="ignition"
                className="cell"
              >
                Ignition
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "1.25rem",
                  color: `${selectedTheme.fontColor}`,
                }}
                align="center"
                key="upd_on"
                filterkey="upd_on"
                className="cell"
              >
                Update On
              </TableCell>
              <TableCell
                align="center"
                key="prod_code"
                filterkey="prod_code"
                className="cell"
              >
                <Tooltip
                  title={
                    <span style={{ fontSize: "1.3rem" }}>Download Excel</span>
                  }
                >
                  <IconButton>
                    <InlineIcon
                      width={25}
                      height={25}
                      onClick={() => {
                        productCode === "P001" || productCode === "P017"
                          ? handleCSVDownloadP001Table()
                          : handleCSVDownload();
                      }}
                      icon="ic:file-download"
                      color="#FFFFFF"
                    />
                  </IconButton>
                </Tooltip>
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "1.25rem",
                  color: `${selectedTheme.fontColor}`,
                  display: "none",
                }}
                align="center"
                key="prod_code"
                filterkey="prod_code"
                className="cell"
              >
                Product Code
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "1.25rem",
                  color: `${selectedTheme.fontColor}`,
                  display: "none",
                }}
                align="center"
                key="mac_code"
                filterkey="mac_code"
                className="cell"
              >
                Machine Code
              </TableCell>
            </TableFilter>
          </TableHead>
          <TableBody>{elementsHtmlforrenderDefaultTable}</TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[10, 25, 50]}
          component="div"
          count={rows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>
    );
  };

  useEffect(() => {
    if (productCode !== "" && !dataLoading) {
      const requestParam = {
        json_type: "mac list",
        cust_code: custCode,
        prod_code: productCode,
        user_id: userId,
        appn: "website",
      };
      console.log(requestParam);
      setDataLoading(true);
      axios
        .post(
          `https://customer-api.xcmgindia.com/RestServiceImpl.svc/machine_list`,
          JSON.stringify(requestParam),
          {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          }
        )
        .then((response) => {
          const parsedData = JSON.parse(response.data);
          if (parsedData.json_sts === "1") {
            setRows(parsedData.data);
            saveDataToLocalStorage(parsedData.data);
          } else if (parsedData.json_sts === "2") {
            setRows(parsedData.data || []); // Set rows to empty array if data is not available
            saveDataToLocalStorage(parsedData.data || []);
          }
          setDataLoading(false);
          console.log(parsedData.data);
        })
        .catch((error) => {
          setError(error.message);
          setDataLoading(false);
        });
    }
  }, [productCode]);

  const handleCSVDownload = () => {
    const csvData = [];
    // Add the CSV headers
    csvData.push([
      "Product",
      "Model",
      "Serial Number",
      "YoM",
      "Name",
      "Run Hours",
      "Fuel(%)",

      "Odometer",
      "Ignition",
      "Updated On",
    ]);

    rows.forEach((row) => {
      csvData.push([
        row.prod_name,
        row.mac_type,
        row.mac_ser,
        row.yom,
        row.mac_name,
        row.run_hrs,
        row.fuel,
        row.tot_odo,
        row.ignition === "0" ? "OFF" : "ON",
        row.upd_on,
      ]);
    });

    const csvString = Papa.unparse(csvData);

    // Create a Blob with the CSV string
    const blob = new Blob([csvString], { type: "text/csv" });

    // Create a URL for the Blob
    const url = URL.createObjectURL(blob);

    // Create a temporary anchor element for downloading the CSV
    const a = document.createElement("a");
    a.style.display = "none";
    a.href = url;
    a.download = `${productCode}.csv`;

    // Trigger a click event on the anchor element
    document.body.appendChild(a);
    a.click();

    // Clean up
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCSVDownloadP001Table = () => {
    const csvData = [];
    csvData.push([
      "Product",
      "Model",
      "Serial Number",
      "Name",
      "Run Hours",
      "Updated On",
    ]);

    rows.forEach((row) => {
      csvData.push([
        row.prod_name,
        row.mac_type,
        row.mac_ser,
        row.mac_name,
        row.run_hrs,
        row.upd_on,
      ]);
    });

    const csvString = Papa.unparse(csvData);

    // Create a Blob with the CSV string
    const blob = new Blob([csvString], { type: "text/csv" });

    // Create a URL for the Blob
    const url = URL.createObjectURL(blob);

    // Create a temporary anchor element for downloading the CSV
    const a = document.createElement("a");
    a.style.display = "none";
    a.href = url;
    a.download = `${productCode}.csv`;

    // Trigger a click event on the anchor element
    document.body.appendChild(a);
    a.click();

    // Clean up
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Grid>
      {(who === "customer" || who === "Customer") && (
        <Customer_NavBar notification={true} whoNav={who} make={make} />
      )}
      {(who === "Oem" || who === "OEM" || who === "oem") && <Oem_Navbar />}
      <Grid container justifyContent="center" sx={{ mb: "10px", p: 1 }}>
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
              {dataLoading ? (
                <Grid item xs={12}>
                  <Paper
                    elevation={3}
                    sx={{
                      width: "100%",
                      height: "100%",
                      textAlign: "center",
                      p: 3,
                    }}
                  >
                    <CircularProgress
                      style={{
                        height: 140,
                        width: 140,
                        color: `${selectedTheme.main}`,
                        justifyContent: "center",
                        position: "absolute",
                        top: "40%",
                        left: "45%",
                        transform: "translate(-50%, -50%)",
                        fontSize: "1.5rem",
                        fontFamily: "Times New Roman",
                      }}
                    />
                    <Typography
                      sx={{
                        position: "absolute",
                        top: "46%",
                        left: "49%",
                        transform: "translate(-50%, -50%)",
                        fontSize: "1.5rem",
                        fontFamily: "Times New Roman",
                      }}
                      variant="determinate"
                      component="div"
                      color="text.secondary"
                    >
                      Loading...
                    </Typography>
                  </Paper>
                </Grid>
              ) : rows.length ? (
                productCode === "P001" || productCode === "P017" ? (
                  renderTableForP001AndP017()
                ) : (
                  renderDefaultTable()
                )
              ) : (
                <Grid item xs={12}>
                  <Paper
                    elevation={3}
                    sx={{
                      width: "100%",
                      height: "100%",
                      textAlign: "center",
                      p: 3,
                    }}
                  >
                    <Typography
                      sx={{
                        position: "absolute",
                        top: "46%",
                        left: "49%",
                        transform: "translate(-50%, -50%)",
                        fontSize: "1.5rem",
                        fontFamily: "Times New Roman",
                      }}
                      variant="determinate"
                      component="div"
                      color="text.secondary"
                    >
                      No Data Available
                    </Typography>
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
  );
};

export default MachineSelection;
