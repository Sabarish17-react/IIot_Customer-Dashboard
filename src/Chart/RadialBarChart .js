// RadialBarChart.js
import React, { useState, useEffect } from "react";
import Chart from "react-apexcharts";
import { useSelector } from "react-redux";
import { getStyle } from "../Utilities/DynamicTheme";

const RadialBarChart = (props) => {
  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make);
  const [chartState, setChartState] = useState({
    series: [],
    options: {
      chart: {
        type: "radialBar",
        offsetY: -10,
      },
      plotOptions: {
        radialBar: {
          startAngle: -135,
          endAngle: 135,
          hollow: {
            margin: 0,
            size: "55%",
          },
          dataLabels: {
            name: {
              fontSize: "25px",
              color: "black",
              offsetY: 125,
            },
            value: {
              offsetY: 10,
              fontSize: "32px",
              color: "black",
              formatter: function () {
                return props.machineOnHours !== ""
                  ? `${props.machineOnHours}`
                  : "";
              },
            },
          },
        },
      },
      fill: {
        type: "gradient",
        gradient: {
          shade: "dark",
          shadeIntensity: 1,
          inverseColors: false,
          opacityFrom: 10,
          opacityTo: 10,
          stops: [0, 50, 65, 91],
          colorStops: [
            {
              offset: 0,
              color: ` ${selectedTheme.main}`,
            },
            {
              offset: 50,
              color: ` ${selectedTheme.main}`,
            },
            {
              offset: 65,
              color: ` ${selectedTheme.main}`,
            },
            {
              offset: 91,
              color: ` ${selectedTheme.main}`,
            },
          ],
        },
      },
      stroke: {
        dashArray: 4,
      },
      labels: [props.label],
    },
  });

  useEffect(() => {
    // Calculate the percentage only when props.machineOnHours is truthy
    if (props.machineOnHours) {
      const machineOnHours = Number(props.machineOnHours);
      const percentage = (machineOnHours / props.targetHours) * 100;

      setChartState((prev) => ({ ...prev, series: [percentage] }));
    }
  }, [props.machineOnHours, props.targetHours]);

  // ... (rest of the component)

  return (
    <div>
      <Chart
        options={chartState.options}
        series={chartState.series}
        type="radialBar"
        height={props.height}
      />
    </div>
  );
};

export default RadialBarChart;
