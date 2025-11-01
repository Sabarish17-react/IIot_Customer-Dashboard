import React from "react";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import TableRow from "@mui/material/TableRow";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import ReactECharts from "echarts-for-react";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import { useSelector } from "react-redux";
import { AssetCardTC, FuelInfoTC } from "../../../../Styles/Styles";
import FuelGauge from "../FuelGauge";
import { TableCell, TableContainer } from "@mui/material";

const XCS4531KPictorialCard = (props) => {
  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make);

  const utilisationOption = {
    title: {
      show: false,
      text: "Asset Utilization",
      left: "center",
      top: "top",
      textStyle: {
        fontSize: 20,
      },
    },
    grid: {
      top: 55,
      right: 30,
      bottom: 40,
      left: 70,
    },
    xAxis: {
      show: true,
      type: "category",
      data: ["Today", "Current Week", "Current Month"],
      name: "Period",
      nameLocation: "middle",
      nameGap: 30,
      axisTick: {
        show: true,
        alignWithLabel: true,
      },
    },
    yAxis: {
      show: true,
      type: "value",
      splitNumber: 5,
      nameLocation: "middle",
      nameGap: 40,
    },
    dataZoom: {
      start: 0,
      type: "inside",
    },
    series: [
      {
        data: props.utilVal2,
        type: "bar",
        smooth: true,
        barWidth: 45,
        label: {
          show: true,
          position: "top",
          fontSize: 12,
          fontWeight: "bold",
        },
        color: "#EDBD10",
        areaStyle: {
          color: "rgb(0, 62, 136)",
          opacity: 0.99,
          // shadowBlur: 10
        },
      },
    ],
    tooltip: {
      show: true,
      trigger: "axis",
      backgroundColor: "rgba(50,50,50,1.0)",
      axisPointer: {
        type: "line",
      },
      textStyle: {
        color: "rgb(255,255,255)",
        fontWeight: "bold",
      },
      formatter(params) {
        for (let x in params) {
          return params[x].name + "<br/>" + params[0].value + "%";
        }
      },
    },
  };
  return (
    <Grid
      container
      justifyContent="center"
      item
      xs={6}
      spacing={3}
      sx={{ padding: "0px" }}
    >
      <Grid item xs={12} md={12} lg={6} mt={2}>
        <Paper
          elevation={3}
          sx={{
            padding: 1,
            textAlign: "center",
            color: selectedTheme.fontColor,
            borderRadius: "0.5rem",
            backgroundColor: "#fff",
            height: "100%",
            maxHeight: 465,
          }}
        >
          <Typography
            variant="h4"
            component="h4"
            style={{
              fontFamily: "Times New Roman",
              color: `${selectedTheme.fontColor}`,
            }}
          >
            Fuel Information
          </Typography>
          <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
          <div style={{ paddingTop: "2rem" }}>
            <FuelGauge
              fuelLvl={props.fuelP ? props.fuelP : "0"}
              color={selectedTheme.main}
            />
          </div>
          <Table size="small">
            <TableBody>
              <TableRow>
                <TableCell
                  sx={{
                    textAlign: "left",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    borderBottom: `3px solid ${selectedTheme.main}`,
                  }}
                >
                  Fuel (Ltrs.)
                </TableCell>
                <TableCell
                  sx={{
                    textAlign: "right",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    borderBottom: `3px solid ${selectedTheme.main}`,
                  }}
                >
                  {props.fuelL ? props.fuelL + " " + "Ltrs." : "Loading..."}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell
                  sx={{
                    textAlign: "left",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    borderBottom: `3px solid ${selectedTheme.main}`,
                  }}
                >
                  Lifetime Cons.
                </TableCell>
                <TableCell
                  sx={{
                    textAlign: "right",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    borderBottom: `3px solid ${selectedTheme.main}`,
                  }}
                >
                  {" "}
                  {props.fuelCons
                    ? props.fuelCons + " " + "Ltrs."
                    : "Loading..."}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Paper>
      </Grid>
      <Grid item xs={12} md={12} lg={6} mt={2}>
        <Paper
          elevation={3}
          sx={{
            padding: 1,
            textAlign: "center",
            color: selectedTheme.fontColor,
            borderRadius: "0.5rem",
            backgroundColor: "#fff",
            height: 465,
          }}
        >
          <Typography
            variant="h4"
            component="h4"
            style={{
              fontFamily: "Times New Roman",
              color: `${selectedTheme.fontColor}`,
            }}
          >
            Asset Utilisation
          </Typography>

          <hr
            style={{
              marginBottom: 0.5,
              border: `1px solid ${selectedTheme.main}`,
            }}
          />

          <ReactECharts
            option={utilisationOption}
            style={{ width: "100%", height: "85%" }}
          />
        </Paper>
      </Grid>
    </Grid>
  );
};

export default XCS4531KPictorialCard;
