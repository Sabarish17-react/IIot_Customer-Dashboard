import Grid from "@mui/material/Grid";
import React, { useEffect } from "react";
import Navbar from "../Shared/NavbarNew";
import { SelectorGrid } from "../Styles/Styles";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../App/Features/setDefaultAsset";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

const Help = () => {
  const who = useSelector((state) => state.defaultAsset.who);
  const make = useSelector((state) => state.defaultAsset.make);

  const location = useLocation();
  const dispatch = useDispatch();

  const { item } = location.state || {};
  console.log(JSON.stringify(item));

  useEffect(() => {
    if (item && who === "customer") {
      dispatch(
        setDefaultData({
          productCode: item.assign.toUpperCase(),
          assignedCode: item.prod_code.toUpperCase(),
          make: item.mac_make,
          updatedOn: item.upd_on,
          who: who,
        })
      );
    } else if (item && who === "OEM") {
      dispatch(
        setDefaultData({
          productCode: item.prodcode.toUpperCase(),
          assignedCode: item.assignedCode,
          make: item.mac_make,
          updatedOn: item.upd_on,
          who: who,
        })
      );
    }
  }, [item, who, dispatch]);

  useEffect(() => {
    if (item && who === "OEM") {
      dispatch(
        setDefaultData({
          productCode: item.prodcode.toUpperCase(),
          assignedCode: item.assignedCode,
          make: make,
          updatedOn: item.upd_on,
          who: who,
        })
      );
    }
  }, [item, who, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(resetAssignedCode());
    };
  }, [dispatch]);

  return (
    <Grid container sx={{ p: 2, marginLeft: 12.5, width: "95%" }}>
      <Navbar item={item} whoNav={who} />
      <SelectorGrid item xs={12}>
        <Grid item xs={2} sx={{ fontSize: 25 }} className="spaceAround">
          Help
        </Grid>
      </SelectorGrid>
    </Grid>
  );
};

export default Help;
