import React from "react";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import ReactECharts from "echarts-for-react";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import { useSelector } from "react-redux";

const XZ320DGaugeCard = (props) => {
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
        max: 3,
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

  //   const engineTempOptions = {
  //     series: [
  //       {
  //         type: "gauge",
  //         min: 0,
  //         max: 200,
  //         splitNumber: 10,
  //         axisLine: {
  //           lineStyle: {
  //             color: [
  //               [0.8, "#003E88"],
  //               [1, "#FF0000"],
  //             ],
  //           },
  //         },
  //         pointer: {
  //           itemStyle: {
  //             color: "auto",
  //           },
  //         },
  //         axisTick: {
  //           distance: -30,
  //           length: 8,
  //           lineStyle: {
  //             color: "#fff",
  //             width: 2,
  //           },
  //         },
  //         splitLine: {
  //           distance: -30,
  //           length: 30,
  //           lineStyle: {
  //             color: "#fff",
  //             width: 4,
  //           },
  //         },
  //         axisLabel: {
  //           color: "auto",
  //           distance: 20,
  //           fontSize: 15,
  //         },
  //         detail: {
  //           valueAnimation: true,
  //           formatter: "{value} °C",
  //           color: "auto",
  //           color: "#000",
  //           fontFamily: "Times New Roman",
  //           fontStyle: "italic",
  //           fontSize: "40px",
  //         },
  //         data: [
  //           {
  //             value: Number(props.engineTemp),
  //             title: {
  //               offsetCenter: ["0%", "40%"],
  //             },
  //             detail: {
  //               offsetCenter: ["0%", "100%"],
  //             },
  //             name: "°C",
  //           },
  //         ],
  //       },
  //     ],
  //   };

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
            value: Number(props.batVoltVol),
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

  const engPressOptions = {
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
        max: 1000,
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
            value: Number(props.engineOilPressureVal),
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
  const fuelLevelOptions = {
    tooltip: {
      formatter: "{a} <br/> {c} {b}",
    },
    series: [
      {
        name: "Fuel Level",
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
            value: Number(props.fuelLevelVal),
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
  const lubePressOptions = {
    // tooltip: {
    //     formatter: '{a} <br/>{b} : {c}'
    // },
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
          // formatter: '{value} bar',
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            // value: Number(props.lubePress),
            value: Number(0),
            title: {
              offsetCenter: ["0%", "40%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            // name: 'Bar'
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
                {/* <Grid item xs={12} md={12} lg={2}>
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
                </Grid> */}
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
                  <ReactECharts option={engPressOptions} />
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
                    Engine Press.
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
                    sx={{ fontFamily: "Times New Roman", color: "#000" }}
                  >
                    Spare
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

export default XZ320DGaugeCard;
