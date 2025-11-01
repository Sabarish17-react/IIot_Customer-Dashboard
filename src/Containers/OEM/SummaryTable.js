import {
  FormControl,
  Grid,
  MenuItem,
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
import React, { useState } from "react";
import DownloadIcon from "@mui/icons-material/Download";
import CircularProgress from "@mui/material/CircularProgress";
import Papa from "papaparse";

const dummyData = [
  {
    key: "",
  },
  {
    key: "",
  },
  {
    key: "",
  },
  {
    key: "",
  },
  {
    key: "",
  },
  {
    key: "",
  },
  {
    key: "",
  },
  {
    key: "",
  },
  {
    key: "",
  },
  {
    key: "",
  },
];

export default function SummaryTable(props) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [searchMaterial, setSearchMaterial] = useState("");

  const covertcsvyettostartDesc = () => {
    const csvData = [];
    const header = [
      "Machine Type",
      "Machine Sl.No",
      "Live Time",
      "Expiry date",
      "Inst date",
      "Com date",
    ];
    csvData.push(header);

    filteredDataExcel1.forEach((item) => {
      const csvRow = [
        item.mac_type,
        item.mac_slno,
        item.live_time,
        item.exp_date,
        item.inst_date,
        item.com_date,
      ];
      csvData.push(csvRow);
    });

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Summary.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const filteredDataExcel1 =
    props.data &&
    props.data.filter((item) => {
      const rowValues = Object.values(item).join(" ").toLowerCase();
      return rowValues.includes(searchMaterial.toLowerCase());
    });

  return (
    <div>
      <Paper sx={{ padding: 2 }} elevation={5}>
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
        <TableContainer sx={{ maxheight: 580, mt: 1 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell id="summaryhead1top3">Machine Type</TableCell>
                <TableCell id="summaryhead1top3">Machine Sl.No</TableCell>
                <TableCell id="summaryhead1top3">Live Time</TableCell>
                <TableCell id="summaryhead1top3">expiry date</TableCell>
                <TableCell id="summaryhead1top3">Inst date</TableCell>
                <TableCell id="summaryhead1top3">Com date</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredDataExcel1.length > 0 ? (
                filteredDataExcel1 &&
                filteredDataExcel1
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((item) => {
                    return (
                      <TableRow>
                        <TableCell id="summaryhead5">{item.mac_type}</TableCell>
                        <TableCell id="summaryhead5">{item.mac_slno}</TableCell>
                        <TableCell id="summaryhead5">
                          {item.live_time}
                        </TableCell>
                        <TableCell id="summaryhead5">{item.exp_date}</TableCell>
                        <TableCell id="summaryhead5">
                          {item.inst_date}
                        </TableCell>
                        <TableCell id="summaryhead5">{item.com_date}</TableCell>
                      </TableRow>
                    );
                  })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    align="center"
                    sx={{ fontSize: "1.3rem", fontFamily: "Times New Roman" }}
                  >
                    No Data
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <Grid
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "right",
          }}
        >
          <Grid sx={{ cursor: "pointer" }}>
            <DownloadIcon
              onClick={() => {
                covertcsvyettostartDesc();
              }}
            />
          </Grid>
          <Grid>
            <TablePagination
              rowsPerPageOptions={[10, 25, 100]}
              component="div"
              count={props.data && props.data.length}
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
    </div>
  );
}
