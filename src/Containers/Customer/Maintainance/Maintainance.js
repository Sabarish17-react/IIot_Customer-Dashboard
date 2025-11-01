import React from "react";
import { useSelector } from "react-redux";
import Customer_NavBar from "../../../Components/NavBars/Customer_NavBar";
import Oem_Navbar from "../../../Components/NavBars/Oem_Navbar";

const Maintainance = () => {
  const who = useSelector((state) => state.defaultAsset.who);
  return (
    <div>
      {(who === "customer" || who === "Customer") && (
        <Customer_NavBar notification={true} />
      )}
      {(who === "Oem" || who === "OEM" || who === "oem") && <Oem_Navbar />}
      Maintainance
    </div>
  );
};

export default Maintainance;
