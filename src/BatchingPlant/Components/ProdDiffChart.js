import ReactECharts from "echarts-for-react";
import React from "react";
import { themes } from "../Theme/themes";

const ProdDiffChart = (props) => {
  const labelRight = {
    position: "right",
    color: "#000000",
  };
  const chartOptions = {
    color: [`${themes.chart.color1}`],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
    },
    grid: {
      top: 10,
      bottom: 40,
      left: 35,
      right: 35,
    },
    xAxis: {
      type: "value",
      axisLabel: {
        color: "black",
        fontSize: "1rem",
      },

      splitLine: {
        lineStyle: {
          type: "dashed",
        },
      },
    },
    yAxis: {
      type: "category",
      axisLine: { show: false },
      axisLabel: { show: false },
      axisTick: { show: false },
      splitLine: { show: false },
      data: props.yAxis,
    },
    series: [
      {
        name: "Cost",
        type: "bar",
        stack: "Total",
        label: {
          show: true,
          formatter: "{b}",
          color: "#ffffff",
          fontSize: 17,
        },
        data: props.xAxis,
      },
    ],
  };
  return (
    <React.Fragment>
      <ReactECharts
        option={chartOptions}
        style={{ width: "100%", height: "100%" }}
        opts={{
          renderer: "svg",
        }}
      />
    </React.Fragment>
  );
};

export default ProdDiffChart;
