import React from "react";
import { useSelector } from "react-redux";
import { themes } from "../Themes/Themes";

export const getStyle = (make, productCode) => {
  let chooseTheme = "";

  if (productCode === "p001") {
    chooseTheme = "Batchingplant";
  } else {
    switch (make) {
      case "Schwing":
        chooseTheme = "Schwing";
        break;
      case "XCMG":
        chooseTheme = "XCMG";
        break;
      case "Others":
        chooseTheme = "Others";
        break;
    }
  }

  return themes[chooseTheme];
};
