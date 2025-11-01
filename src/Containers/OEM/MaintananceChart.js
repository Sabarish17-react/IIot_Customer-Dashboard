import { Icon } from "@iconify/react/dist/iconify.js";
import {
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  Box,
  Paper,
  Grid,
  TableBody,
  TablePagination,
  CircularProgress,
  Typography,
  Button,
  Tooltip,
} from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { getStyle } from "../../Utilities/DynamicTheme";
import { useSelector } from "react-redux";
import * as XLSX from "xlsx";

const MaintananceChart = ({ selectProduct }) => {
  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make);
  const [maintData, setMaintData] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const columns = [
    { name: "Part Number" },
    { name: "Description" },
    { name: "Quantity" },
    { name: "First Service" },
    { name: "PMC (Every)" },
  ];

  const handleChartData = async (selectProduct) => {
    setPage(0);
    let url =
      "https://customer-api.xcmgindia.com/RestServiceImpl.svc/Get__Maintenance__Chart";
    const payload = {
      json_type: "get maint chart",
      prod: selectProduct,
    };
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(url, JSON.stringify(payload));
      const dataList = JSON.parse(response.data);

      if (dataList.json_sts === "1") {
        setMaintData(dataList.data);
      } else {
        setMaintData([]);
        setError(dataList.error_msg || "An unknown error occurred.");
      }
    } catch (err) {
      setError("Error fetching data. Please try again later.");
    } finally {
      setTimeout(() => setLoading(false), 500);
    }
  };

  const handleExcelDownload = () => {
    if (!maintData || maintData.length === 0) {
      alert("No data available to download!");
      return;
    }

    // Prepare the data for export
    const formattedData = maintData.map((item) => ({
      "Part Number": item.pn,
      Description: item.pd,
      Quantity: item.qty,
      "First HMR": item.fs,
      Interval: item.cy,
    }));

    // Create a new workbook and worksheet
    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Maintenance Chart");

    // Trigger the download
    XLSX.writeFile(workbook, "Maintenance_Chart.xlsx");
  };

  useEffect(() => {
    handleChartData(selectProduct);
  }, [selectProduct]);

  return (
    <Grid
      item
      xs={12}
      sm={12}
      md={12}
      lg={12}
      sx={{ mt: 2, display: "flex", justifyContent: "center" }}
    >
      <Paper
        sx={{
          width: {
            xl: "80%",
            lg: "80%",
            md: "85%",
            sm: "90%",
            xs: "98%",
          },
          overflow: "hidden",
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                {columns.map((item, index) => (
                  <TableCell
                    key={index}
                    sx={{
                      fontFamily: "Times New Roman",
                      fontSize: "1.3rem",
                      backgroundColor: "#C4DAD2",
                    }}
                  >
                    {item.name}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center">
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : error ? (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center">
                    <Typography
                      color="error"
                      sx={{ fontSize: "1.2rem", fontFamily: "Times New Roman" }}
                    >
                      {error}
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : maintData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center">
                    <Typography
                      sx={{
                        color: "red",
                        fontSize: "1.2rem",
                        fontFamily: "Times New Roman",
                      }}
                    >
                      No data available
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                maintData
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((item, index) => (
                    <TableRow key={index}>
                      <TableCell
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.2rem",
                        }}
                      >
                        {item.pn}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.2rem",
                        }}
                      >
                        {item.pd}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.2rem",
                        }}
                      >
                        {item.qty}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.2rem",
                        }}
                      >
                        {item.fs}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.2rem",
                        }}
                      >
                        {item.cy}
                      </TableCell>
                    </TableRow>
                  ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <Grid
          container
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            pl: 2,
          }}
        >
          <Grid>
            <Tooltip
              title={
                <Typography
                  sx={{
                    fontSize: { xs: "1rem", sm: "1.2rem" },
                    fontFamily: "Times New Roman",
                  }}
                >
                  Click to Download
                </Typography>
              }
            >
              <Button
                variant="contained"
                onClick={handleExcelDownload}
                endIcon={
                  <Icon
                    icon="file-icons:microsoft-excel"
                    width="1.4em"
                    height="1.4em"
                  />
                }
                sx={{
                  backgroundColor: `${selectedTheme.main}`,
                  textTransform: "capitalize",
                  fontSize: "1.2rem",
                  fontFamily: "Times New Roman",
                  width: "100%",
                }}
              >
                Download
              </Button>
            </Tooltip>
          </Grid>
          <Grid>
            {!loading && !error && maintData.length > 0 && (
              <TablePagination
                component="div"
                count={maintData.length}
                page={page}
                showFirstButton
                showLastButton
                onPageChange={handleChangePage}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            )}
          </Grid>
        </Grid>
      </Paper>
    </Grid>
  );
};

export default MaintananceChart;
