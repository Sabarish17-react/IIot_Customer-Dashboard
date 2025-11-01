import React, { useState } from "react";
import Chart from "react-apexcharts";
import { useSelector } from "react-redux";
import { getStyle } from "../Utilities/DynamicTheme";

const RadialBarChart = () => {
  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make);

  const [chartState, setChartState] = useState({
    series: [76, 67], // Static data for two series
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
              formatter: function (val) {
                return `${val}%`;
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
          opacityFrom: 1, // Adjusted to 1 for better visibility
          opacityTo: 1, // Adjusted to 1 for better visibility
          stops: [0, 50, 65, 91],
          colorStops: [
            {
              offset: 0,
              color: selectedTheme.main,
            },
            {
              offset: 50,
              color: selectedTheme.main,
            },
            {
              offset: 65,
              color: selectedTheme.main,
            },
            {
              offset: 91,
              color: selectedTheme.main,
            },
          ],
        },
      },
      stroke: {
        dashArray: 4,
      },
      labels: ["Machine A", "Machine B"], // Labels for two series
      legend: {
        show: true,
        floating: true,
        fontSize: "16px",
        position: "left",
        offsetX: 160,
        offsetY: 150,
        labels: {
          useSeriesColors: true,
        },
        markers: {
          size: 0,
        },
        formatter: function (seriesName, opts) {
          return (
            seriesName + ":  " + opts.w.globals.series[opts.seriesIndex] + "%"
          );
        },
        itemMargin: {
          horizontal: 3,
        },
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            legend: {
              show: false,
            },
          },
        },
      ],
    },
  });

  return (
    <div id="chart">
      <Chart
        options={chartState.options}
        series={chartState.series}
        type="radialBar"
        height={390}
      />
    </div>
  );
};

export default RadialBarChart;
