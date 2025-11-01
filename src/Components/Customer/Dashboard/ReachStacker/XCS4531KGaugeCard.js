import React from "react";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import ReactECharts from "echarts-for-react";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import { useSelector } from "react-redux";

const XCS4531KGaugeCard = (props) => {
  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make);
  console.log(props);
  const rpmOptions = {
    tooltip: {
      formatter: "{a} <br/> {c}",
    },
    series: [
      {
        name: "RPM",
        type: "gauge",
        min: 0,
        max: 5,
        splitNumber: 5,
        axisLine: {
          lineStyle: {
            color: [
              [0.8, "#003E88"],
              [1, "#FF0000"],
            ],
          },
        },
        pointer: {
          itemStyle: {
            color: "auto",
          },
        },
        // axisLabel: {
        //     fontFamily: 'Times New Roman',
        //     fontWeight: 'bold',
        //     fontSize: '20px'
        // },
        progress: {
          show: true,
          itemStyle: {
            color: "auto",
          },
        },
        detail: {
          valueAnimation: true,
          formatter: props.rpm,
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: Number(props.rpm / 1000).toFixed(0),
            title: {
              offsetCenter: ["0%", "40%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            name: "x 1000",
          },
        ],
      },
    ],
  };

  const engineTempOptions = {
    tooltip: {
      formatter: "{a} <br/>{b} : {c}",
    },
    series: [
      {
        name: "Pressure",
        type: "gauge",
        axisLine: {
          lineStyle: {
            color: [
              [0.75, "#003E88"],
              [1, "#FF0000"],
            ],
          },
        },
        min: 0,
        max: 600,
        splitNumber: 10,
        progress: {
          show: false,
          itemStyle: {
            color: "red",
          },
        },
        pointer: {
          itemStyle: {
            color: "auto",
          },
        },
        detail: {
          valueAnimation: true,
          formatter: "{value} Kpa",
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: props.engineOilPressureVal,
            title: {
              offsetCenter: ["0%", "40%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            name: "Kpa",
          },
        ],
      },
    ],
  };

  const batVoltOptions = {
    tooltip: {
      formatter: "{a} <br/> {c} {b}",
    },
    series: [
      {
        name: "Battery Voltage",
        type: "gauge",
        axisLine: {
          lineStyle: {
            color: [
              [0.75, "#003E88"],
              [1, "#FF0000"],
            ],
          },
        },
        min: 0,
        max: 40,
        splitNumber: 10,
        progress: {
          show: false,
          itemStyle: {
            color: "red",
          },
        },
        pointer: {
          itemStyle: {
            color: "auto",
          },
        },
        detail: {
          valueAnimation: true,
          formatter: "{value} V",
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: props.batVoltVol,
            title: {
              offsetCenter: ["0%", "40%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            name: "Volts",
          },
        ],
      },
    ],
  };
  const coolantTempOptions = {
    tooltip: {
      formatter: "{a} <br/> {c} {b}",
    },
    series: [
      {
        name: "Coolant",
        type: "gauge",
        axisLine: {
          lineStyle: {
            color: [
              [0.8, "#003E88"],
              [1, "#FF0000"],
            ],
          },
        },
        min: 0,
        max: 100,
        splitNumber: 5,
        progress: {
          show: false,
          itemStyle: {
            color: "red",
          },
        },
        pointer: {
          itemStyle: {
            color: "auto",
          },
        },
        axisTick: {
          distance: -30,
          length: 8,
          lineStyle: {
            color: "#fff",
            width: 2,
          },
        },
        splitLine: {
          distance: -30,
          length: 30,
          lineStyle: {
            color: "#fff",
            width: 4,
          },
        },
        axisLabel: {
          color: "auto",
          distance: 20,
          fontSize: 15,
        },
        detail: {
          valueAnimation: true,
          formatter: "{value} °C",
          color: "auto",
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: Number(props.coolantTemp),
            title: {
              offsetCenter: ["0%", "40%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            name: "°C",
          },
        ],
      },
    ],
  };

  const hydTempOptions = {
    tooltip: {
      formatter: "{a} <br/> {c} {b}",
    },
    series: [
      {
        name: "Hydraulic",
        type: "gauge",
        axisLine: {
          lineStyle: {
            color: [
              [0.8, "#003E88"],
              [1, "#FF0000"],
            ],
          },
        },
        min: 0,
        max: 100,
        splitNumber: 5,
        progress: {
          show: false,
          itemStyle: {
            color: "red",
          },
        },
        pointer: {
          itemStyle: {
            color: "auto",
          },
        },
        axisTick: {
          distance: -30,
          length: 8,
          lineStyle: {
            color: "#fff",
            width: 2,
          },
        },
        splitLine: {
          distance: -30,
          length: 30,
          lineStyle: {
            color: "#fff",
            width: 4,
          },
        },
        axisLabel: {
          color: "auto",
          distance: 20,
          fontSize: 15,
        },
        detail: {
          valueAnimation: true,
          formatter: "{value} °C",
          color: "auto",
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: Number(props.hydraulicTemp).toFixed(2),
            title: {
              offsetCenter: ["0%", "40%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            name: "°C",
          },
        ],
      },
    ],
  };

  const ureaLvlOptions = {
    tooltip: {
      formatter: "{a} <br/> {c} {b}",
    },
    series: [
      {
        name: "Urea Level",
        type: "gauge",
        axisLine: {
          lineStyle: {
            color: [
              [0.65, "#003E88"],
              [0.75, "#EDBD10"],
              [1, "#FF0000"],
            ],
          },
        },
        min: 100,
        max: 0,
        splitNumber: 10,
        progress: {
          show: false,
          itemStyle: {
            color: "red",
          },
        },
        pointer: {
          itemStyle: {
            color: "auto",
          },
        },
        detail: {
          valueAnimation: true,
          formatter: "{value} %",
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: Number(props.ureaLvl),
            title: {
              offsetCenter: ["0%", "40%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            name: "%",
          },
        ],
      },
    ],
  };
  return (
    <Grid container justifyContent="center" sx={{ mb: "15px", mt: 1 }}>
      <Grid container justifyContent="center" item xs={12} spacing={3}>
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
            <Grid container justifyContent="center">
              <Grid container justifyContent="right" item xs={12} spacing={3}>
                <Grid item xs={12} md={12} lg={2}>
                  <ReactECharts option={rpmOptions} />
                  <hr
                    style={{
                      border: `1px solid ${selectedTheme.main}`,
                      width: "15rem",
                    }}
                  />
                  <Typography
                    variant="h4"
                    component="h4"
                    sx={{ fontFamily: "Times New Roman", color: "#000" }}
                  >
                    Engine RPM
                  </Typography>
                </Grid>
                <Grid item xs={12} md={12} lg={2}>
                  <ReactECharts option={engineTempOptions} />
                  <hr
                    style={{
                      border: `1px solid ${selectedTheme.main}`,
                      width: "15rem",
                    }}
                  />
                  <Typography
                    variant="h4"
                    component="h4"
                    style={{ fontFamily: "Times New Roman", color: "#000" }}
                  >
                    Engine oil Temp.
                  </Typography>
                </Grid>
                <Grid item xs={12} md={12} lg={2}>
                  <ReactECharts option={batVoltOptions} />
                  <hr
                    style={{
                      border: `1px solid ${selectedTheme.main}`,
                      width: "15rem",
                    }}
                  />
                  <Typography
                    variant="h4"
                    component="h4"
                    style={{ fontFamily: "Times New Roman", color: "#000" }}
                  >
                    Batt. Voltage
                  </Typography>
                </Grid>
                <Grid item xs={12} md={12} lg={2}>
                  <ReactECharts option={coolantTempOptions} />
                  <hr
                    style={{
                      border: `1px solid ${selectedTheme.main}`,
                      width: "15rem",
                    }}
                  />
                  <Typography
                    variant="h4"
                    component="h4"
                    style={{ fontFamily: "Times New Roman", color: "#000" }}
                  >
                    Coolant Temp.
                  </Typography>
                </Grid>
                <Grid item xs={12} md={12} lg={2}>
                  <ReactECharts option={hydTempOptions} />
                  <hr
                    style={{
                      border: `1px solid ${selectedTheme.main}`,
                      width: "15rem",
                    }}
                  />
                  <Typography
                    variant="h4"
                    component="h4"
                    style={{ fontFamily: "Times New Roman", color: "#000" }}
                  >
                    Hydraulic Temp.
                  </Typography>
                </Grid>
                <Grid item xs={12} md={12} lg={2}>
                  <ReactECharts option={ureaLvlOptions} />
                  <hr
                    style={{
                      border: `1px solid ${selectedTheme.main}`,
                      width: "15rem",
                    }}
                  />
                  <Typography
                    variant="h4"
                    component="h4"
                    style={{ fontFamily: "Times New Roman", color: "#000" }}
                  >
                    Urea Level.
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default XCS4531KGaugeCard;
