import React, { useEffect, useState } from "react";
// import Oem_Navbar from "../../Components/NavBars";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import DateRangeIcon from "@mui/icons-material/DateRange";
import Box from "@mui/material/Box";
import BugReportIcon from "@mui/icons-material/BugReport";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Icon } from "@iconify/react";
// import IotTable from "./IotTable";
// import ActionsTable from "./ActionsTable";
// import SummaryPage from "./SummaryPage";
import { FormControl, Grid, MenuItem, Select, Switch } from "@mui/material";
import TodayTable from "./TodayTable";
import ActionsTable2 from "./ActionTable2";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import Oem_Navbar from "../../../Components/NavBars/Oem_Navbar";
import { setDefaultData } from "../../../App/Features/setDefaultAsset";
import Customer_NavBar from "../../../Components/NavBars/Customer_NavBar";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function CustFollowMainPage() {
  const [prod_code, setProd_code] = useState("");
  const [value, setValue] = React.useState(
    sessionStorage.getItem("wheretab") == null
      ? 0
      : Math.abs(sessionStorage.getItem("wheretab"))
  );
  const [isChecked, setIsChecked] = useState(true);
  const [statusCountExpiry, setStatusCountExpiry] = useState("");
  const [statusCountActive, setStatusCountActive] = useState("");

  const who = useSelector((state) => state.defaultAsset.who);
  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const userName = useSelector((state) => state.defaultCustomer.userName);
  const dispatch = useDispatch();

  const location = useLocation();
  const item = location.state?.item; // Safely access item

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChangemenuItem = (event) => {
    setProd_code(event.target.value);
    sessionStorage.setItem("iot_prod_code", event.target.value);
  };

  useEffect(() => {
    sessionStorage.setItem(
      "iot_prod_code",
      sessionStorage.getItem("iot_prod_code") == null
        ? productCode
        : sessionStorage.getItem("iot_prod_code")
    );
  }, []);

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

  const productDropDownList =
    JSON.parse(localStorage.getItem("combinedListData")) || [];

  // const switchset = (active, expiry) => {
  //   setStatusCountExpiry(active);
  //   setStatusCountActive(expiry);
  // };

  const handleChangeSwitch = (event) => {
    setIsChecked(event.target.checked); // Updates the state
    console.log("Switch state:", event.target.checked); // Logs the new state
  };

  return (
    <div>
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
      <Box sx={{ width: "100%" }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider", display: "flex" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="basic tabs example"
          >
            <Tab
              icon={<DateRangeIcon />}
              label="Today"
              {...a11yProps(0)}
              sx={{
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
              }}
              iconPosition="start"
            />

            <Tab
              // icon={<Icon icon="tdesign:time" width="1.2em" height="1.2em" />}
              label="Customer Delayed"
              {...a11yProps(1)}
              sx={{
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
              }}
              iconPosition="start"
            />
            <Tab
              // icon={<Icon icon="mdi:like" width="1.2em" height="1.2em" />}
              label="Not Interested"
              {...a11yProps(2)}
              sx={{
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
              }}
              iconPosition="start"
            />
            <Tab
              // icon={<Icon icon="mdi:like" width="1.2em" height="1.2em" />}
              label="Interested"
              {...a11yProps(3)}
              sx={{
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
              }}
              iconPosition="start"
            />
            {/* <Tab
              // icon={
              //   <Icon
              //     icon="ri:chat-history-fill"
              //     width="1.2em"
              //     height="1.2em"
              //   />
              // }
              label="History"
              {...a11yProps(4)}
              sx={{
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
              }}
              iconPosition="start"
            /> */}
          </Tabs>

          <Grid sx={{ mt: 2, ml: "auto", paddingRight: 3 }}>
            <Grid sx={{ ml: "auto", paddingRight: 3, display: "flex" }}>
              {" "}
              {/* Use ml: 'auto' to push content to the right */}
              {/* {value == 0 ? (
                <Grid sx={{ display: "flex", alignItems: "center" }}>
                  <Grid
                    sx={{
                      fontSize: "1.3rem",
                      fontFamily: "Times New Roman",
                      width: 150,
                    }}
                  >
                    {isChecked
                      ? "Running" + " - " + statusCountActive
                      : "Expired" + " - " + statusCountExpiry}
                  </Grid>
                  <Grid>
                    <Switch checked={isChecked} onChange={handleChangeSwitch} />
                  </Grid>
                </Grid>
              ) : (
                ""
              )} */}
              <FormControl variant="standard" fullWidth>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={
                    sessionStorage.getItem("iot_prod_code") == null
                      ? prod_code
                      : sessionStorage.getItem("iot_prod_code")
                  }
                  label="Select Product"
                  sx={{
                    fontSize: "1.3rem",
                    fontFamily: "Times New Roman",
                    width: 200,
                  }}
                  onChange={handleChangemenuItem}
                >
                  {productDropDownList
                    .filter((product) => product.product !== "Add Product") // Filter out the "Add Product" option
                    .map((product) => (
                      <MenuItem
                        key={product.prod_code}
                        value={product.prod_code}
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.2rem",
                        }}
                      >
                        {product.product}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>

        <CustomTabPanel value={value} index={0}>
          <TodayTable
            action_type={0}
            prod_code={prod_code}
            // switchset={switchset}
            // isChecked={isChecked}
          />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <ActionsTable2 action_type={1} prod_code={prod_code} />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <ActionsTable2 action_type={2} prod_code={prod_code} />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          <ActionsTable2 action_type={3} prod_code={prod_code} />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={4}>
          {/* <ActionsTable2 action_type={4} prod_code={prod_code} /> */}
          <Grid sx={{ fontSize: "1.3rem", fontFamily: "Times New Roman" }}>
            Under Development
          </Grid>
        </CustomTabPanel>
        {/* <CustomTabPanel value={value} index={5}>
          {/* <SummaryPage prod_code={prod_code} /> */}
        {/* </CustomTabPanel>  */}
      </Box>
    </div>
  );
}
