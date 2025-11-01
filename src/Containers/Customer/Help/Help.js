import Grid from "@mui/material/Grid";
import React, { useEffect } from "react";
import Customer_NavBar from "../../../Components/NavBars/Customer_NavBar";
import Oem_Navbar from "../../../Components/NavBars/Oem_Navbar";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { getStyle } from "../../../Utilities/DynamicTheme";
import { setDefaultData } from "../../../App/Features/setDefaultAsset";

const Help = () => {
  const who = useSelector((state) => state.defaultAsset.who);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  useEffect(() => {
    if (item) {
      dispatch(
        setDefaultData({
          productCode: "",
          assignedCode: "",
          make: "",
          updatedOn: "",
          who: who,
        })
      );
    }
  }, [item]);

  return (
    <Grid>
      {(who === "customer" || who === "Customer") && (
        <Customer_NavBar
          notification={true}
          assignedCode={assignedCode}
          item={item}
          whoNav={who}
        />
      )}
      {(who === "Oem" || who === "OEM" || who === "oem") && (
        <Oem_Navbar assignedCode={assignedCode} item={item} whoNav={who} />
      )}
      <Grid sx={{ marginTop: "20rem", ml: "50rem", fontSize: "3rem" }}>
        Under Development
      </Grid>
    </Grid>
  );
};

export default Help;
