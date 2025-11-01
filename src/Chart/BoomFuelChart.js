import React from "react";
import * as echarts from "echarts";
import EChartsReact from "echarts-for-react";
import { color } from "d3-color";

const BoomFuelChart = (props) => {
  const option = {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
        label: {
          show: true,
        },
      },
    },
    toolbox: {
      show: true,
      feature: {
        mark: { show: true },
        dataView: { show: true, readOnly: false },
        magicType: {
          show: true,
          type: ["line", "bar", "tiled"],
          option: {
            line: {
              smooth: true,
              areaStyle: {},
            },
            bar: {},
            tiled: {},
          },
        },
        restore: { show: true },
        saveAsImage: { show: true },
      },
    },
    calculable: true,
    grid: {
      top: "12%",
      left: "9%",
      right: "1%",
      containLabel: false,
    },
    xAxis: [
      {
        type: "category",
        data: props.xAxis,
        name: props.Xname,
        nameLocation: "middle", // Position xAxis name label below the axis
        nameGap: 40,
        axisLabel: {
          fontSize: 16, // Set the font size of xAxis labels
          fontFamily: "Times New Roman",
          fontWeight: 600,
        },
        nameTextStyle: {
          fontSize: 22, // Set the font size of xAxis labels
          fontFamily: "Times New Roman",
          fontWeight: 900,
          color: "#006852",
        },
      },
    ],
    yAxis: [
      {
        type: "value",
        name: props.Yname,
        nameLocation: "middle",
        nameGap: 60,
        axisLabel: {
          fontSize: 16, // Set the font size of xAxis labels
          fontFamily: "Times New Roman",
          fontWeight: 600,
        },
        nameTextStyle: {
          fontSize: 22, // Set the font size of xAxis labels
          fontFamily: "Times New Roman",
          fontWeight: 900,
          color: "#006852",
        },
      },
    ],
    series: [
      {
        name: props.Yname,
        type: "bar",
        data: props.yAxis,
        barWidth: "40%",
        color: "#006852",
      },
    ],
  };
  return (
    <EChartsReact
      option={option}
      style={{
        width: "100%",
        fontSize: "3rem",
        height: props.mode === "pump mode" ? 330 : 308,
      }}
    />
  );
};

export default BoomFuelChart;
