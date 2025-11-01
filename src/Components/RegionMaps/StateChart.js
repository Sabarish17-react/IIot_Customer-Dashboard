import React from "react";
import axios from "axios";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import { styled } from "@mui/material/styles";

import andamannicobar from "../../topojsons/states/andamannicobar.json";
import andhrapradesh from "../../topojsons/states/andhrapradesh.json";
import arunachalpradesh from "../../topojsons/states/arunachalpradesh.json";
import assam from "../../topojsons/states/assam.json";
import bihar from "../../topojsons/states/bihar.json";
import chhattisgarh from "../../topojsons/states/chhattisgarh.json";
import delhi from "../../topojsons/states/delhi.json";
import goa from "../../topojsons/states/goa.json";
import gujarat from "../../topojsons/states/gujarat.json";
import haryana from "../../topojsons/states/haryana.json";
import himachalpradesh from "../../topojsons/states/himachalpradesh.json";
import jammukashmir from "../../topojsons/states/jammukashmir.json";
import jharkhand from "../../topojsons/states/jharkhand.json";
import karnataka from "../../topojsons/states/karnataka.json";
import kerala from "../../topojsons/states/kerala.json";
import lakshadweep from "../../topojsons/states/lakshadweep.json";
import madhyapradesh from "../../topojsons/states/madhyapradesh.json";
import maharashtra from "../../topojsons/states/maharashtra.json";
import manipur from "../../topojsons/states/manipur.json";
import meghalaya from "../../topojsons/states/meghalaya.json";
import mizoram from "../../topojsons/states/mizoram.json";
import nagaland from "../../topojsons/states/nagaland.json";
import odisha from "../../topojsons/states/odisha.json";
import punjab from "../../topojsons/states/punjab.json";
import rajasthan from "../../topojsons/states/rajasthan.json";
import sikkim from "../../topojsons/states/sikkim.json";
import tamilnadu from "../../topojsons/states/tamilnadu.json";
import telangana from "../../topojsons/states/telangana.json";
import tripura from "../../topojsons/states/tripura.json";
import uttarakhand from "../../topojsons/states/uttarakhand.json";
import uttarpradesh from "../../topojsons/states/uttarpradesh.json";
import westbengal from "../../topojsons/states/westbengal.json";
import { useSelector } from "react-redux";
import { getStyle } from "../../Utilities/DynamicTheme";
import { useState } from "react";
import Grid from "@mui/material/Grid";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { setDefaultData } from "../../App/Features/setDefaultAsset";

const LightTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.arrow}`]: {
    color: theme.palette.common.black,
  },
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.black,
    color: "#ffffff",
    boxShadow: theme.shadows[1],
    fontSize: 14,
  },
}));

const MarkerTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.arrow}`]: {
    color: theme.palette.common.black,
  },
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.black,
    color: "#ffffff",
    boxShadow: theme.shadows[1],
    fontSize: 14,
  },
}));

const StateChart = ({ setDistrictName, selectedState, markers }) => {
  const [selected, setSelected] = useState(null);
  const make = useSelector((state) => state.defaultAsset.make);
  console.log(JSON.stringify(markers));
  const who = useSelector((state) => state.defaultAsset.who);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  const custCode = useSelector((state) => state.defaultCustomer.custCode);
  const [rows, setRows] = useState([]);
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const selectedTheme = getStyle(make);

  let geoURL;
  let centerMap = [80, 22];
  let scaleMap = 400;
  if (selectedState === "Andaman & Nicobar Island") {
    geoURL = andamannicobar;
    scaleMap = 800;
    centerMap = [93, 10];
  } else if (selectedState === "Andhra Pradesh") {
    geoURL = andhrapradesh;
    scaleMap = 850;
    centerMap = [80, 16.2];
  } else if (selectedState === "Arunachal Pradesh") {
    geoURL = arunachalpradesh;
    scaleMap = 1600;
    centerMap = [94.5, 28];
  } else if (selectedState === "Assam") {
    geoURL = assam;
    scaleMap = 1350;
    centerMap = [92.9, 26];
  } else if (selectedState === "Bihar") {
    geoURL = bihar;
    scaleMap = 1550;
    centerMap = [85.5, 25.8];
  } else if (selectedState === "Chhattisgarh") {
    geoURL = chhattisgarh;
    scaleMap = 900;
    centerMap = [82, 21];
  } else if (selectedState === "NCT of Delhi") {
    geoURL = delhi;
    scaleMap = 11000;
    centerMap = [77.05, 28.64];
  } else if (selectedState === "Goa") {
    geoURL = goa;
    scaleMap = 6000;
    centerMap = [74, 15.25];
  } else if (selectedState === "Gujarat") {
    geoURL = gujarat;
    scaleMap = 1200;
    centerMap = [71.5, 22.5];
  } else if (selectedState === "Haryana") {
    geoURL = haryana;
    scaleMap = 1750;
    centerMap = [76, 29.3];
  } else if (selectedState === "Himachal Pradesh") {
    geoURL = himachalpradesh;
    scaleMap = 1800;
    centerMap = [77.4, 31.8];
  } else if (selectedState === "Jammu & Kashmir") {
    geoURL = jammukashmir;
    scaleMap = 1000;
    centerMap = [76.3, 34.5];
  } else if (selectedState === "Jharkhand") {
    geoURL = jharkhand;
    scaleMap = 1700;
    centerMap = [85.7, 23.6];
  } else if (selectedState === "Karnataka") {
    geoURL = karnataka;
    scaleMap = 900;
    centerMap = [76.5, 14.9];
  } else if (selectedState === "Kerala") {
    geoURL = kerala;
    scaleMap = 1400;
    centerMap = [76, 10.5];
  } else if (selectedState === "Lakshadweep") {
    geoURL = lakshadweep;
    scaleMap = 2300;
    centerMap = [73, 11];
  } else if (selectedState === "Madhya Pradesh") {
    geoURL = madhyapradesh;
    scaleMap = 1000;
    centerMap = [78.5, 23.9];
  } else if (selectedState === "Maharashtra") {
    geoURL = maharashtra;
    scaleMap = 1000;
    centerMap = [76.8, 18.8];
  } else if (selectedState === "Manipur") {
    geoURL = manipur;
    scaleMap = 3200;
    centerMap = [93.8, 24.75];
  } else if (selectedState === "Meghalaya") {
    geoURL = meghalaya;
    scaleMap = 2500;
    centerMap = [91.3, 25.4];
  } else if (selectedState === "Mizoram") {
    geoURL = mizoram;
    scaleMap = 2300;
    centerMap = [92.8, 23.25];
  } else if (selectedState === "Nagaland") {
    geoURL = nagaland;
    scaleMap = 3000;
    centerMap = [94.3, 26.1];
  } else if (selectedState === "Odisha") {
    geoURL = odisha;
    scaleMap = 1200;
    centerMap = [84.4, 20.1];
  } else if (selectedState === "Punjab") {
    geoURL = punjab;
    scaleMap = 1900;
    centerMap = [75.35, 31];
  } else if (selectedState === "Rajasthan") {
    geoURL = rajasthan;
    scaleMap = 820;
    centerMap = [74, 26.6];
  } else if (selectedState === "Sikkim") {
    geoURL = sikkim;
    scaleMap = 5500;
    centerMap = [88.45, 27.6];
  } else if (selectedState === "Tamil Nadu") {
    geoURL = tamilnadu;
    scaleMap = 1160;
    centerMap = [78.25, 10.7];
  } else if (selectedState === "Telangana") {
    geoURL = telangana;
    scaleMap = 1550;
    centerMap = [79.5, 17.8];
  } else if (selectedState === "Tripura") {
    geoURL = tripura;
    scaleMap = 3900;
    centerMap = [91.75, 23.75];
  } else if (selectedState === "Uttarakhand") {
    geoURL = uttarakhand;
    scaleMap = 2000;
    centerMap = [79.3, 30.1];
  } else if (selectedState === "Uttar Pradesh") {
    geoURL = uttarpradesh;
    scaleMap = 900;
    centerMap = [80.8, 27.2];
  } else if (selectedState === "West Bengal") {
    geoURL = westbengal;
    scaleMap = 1050;
    centerMap = [87.7, 24.3];
  }

  const handleNavigateCustomerDetails = (BasicCode, custCodeNav, item) => {
    const requestParam = {
      json_type: "mac list dropdown",
      user_id: userId,
      cust_code: custCode,
      appn: "website",
      prod: BasicCode,
      c_cust_code: custCodeNav,
    };

    console.log(requestParam);

    axios
      .post(
        `https://customer-api.xcmgindia.com/RestServiceImpl.svc/machine_name_list`,
        JSON.stringify(requestParam),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      )
      .then((response) => {
        const parsedData = JSON.parse(response.data);
        if (parsedData.json_sts === "1") {
          let rowsData = parsedData.data.map((item) => ({
            mac_type: item.mac_type,
            mac_ser: item.mac_sl,
            upd_on: item.upd_on,
            live_table: item.live_code,
            mac_code: item.mac_code,
            cust_code: item.cust_code,
            assignedCode: item.prod,
            prodcode: item.assign,
            prod_name: item.prod_name,
            cust_name: parsedData.cust_name || item.cust_name, // Mapping cust_name here
            mac_name: item.mac_name,
          }));

          setRows(rowsData);
          saveDataToLocalStorage(rowsData);
          sessionStorage.setItem("custname", rowsData[0].cust_name);

          const itemToNavigate = rowsData[0]; // Modify this if you have specific logic to select an item

          if (BasicCode === "P002") {
            navigate(`/SLMDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P003") {
            navigate(`/ExcavatorDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P004") {
            navigate(`/BoomPumpDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P005") {
            navigate(`/SmartTrackDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P007") {
            navigate(`/StPumpDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P008") {
            navigate(`/WheelLoaderDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P009") {
            navigate(`/HddDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P012") {
            navigate(`/CrawlerCraneDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P013") {
            navigate(`/PilingRigDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P019") {
            navigate(`/ReachStackerDash`, { state: { item: itemToNavigate } });
          } else if (BasicCode === "P021") {
            navigate(`/BasicTrackDash`, { state: { item: itemToNavigate } });
          }
        } else if (parsedData.json_sts === "2") {
          setRows([]); // Set rows to empty array if data is not available
          saveDataToLocalStorage([]);
        }

        console.log(parsedData.data);
      });
  };
  const saveDataToLocalStorage = (data) => {
    localStorage.setItem("rowsData", JSON.stringify(data));
  };

  return (
    <>
      <ComposableMap
        data-tip=""
        projection="geoMercator"
        width={240}
        height={120}
        projectionConfig={{ scale: scaleMap, center: centerMap }}
      >
        <Geographies geography={geoURL}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <LightTooltip key={geo.rsmKey} title={geo.properties.district}>
                <Geography
                  stroke="#000000"
                  strokeWidth={0.1}
                  geography={geo}
                  onClick={() => {
                    const { district } = geo.properties;
                    setDistrictName(`${district}`);
                    setSelected(`${district}`);
                  }}
                  style={{
                    default: {
                      fill:
                        geo.properties.district === selected
                          ? selectedTheme.main
                          : selectedTheme.extraLight,
                      outline: "none",
                      cursor: "pointer",
                    },
                    hover: {
                      fill:
                        geo.properties.district === selected
                          ? selectedTheme.tableHead
                          : selectedTheme.light,
                      outline: "none",
                      cursor: "pointer",
                    },
                    pressed: {
                      fill: selectedTheme.hover,
                      outline: "none",
                    },
                  }}
                />
              </LightTooltip>
            ))
          }
        </Geographies>

        {markers &&
          markers.map((marker, index) => (
            <MarkerTooltip
              onClick={() => {
                const BasicCode = marker.assignedCode.toUpperCase();

                const ProductCode = marker.prodcode.toUpperCase();
                dispatch(
                  setDefaultData({
                    productCode: BasicCode,
                    assignedCode: ProductCode,
                    make: make,
                    mac_ser: marker.mac_ser,
                    mac_type: marker.mac_type,
                    who: who,
                    swap_cust: marker.cust_code,
                    updatedOn: marker.upd_on,
                  })
                );
                handleNavigateCustomerDetails(
                  BasicCode,
                  marker.cust_code,
                  marker
                );
              }}
              key={index}
              title={
                <React.Fragment>
                  <Grid
                    sx={{
                      width: 255,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderBottom: "1px solid white",
                      marginTop: 2,
                    }}
                  >
                    <Grid>Machine Type</Grid>
                    <Grid>{marker.mac_type}</Grid>
                  </Grid>
                  <Grid
                    sx={{
                      width: 255,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderBottom: "1px solid white",
                      marginTop: 2,
                    }}
                  >
                    <Grid>Serial No</Grid>
                    <Grid>{marker.mac_ser}</Grid>
                  </Grid>
                  <Grid
                    sx={{
                      width: 255,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderBottom: "1px solid white",
                      marginTop: 2,
                    }}
                  >
                    <Grid>Address</Grid>
                    <Grid></Grid>
                  </Grid>
                </React.Fragment>
              }
            >
              <Marker
                style={{ cursor: "pointer" }}
                coordinates={[marker.lng, marker.lat]}
              >
                <circle r={2} strokeWidth={0.2} className="marker-icon" />
                {/* <text
                textAnchor="middle"
                y="3"
                style={{
                  fontFamily: "Times New Roman",
                  fill: "#000000",
                  letterSpacing: 0.1,
                  fontSize: 3,
                  cursor: "default",
                  textTransform: "capitalize",
                }}
              >
                {marker.mach_name}
              </text> */}
              </Marker>
            </MarkerTooltip>
          ))}
      </ComposableMap>
    </>
  );
};

export default StateChart;
