import ReactECharts from "echarts-for-react";
import React from "react";
import { themes } from "../Theme/themes";

const Gauges = (props) => {
  const tempDialValue = {
    color: [
      `${themes.chart.color1}`,
      `${themes.chart.color2}`,
      `${themes.chart.color3}`,
    ],

    tooltip: {
      show: true,
      formatter: `{b} {c} ${props.unit}`,
      borderColor: `${themes.chart.axisLine}`,
      textStyle: {
        fontSize: 18,
        fontFamily: `${themes.font.family}`,
        color: "#000005",
      },
    },

    series: [
      {
        type: "gauge",
        startAngle: 90,
        endAngle: -270,
        center: ["50%", "50%"],
        min: 0,
        max: props.dayMax,
        pointer: {
          show: false,
        },
        progress: {
          show: true,
          width: 12,
          overlap: true,
          roundCap: true,
          clip: false,
        },
        axisLine: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        radius: "84%",
        data: [
          {
            value: props.day,
            name: "D :",
            title: {
              offsetCenter: [`${props.dTitle}%`, "-30%"],
            },
            detail: {
              valueAnimation: true,
              offsetCenter: [`${props.dDet}`, "-30%"],
            },
          },
        ],
        title: {
          fontFamily: `${themes.font.family}`,
          fontSize: 20,
        },
        detail: {
          width: 90,
          height: 14,
          fontSize: 20,
          color: "#404040",
          // borderColor: "inherit",
          // borderRadius: 20,
          // borderWidth: 0.5,
          fontFamily: `${themes.font.family}`,
          formatter: `{value} ${props.unit}`,
        },
      },
      {
        type: "gauge",
        startAngle: 90,
        endAngle: -270,
        center: ["50%", "50%"],
        min: 0,
        max: props.dayMax,
        pointer: {
          show: false,
        },
        progress: {
          show: false,
        },

        axisLine: {
          lineStyle: {
            width: 5,
            color: [[1, `${themes.chart.axisLine}`]],
          },
        },
        splitLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        radius: "81%",
        data: [
          {
            value: props.day,
            name: "Day",
          },
        ],
        title: {
          show: false,
        },
        detail: {
          show: false,
        },
      },
      {
        type: "gauge",
        startAngle: 90,
        endAngle: -270,
        center: ["50%", "50%"],
        min: 0,
        max: props.monthMax,
        pointer: {
          show: false,
        },
        progress: {
          show: true,
          width: 12,
          overlap: true,
          roundCap: true,
          clip: false,
        },

        axisLine: {
          show: false,
        },
        splitLine: {
          show: false,
          distance: 0,
          length: 10,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        radius: "74%",
        data: [
          {
            value: props.month,
            name: "M :",
            title: {
              offsetCenter: [`${props.mTitle}%`, "-5%"],
            },
            detail: {
              valueAnimation: true,
              offsetCenter: [`${props.mDet}`, "-5%"],
            },
          },
        ],
        title: {
          fontFamily: `${themes.font.family}`,
          fontSize: 20,
        },
        detail: {
          width: 90,
          height: 14,
          fontSize: 20,
          color: "#404040",
          // borderColor: "inherit",
          // borderRadius: 20,
          // borderWidth: 0.5,
          fontFamily: `${themes.font.family}`,
          formatter: `{value} ${props.unit}`,
        },
      },
      {
        type: "gauge",
        startAngle: 90,
        endAngle: -270,
        center: ["50%", "50%"],
        min: 0,
        max: props.monthMax,
        pointer: {
          show: false,
        },
        progress: {
          show: false,
        },
        axisLine: {
          lineStyle: {
            width: 5,
            color: [[1, `${themes.chart.axisLine}`]],
          },
        },
        splitLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        radius: "71%",
        data: [
          {
            value: props.month,
            name: "Month",
          },
        ],
        title: {
          show: false,
        },
        detail: {
          show: false,
        },
      },
      {
        type: "gauge",
        startAngle: 90,
        endAngle: -270,
        center: ["50%", "50%"],
        min: 0,
        max: props.yearMax,
        pointer: {
          show: false,
        },
        progress: {
          show: true,
          width: 12,
          overlap: true,
          roundCap: true,
          clip: false,
        },
        axisLine: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        radius: "64%",
        data: [
          {
            value: props.year,
            name: "Y :",
            title: {
              offsetCenter: [`${props.yTitle}%`, "29%"],
            },
            detail: {
              valueAnimation: true,
              offsetCenter: [`${props.yDet}`, "29%"],
            },
          },
        ],
        title: {
          fontFamily: `${themes.font.family}`,
          fontSize: 20,
        },
        detail: {
          width: 90,
          height: 14,
          fontSize: 20,
          color: "#404040",
          // borderColor: "inherit",
          // borderRadius: 20,
          // borderWidth: 0.5,
          fontFamily: `${themes.font.family}`,
          formatter: `{value} ${props.unit}`,
        },
      },
      {
        type: "gauge",
        startAngle: 90,
        endAngle: -270,
        center: ["50%", "50%"],
        min: 0,
        max: props.yearMax,
        pointer: {
          show: false,
        },
        progress: {
          show: false,
        },
        axisLine: {
          lineStyle: {
            width: 5,
            color: [[1, `${themes.chart.axisLine}`]],
          },
        },
        splitLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        radius: "61%",
        data: [
          {
            value: props.year,
            name: "Year",
          },
        ],
        title: {
          show: false,
        },
        detail: {
          show: false,
        },
      },
    ],
  };

  return (
    <React.Fragment>
      <ReactECharts
        option={tempDialValue}
        style={{ width: "100%", height: "107%" }}
        opts={{
          renderer: "svg",
        }}
      />
    </React.Fragment>
  );
};

export default Gauges;
