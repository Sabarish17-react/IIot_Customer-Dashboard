import React from "react";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import ReactECharts from "echarts-for-react";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import { useSelector } from "react-redux";

const SP1807GaugeCard = (props) => {
  const make = useSelector((state) => state.defaultAsset.make);

  const selectedTheme = getStyle(make);

  const rpmOptions = {
    tooltip: {
      formatter: "{a} <br/>{b} : {c}",
    },
    series: [
      {
        name: "Pressure",
        type: "gauge",
        min: 0,
        max: 3,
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
          formatter: props.rpm,
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: Number(props.rpm / 1000),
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
    series: [
      {
        type: "gauge",
        min: -50,
        max: 150,
        splitNumber: 4,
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
            value: Number(props.engTemp),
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
    series: [
      {
        type: "gauge",
        min: -50,
        max: 150,
        splitNumber: 4,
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
            value: Number(props.hydTemp),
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

  const lubePressOptions = {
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
        max: 10,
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
          formatter: "{value} bar",
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: Number(props.lubePress),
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

  const hydPressOptions = {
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
        max: 400,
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
          formatter: "{value} bar",
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: Number(props.hydPress),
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

  const agitatorPressOptions = {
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
        max: 200,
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
          formatter: "{value} bar",
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            value: Number(props.agiPress),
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
                    Engine Temp.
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
                  <ReactECharts option={lubePressOptions} />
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
                    Lube Oil Press.
                  </Typography>
                </Grid>
                <Grid item xs={12} md={12} lg={2}>
                  <ReactECharts option={hydPressOptions} />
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
                    Hydraulic Press.
                  </Typography>
                </Grid>
                <Grid item xs={12} md={12} lg={2}>
                  <ReactECharts option={agitatorPressOptions} />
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
                    Agitator Press.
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

export default SP1807GaugeCard;
