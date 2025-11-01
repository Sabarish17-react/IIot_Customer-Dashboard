import EChartsReact from "echarts-for-react";
import { themes } from "../Theme/themes";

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
        name: props.axisName,
        data: props.xAxis,
        nameGap: 5,
        // nameLocation: "middle",
        nameTextStyle: {
          fontFamily: `${themes.font.family}`,
          fontSize: 18,
          color: "#000000",
        },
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
        name: "Count",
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
        name: `${props.desc} - ${props.date}`,
        type: "bar",
        barWidth: "60%",
        data: props.yAxis,
      },
    ],
  };
  return (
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
  );
};

export default Chart;
