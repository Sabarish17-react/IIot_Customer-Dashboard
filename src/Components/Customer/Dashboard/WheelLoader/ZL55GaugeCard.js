import React from "react";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import ReactECharts from "echarts-for-react";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import { useSelector } from "react-redux";

const ZL55GVGaugeCard = (props) => {
  const make = useSelector((state) => state.defaultAsset.make);

  const selectedTheme = getStyle(make);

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

  const engineOilTempOptions = {
    series: [
      {
        type: "gauge",
        min: 0,
        max: 100,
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
            value: Number(props.engineOilTemp).toFixed(0),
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

  const engOilPressOptions = {
    tooltip: {
      formatter: "{a} <br/>{c} {b}",
    },
    series: [
      {
        name: "Eng. Oil Pressure",
        type: "gauge",
        min: 0,
        max: 12,
        splitNumber: 6,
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
        progress: {
          show: true,
          itemStyle: {
            color: "auto",
          },
        },
        detail: {
          valueAnimation: true,
          formatter: props.engOilPress,
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: Number(props.engOilPress).toFixed(2),
            title: {
              offsetCenter: ["0%", "40%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            name: "Bar",
          },
        ],
      },
    ],
  };

  const engCoolantTempOptions = {
    series: [
      {
        type: "gauge",
        min: 0,
        max: 100,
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
            value: Number(props.engCoolTemp),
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

  const fuelLevelOptions = {
    tooltip: {
      formatter: "{a} <br/> {c} {b}",
    },
    series: [
      {
        name: "Fuel Percentage",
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
            value: Number(props.fuelLevel).toFixed(2),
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

  const ureaLevelOptions = {
    tooltip: {
      formatter: "{a} <br/> {c} {b}",
    },
    series: [
      {
        name: "Fuel Percentage",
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
            value: Number(props.urealevel).toFixed(2),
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
                  <ReactECharts option={engineOilTempOptions} />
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
                    Eng. Oil Temp.
                  </Typography>
                </Grid>
                <Grid item xs={12} md={12} lg={2}>
                  <ReactECharts option={engOilPressOptions} />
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
                    Eng. Oil Press.
                  </Typography>
                </Grid>

                <Grid item xs={12} md={12} lg={2}>
                  <ReactECharts option={engCoolantTempOptions} />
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
                    Eng. Coolant Temp.
                  </Typography>
                </Grid>
                <Grid item xs={12} md={12} lg={2}>
                  <ReactECharts option={fuelLevelOptions} />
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
                    Fuel Level
                  </Typography>
                </Grid>
                <Grid item xs={12} md={12} lg={2}>
                  <ReactECharts option={ureaLevelOptions} />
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
                    Urea Level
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

export default ZL55GVGaugeCard;
