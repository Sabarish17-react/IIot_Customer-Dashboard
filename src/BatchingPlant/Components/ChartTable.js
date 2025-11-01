import React, { useContext, useState } from "react";
import PropTypes from "prop-types";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import IconButton from "@mui/material/IconButton";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import LastPageIcon from "@mui/icons-material/LastPage";
import { themes } from "../Theme/themes";
import TableHead from "@mui/material/TableHead";
import { MonthTableCell } from "../Styles/Styles";
import Context from "../Container/MonthContext";
import { CircularProgress, TableCell } from "@mui/material";

function TablePaginationActions(props) {
  const theme = useTheme();
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (event) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="first page"
      >
        {theme.direction === "rtl" ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton
        onClick={handleBackButtonClick}
        disabled={page === 0}
        aria-label="previous page"
      >
        {theme.direction === "rtl" ? (
          <KeyboardArrowRight />
        ) : (
          <KeyboardArrowLeft />
        )}
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="next page"
      >
        {theme.direction === "rtl" ? (
          <KeyboardArrowLeft />
        ) : (
          <KeyboardArrowRight />
        )}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="last page"
      >
        {theme.direction === "rtl" ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </Box>
  );
}

TablePaginationActions.propTypes = {
  count: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  page: PropTypes.number.isRequired,
  rowsPerPage: PropTypes.number.isRequired,
};

const ChartTable = (props) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(6);

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - props.data.length) : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <div>
      <TableContainer
        sx={{
          borderRadius: `${themes.border.radius}`,
          marginTop: "10px",
          width: "100%",
          height: 478,
        }}
      >
        <Table
          aria-label="custom pagination table"
          sx={{
            width: "100%",
          }}
        >
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: `${themes.main.color1}`,
                "& .MuiTableCell-root": {
                  color: "white",
                  fontFamily: `${themes.font.family}`,
                },
              }}
            >
              <MonthTableCell sx={{ fontSize: "1.2rem" }}>
                {props.label}
              </MonthTableCell>
              <MonthTableCell sx={{ fontSize: "1.2rem" }} align="right">
                Prod(Cu.m.)
              </MonthTableCell>
            </TableRow>
          </TableHead>
          {props.loading === true ? (
            <>
              <TableBody>
                <TableRow>
                  <TableCell align="center" colSpan={2}>
                    <CircularProgress
                      size={100}
                      style={{
                        justifyContent: "center",
                        alignItems: "center",
                        alignContent: "center",
                      }}
                    />
                  </TableCell>
                </TableRow>
              </TableBody>
            </>
          ) : (
            <TableBody>
              <React.Fragment>
                {props.data &&
                  props.data
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((row) => {
                      return (
                        <TableRow key={row.val1}>
                          <MonthTableCell scope="row">
                            {row.val1}
                          </MonthTableCell>
                          <MonthTableCell sx={{ width: 160 }} align="right">
                            {row.val2}
                          </MonthTableCell>
                        </TableRow>
                      );
                    })}

                {emptyRows > 0 && (
                  <TableRow
                    style={{
                      height: 53 * emptyRows,
                    }}
                  >
                    <MonthTableCell colSpan={2} />
                  </TableRow>
                )}

                <TableRow
                  sx={{
                    "& .MuiTablePagination-toolbar": {
                      height: 56,
                      borderBottom: "none",
                    },
                  }}
                >
                  <TablePagination
                    sx={{
                      width: "100%",
                    }}
                    rowsPerPageOptions={[6]}
                    colSpan={2}
                    count={props.data.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    SelectProps={{
                      inputProps: {
                        "aria-label": "rows per page",
                      },
                      native: true,
                    }}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    ActionsComponent={TablePaginationActions}
                  />
                </TableRow>
              </React.Fragment>
            </TableBody>
          )}
        </Table>
      </TableContainer>
    </div>
  );
};

export default ChartTable;
