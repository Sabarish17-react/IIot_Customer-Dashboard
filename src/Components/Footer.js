import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Facebook from "@mui/icons-material/Facebook";
import Instagram from "@mui/icons-material/Instagram";
import Twitter from "@mui/icons-material/Twitter";
import Web from "@mui/icons-material/Language";
import YouTube from "@mui/icons-material/YouTube";
import { Button } from "@mui/material";
import { useSelector } from "react-redux";
import { getStyle } from "../Utilities/DynamicTheme"; // Adjust the path if needed

const Footer = () => {
  const make = useSelector((state) => state.defaultAsset.make);
  const selectedTheme = getStyle(make);

  return (
    <Box className="center">
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          padding: 2,
          borderTop: `1px solid ${selectedTheme.main}`,
          backgroundColor: selectedTheme.extraLight,
        }}
      >
        <Grid>
          <Button
            href="https://www.facebook.com/schwingstetterindia"
            target="_blank"
            sx={{
              minWidth: "10px",
              maxWidth: "23px",
              margin: "0 15px",
              height: 50,
              color: "black",
            }}
          >
            <Facebook
              sx={{
                width: 30,
                height: 30,
                "&:hover": { color: selectedTheme.hover },
              }}
            />
          </Button>
          <Button
            href="https://www.instagram.com/schwingstetterindia/"
            target="_blank"
            sx={{
              minWidth: "10px",
              maxWidth: "23px",
              margin: "0 15px",
              height: 30,
              color: "black",
            }}
          >
            <Instagram
              sx={{
                width: 30,
                height: 30,
                "&:hover": { color: selectedTheme.hover },
              }}
            />
          </Button>
          <Button
            href="https://twitter.com/SchwingIndia"
            target="_blank"
            sx={{
              minWidth: "10px",
              maxWidth: "23px",
              margin: "0 15px",
              height: 30,
              color: "black",
            }}
          >
            <Twitter
              sx={{
                width: 30,
                height: 30,
                "&:hover": { color: selectedTheme.hover },
              }}
            />
          </Button>
          <Button
            href="https://www.schwingstetterindia.com/"
            target="_blank"
            sx={{
              minWidth: "10px",
              maxWidth: "23px",
              margin: "0 15px",
              height: 30,
              color: "black",
            }}
          >
            <Web
              sx={{
                width: 30,
                height: 30,
                "&:hover": { color: selectedTheme.hover },
              }}
            />
          </Button>
          <Button
            href="https://www.youtube.com/channel/UC0MRzuWQxflqda6Bvnybsag"
            target="_blank"
            sx={{
              minWidth: "10px",
              maxWidth: "23px",
              margin: "0 15px",
              height: 30,
              color: "black",
            }}
          >
            <YouTube
              sx={{
                width: 30,
                height: 30,
                "&:hover": { color: selectedTheme.hover },
              }}
            />
          </Button>
        </Grid>
        <Grid>
          <Typography
            sx={{
              fontSize: "1.2rem",
              textAlign: "center",
              color: "black",
            }}
          >
            &copy; {new Date().getFullYear()} XCMG India Pvt Ltd. All rights
            reserved.
          </Typography>
        </Grid>
      </Box>
    </Box>
  );
};

export default Footer;
