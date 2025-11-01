import React from "react";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import ReactECharts from "echarts-for-react";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import { useSelector } from "react-redux";
import { AssetCardTC, FuelInfoTC } from "../../../../Styles/Styles";
import FuelGauge from "../FuelGauge";
import FuelGaugeDashChart from "../../../../Containers/Customer/Analytics/SLM/FuelGaugeDashchart";

const XE380CAssetCard = (props) => {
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
          return params[x].name + "<br/>" + params[0].data + "% ";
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
                        {props.ignition ? props.ignition : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Battery Voltage
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.batVolt ? props.batVolt + " V" : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Battery Status
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.bateryStatus ? props.bateryStatus : "Loading..."}
                      </AssetCardTC>
                    </TableRow>

                    {/* <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Work Mode
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.workMode ? props.workMode : "Loading..."}
                      </AssetCardTC>
                    </TableRow> */}
                    {/* <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Walk Mode
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.walkMode ? props.walkMode : "Loading..."}
                      </AssetCardTC>
                    </TableRow> */}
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
                    {/* <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Operating Speed
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.operatingSpeed
                          ? props.operatingSpeed
                          : "Loading..."}
                      </AssetCardTC>
                    </TableRow> */}
                    {/* 
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Mode of Operation
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.operatingMode
                          ? props.operatingMode
                          : "Loading..."}
                      </AssetCardTC>
                    </TableRow> */}
                    {/* <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        RPM Control
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.rpmControl ? props.rpmControl : "Loading..."}
                      </AssetCardTC>
                    </TableRow> */}
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Total Run Hrs
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.totalHmr ? props.totalHmr : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Today Run Hrs
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.todayHmr ? props.todayHmr : "Loading..."}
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
              color: `${selectedTheme.fontColor}`,
            }}
          >
            Fuel Information
          </Typography>
          <hr style={{ border: `1px solid ${selectedTheme.main}` }} />
          <div style={{ paddingTop: "2rem" }}>
            <FuelGaugeDashChart
              fuelLvl={props.fuelP ? props.fuelP : "0"}
              color={selectedTheme.main}
            />
          </div>
          <Table size="small">
            <TableBody>
              <TableRow>
                <FuelInfoTC bordcolor={selectedTheme.main}>
                  Fuel (Ltrs.)
                </FuelInfoTC>
                <FuelInfoTC bordcolor={selectedTheme.main}>
                  {props.fuelL ? props.fuelL + " " + "Ltrs." : "Loading..."}
                </FuelInfoTC>
              </TableRow>
              {/* <TableRow>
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
                  Update Time
                </FuelInfoTC>
                <FuelInfoTC bordcolor={selectedTheme.main}>
                  {props.updateTime ? props.updateTime : "Loading..."}
                </FuelInfoTC>
              </TableRow> */}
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
              color: `${selectedTheme.fontColor}`,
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

export default XE380CAssetCard;
