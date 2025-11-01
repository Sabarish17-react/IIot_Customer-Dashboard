import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setDefaultData } from "../../App/Features/setDefaultAsset";
import { getStyle } from "../../Utilities/DynamicTheme";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import axios from "axios";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { setDefaultCustomerData } from "../../App/Features/setDefaultCustomer";
import {
  ExcavatorDashTCBody,
  ExcavatorDashTCHeader,
} from "../../Styles/Styles";
import { Typography } from "@mui/material";

const AssetInfoVertical = ({ webliveupdate }) => {
  const productCode = useSelector((state) => state.defaultAsset.productCode);
  const machCode = useSelector((state) => state.defaultAsset.machCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const machModel = useSelector((state) => state.defaultAsset.machModel);
  const machSerial = useSelector((state) => state.defaultAsset.machSerial);
  const machType = useSelector((state) => state.defaultAsset.machType);
  const updatedOn = useSelector((state) => state.defaultAsset.updatedOn);
  const machName = useSelector((state) => state.defaultAsset.machName);
  const equipCode = useSelector((state) => state.defaultAsset.equipCode);
  const who = useSelector((state) => state.defaultAsset.who);
  const swap_cust = useSelector((state) => state.defaultAsset.swap_cust);

  const userId = useSelector((state) => state.defaultCustomer.userId);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const custName = useSelector((state) => state.defaultCustomer.custName);
  const userName = useSelector((state) => state.defaultCustomer.userName);

  const [input, setInput] = useState(false);
  const [machine, setMachine] = useState(machName);
  const [machineList, setMachineList] = useState([]);
  const dispatch = useDispatch();

  const selectedTheme = getStyle(make);

  const changeMachine = (event) => {
    setMachine(event.target.value);
    let x = machineList.find((item) => item.label === event.target.value);
    const fuelType = x.fuelType === "P" ? "P" : "L";

    dispatch(
      setDefaultData({
        productCode: productCode,
        machCode: x.mach_code,
        make: make,
        machModel: machModel,
        machSerial: x.serial,
        machType: x.model,
        updatedOn: x.update,
        machName: x.label,
        equipCode: equipCode,
        who: who,
        swap_cust: swap_cust,
        fuel_type: fuelType,
      })
    );
    // alert(fuelType);

    dispatch(
      setDefaultCustomerData({
        userId: userId,
        custCode: custCode,
        custName: custName,
        userName: userName,
      })
    );
  };

  const toggleInput = () => {
    if (input === false) {
      setInput(true);
    }
  };

  const getMachineList = () => {
    const requestMachineNames = {
      json_type: "mac list dropdown",
      user_id: userId,
      cust_code: custCode,
      appn: "website",
      prod: productCode,
      c_cust_code: swap_cust,
    };
    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/machine_name_list`,
        JSON.stringify(requestMachineNames),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        const responseData = JSON.parse(response.data);
        if (responseData.data && responseData.data.length > 0) {
          let dropData = responseData.data.map((item) => ({
            update: item.upd_on,
            model: item.mac_type,
            serial: item.mac_sl,
            mach_code: item.mac_code,
            label: item.mac_name,
            fuelType: item.fuel_type,
          }));

          setMachine(dropData[0].label);
          setMachineList(dropData);

          // Extract fuel_type from the first item in the list
          const initialFuelType = dropData[0].fuelType === "P" ? "P" : "L";

          dispatch(
            setDefaultData({
              productCode: productCode,
              machCode: machCode,
              make: make,
              machModel: machModel,
              machSerial: machSerial,
              machType: machType,
              updatedOn: updatedOn,
              machName: machName,
              equipCode: equipCode,
              who: who,
              swap_cust: swap_cust,
              fuel_type: initialFuelType, // Set the initial fuel_type here
            })
          );
          // alert(dropData[0].mach_code);
          dispatch(
            setDefaultCustomerData({
              userId: userId,
              custCode: custCode,
              custName: custName,
              userName: userName,
            })
          );
        }
      });
  };

  useEffect(() => {
    getMachineList();
    setInput(true);
    // Set input to true when the component mounts
  }, []);

  return (
    <Grid
      sx={{
        flexGrow: 1,
      }}
    >
      <Grid
        container
        item
        xs={12}
        sx={{
          height: "auto",
          minHeight: "50px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          borderBottom: "1px solid black",
          gap: 2,
        }}
      >
        <Typography sx={{ fontSize: "1.7rem", fontFamily: "Times New Roman" }}>
          {machType}
        </Typography>
        <Typography>
          {input ? (
            <FormControl sx={{ width: "100%" }}>
              <Select
                id="select-machine-name"
                label=""
                value={machine}
                onChange={changeMachine}
                size="small"
                inputProps={{
                  sx: {
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    minHeight: "1em !important",
                    verticalAlign: "middle",
                    textAlign: "center",
                    padding: 0.5,
                  },
                }}
              >
                {machineList &&
                  machineList.map((option) => (
                    <MenuItem
                      key={option.label}
                      value={
                        (option.update,
                        option.model,
                        option.serial,
                        option.mach_code,
                        option.label)
                      }
                    >
                      {option.label}
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
          ) : (
            machName
          )}
        </Typography>
      </Grid>
    </Grid>
  );
};

export default AssetInfoVertical;
