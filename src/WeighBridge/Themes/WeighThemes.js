import { createTheme } from "@mui/material/styles";

export const Weighthemes = createTheme({
  main: {
    color1: "#006852", //all chart progress
    color2: "#b3ffee",
    color3: "#ccfff4",
    color4: "rgb(198, 235, 213)", //gauge default full
    color5: "#ffffff", //production page progressbar paper bg
    color6: "#ff4d4d", //KEC red
    color7: "#ff8080", //KEC red hover
  },
  bgColor: {
    main: "#006852",
    light: "#e8f4fc", //graph filled color
    hover: "#1d93e2",
    btnHover: "#1d93e2",
    focus: "#bbdff6",
    black: "rgb(0,0,0,0.8)",
    gray: "#d3d3d3",
    mainLight: "rgb(0, 51, 102,0.9)",
    KEC1: "#1c407c",
    KEC2: "#1a92cf",
    KEC3: "#e21f27",
    KEC4: "#fbde06",
  },
  login: {
    main: "#006852",
    hover: "#e8f4fc",
    focus: "#c6ebd5",
  },
  border: {
    radius: "12px",
  },
  green: {
    color1: "rgb(0, 104, 82,0.8)",
    color2: "#22c3aa",
    color3: "rgb(0, 179, 140,0.5)",
    table1: "#0059b3", //progress bar
    table3: "#c6ebd5",
    table2: "#e8f4fc", // footer
    table4: "rgb(198, 235, 213)",
  },
  chart: {
    color1: "#1776b5",
    color2: "#1d93e2",
    color3: "#4aa9e8",
    color4: "#0073e6",
    axisLine: "#e8f4fc",
  },
  margin: {
    sm: "1em",
    md: "1.5em",
    lg: "2em",
    xl: "3em",
  },
  pdfDataTable: {
    margin: "0px ",
    margin2: "0px",
    marginAdm: "0px ",
    marginAdm2: "0px",
    fontSize: 9,
    fontSizeSm: 7.4,
  },
  link: {
    active: "#0066cc",
  },
  text: {
    dark: "black",
    light: "white",
  },
  font: {
    family: "Times New Roman", // "'Geologica', sans-serif", //"'Roboto','Helvetica','Arial',sans-serif",
  },
  pie: {
    color1: "#1776b5",
    color2: "#1a84cb",
    color3: "#1d93e2",
    color4: "#349ee5",
    color5: "#4aa9e8",
    color6: "#61b3ea",
    color7: "#78beed",
    color8: "#8ec9f0",
    color9: "#a5d4f3",
    color10: "#bbdff6",
    color11: "#d2e9f9",
    color12: "#e8f4fc",
  },
});
