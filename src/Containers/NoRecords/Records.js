import { Box, Typography } from "@mui/material";
import Lottie from "lottie-react";
import React from "react";
// import animationData from "src/Images/imgesloading.mhtml";
import NoDataImage from "../../../src/Images/Norecords.png";

const Records = () => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="100%"
      textAlign="center"
      p={3}
    >
      <img
        src={NoDataImage}
        alt="No data"
        style={{ width: "30%", marginBottom: "16px" }}
      />
      {/* <Lottie
        animationData={animationData}
        loop={true} // Set to false if you don't want it to loop
        style={{ width: "200px", marginBottom: "16px" }} // Adjust the width as needed
      /> */}
      <Typography variant="h6" color="textSecondary">
        No results found
      </Typography>
      <Typography variant="body2" color="textSecondary">
        We couldn't find what you searched for. Try searching again.
      </Typography>
    </Box>
  );
};

export default Records;
