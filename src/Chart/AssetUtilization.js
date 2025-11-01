import EChartsReact from "echarts-for-react";

const UtilisationChart = (props) => {
  const utilisationOption = {
    title: {
      show: false,
      text: "Asset Utilization",
      left: "center",
      top: "top",
      textStyle: {
        fontSize: 20,
      },
    },
    grid: {
      top: 55,
      right: 30,
      bottom: 40,
      left: 70,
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
        color: "#336699",
        data: props.yAxis,
      },
    ],
    tooltip: {
      show: true,
      trigger: "axis",
      backgroundColor: "rgba(50,50,50,1.0)",
      axisPointer: {
        type: "line",
      },
      textStyle: {
        color: "rgb(255,255,255)",
        fontWeight: "bold",
      },
      formatter(params) {
        console.log(params);
        for (let x in params) {
          return (
            "Asset Utilization" +
            "<hr />" +
            "Period" +
            " " +
            ":" +
            " " +
            params[x].name +
            "<br/>" +
            "Run" +
            " " +
            ":" +
            " " +
            params[0].value +
            " " +
            "%" +
            "<br/>" +
            "Idle" +
            " " +
            ":" +
            " " +
            params[1].value +
            " " +
            "%" +
            "<br/>"
          );
        }
      },
    },
  };
  return (
    <EChartsReact
      option={utilisationOption}
      style={{
        height: Number(props.height),
        width: "100%",

        fontSize: "3rem",
      }}
    />
  );
};

export default UtilisationChart;
