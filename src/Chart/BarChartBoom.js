import EChartsReact from "echarts-for-react";

const BarChartBoom = (props) => {
  const yAxisData = props.yAxis;
  const xAxisData = props.xAxis;
  //alert(yAxisData);

  const numericData = yAxisData
    .map((value) => parseFloat(value))
    .filter((value) => !isNaN(value));
  const sum = numericData.reduce((acc, value) => acc + value, 0);

  console.log(numericData);
  console.log(sum);

  var numberOfObservations = numericData.length;

  console.log(numberOfObservations);

  const averageValue =
    numberOfObservations === 0 ? 0 : sum / numberOfObservations;
  const roundedValue = Math.round(averageValue);

  console.log(averageValue);
  console.log(roundedValue);

  const chartOption = {
    color: "#006852",
    legend: {
      textStyle: {
        color: "black",
        fontFamily: `Times New Roman`,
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
        fontFamily: `Times New Roman`,
      },
    },
    grid: {
      left: "4%",
      right: "4%",
      bottom: "10%",
      containLabel: true,
    },
    xAxis: [
      {
        type: "category",
        name: props.nameX,
        nameLocation: "middle",
        nameGap: props.Xgap,
        nameTextStyle: {
          fontFamily: `Times New Roman`,
          fontSize: "1.3rem",
          color: "#000000",
        },
        data: props.xAxis,
        axisTick: {
          alignWithLabel: true,
        },
        axisLabel: {
          color: "black",
          fontSize: 20,
          fontFamily: `Times New Roman`,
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
        name: props.nameY,
        nameLocation: "middle",
        nameGap: props.Ygap,
        nameTextStyle: {
          fontFamily: `Times New Roman`,
          fontSize: "1.3rem",
          color: "#000000",
        },
        axisLabel: {
          color: "black",
          fontSize: 20,
          fontFamily: `Times New Roman`,
          padding: 5,
          fontWeight: "normal",
        },
        splitNumber: 8,
      },
    ],
    series: [
      {
        type: "bar",
        barWidth: "50%",
        color: "#006852",
        data: props.yAxis,
      },

      {
        type: "line",
        data: [roundedValue],
        lineStyle: {
          normal: {
            type: "dashed",
          },
        },
        markLine: {
          data: [{ yAxis: roundedValue, name: "Average" }],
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

export default BarChartBoom;
