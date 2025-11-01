import EChartsReact from "echarts-for-react";

import { Weighthemes } from "../Themes/WeighThemes";

const Weighbridgechart = (props) => {
  const inwardSeriesName =
    props.seriesName === "Netvalue" ? "Inward(t)" : "Inward(Nos.)";
  const outwardSeriesName =
    props.seriesName === "Netvalue" ? "Outward(t)" : "Outward(Nos.)";

  const yaxisSeriesName =
    props.seriesName === "Netvalue" ? "Nt.Wt (Tonne)" : "Nos";

  const chartOption = {
    color: `${Weighthemes.main.color1}`,
    legend: {
      textStyle: {
        color: "black",
        fontFamily: `${Weighthemes.font.family}`,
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
      trigger: "item", // Change trigger to "item" to trigger on each bar
      textStyle: {
        fontSize: 18,
        fontFamily: `${Weighthemes.font.family}`,
      },
      formatter: (params) => {
        const { seriesName, value } = params;
        return `${seriesName}: ${value}`;
      },

      textStyle: {
        fontSize: 18,
        fontFamily: `${Weighthemes.font.family}`,
      },
    },
    grid: {
      left: "5%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: [
      {
        type: "category",
        data: props.xAxis,
        name: "Month",
        nameGap: 28,
        nameLocation: "middle",
        nameTextStyle: {
          fontFamily: `${Weighthemes.font.family}`,
          fontSize: "1.1rem",
          color: "#000000",
        },
        axisTick: {
          alignWithLabel: true,
        },
        axisLabel: {
          color: "black",
          fontSize: 20,
          fontFamily: `${Weighthemes.font.family}`,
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
        name: yaxisSeriesName,
        nameLocation: "middle",
        nameGap: props.gap,
        nameTextStyle: {
          fontFamily: `${Weighthemes.font.family}`,
          fontSize: "1.3rem",
          color: "#000000",
        },
        axisLabel: {
          color: "black",
          fontSize: 18,
          fontFamily: `${Weighthemes.font.family}`,
          padding: 5,
          fontWeight: "normal",
          // formatter: function (value) {
          //   return props.seriesName === "Netvalue"
          //     ? (value / 1000).toFixed(0) + "k"
          //     : value;
          // },
        },
        splitNumber: 8,
      },
    ],

    series: [
      {
        name: inwardSeriesName,
        type: "bar",

        barWidth: "40%", // Specify the bar width

        itemStyle: {
          // Specify the color for this series
          color: `${Weighthemes.main.color1}`,
        },
        emphasis: {
          focus: "series",
        },
        data: props.inward,
        showBackground: true,
        backgroundStyle: {
          color: "rgba(0,0,0,0.03)",
        },
      },
      {
        name: outwardSeriesName,
        type: "bar",
        barWidth: "40%",
        itemStyle: {
          color: "#004e7d",
        },
        emphasis: {
          focus: "series",
        },
        data: props.outward,
        showBackground: true,
        backgroundStyle: {
          color: "rgba(0,0,0,0.03)",
        },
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

export default Weighbridgechart;
