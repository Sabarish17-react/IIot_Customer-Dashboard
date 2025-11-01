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
import { TableContainer } from "@mui/material";

const XR240IPictorialCard = (props) => {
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
        data: props.utilVal1,
        type: "bar",
        smooth: true,
        label: {
          show: true,
          position: "top",
          fontSize: 12,
          fontWeight: "bold",
        },
        color: "#003E88",
        areaStyle: {
          color: "rgb(0, 62, 136)",
          opacity: 0.99,
          // shadowBlur: 10
        },
      },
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
        console.log(params);
        for (let x in params) {
          return (
            "Asset Utilization" +
            "<hr />" +
            "Period" +
            " " +
            ":" +
            " " +
            params[x].name +
            "<br/>" +
            "Run" +
            " " +
            ":" +
            " " +
            params[0].value +
            " " +
            "%" +
            "<br/>" +
            "Idle" +
            " " +
            ":" +
            " " +
            params[1].value +
            " " +
            "%" +
            "<br/>"
          );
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
                <TableContainer>
                  <Table size="small">
                    <TableBody>
                      <TableRow>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          Rotation Angle
                        </AssetCardTC>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          {props.rotAngle ? props.rotAngle : "Loading..."}
                        </AssetCardTC>
                      </TableRow>
                      <TableRow>
                        <AssetCardTC
                          bordcolor={selectedTheme.main}
                          style={{ whiteSpace: "nowrap" }}
                        >
                          Max Drilling Depth
                        </AssetCardTC>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          {props.holeDepth ? props.holeDepth : "Loading..."}
                        </AssetCardTC>
                      </TableRow>
                      <TableRow>
                        <AssetCardTC
                          bordcolor={selectedTheme.main}
                          style={{ whiteSpace: "nowrap" }}
                        >
                          Current Tool Position
                        </AssetCardTC>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          {props.cDrillDepth ? props.cDrillDepth : "Loading..."}
                        </AssetCardTC>
                      </TableRow>
                      <TableRow>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          Cutting Depth
                        </AssetCardTC>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          {props.sDepth ? props.sDepth : "Loading..."}
                        </AssetCardTC>
                      </TableRow>
                      <TableRow>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          Shaft X
                        </AssetCardTC>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          {props.xAngle ? props.xAngle : "Loading..."}
                        </AssetCardTC>
                      </TableRow>
                      <TableRow>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          Shaft Y
                        </AssetCardTC>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          {props.yAngle ? props.yAngle : "Loading..."}
                        </AssetCardTC>
                      </TableRow>
                      <TableRow>
                        <AssetCardTC
                          bordcolor={selectedTheme.main}
                          style={{ whiteSpace: "nowrap" }}
                        >
                          Angular Displacement
                        </AssetCardTC>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          {props.angDisSen ? props.angDisSen : "Loading..."}
                        </AssetCardTC>
                      </TableRow>
                      <TableRow>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          Mode
                        </AssetCardTC>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          {props.mode ? props.mode : "Loading..."}
                        </AssetCardTC>
                      </TableRow>
                      <TableRow>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          Head Mode
                        </AssetCardTC>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          {props.headMode ? props.headMode : "Loading..."}
                        </AssetCardTC>
                      </TableRow>
                      <TableRow>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          Joystick mode
                        </AssetCardTC>
                        <AssetCardTC bordcolor={selectedTheme.main}>
                          {props.joystick ? props.joystick : "Loading..."}
                        </AssetCardTC>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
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
                        Power Head Torque
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.pHeadTorque ? props.pHeadTorque : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Power Head Speed
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.pHeadSpeed ? props.pHeadSpeed : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Ignition
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.ignition === "1"
                          ? "ON"
                          : props.ignition === "0"
                          ? "OFF"
                          : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Engine Coolant Temp
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.engWtrTemp ? props.engWtrTemp : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Hydraulic Level
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.hydraulicLvl ? props.hydraulicLvl : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Engine Run Hrs.
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.runHrs ? props.runHrs : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Idle Hrs.
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.idle ? props.idle : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Today Run Hours
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.runHrsTdy ? props.runHrsTdy : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Battery Voltage
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.batteryvolt ? props.batteryvolt : "Loading..."}
                      </AssetCardTC>
                    </TableRow>
                    <TableRow>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        Battery Status
                      </AssetCardTC>
                      <AssetCardTC bordcolor={selectedTheme.main}>
                        {props.batteryStatus
                          ? props.batteryStatus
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
                <FuelInfoTC bordcolor={selectedTheme.main}>
                  Fuel (Ltrs.)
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
                  Update Time
                </FuelInfoTC>
                <FuelInfoTC bordcolor={selectedTheme.main}>
                  {props.updateTime ? props.updateTime : "Loading..."}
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

export default XR240IPictorialCard;
