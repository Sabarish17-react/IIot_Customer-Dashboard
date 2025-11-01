import { MenuItem, Select } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setDefaultData } from "../../../App/Features/setDefaultAsset";

const MachineNameSelection = ({ item }) => {
  const [machineList, setMachineList] = useState("");
  const [machineListDetails, setMachineListDetails] = useState([]);
  const dispatch = useDispatch();
  const swap_cust = useSelector((state) => state.defaultAsset.swap_cust);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const prodCode = useSelector((state) => state.defaultAsset.productCode);
  const assignedCode = useSelector((state) => state.defaultAsset.assignedCode);
  const make = useSelector((state) => state.defaultAsset.make);
  const who = useSelector((state) => state.defaultAsset.who);
  const machModel = useSelector((state) => state.defaultAsset.machModel);

  const url1 =
    "https://customer-api.xcmgindia.com/RestServiceImpl.svc/machine_name_list";
  const getMachineList = () => {
    const params = {
      json_type: "mac list dropdown",
      user_id: userId,
      cust_code: custCode,
      appn: "website",
      prod: assignedCode,
      c_cust_code: item.cust_code,
    };

    axios

      .post(url1, params, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((res) => {
        const JsonData = JSON.parse(res.data).data;
        //console.log(res.data);
        setMachineListDetails(JsonData);
      });
  };

  const changeMachine = (value) => {
    console.log(value);
    setMachineList(value);
  };

  useEffect(() => {
    getMachineList();
  }, []);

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
          swap_cust: item.cust_code,
        })
      );
    }
  }, [item, who, dispatch]);

  return (
    <Select
      displayEmpty
      value={machineList}
      onChange={(e) => changeMachine(e.target.value)}
    >
      <MenuItem disabled value="">
        <em>Select Machine Name</em>
      </MenuItem>
      {machineListDetails &&
        machineListDetails.map((item, key) => (
          <MenuItem key={key} value={item.mac_code}>
            {item.mac_name}
          </MenuItem>
        ))}
    </Select>
  );
};

export default MachineNameSelection;
