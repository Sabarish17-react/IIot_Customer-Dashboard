import React from "react";
import EChartsReact from "echarts-for-react";
import { themes } from "../Theme/themes";

const AlarmsPieChart = (props) => {
  return (
    <EChartsReact
      option={{
        color: [
          `${themes.pie.color2}`,
          `${themes.pie.color6}`,
          `${themes.pie.color9}`,
        ],
        textStyle: {
          fontSize: 16,
        },
        tooltip: {
          trigger: "item",
        },
        legend: {
          top: "87%",
          left: "center",
        },
        toolbox: {
          itemSize: 20,
          left: 0,
          top: 0,
          feature: {
            saveAsImage: { show: true },
          },
        },
        series: [
          {
            name: "Alarms",
            type: "pie",
            max: props.max,
            radius: ["45%", "70%"],
            top: -50,
            avoidLabelOverlap: true,
            itemStyle: {
              borderRadius: 10,
              borderColor: "#fff",
              borderWidth: 2,
            },

            label: {
              show: false,
              position: "center",
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 18,
                fontWeight: "bold",
                fontFamily: `${themes.font.family}`,
              },
            },
            labelLine: {
              show: false,
            },
            data: props.data,
          },
        ],
      }}
      style={{
        height: "100%",
        width: "100%",
        // props.width,
        // maxWidth: props.maxWidth,
        fontSize: "3rem",
      }}
    />
  );
};

export default AlarmsPieChart;
