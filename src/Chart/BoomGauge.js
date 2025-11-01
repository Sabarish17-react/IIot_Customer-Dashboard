import ReactECharts from "echarts-for-react";
import React from "react";

const BoomGauge = (props) => {
  const tempDialValue = {
    color: ["#00b38c", "#80ffe3", "#006852"],

    tooltip: {
      show: true,
      formatter: `{b} {c} ${props.unit}`,
      borderColor: "#e6fff9",
      textStyle: {
        fontSize: 18,
        fontFamily: "Times New Roman",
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
            name: "D : ",
            title: {
              offsetCenter: [`${props.dTitle}%`, "-30%"],
            },
            detail: {
              valueAnimation: true,
              offsetCenter: [`${props.dDet}`, "-35%"],
            },
          },
        ],
        title: {
          fontFamily: "Times New Roman",
          fontSize: 20,
        },
        detail: {
          width: 50,
          height: 14,
          fontSize: 20,
          color: "#404040",
          // borderColor: "inherit",
          // borderRadius: 20,
          // borderWidth: 0.5,
          fontFamily: "Times New Roman",
          formatter: `{a|${props.day}}{b|${props.unit}}`,

          rich: {
            a: {
              fontSize: 21,
              color: "#404040",
              fontFamily: "Times New Roman",
              width: 50,
              height: 14,
              fontWeight: "bold",
            },
            b: {
              fontSize: 14,
              color: "#808080",
              fontWeight: "bold",
            },
          },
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
            color: [[1, "#e6fff9"]],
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
            name: "M : ",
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
          fontFamily: "Times New Roman",
          fontSize: 20,
        },
        detail: {
          formatter: `{a|${props.month}}{b|${props.unit}}`,

          rich: {
            a: {
              fontSize: 21,
              color: "#404040",
              fontFamily: "Times New Roman",
              width: 50,
              height: 14,
              fontWeight: "bold",
            },
            b: {
              fontSize: 14,
              color: "#808080",
              fontWeight: "bold",
            },
          },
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
            color: [[1, "#e6fff9"]],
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
            name: "Y : ",
            title: {
              offsetCenter: [`${props.yTitle}%`, "29%"],
            },
            detail: {
              valueAnimation: true,
              offsetCenter: [`${props.yDet}`, "20.5%"],
            },
          },
        ],
        title: {
          fontFamily: "Times New Roman",
          fontSize: 20,
        },
        detail: {
          width: 50,
          height: 14,
          fontSize: 20,
          color: "#404040",
          // borderColor: "inherit",
          // borderRadius: 20,
          // borderWidth: 0.5,
          fontFamily: "Times New Roman",
          formatter: `{a|${props.year}}{b|${props.unit}}`,

          rich: {
            a: {
              fontSize: 21,
              color: "#404040",
              fontFamily: "Times New Roman",
              width: 50,
              height: 14,
              fontWeight: "bold",
            },
            b: {
              fontSize: 14,
              color: "#808080",
              fontWeight: "bold",
            },
          },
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
            color: [[1, "#e6fff9"]],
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

export default BoomGauge;
