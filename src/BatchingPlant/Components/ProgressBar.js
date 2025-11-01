import React from "react";
import { themes } from "../Theme/themes";

const ProgressBar = ({ bgcolor, progress }) => {
  const Parentdiv = {
    height: 2,
    width: "100%",
    backgroundColor: `${themes.main.color1}`,
    borderRadius: 40,
    display: "flex",
    alignItems: "center",
  };

  const Childdiv = {
    height: 10,
    width: `${progress}%`,
    backgroundColor: bgcolor,
    borderRadius: 40,
    textAlign: "right",
  };

  return (
    <div style={Parentdiv}>
      <div style={Childdiv}></div>
    </div>
  );
};

export default ProgressBar;
