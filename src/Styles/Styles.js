import MuiAppBar from "@mui/material/AppBar";
import { styled } from "@mui/material/styles";
import ListItem from "@mui/material/ListItem";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import MuiTypography from "@mui/material/Typography";
import { Link } from "react-router-dom";
import { themes } from "../Themes/Themes";
import LinearProgress, {
  linearProgressClasses,
} from "@mui/material/LinearProgress";
import { Button } from "@mui/material";

export const drawerWidth = 240;

export const Main = styled("main", {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  flexGrow: 1,
  height: 80,
  padding: theme.spacing(3),
  transition: theme.transitions.create("margin", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  marginLeft: `-${drawerWidth}px`,
  ...(open && {
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
    marginLeft: 0,
  }),
}));

export const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, bgcolor }) => ({
  backgroundColor: bgcolor,
  transition: theme.transitions.create(["margin", "width"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: `${drawerWidth}px`,
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

export const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: "flex-end",
}));

export const CustNavListItem = styled(ListItem)(({ bordcolor }) => ({
  padding: 0,
  borderBottom: `1px solid ${bordcolor}`,
}));

export const LoginLabels = styled(MuiTypography)(() => ({
  fontSize: "1.3rem",
  color: "#006852",
  display: "flex",
  flexDirection: "column",
  margin: "5px 0",
}));

export const SocialMediaIcons = styled(Link)(() => ({
  color: `${themes.Schwing.main}`,
  "&:hover": {
    color: `${themes.Schwing.hover}`,
  },
}));

export const ExcavatorDashTCHeader = styled(TableCell)(({ bordcolor }) => ({
  [`&.${tableCellClasses.body}`]: {
    border: `0px`,
    borderRight: `3px solid ${bordcolor}`,
    padding: "3px 24px 3px 16px",
    fontSize: "1.6rem",
    fontFamily: "Times New Roman",
    maxHeight: 50,
    fontWeight: "bold",
  },
}));

export const ExcavatorDashTCBody = styled(TableCell)(({ bordcolor }) => ({
  [`&.${tableCellClasses.body}`]: {
    border: `0px`,
    borderRight: `3px solid ${bordcolor}`,
    verticalAlign: "middle",
    textAlign: "center",
    fontSize: "1.6rem",
    fontFamily: "Times New Roman",
    maxHeight: 55,
    minHeight: 55,
    padding: "3px 24px 5px 16px",
  },
}));

export const DateSelectBtn = styled(Button)(
  ({ bgcolor, fontcolor, hover }) => ({
    margin: 5,
    backgroundColor: `${bgcolor}`,
    color: `${fontcolor}`,
    width: 250,
    height: 55,
    borderRadius: `5px`,
    cursor: "pointer",
    fontSize: "1.3rem",
    fontFamily: `Times New Roman`,
    textTransform: "capitalize",
    p: 3,
    "&:hover": {
      backgroundColor: `${hover}`,
    },
  })
);

export const AssetCardTC = styled(TableCell)(({ bordcolor }) => ({
  [`&.${tableCellClasses.body}`]: {
    "&:nth-of-type(1)": {
      textAlign: "left",
      fontSize: "1.5rem",
      borderBottom: `1px solid ${bordcolor}`,
      fontFamily: "Times New Roman",
    },
    "&:nth-of-type(2)": {
      textAlign: "right",
      fontSize: "1.5rem",
      borderBottom: `1px solid ${bordcolor}`,
      fontFamily: "Times New Roman",
    },
  },
}));

export const FuelInfoTC = styled(TableCell)(({ bordcolor }) => ({
  [`&.${tableCellClasses.body}`]: {
    "&:nth-of-type(1)": {
      textAlign: "left",
      fontSize: "1.5rem",
      fontFamily: "Times New Roman",
      borderBottom: "none",
    },
    "&:nth-of-type(2)": {
      textAlign: "right",
      fontSize: "1.5rem",
      fontFamily: "Times New Roman",
      borderBottom: "none",
    },
  },
}));

export const OemTableTC = styled(TableCell)(
  ({ bgcolor, bordcolor, color }) => ({
    [`&.${tableCellClasses.head}`]: {
      // textAlign: "left",
      fontSize: "1.4rem",
      fontFamily: "Times New Roman",
      backgroundColor: `${bordcolor}`,
      color: `${color}`,
      padding: "15px",
    },
    [`&.${tableCellClasses.body}`]: {
      // textAlign: "left",
      backgroundColor: `${bgcolor}`,
      fontSize: "1.3rem",
      padding: "14.7px",
      textTransform: "capitalize !important",
      fontFamily: "Times New Roman",
    },
  })
);

export const BorderLinearProgress = styled(LinearProgress)(({ bgcolor }) => ({
  height: 15,
  borderRadius: 10,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: "rgb(240,240,240,0.8)",
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 10,
    backgroundColor: bgcolor,
  },
}));

export const DistrictsTableOem = styled(TableCell)(
  ({ bgcolor, bordcolor, color }) => ({
    [`&.${tableCellClasses.head}`]: {
      // textAlign: "left",
      fontSize: "1.3rem",
      fontFamily: "Times New Roman",
      backgroundColor: `${bordcolor}`,
      color: `${color}`,
      padding: "15px",
    },
    [`&.${tableCellClasses.body}`]: {
      // textAlign: "left",
      backgroundColor: `${bgcolor}`,
      fontSize: "1.2rem",
      padding: "14.7px",
      textTransform: "capitalize !important",
      fontFamily: "Times New Roman",
    },
  })
);

export const DealerTC = styled(TableCell)(({ bgcolor, bordcolor, color }) => ({
  [`&.${tableCellClasses.head}`]: {
    fontSize: "1.2rem",
    fontFamily: "Times New Roman",
    backgroundColor: `${bordcolor}`,
    color: `${color}`,
    padding: "10px",
    textAlign: "center",
  },
  [`&.${tableCellClasses.body}`]: {
    backgroundColor: "inherit",
    fontSize: "1.1rem",
    padding: "10px",
    textTransform: "capitalize !important",
    fontFamily: "Times New Roman",
  },
}));
