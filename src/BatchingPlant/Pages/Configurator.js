import Grid from "@mui/material/Grid";
import React from "react";
import Navbar from "../Shared/NavbarNew";
import { SelectorGrid } from "../Styles/Styles";

const Configurator = () => {
  return (
    <Grid container sx={{ p: 2, marginLeft: 12.5, width: "95%" }}>
      <Navbar />
      <SelectorGrid item xs={12}>
        <Grid item xs={2} sx={{ fontSize: 25 }} className="spaceAround">
          Configurator
        </Grid>
      </SelectorGrid>
    </Grid>
  );
};

export default Configurator;
