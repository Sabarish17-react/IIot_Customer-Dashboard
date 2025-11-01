import MuiAppBar from "@mui/material/AppBar";
import TextField from "@mui/material/TextField";
import MuiGrid from "@mui/material/Grid";
import MuiPaper from "@mui/material/Paper";
import MuiTypography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import MuiTableRow from "@mui/material/TableRow";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Switch from "@mui/material/Switch";
import LinearProgress, {
  linearProgressClasses,
} from "@mui/material/LinearProgress";
import { Weighthemes } from "../Themes/WeighThemes";

export const drawerWidth = 240;

export const WeighMain = styled("main", {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  flexGrow: 1,
  padding: theme.spacing(0),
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

export const WeighDrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: "flex-end",
}));

export const WeighAppbar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  backgroundColor: `${Weighthemes.bgColor.main}`,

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

export const SelectorGrid = styled(MuiGrid)(() => ({
  height: "100%",
  marginLeft: 15,
  marginBottom: "1em",
  display: "flex",
  justifyContent: "flex-start",
  alignItems: "flex-start",
}));

export const GraphGrid = styled(MuiGrid)(() => ({
  marginTop: "1rem",
  height: 550,
  marginLeft: 15,
}));

export const DataTableGrid = styled(MuiGrid)(() => ({
  marginTop: "1em",
  height: 360,
  marginBottom: "1em",
  marginLeft: 15,
}));

export const SelectorPaper = styled(MuiPaper)(() => ({
  height: 100,
  borderRadius: `${Weighthemes.border.radius}`,
  width: "100%",
}));

export const GetDataBtn = styled(Button)(() => ({
  minWidth: 150,
  textTransform: "capitalize",
  backgroundColor: `${Weighthemes.bgColor.main}`,
  fontSize: 18,

  color: `${Weighthemes.text.light}`,
  "&:hover": {
    backgroundColor: `${Weighthemes.bgColor.btnHover}`,
  },
}));

export const DataTableCol = styled(MuiGrid)(() => ({
  height: "fit-content",
}));

export const DataTableRow = styled(MuiGrid)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  height: "fit-content",
  padding: 0.6,
  borderBottom: `2px solid ${Weighthemes.bgColor.main}`,
  "&:last-of-type": {
    borderBottom: "none",
  },
}));

export const DataTableItem = styled(Grid)(() => ({
  height: 30,
  fontSize: 18,
  fontWeight: "normal",
  padding: "0 10px",
  "&:nth-of-type(2)": {
    justifyContent: "center",
  },
}));

export const DataTablePaper = styled(MuiPaper)(() => ({
  padding: 12,
  height: 312,
  borderRadius: `${Weighthemes.border.radius}`,
}));

export const GraphPaper = styled(MuiPaper)(() => ({
  padding: 12,
  height: "100%",
  borderRadius: `${Weighthemes.border.radius}`,
}));

export const GraphPaper2 = styled(MuiPaper)(() => ({
  padding: 12,
  height: "fit-content",
  flexGrow: 1,
  borderRadius: `${Weighthemes.border.radius}`,
}));

export const TablePaper = styled(MuiPaper)(() => ({
  padding: 12,
  height: 500,
  flexGrow: 1,
  borderRadius: `${Weighthemes.border.radius}`,
}));

export const TooltipMenu = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    width: 250,
    height: 55,
    backgroundColor: `${Weighthemes.green.color1}`,
    color: "rgba(0, 0, 0, 0.87)",
    boxShadow: theme.shadows[1],
    fontSize: 20,
    "&.MuiTooltip-tooltip": {
      "&.MuiTooltip-tooltipPlacementRight": {
        marginLeft: "-90px",
      },
    },
  },
}));

export const MenuItemPaper = styled(MuiPaper)(() => ({
  position: "absolute",
  zIndex: 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  boxShadow:
    "0px 2px 4px -1px rgba(0,0,0,0.0), 0px 4px 5px 0px rgba(0,0,0,0.14), 0px 1px 10px 0px rgba(0,0,0,0.12)",
  width: 250,
  height: 50,
  borderRadius: `${Weighthemes.border.radius}`,
  marginRight: 0,
  paddingRight: 0,
}));

export const TooltipChart = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    fontSize: 12,
    fontWeight: "bold",
    zIndex: 1501,
    backgroundColor: "transparent",
    color: `${Weighthemes.bgColor.hover}`,
    "&.MuiTooltip-tooltip": {
      "&.MuiTooltip-tooltipPlacementBottom": {
        marginTop: "-420px",
      },
    },
  },
}));

export const ConcProdPaper = styled(MuiPaper)(() => ({
  width: "100%",
  height: "fit-content",
  fontSize: 19,
  fontWeight: "bold",
  borderRadius: `${Weighthemes.border.radius}`,
}));

export const ReportSelectorTablePaper = styled(MuiPaper)(() => ({
  maxWidth: "100%",
  borderRadius: `5px`,
  paddingLeft: 10,
  paddingRight: 10,
}));

export const LoginContainer = styled(Grid)(() => ({
  maxWidth: "35em",
  minHeight: "40em",
  position: "absolute",
  left: "50%",
  top: "45%",
  transform: "translate(-50%, -50%)",
  border: `3px solid #f4f4f4`,
  borderRadius: "1rem",

  "& .MuiFormControlLabel-root": {
    minWidth: "5em",
  },
  "& .MuiTypography-body1": {
    fontSize: "1.3rem",
  },
  "& .MuiInputBase-input": {
    minWidth: "23em",
    height: "2rem",
    fontSize: "1.2rem",
    "&::placeholder": {
      fontSize: "1.15rem",
    },
    "&:focus": {
      backgroundColor: `${Weighthemes.bgColor.light}`,
      borderTopLeftRadius: "5px",
      borderTopRightRadius: "5px",
    },
  },
}));

export const LoginPaper = styled(MuiPaper)(() => ({
  minWidth: "100%",
  minHeight: "100%",
  borderRadius: "1rem",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-around",
  alignItems: "center",
}));

export const LoginLabel = styled(MuiTypography)(() => ({
  fontWeight: "bold",
  fontStyle: "italic",
  textAlign: "center",
  marginBottom: "10px",
  color: `${Weighthemes.bgColor.main}`,
  padding: "0",
  margin: "0",
}));

export const LoginLabels = styled(MuiTypography)(() => ({
  fontSize: "1.5rem",
  color: `${Weighthemes.bgColor.main}`,
  display: "flex",
  flexDirection: "column",
  margin: "5px 0",
}));

export const SignInBtn = styled(Button)(() => ({
  minWidth: "20rem",
  maxHeight: "4rem",
  fontSize: "1.3rem",
  marginTop: 10,
  backgroundColor: `${Weighthemes.bgColor.main}`,
  color: "white",
  "&:hover": {
    backgroundColor: `${Weighthemes.bgColor.hover}`,
  },
}));

export const SignUpBtn = styled(MuiTypography)(() => ({
  fontSize: "1.2rem",
  color: `${Weighthemes.bgColor.main}`,
  display: "flex",
  margin: "5px 0",
}));

export const LastRow = styled(MuiTableRow)(({ theme }) => ({
  borderBottom: "1px solid rgba(224, 224, 224, 1)",
}));

export const Row = styled(MuiTableRow)(({ theme }) => ({
  borderBottom: 0,
}));

export const Cells = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "rgba(224, 224, 224, 1)",

    padding: "10px 2px",
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
    padding: "10px 2px",
    borderBottom: 0,
  },
}));

export const AlarmsPiePaper = styled(MuiPaper)(() => ({
  padding: "10px",
  height: "fit-content",
  borderRadius: `${Weighthemes.border.radius}`,
}));

export const MonthTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.body}`]: {
    borderBottom: `1px solid ${Weighthemes.bgColor.main}`,
    fontFamily: `${Weighthemes.font.family}`,
    fontSize: "1.2rem",
    padding: "14px",
  },
}));

export const ProdMainGrid = styled(MuiGrid)(() => ({
  height: "fit-content",
  marginBottom: "1em",
  display: "flex",
  justifyContent: "center",
}));

export const ProductionPaper1 = styled(MuiPaper)(() => ({
  borderRadius: `${Weighthemes.border.radius}`,
  width: "100%",
}));
export const ProductionPaper2 = styled(MuiPaper)(() => ({
  borderRadius: `${Weighthemes.border.radius}`,
  width: "100%",
}));

export const StyledToggleButtonGroup = styled(ToggleButtonGroup)(
  ({ theme }) => ({
    "& .MuiToggleButtonGroup-grouped": {
      margin: theme.spacing(0.5),
      border: 0,
      "&.Mui-disabled": {
        border: 0,
      },
      "&:not(:first-of-type)": {
        borderRadius: theme.shape.borderRadius,
      },
      "&:first-of-type": {
        borderRadius: theme.shape.borderRadius,
      },
    },
  })
);

export const DateSelectBtn = styled(Button)(() => ({
  margin: 5,
  color: "white",
  backgroundColor: `${Weighthemes.bgColor.main}`,
  width: 250,
  height: 55,
  borderRadius: `${Weighthemes.border.radius}`,
  cursor: "pointer",
  fontSize: "1.3rem",
  fontFamily: `${Weighthemes.font.family}`,
  textTransform: "capitalize",
  p: 3,
  "&:hover": {
    backgroundColor: `${Weighthemes.bgColor.btnHover}`,
  },
}));

export const KECMaterialCellHead = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: `${Weighthemes.main.color1}`,
    borderRadius: `5px`,
    color: "white",
    textAlign: "center",
    border: "1px solid white",
    padding: "10px",
    fontSize: "1.3rem",
    fontFamily: `${Weighthemes.font.family}`,
  },
}));

export const KECMaterialCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: `${Weighthemes.main.color1}`,
    borderRadius: `5px`,
    color: "white",
    textAlign: "center",
    border: "none",
    padding: "10px",
    fontSize: "1.2rem",
    fontFamily: `${Weighthemes.font.family}`,
  },
  [`&.${tableCellClasses.body}`]: {
    borderBottom: `1px solid white`,
    borderRight: `1px solid white`,
    width: "50%",
    height: 55,
    padding: "2px",
    fontSize: "1.3rem",
    fontFamily: `${Weighthemes.font.family}`,
    "&:nth-of-type(1)": {
      backgroundColor: `${Weighthemes.bgColor.focus}`,
    },
    "&:nth-of-type(2)": {
      backgroundColor: `${Weighthemes.bgColor.light}`,
    },
  },
}));

export const KECRecipeDetCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.body}`]: {
    borderBottom: `1px solid white`,
    borderRight: `1px solid white`,
    padding: 1,
    height: 65,
    fontSize: "1.3rem",
    fontFamily: `${Weighthemes.font.family}`,
    "&:nth-of-type(odd)": {
      backgroundColor: `${Weighthemes.bgColor.focus}`,
      width: 150,
      borderRadius: `4px`,
    },
    "&:nth-of-type(even)": {
      backgroundColor: `${Weighthemes.bgColor.light}`,
    },
  },
}));

export const KECMatText = styled(TextField)(() => ({
  margin: 0,
  padding: 0,
}));

export const KECReqRecCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    height: 60,
    width: "20%",
    backgroundColor: `${Weighthemes.bgColor.light}`,
    borderRadius: "5px",
    textAlign: "center",
    border: "1px solid white",
    padding: "10px",
    fontSize: "1.3rem",
    fontFamily: `${Weighthemes.font.family}`,
  },
  [`&.${tableCellClasses.body}`]: {
    borderBottom: `1px solid white`,
    borderRight: `1px solid white`,
    padding: 1,
    height: 60,
    fontSize: "1.3rem",
    fontFamily: `${Weighthemes.font.family}`,
    "&:nth-of-type(odd)": {
      backgroundColor: `${Weighthemes.bgColor.focus}`,
      width: 90,
      borderRadius: `4px`,
    },
    "&:nth-of-type(even)": {
      backgroundColor: `${Weighthemes.bgColor.light}`,
      width: 150,
    },
  },
}));

export const KECPendingTCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: `${Weighthemes.main.color1}`,
    borderRadius: "5px",
    color: "white",
    textAlign: "center",
    border: "1px solid white",
    padding: "15px",
    fontSize: "1.3rem",
    fontFamily: `${Weighthemes.font.family}`,
  },
  [`&.${tableCellClasses.body}`]: {
    borderBottom: `1px solid ${Weighthemes.main.color1}`,
    borderRight: `1px solid white`,
    padding: "10px",
    fontSize: "1.3rem",
    fontFamily: `${Weighthemes.font.family}`,
  },
}));

export const KECRemTCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: `${Weighthemes.bgColor.focus}`,
    width: 90,
    borderRadius: `4px`,
    textAlign: "center",
    border: "1px solid white",
    padding: "15px",
    fontSize: "1.3rem",
    fontFamily: `${Weighthemes.font.family}`,
  },
  [`&.${tableCellClasses.body}`]: {
    borderBottom: `1px solid white`,
    borderRight: `1px solid white`,
    padding: 1,
    height: 60,
    verticalAlign: "initial",
    fontSize: "1.2rem",
    borderRadius: `4px`,
    fontFamily: `${Weighthemes.font.family}`,
    backgroundColor: `${Weighthemes.bgColor.light}`,
    width: 150,
  },
}));

export const EditSwitch = styled(Switch)(({ theme }) => ({
  width: 62,
  height: 34,
  padding: 7,
  "& .MuiSwitch-switchBase": {
    margin: 0,
    padding: 0,
    transform: "translateX(6px)",
    "&.Mui-checked": {
      color: "#fff",
      transform: "translateX(22px)",
      "& .MuiSwitch-thumb:before": {
        backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
          "#fff"
        )}" d="M4.2 2.5l-.7 1.8-1.8.7 1.8.7.7 1.8.6-1.8L6.7 5l-1.9-.7-.6-1.8zm15 8.3a6.7 6.7 0 11-6.6-6.6 5.8 5.8 0 006.6 6.6z"/></svg>')`,
      },
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: theme.palette.mode === "dark" ? "#8796A5" : "#aab4be",
      },
    },
  },
  "& .MuiSwitch-thumb": {
    backgroundColor: theme.palette.mode === "dark" ? "#003892" : "#001e3c",
    width: 32,
    height: 32,
    "&:before": {
      content: "''",
      position: "absolute",
      width: "100%",
      height: "100%",
      left: 0,
      top: 0,
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
        "#fff"
      )}" d="M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z"/></svg>')`,
    },
  },
  "& .MuiSwitch-track": {
    opacity: 1,
    backgroundColor: theme.palette.mode === "dark" ? "#8796A5" : "#aab4be",
    borderRadius: 20 / 2,
  },
}));

export const AlarmsTCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: `${Weighthemes.main.color1}`,
    borderRadius: "5px",
    color: "white",
    textAlign: "center",
    border: "1px solid white",
    padding: "15px",
    fontSize: "1.3rem",
    fontFamily: `${Weighthemes.font.family}`,
  },
  [`&.${tableCellClasses.body}`]: {
    borderBottom: `1px solid ${Weighthemes.main.color1}`,
    borderRight: `1px solid white`,
    padding: "10px",
    fontSize: "1.3rem",
    fontFamily: `${Weighthemes.font.family}`,
    "&:nth-of-type(1)": {
      width: "8%",
    },
    "&:nth-of-type(2)": {
      width: "40%",
    },
    "&:nth-of-type(3)": {
      width: "15%",
    },
    "&:nth-of-type(4)": {
      width: "15%",
    },
  },
}));

export const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 12,
  borderRadius: 6,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor:
      theme.palette.grey[theme.palette.mode === "light" ? 200 : 800],
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 6,
    backgroundColor: theme.palette.mode === "light" ? "#1a90ff" : "#308fe8",
  },
}));
