import EChartsReact from "echarts-for-react";
import { themes } from "../Theme/themes";
import { CircularProgress } from "@mui/material";
import React from "react";

const Chart = (props) => {
  const chartOption = {
    color: `${themes.main.color1}`,
    legend: {
      textStyle: {
        color: "black",
        fontFamily: `${themes.font.family}`,
        fontSize: "1.5rem",
      },
    },
    toolbox: {
      itemSize: 20,
      right: 0,
      feature: {
        magicType: {
          show: true,
          type: ["line", "bar"],
          option: {
            line: {
              smooth: true,
              areaStyle: {},
            },
            bar: {},
          },
        },
        saveAsImage: { show: true },
      },
    },

    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross",
        label: {
          backgroundColor: "#6a7985",
        },
      },
      textStyle: {
        fontSize: 18,
        fontFamily: `${themes.font.family}`,
      },
    },
    grid: {
      left: "4%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: [
      {
        type: "category",
        data: props.xAxis,
        axisTick: {
          alignWithLabel: true,
        },
        axisLabel: {
          color: "black",
          fontSize: 20,
          fontFamily: `${themes.font.family}`,
          fontWeight: "normal",
          interval: props.interval,
          rotate: props.rotate,
        },
        splitNumber: 2,
      },
    ],
    yAxis: [
      {
        type: "value",
        name: "Cu.m.",
        nameLocation: "middle",
        nameGap: props.gap,
        nameTextStyle: {
          fontFamily: `${themes.font.family}`,
          fontSize: "1.3rem",
          color: "#000000",
        },
        axisLabel: {
          color: "black",
          fontSize: 20,
          fontFamily: `${themes.font.family}`,
          padding: 5,
          fontWeight: "normal",
        },
        splitNumber: 8,
      },
    ],
    series: [
      {
        name: props.recipe
          ? `Concrete Production - ${props.recipe} - ${props.yr}`
          : `Concrete Production - ${props.yr}`,
        type: "bar",
        barWidth: "60%",
        data: props.yAxis,
      },
    ],
  };
  return (
    <React.Fragment>
      <EChartsReact
        option={chartOption}
        style={{
          height: Number(props.height),
          width: "100%",
          // props.width,
          // maxWidth: props.maxWidth,
          fontSize: "3rem",
        }}
      />
    </React.Fragment>
  );
};

export default Chart;
