import React from "react";
import EChartsReact from "echarts-for-react";
import { color } from "d3-color";

const BoomEngineRpm = (props) => {
  // Define your chart options
  const options = {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
        label: {
          show: true,
        },
      },
    },
    grid: {
      top: "12%",
      left: "9%",
      right: "1%",
      containLabel: false,
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: props.xAxis, // Use extracted 'a' values for x-axis
      name: props.Xname,
      nameLocation: "middle",
      nameGap: 30,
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
    yAxis: {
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
    series: [
      {
        name: props.Yname,
        data: props.yAxis,

        type: "line",
        areaStyle: {},
        color: "#006852",
      },
    ],
  };

  return (
    <EChartsReact
      option={options}
      style={{
        height: props.height ? `${props.height}px` : "230px", // Set a default height if props.height is not provided
        width: "100%",
        fontSize: "1rem", // Adjust fontSize as needed
      }}
    />
  );
};

export default BoomEngineRpm;
