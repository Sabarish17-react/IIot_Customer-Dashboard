import Grid from "@mui/material/Grid";
import React from "react";
import Navbar from "../Shared/NavbarNew";
import {
  DataTableCol,
  AlarmsPiePaper,
  DataTableItem,
  DataTableRow,
  SelectorGrid,
} from "../Styles/Styles";
import AlarmsPieChart from "../Components/AlarmsPieChart";
import Divider from "@mui/material/Divider";
import { themes } from "../Theme/themes";
import Footer from "../Components/Footer";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { resetAssignedCode } from "../../App/Features/setDefaultAsset";

const Hours = () => {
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
    <Grid>
      <Grid container sx={{ padding: "1rem 1rem 0 1rem" }}>
        <Navbar item={item} whoNav={who} />
        <SelectorGrid item xs={12}>
          <Grid item xs={12} sx={{ fontSize: 25, gap: 3 }} className="center">
            <Grid item xs={3}>
              <AlarmsPiePaper>
                <Grid sx={{ textAlign: "center", fontSize: "1.5rem" }}>
                  Running Hours - Daily
                </Grid>
                <Divider
                  sx={{
                    backgroundColor: `${themes.bgColor.main}`,
                    width: "100%",
                    marginTop: "10px",
                  }}
                />
                <Grid>
                  <AlarmsPieChart height="370" />
                </Grid>
                <Grid sx={{ marginTop: "1rem" }}>
                  <DataTableCol item xs={12}>
                    <DataTableRow>
                      <DataTableItem className="start">ON Hrs.</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">OFF Hrs.</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">H Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">S Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">L Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">B Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">Idle Hrs.</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                  </DataTableCol>
                </Grid>
              </AlarmsPiePaper>
            </Grid>
            <Grid item xs={3}>
              <AlarmsPiePaper>
                <Grid sx={{ textAlign: "center", fontSize: "1.5rem" }}>
                  Running Hours - Monthly
                </Grid>
                <Divider
                  sx={{
                    backgroundColor: `${themes.bgColor.main}`,
                    width: "100%",
                    marginTop: "10px",
                  }}
                />
                <Grid>
                  <AlarmsPieChart height="370" />
                </Grid>
                <Grid sx={{ marginTop: "1rem" }}>
                  <DataTableCol item xs={12}>
                    <DataTableRow>
                      <DataTableItem className="start">ON Hrs.</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">OFF Hrs.</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">H Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">S Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">L Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">B Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">Idle Hrs.</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                  </DataTableCol>
                </Grid>
              </AlarmsPiePaper>
            </Grid>
            <Grid item xs={3}>
              <AlarmsPiePaper>
                <Grid sx={{ textAlign: "center", fontSize: "1.5rem" }}>
                  Running Hours - Yearly
                </Grid>
                <Divider
                  sx={{
                    backgroundColor: `${themes.bgColor.main}`,
                    width: "100%",
                    marginTop: "10px",
                  }}
                />
                <Grid>
                  <AlarmsPieChart height="370" />
                </Grid>
                <Grid sx={{ marginTop: "1rem" }}>
                  <DataTableCol item xs={12}>
                    <DataTableRow>
                      <DataTableItem className="start">ON Hrs.</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">OFF Hrs.</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">H Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">S Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">L Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">B Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">Idle Hrs.</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                  </DataTableCol>
                </Grid>
              </AlarmsPiePaper>
            </Grid>
            <Grid item xs={3}>
              <AlarmsPiePaper>
                <Grid sx={{ textAlign: "center", fontSize: "1.5rem" }}>
                  Running Hours - Total
                </Grid>
                <Divider
                  sx={{
                    backgroundColor: `${themes.bgColor.main}`,
                    width: "100%",
                    marginTop: "10px",
                  }}
                />
                <Grid>
                  <AlarmsPieChart height="370" />
                </Grid>
                <Grid sx={{ marginTop: "1rem" }}>
                  <DataTableCol item xs={12}>
                    <DataTableRow>
                      <DataTableItem className="start">ON Hrs.</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">OFF Hrs.</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">H Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">S Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">L Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">B Mode</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                    <DataTableRow>
                      <DataTableItem className="start">Idle Hrs.</DataTableItem>
                      <DataTableItem>- Hrs.</DataTableItem>
                    </DataTableRow>
                  </DataTableCol>
                </Grid>
              </AlarmsPiePaper>
            </Grid>
          </Grid>
        </SelectorGrid>
      </Grid>
      <Grid item xs={12} sx={{ marginTop: 19.5 }}>
        <Footer />
      </Grid>
    </Grid>
  );
};

export default Hours;
