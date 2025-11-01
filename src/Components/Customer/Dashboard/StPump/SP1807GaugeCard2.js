import React from "react";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import ReactECharts from "echarts-for-react";
import { getStyle } from "../../../../Utilities/DynamicTheme";
import { useSelector } from "react-redux";

const SP1807GaugeCard2 = (props) => {
  const make = useSelector((state) => state.defaultAsset.make);

  const selectedTheme = getStyle(make);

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
          // formatter: '{value} °C',
          color: "auto",
          color: "#000",
          fontFamily: "Times New Roman",
          fontStyle: "italic",
          fontSize: "40px",
        },
        data: [
          {
            // value: Number(props.engTemp),
            value: Number(0),
            title: {
              offsetCenter: ["0%", "40%"],
            },
            detail: {
              offsetCenter: ["0%", "100%"],
            },
            // name: '°C'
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

  return (
    <Grid
      item
      xs={12}
      md={12}
      lg={12}
      sx={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Grid item xs={12} md={12} lg={12}>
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
          sx={{
            fontFamily: "Times New Roman",
            color: "#000",
            textAlign: "center",
          }}
        >
          Engine RPM
        </Typography>
      </Grid>
      <Grid item xs={12} md={12} lg={12}>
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
          style={{
            fontFamily: "Times New Roman",
            color: "#000",
            textAlign: "center",
          }}
        >
          Hydraulic Press
        </Typography>
      </Grid>
    </Grid>
  );
};

export default SP1807GaugeCard2;
