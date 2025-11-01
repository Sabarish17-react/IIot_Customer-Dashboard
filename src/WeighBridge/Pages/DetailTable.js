import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Grid,
} from "@mui/material";
import { Weighthemes } from "../Themes/WeighThemes";

const columnsData = [
  { label: "Date", align: "left", width: "8%" },
  { label: "Ticket", align: "left", width: "8%" },
  { label: " Material Name", align: "left", width: "10%" },
  { label: " Supplier / Customer", align: "left", width: "12%" },
  { label: "Vechile No", align: "left", width: "10%" },
  { label: " Net Weight", align: "left", width: "10%" },
  { label: "Plant", align: "left", width: "10%" },
  { label: "Load Time", align: "left", width: "10%" },
  { label: "Empty Time", align: "left", width: "12%" },
];

const DetailTable = ({ details, dateInfo, searchQuery }) => {
  //   console.log(details.Ticket);
  const filteredDetails = details.filter(
    (detail) =>
      detail.Ticket.toLowerCase().includes(searchQuery.toLowerCase()) ||
      detail.Mat_Name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      detail.Supp_Name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      detail.Vehicle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      detail.Plant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      detail.Load_Tim.toLowerCase().includes(searchQuery.toLowerCase()) ||
      detail.Empty_Tim.toLowerCase().includes(searchQuery.toLowerCase())
  );
  console.log(filteredDetails);
  return (
    <Grid xs={12} container>
      <Grid item xs={12}>
        <TableRow>
          <TableCell colSpan={1}>
            <Paper
              item
              xs={12}
              style={{
                display: "felx",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "row",
                width: 1800,
                marginLeft: "80px",
              }}
            >
              <TableContainer style={{ width: "100%" }}>
                <Table>
                  <TableHead
                    style={{
                      backgroundColor: `${Weighthemes.bgColor.main}`,
                      width: "100%",
                    }}
                  >
                    <TableRow>
                      {columnsData.map((item) => (
                        <TableCell
                          key={item.label}
                          align={item.align}
                          style={{
                            width: item.width,
                            fontSize: "1.5rem",
                            fontFamily: "Times New Roman",
                            color: "#FFFFFF",
                          }}
                        >
                          {item.label}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {filteredDetails.map((detail, index) => (
                      <TableRow key={index}>
                        <TableCell
                          style={{
                            width: "8%",
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                          }}
                        >
                          {dateInfo}
                        </TableCell>
                        <TableCell
                          style={{
                            width: "8%",
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                          }}
                        >
                          {detail.Ticket}
                        </TableCell>
                        <TableCell
                          style={{
                            width: "12%",
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                          }}
                        >
                          {detail.Mat_Name}
                        </TableCell>
                        <TableCell
                          style={{
                            width: "20%",
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                          }}
                        >
                          {detail.Supp_Name}
                        </TableCell>
                        <TableCell
                          style={{
                            width: "10%",
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                          }}
                        >
                          {detail.Vehicle}
                        </TableCell>
                        <TableCell
                          style={{
                            width: "10%",
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                            paddingLeft: "30px",
                          }}
                        >
                          {detail.Net_weight}
                        </TableCell>
                        <TableCell
                          style={{
                            width: "10%",
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                          }}
                        >
                          {detail.Plant}
                        </TableCell>
                        <TableCell
                          style={{
                            width: "10%",
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                          }}
                        >
                          {detail.Load_Tim}
                        </TableCell>
                        <TableCell
                          style={{
                            width: "12%",
                            fontFamily: "Times New Roman",
                            fontSize: "1.2rem",
                          }}
                        >
                          {detail.Empty_Tim}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </TableCell>
        </TableRow>
      </Grid>
    </Grid>
  );
};
export default DetailTable;
