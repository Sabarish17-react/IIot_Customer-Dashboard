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

const S36AssetCard = (props) => {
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
        label: {
          show: true,
          position: "top",
          fontSize: 12,
          fontWeight: "bold",
        },
        color: "#006852",
        barWidth: 50,
        areaStyle: {
          color: "rgb(0, 62, 136)",
          opacity: 0.5,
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
          return params[x].name + "<br/>" + " " + params[0].data + "%";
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
      <Grid item xs={12} md={12} lg={12}>
        <Paper
          elevation={3}
          sx={{
            padding: 1,
            textAlign: "center",
            color: selectedTheme.fontColor,
            borderRadius: "0.5rem",
            backgroundColor: "#fff",
          }}
        >
          <Typography
            variant="h4"
            component="h4"
            sx={{ fontFamily: "Times New Roman", color: "#000" }}
          >
            Asset Information
          </Typography>
          <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
          <Grid container justifyContent="center" item xs={12} spacing={3}>
            <Grid item xs={12} md={12} lg={6}>
              <Paper
                elevation={0}
                sx={{
                  padding: 1,
                  textAlign: "center",
                  color: selectedTheme.fontColor,
                  backgroundColor: "#fff",
                  border: "0px",
                }}
              >
                <Table size="small">
                  <TableBody>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Ignition
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.ignition
                          ? props.ignition === 0
                            ? "OFF"
                            : "ON"
                          : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        PTO Run Hours
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.ptoHrs ? props.ptoHrs : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Conc. Pump Hours
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.cpHrs ? props.cpHrs : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Water Pump Hours
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.wpHrs ? props.wpHrs : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Cooler Hours
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.coolerHrs ? props.coolerHrs : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Conc. Pumped / Hr.
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.concPumpHrs
                          ? props.concPumpHrs + " " + "Cu.m"
                          : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                  </TableBody>
                </Table>
              </Paper>
            </Grid>
            <Grid item xs={12} md={12} lg={6}>
              <Paper
                elevation={0}
                sx={{
                  padding: 1,
                  textAlign: "center",
                  color: selectedTheme.fontColor,
                  backgroundColor: "#fff",
                  border: "0px",
                }}
              >
                <Table size="small">
                  <TableBody>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Battery Status
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.batSts ? props.batSts : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Boom Hrs
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.boomHrs ? props.boomHrs : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Outtrigger Hrs
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.outHrs ? props.outHrs : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Agitator Hrs
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.agiHrs ? props.agiHrs : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Total Conc. Pumped
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.totConcPumped
                          ? props.totConcPumped + " " + "Cu.m"
                          : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Conc. Pumped / Site
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.concPumpSite
                          ? props.concPumpSite + " " + "Cu.m"
                          : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                  </TableBody>
                </Table>
              </Paper>
            </Grid>
          </Grid>
        </Paper>
      </Grid>

      <Grid item xs={12} md={12} lg={6}>
        <Paper
          elevation={3}
          sx={{
            padding: 1,
            textAlign: "center",
            color: selectedTheme.fontColor,
            borderRadius: "0.5rem",
            backgroundColor: "#fff",
          }}
        >
          <Typography
            variant="h4"
            component="h4"
            style={{
              fontFamily: "Times New Roman",
              color: `black`,
            }}
          >
            Not Applicable
          </Typography>
          <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
          <div style={{ paddingTop: "2rem" }}>
            <FuelGauge
              fuelLvl={props.fuelP ? props.fuelP : "0"}
              color={selectedTheme.main}
            />
          </div>
          <Table sx={{ visibility: "hidden" }} size="small">
            <TableBody>
              <TableRow>
                <FuelInfoTC bordcolor={selectedTheme.main}>
                  Fuel Level
                </FuelInfoTC>
                <FuelInfoTC bordcolor={selectedTheme.main}>
                  {props.fuelL ? props.fuelL + " " + "Ltrs." : "Loading..."}
                </FuelInfoTC>
              </TableRow>
              <TableRow>
                <FuelInfoTC bordcolor={selectedTheme.main}>
                  Lifetime Cons.
                </FuelInfoTC>
                <FuelInfoTC bordcolor={selectedTheme.main}>
                  {props.fuelLife
                    ? props.fuelLife + " " + "Ltrs."
                    : "Loading..."}
                </FuelInfoTC>
              </TableRow>
              <TableRow>
                <FuelInfoTC bordcolor={selectedTheme.main}>
                  Fuel Empty in Hrs.
                </FuelInfoTC>
                <FuelInfoTC bordcolor={selectedTheme.main}>
                  {props.fuelEmpty ? props.fuelEmpty : "Loading..."}
                </FuelInfoTC>
              </TableRow>
            </TableBody>
          </Table>
        </Paper>
      </Grid>
      <Grid item xs={12} md={12} lg={6}>
        <Paper
          elevation={3}
          sx={{
            padding: 1,
            textAlign: "center",
            color: selectedTheme.fontColor,
            borderRadius: "0.5rem",
            backgroundColor: "#fff",
          }}
        >
          <Typography
            variant="h4"
            component="h4"
            style={{
              fontFamily: "Times New Roman",
              color: `black`,
            }}
          >
            Asset Utilisation
          </Typography>
          <hr
            style={{
              marginBottom: "2.15rem",
              border: `1px solid ${selectedTheme.main}`,
            }}
          />
          <ReactECharts
            option={utilisationOption}
            style={{ marginBottom: "4rem" }}
          />
        </Paper>
      </Grid>
    </Grid>
  );
};

export default S36AssetCard;
