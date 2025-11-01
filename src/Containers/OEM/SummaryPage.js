import {
  FormControl,
  Grid,
  MenuItem,
  Paper,
  Select,
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { Stack, LinearProgress } from "@mui/material";
import { styled } from "@mui/material/styles";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import SummaryTable from "./SummaryTable";
import axios from "axios";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

const BorderLinearProgress = styled(LinearProgress)(({ theme, value }) => ({
  height: 17,
  borderRadius: 5,
  backgroundColor:
    theme.palette.grey[theme.palette.mode === "light" ? 200 : 700],
  "& .MuiLinearProgress-bar": {
    borderRadius: 5,
    backgroundColor:
      value < 50
        ? "#ff6666"
        : theme.palette.mode === "light"
        ? "#6a9c89"
        : "#308fe8",
  },
}));

export default function SummaryPage() {
  const [firstShow, setFirstShow] = useState("table");

  // total Machine
  const [total, setTotal] = useState("");
  const [total_expired, setTotal_expired] = useState("");
  const [total_active, setTotal_active] = useState("");
  const [expired_live_machine, setExpired_live_machine] = useState("");
  const [expired_non_live_machine, setExpired_non_live_machine] = useState("");
  const [active_live_machine, setActive_live_machine] = useState("");
  const [active_non_live_machine, setActive_non_live_machine] = useState("");
  const [expired_live_details, setExpired_live_details] = useState([]);
  const [expired_non_live_detail, setExpired_non_live_detail] = useState([]);
  const [active_live_detail, setActive_live_detail] = useState([]);
  const [active_non_live_detail, setActive_non_live_detail] = useState([]);
  const [total_live_details, setTotal_live_details] = useState([]);
  const [total_non_live_details, setTotal_non_live_details] = useState([]);
  const [total_active_detail, setTotal_active_detail] = useState([]);
  const [total_expired_detail, setTotal_expired_detail] = useState([]);
  const [total_Live, setTotal_Live] = useState("");
  const [total_Non_Live, setTotal_Non_Live] = useState("");
  const [main, setMain] = useState("total");
  const [subactive, setSubActive] = useState("");
  const [active, setActive] = useState("");

  // Basic Track

  const [total2, setTotal2] = useState("");
  const [total_expired2, setTotal_expired2] = useState("");
  const [total_active2, setTotal_active2] = useState("");
  const [expired_live_machine2, setExpired_live_machine2] = useState("");
  const [expired_non_live_machine2, setExpired_non_live_machine2] =
    useState("");
  const [active_live_machine2, setActive_live_machine2] = useState("");
  const [active_non_live_machine2, setActive_non_live_machine2] = useState("");
  const [expired_live_details2, setExpired_live_details2] = useState([]);
  const [expired_non_live_detail2, setExpired_non_live_detail2] = useState([]);
  const [active_live_detail2, setActive_live_detail2] = useState([]);
  const [active_non_live_detail2, setActive_non_live_detail2] = useState([]);
  const [total_live_details2, setTotal_live_details2] = useState([]);
  const [total_non_live_details2, setTotal_non_live_details2] = useState([]);
  const [total_active_detail2, setTotal_active_detail2] = useState([]);
  const [total_expired_detail2, setTotal_expired_detail2] = useState([]);
  const [total_Live2, setTotal_Live2] = useState("");
  const [total_Non_Live2, setTotal_Non_Live2] = useState("");
  const [main2, setMain2] = useState("total");
  const [subactive2, setSubActive2] = useState("");
  const [active2, setActive2] = useState("");

  // Medium Track

  const [total3, setTotal3] = useState("");
  const [total_expired3, setTotal_expired3] = useState("");
  const [total_active3, setTotal_active3] = useState("");
  const [expired_live_machine3, setExpired_live_machine3] = useState("");
  const [expired_non_live_machine3, setExpired_non_live_machine3] =
    useState("");
  const [active_live_machine3, setActive_live_machine3] = useState("");
  const [active_non_live_machine3, setActive_non_live_machine3] = useState("");
  const [expired_live_details3, setExpired_live_details3] = useState([]);
  const [expired_non_live_detail3, setExpired_non_live_detail3] = useState([]);
  const [active_live_detail3, setActive_live_detail3] = useState([]);
  const [active_non_live_detail3, setActive_non_live_detail3] = useState([]);
  const [total_live_details3, setTotal_live_details3] = useState([]);
  const [total_non_live_details3, setTotal_non_live_details3] = useState([]);
  const [total_active_detail3, setTotal_active_detail3] = useState([]);
  const [total_expired_detail3, setTotal_expired_detail3] = useState([]);
  const [total_Live3, setTotal_Live3] = useState("");
  const [total_Non_Live3, setTotal_Non_Live3] = useState("");
  const [main3, setMain3] = useState("total");
  const [subactive3, setSubActive3] = useState("");
  const [active3, setActive3] = useState("");

  // Premium Track

  const [total4, setTotal4] = useState("");
  const [total_expired4, setTotal_expired4] = useState("");
  const [total_active4, setTotal_active4] = useState("");
  const [expired_live_machine4, setExpired_live_machine4] = useState("");
  const [expired_non_live_machine4, setExpired_non_live_machine4] =
    useState("");
  const [active_live_machine4, setActive_live_machine4] = useState("");
  const [active_non_live_machine4, setActive_non_live_machine4] = useState("");
  const [expired_live_details4, setExpired_live_details4] = useState([]);
  const [expired_non_live_detail4, setExpired_non_live_detail4] = useState([]);
  const [active_live_detail4, setActive_live_detail4] = useState([]);
  const [active_non_live_detail4, setActive_non_live_detail4] = useState([]);
  const [total_live_details4, setTotal_live_details4] = useState([]);
  const [total_non_live_details4, setTotal_non_live_details4] = useState([]);
  const [total_active_detail4, setTotal_active_detail4] = useState([]);
  const [total_expired_detail4, setTotal_expired_detail4] = useState([]);
  const [total_Live4, setTotal_Live4] = useState("");
  const [total_Non_Live4, setTotal_Non_Live4] = useState("");
  const [main4, setMain4] = useState("total");
  const [subactive4, setSubActive4] = useState("");
  const [active4, setActive4] = useState("");

  const [verify1, setVerify1] = useState("tot");
  const [verify2, setVerify2] = useState("bas");
  const [verify3, setVerify3] = useState("");
  const [prod_code, setProd_code] = useState("");
  const [passTable, setPassTable] = useState("total");
  const [loading, setLoading] = useState(false);

  const progressValue = 30;

  const getData = (code) => {
    setLoading(true);
    const payload = {
      json_type: "get_summary",
      prod_code: code,
    };

    axios
      .post(
        "https://customer-api.xcmgindia.com/RestServiceImpl.svc/Machine_expiry",
        JSON.stringify(payload)
      )
      .then((res) => {
        if (
          JSON.parse(res.data).json_sts == "1" &&
          JSON.parse(res.data).data[0].tm != "0"
        ) {
          const data = JSON.parse(res.data).data;

          // Total Machine
          const tot = JSON.parse(res.data).data[0].tm; // total machine
          const expiredlivemachine = JSON.parse(res.data).data[0].elm; //expired_live_machine
          const expirednonlivemachine = JSON.parse(res.data).data[0].enlm; // expired_non_live_machine
          const activelivemachine = JSON.parse(res.data).data[0].alm; // active_live_machine
          const activenonlivemachine = JSON.parse(res.data).data[0].anlm; // active_non_live_machine
          const totalexpired = JSON.parse(res.data).data[0].te; // total_expired
          const totalactive = JSON.parse(res.data).data[0].ta; // total_active
          const expiredlivedetails = JSON.parse(res.data).data[0].eld; // expired_live_details
          const expirednonlivedetail = JSON.parse(res.data).data[0].enld; //expired_non_live_detail
          const activelivedetail = JSON.parse(res.data).data[0].ald; // active_live_detail
          const activenonlivedetail = JSON.parse(res.data).data[0].anld; // active_non_live_detail
          const totalactivedetail = JSON.parse(res.data).data[0].tad; // total_active_detail
          const totalexpireddetail = JSON.parse(res.data).data[0].ted; // total_expired_detail
          const totallive = JSON.parse(res.data).data[0].tl; // total_live
          const totalnonlive = JSON.parse(res.data).data[0].tnl; // total_non_live
          const totallivedetails = JSON.parse(res.data).data[0].tld; // total_live_details
          const totalnonlivedetails = JSON.parse(res.data).data[0].tnld; // total_non_live_details

          // Basic Track
          const tot2 = JSON.parse(res.data).data[1].tm; // total_machine
          const expiredlivemachine2 = JSON.parse(res.data).data[1].elm; // expired_live_machine
          const expirednonlivemachine2 = JSON.parse(res.data).data[1].enlm; // expired_non_live_machine
          const activelivemachine2 = JSON.parse(res.data).data[1].alm; // active_live_machine
          const activenonlivemachine2 = JSON.parse(res.data).data[1].anlm; // active_non_live_machine
          const totalexpired2 = JSON.parse(res.data).data[1].te; // total_expired
          const totalactive2 = JSON.parse(res.data).data[1].ta; // total_active
          const expiredlivedetails2 = JSON.parse(res.data).data[1].eld; // expired_live_details
          const expirednonlivedetail2 = JSON.parse(res.data).data[1].enld; // expired_non_live_detail
          const activelivedetail2 = JSON.parse(res.data).data[1].ald; // active_live_detail
          const activenonlivedetail2 = JSON.parse(res.data).data[1].anld; // active_non_live_detail
          const totalactivedetail2 = JSON.parse(res.data).data[1].tad; // total_active_detail
          const totalexpireddetail2 = JSON.parse(res.data).data[1].ted; // total_expired_detail
          const totallive2 = JSON.parse(res.data).data[1].tl; // total_live
          const totalnonlive2 = JSON.parse(res.data).data[1].tnl; // total_non_live
          const totallivedetails2 = JSON.parse(res.data).data[1].tld; // total_live_details
          const totalnonlivedetails2 = JSON.parse(res.data).data[1].tnld; // total_non_live_details

          // Medium Track

          const tot3 = JSON.parse(res.data).data[2].tm; // total_machine
          const expiredlivemachine3 = JSON.parse(res.data).data[2].elm; // expired_live_machine
          const expirednonlivemachine3 = JSON.parse(res.data).data[2].enlm; // expired_non_live_machine
          const activelivemachine3 = JSON.parse(res.data).data[2].alm; // active_live_machine
          const activenonlivemachine3 = JSON.parse(res.data).data[2].anlm; // active_non_live_machine
          const totalexpired3 = JSON.parse(res.data).data[2].te; // total_expired
          const totalactive3 = JSON.parse(res.data).data[2].ta; // total_active
          const expiredlivedetails3 = JSON.parse(res.data).data[2].eld; // expired_live_details
          const expirednonlivedetail3 = JSON.parse(res.data).data[2].enld; // expired_non_live_detail
          const activelivedetail3 = JSON.parse(res.data).data[2].ald; // active_live_detail
          const activenonlivedetail3 = JSON.parse(res.data).data[2].anld; // active_non_live_detail
          const totalactivedetail3 = JSON.parse(res.data).data[2].tad; // total_active_detail
          const totalexpireddetail3 = JSON.parse(res.data).data[2].ted; // total_expired_detail
          const totallive3 = JSON.parse(res.data).data[2].tl; // total_live
          const totalnonlive3 = JSON.parse(res.data).data[2].tnl; // total_non_live
          const totallivedetails3 = JSON.parse(res.data).data[2].tld; // total_live_details
          const totalnonlivedetails3 = JSON.parse(res.data).data[2].tnld; // total_non_live_details

          // Primium
          const tot4 = JSON.parse(res.data).data[3].tm; // total_machine
          const expiredlivemachine4 = JSON.parse(res.data).data[3].elm; // expired_live_machine
          const expirednonlivemachine4 = JSON.parse(res.data).data[3].enlm; // expired_non_live_machine
          const activelivemachine4 = JSON.parse(res.data).data[3].alm; // active_live_machine
          const activenonlivemachine4 = JSON.parse(res.data).data[3].anlm; // active_non_live_machine
          const totalexpired4 = JSON.parse(res.data).data[3].te; // total_expired
          const totalactive4 = JSON.parse(res.data).data[3].ta; // total_active
          const expiredlivedetails4 = JSON.parse(res.data).data[3].eld; // expired_live_details
          const expirednonlivedetail4 = JSON.parse(res.data).data[3].enld; // expired_non_live_detail
          const activelivedetail4 = JSON.parse(res.data).data[3].ald; // active_live_detail
          const activenonlivedetail4 = JSON.parse(res.data).data[3].anld; // active_non_live_detail
          const totalactivedetail4 = JSON.parse(res.data).data[3].tad; // total_active_detail
          const totalexpireddetail4 = JSON.parse(res.data).data[3].ted; // total_expired_detail
          const totallive4 = JSON.parse(res.data).data[3].tl; // total_live
          const totalnonlive4 = JSON.parse(res.data).data[3].tnl; // total_non_live
          const totallivedetails4 = JSON.parse(res.data).data[3].tld; // total_live_details
          const totalnonlivedetails4 = JSON.parse(res.data).data[3].tnld; // total_non_live_details

          setTotal_Live(totallive);
          setTotal_Non_Live(totalnonlive);
          setTotal(tot);
          setExpired_live_machine(expiredlivemachine);
          setExpired_non_live_machine(expirednonlivemachine);
          setActive_live_machine(activelivemachine);
          setActive_non_live_machine(activenonlivemachine);
          setTotal_expired(totalexpired);
          setTotal_active(totalactive);
          setExpired_live_details(expiredlivedetails);
          setExpired_non_live_detail(expirednonlivedetail);
          setActive_live_detail(activelivedetail);
          setActive_non_live_detail(activenonlivedetail);
          setTotal_active_detail(totalactivedetail);
          setTotal_expired_detail(totalexpireddetail);
          setTotal_live_details(totallivedetails);
          setTotal_non_live_details(totalnonlivedetails);

          setTotal_Live2(totallive2);
          setTotal_Non_Live2(totalnonlive2);
          setTotal2(tot2);
          setExpired_live_machine2(expiredlivemachine2);
          setExpired_non_live_machine2(expirednonlivemachine2);

          setActive_live_machine2(activelivemachine2);
          setActive_non_live_machine2(activenonlivemachine2);
          setTotal_expired2(totalexpired2);
          setTotal_active2(totalactive2);
          setExpired_live_details2(expiredlivedetails2);
          setExpired_non_live_detail2(expirednonlivedetail2);
          setActive_live_detail2(activelivedetail2);
          setActive_non_live_detail2(activenonlivedetail2);
          setTotal_active_detail2(totalactivedetail2);
          setTotal_expired_detail2(totalexpireddetail2);
          setTotal_live_details2(totallivedetails2);
          setTotal_non_live_details2(totalnonlivedetails2);

          setTotal_Live3(totallive3);
          // alert(totallive3);
          setTotal_Non_Live3(totalnonlive3);
          setTotal3(tot3);
          setExpired_live_machine3(expiredlivemachine3);
          setExpired_non_live_machine3(expirednonlivemachine3);
          setActive_live_machine3(activelivemachine3);
          setActive_non_live_machine3(activenonlivemachine3);
          setTotal_expired3(totalexpired3);
          setTotal_active3(totalactive3);
          setExpired_live_details3(expiredlivedetails3);
          setExpired_non_live_detail3(expirednonlivedetail3);
          setActive_live_detail3(activelivedetail3);
          setActive_non_live_detail3(activenonlivedetail3);
          setTotal_active_detail3(totalactivedetail3);
          setTotal_expired_detail3(totalexpireddetail3);
          setTotal_live_details3(totallivedetails3);
          setTotal_non_live_details3(totalnonlivedetails3);

          setTotal_Live4(totallive4);
          setTotal_Non_Live4(totalnonlive4);
          setTotal4(tot4);
          setExpired_live_machine4(expiredlivemachine4);
          setExpired_non_live_machine4(expirednonlivemachine4);
          setActive_live_machine4(activelivemachine4);
          setActive_non_live_machine4(activenonlivemachine4);
          setTotal_expired4(totalexpired4);
          setTotal_active4(totalactive4);
          setExpired_live_details4(expiredlivedetails4);
          setExpired_non_live_detail4(expirednonlivedetail4);
          setActive_live_detail4(activelivedetail4);
          setActive_non_live_detail4(activenonlivedetail4);
          setTotal_active_detail4(totalactivedetail4);
          setTotal_expired_detail4(totalexpireddetail4);
          setTotal_live_details4(totallivedetails4);
          setTotal_non_live_details4(totalnonlivedetails4);

          console.log(res.data);
          setLoading(false);
        } else {
          // alert(JSON.parse(res.data).error_msg);
          setTotal_Live(null);
          setTotal_Non_Live(null);
          setTotal(null);
          setExpired_live_machine(null);
          setExpired_non_live_machine(null);
          setActive_live_machine(null);
          setActive_non_live_machine(null);
          setTotal_expired(null);
          setTotal_active(null);
          setExpired_live_details([]);
          setExpired_non_live_detail([]);
          setActive_live_detail([]);
          setActive_non_live_detail([]);
          setTotal_active_detail([]);
          setTotal_expired_detail([]);
          setTotal_live_details([]);
          setTotal_non_live_details([]);

          setTotal_Live2(null);
          setTotal_Non_Live2(null);
          setTotal2(null);
          setExpired_live_machine2(null);
          setExpired_non_live_machine2(null);
          setActive_live_machine2(null);
          setActive_non_live_machine2(null);
          setTotal_expired2(null);
          setTotal_active2(null);
          setExpired_live_details2([]);
          setExpired_non_live_detail2([]);
          setActive_live_detail2([]);
          setActive_non_live_detail2([]);
          setTotal_active_detail2([]);
          setTotal_expired_detail2([]);
          setTotal_live_details2([]);
          setTotal_non_live_details2([]);

          setTotal_Live3(null);
          setTotal_Non_Live3(null);
          setTotal3(null);
          setExpired_live_machine3(null);
          setExpired_non_live_machine3(null);
          setActive_live_machine3(null);
          setActive_non_live_machine3(null);
          setTotal_expired3(null);
          setTotal_active3(null);
          setExpired_live_details3([]);
          setExpired_non_live_detail3([]);
          setActive_live_detail3([]);
          setActive_non_live_detail3([]);
          setTotal_active_detail3([]);
          setTotal_expired_detail3([]);
          setTotal_live_details3([]);
          setTotal_non_live_details3([]);

          setTotal_Live4(null);
          setTotal_Non_Live4(null);
          setTotal4(null);
          setExpired_live_machine4(null);
          setExpired_non_live_machine4(null);
          setActive_live_machine4(null);
          setActive_non_live_machine4(null);
          setTotal_expired4(null);
          setTotal_active4(null);
          setExpired_live_details4([]);
          setExpired_non_live_detail4([]);
          setActive_live_detail4([]);
          setActive_non_live_detail4([]);
          setTotal_active_detail4([]);
          setTotal_expired_detail4([]);
          setTotal_live_details4([]);
          setTotal_non_live_details4([]);
          setLoading(false);
        }
      })
      .catch((error) => {
        alert(error);
      });
  };

  useEffect(() => {
    getData(sessionStorage.getItem("iot_prod_code"));
  }, [sessionStorage.getItem("iot_prod_code")]);

  const allcall = (com) => {
    setPassTable(com);
    if (com == "total") {
      setSubActive2("");
      setActive2("");
      setSubActive3("");
      setActive3("");
      setSubActive3("");
      setActive3("");
    } else if (com == "total2") {
      setSubActive("");
      setActive("");
      setSubActive3("");
      setActive3("");
      setSubActive4("");
      setActive4("");
    } else if (com == "total3") {
      setSubActive("");
      setActive("");
      setSubActive2("");
      setActive2("");
      setSubActive4("");
      setActive4("");
    } else if (com == "total4") {
      setSubActive("");
      setActive("");
      setSubActive2("");
      setActive2("");
      setSubActive3("");
      setActive3("");
    }
  };

  return (
    <div>
      <Grid>
        {/* <Grid
          sx={{
            display: "flex",
            justifyContent: "left",
            fontSize: "2rem",
            fontFamily: "Times New Roman",
          }}
        >
          Summary
        </Grid> */}

        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={3.5}>
            <Grid
              container
              sx={{
                height: 720,
                overflow: "auto",
                paddingLeft: 1,
                paddingRight: 1,
              }}
            >
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12}>
                {firstShow == "table" ? (
                  <Paper elevation={6}>
                    <Grid sx={{ paddingLeft: 1, paddingRight: 1 }}>
                      {/* <Grid
                        sx={{
                          display: "flex",
                          justifyContent: "right",
                          cursor: "pointer",
                        }}
                      >
                        <SwapHorizIcon
                          onClick={() => {
                            setFirstShow(
                              firstShow == "table" ? "progress" : "table"
                            );
                          }}
                        />
                      </Grid> */}

                      <TableContainer sx={{ border: "1px solid #d9d9d9" }}>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell
                                id="summaryhead1top"
                                sx={{
                                  background:
                                    main == "total" ? "#527a6b" : "#6a9c89",
                                }}
                                onClick={() => {
                                  setMain("total");
                                  setSubActive("");
                                  allcall("total");
                                  setActive("");
                                }}
                              >
                                Total Machine
                              </TableCell>
                              <TableCell
                                id="summaryhead1top"
                                sx={{
                                  background:
                                    main == "total" ? "#527a6b" : "#6a9c89",
                                  paddingRight: 10,
                                }}
                                align="right"
                                onClick={() => {
                                  setMain("total");
                                  setSubActive("");
                                  allcall("total");
                                  setActive("");
                                }}
                              >
                                {total}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell id="summaryhead1">
                                Basic Track
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{ paddingRight: 10 }}
                              >
                                {total2}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell id="summaryhead1">Medium</TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{ paddingRight: 10 }}
                              >
                                {total3}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell id="summaryhead1">Premium</TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{ paddingRight: 10 }}
                              >
                                {total4}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    subactive == "subactive" ? "#c4dad2" : "",
                                }}
                                onClick={() => {
                                  // setSubActive(
                                  //   subactive == "subactive" ? "" : "subactive"
                                  // );
                                  setSubActive("subactive");
                                  // setMain(
                                  //   subactive == "subactive" ? "total" : ""
                                  // );
                                  setMain("");
                                  setActive("");
                                  allcall("total");
                                }}
                              >
                                Subcription Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                sx={{
                                  backgroundColor:
                                    subactive == "subactive" ? "#c4dad2" : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setSubActive(
                                  //   subactive == "subactive" ? "" : "subactive"
                                  // );
                                  setSubActive("subactive");
                                  // setMain(
                                  //   subactive == "subactive" ? "total" : ""
                                  // );
                                  setMain("");
                                  setActive("");
                                  allcall("total");
                                }}
                                align="right"
                              >
                                {" "}
                                {total_active}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    subactive == "subinactive" ? "#c4dad2" : "",
                                }}
                                onClick={() => {
                                  // setSubActive(
                                  //   subactive == "subinactive"
                                  //     ? ""
                                  //     : "subinactive"
                                  // );
                                  setSubActive("subinactive");
                                  // setMain(
                                  //   subactive == "subinactive" ? "total" : ""
                                  // );
                                  setMain("");
                                  setActive("");
                                  allcall("total");
                                }}
                              >
                                Subcription In-Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{
                                  backgroundColor:
                                    subactive == "subinactive" ? "#c4dad2" : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setSubActive(
                                  //   subactive == "subinactive"
                                  //     ? ""
                                  //     : "subinactive"
                                  // );
                                  setSubActive("subinactive");
                                  // setMain(
                                  //   subactive == "subinactive" ? "total" : ""
                                  // );
                                  setMain("");
                                  setActive("");
                                  allcall("total");
                                }}
                              >
                                {total_expired}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    active == "active" ? "#e6e6e6" : "",
                                }}
                                onClick={() => {
                                  // setActive(active == "active" ? "" : "active");
                                  setActive("active");

                                  allcall("total");
                                  setMain("total");
                                  // setMain("total");
                                }}
                              >
                                Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                sx={{
                                  backgroundColor:
                                    active == "active" ? "#e6e6e6" : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setActive(active == "active" ? "" : "active");
                                  setActive("active");
                                  allcall("total");
                                  setMain("total");
                                }}
                                align="right"
                              >
                                {main == "total2" ||
                                main == "total3" ||
                                main == "total4" ||
                                main2 == "total2"
                                  ? total_Live
                                  : subactive == "subactive"
                                  ? active_live_machine
                                  : subactive == "subinactive"
                                  ? expired_live_machine
                                  : verify1 == "tot"
                                  ? total_Live
                                  : ""}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    active == "inactive" ? "#e6e6e6" : "",
                                }}
                                onClick={() => {
                                  // setActive(
                                  //   active == "inactive" ? "" : "inactive"
                                  // );
                                  setActive("inactive");
                                  allcall("total");
                                  setMain("total");
                                }}
                              >
                                In-Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                sx={{
                                  backgroundColor:
                                    active == "inactive" ? "#e6e6e6" : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setActive(
                                  //   active == "inactive" ? "" : "inactive"
                                  // );
                                  setActive("inactive");
                                  allcall("total");
                                  setMain("total");
                                }}
                                align="right"
                              >
                                {" "}
                                {main == "total2" ||
                                main == "total3" ||
                                main == "total4"
                                  ? total_Non_Live
                                  : subactive == "subactive"
                                  ? active_non_live_machine
                                  : subactive == "subinactive"
                                  ? expired_non_live_machine
                                  : verify1 == "tot"
                                  ? total_Non_Live
                                  : ""}
                              </TableCell>
                            </TableRow>
                          </TableHead>
                        </Table>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell
                                id="summaryhead1top"
                                sx={{
                                  background:
                                    main == "total2" ? "#527a6b" : "#6a9c89",
                                }}
                                onClick={() => {
                                  setMain("total2");
                                  setSubActive2("");
                                  setSubActive("");
                                  setActive("");
                                  setActive2("");
                                  allcall("total2");
                                }}
                              >
                                Basic Track
                              </TableCell>
                              <TableCell
                                id="summaryhead1top"
                                sx={{
                                  background:
                                    main == "total2" ? "#527a6b" : "#6a9c89",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  setMain("total2");
                                  setSubActive2("");
                                  setSubActive("");
                                  setActive("");
                                  allcall("total2");
                                }}
                                align="right"
                              >
                                {total2}
                              </TableCell>
                            </TableRow>

                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    subactive2 == "subactive" ? "#c4dad2" : "",
                                }}
                                onClick={() => {
                                  // setSubActive2(
                                  //   subactive2 == "subactive" ? "" : "subactive"
                                  // );
                                  setSubActive2("subactive");
                                  // setMain(
                                  //   subactive2 == "subactive" ? "total2" : ""
                                  // );
                                  setMain("");
                                  setActive2("");
                                  setSubActive("");
                                  setActive("");
                                  allcall("total2");
                                }}
                              >
                                Subcription Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                sx={{
                                  backgroundColor:
                                    subactive2 == "subactive" ? "#c4dad2" : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setSubActive2(
                                  //   subactive2 == "subactive" ? "" : "subactive"
                                  // );
                                  setSubActive2("subactive");
                                  // setMain(
                                  //   subactive2 == "subactive" ? "total2" : ""
                                  // );
                                  setMain("");
                                  setActive2("");
                                  setSubActive("");
                                  setActive("");
                                  allcall("total2");
                                }}
                                align="right"
                              >
                                {" "}
                                {total_active2}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    subactive2 == "subinactive"
                                      ? "#c4dad2"
                                      : "",
                                }}
                                onClick={() => {
                                  // setSubActive2(
                                  //   subactive2 == "subinactive"
                                  //     ? ""
                                  //     : "subinactive"
                                  // );
                                  setSubActive2("subinactive");
                                  // setMain(
                                  //   subactive == "subinactive" ? "total" : ""
                                  // );
                                  setMain("");
                                  setActive2("");
                                  setSubActive("");
                                }}
                              >
                                Subcription In-Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{
                                  backgroundColor:
                                    subactive2 == "subinactive"
                                      ? "#c4dad2"
                                      : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setSubActive2(
                                  //   subactive2 == "subinactive"
                                  //     ? ""
                                  //     : "subinactive"
                                  // );
                                  setSubActive2("subinactive");
                                  // setMain(
                                  //   subactive == "subinactive" ? "total" : ""
                                  // );
                                  setMain("");

                                  setActive2("");
                                  setSubActive("");
                                }}
                              >
                                {total_expired2}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    active2 == "active" ? "#e6e6e6" : "",
                                }}
                                onClick={() => {
                                  // setActive2(
                                  //   active2 == "active" ? "" : "active"
                                  // );
                                  setActive2("active");
                                  allcall("total2");
                                  setMain("total2");
                                }}
                              >
                                Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{
                                  backgroundColor:
                                    active2 == "active" ? "#e6e6e6" : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setActive2(
                                  //   active2 == "active" ? "" : "active"
                                  // );
                                  // allcall("total2");
                                  setActive2("active");
                                  allcall("total2");
                                  setMain("total2");
                                }}
                              >
                                {main == "total" ||
                                main == "total3" ||
                                main == "total4" ||
                                main2 == "total2"
                                  ? total_Live2
                                  : subactive2 == "subactive"
                                  ? active_live_machine2
                                  : subactive2 == "subinactive"
                                  ? expired_live_machine2
                                  : verify2 == "bas"
                                  ? total_Live2
                                  : ""}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    active2 == "inactive" ? "#e6e6e6" : "",
                                }}
                                onClick={() => {
                                  // setActive2(
                                  //   active2 == "inactive" ? "" : "inactive"
                                  // );
                                  setActive2("inactive");
                                  allcall("total2");
                                  setMain("total2");
                                }}
                              >
                                In-Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{
                                  backgroundColor:
                                    active2 == "inactive" ? "#e6e6e6" : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setActive2(
                                  //   active2 == "inactive" ? "" : "inactive"
                                  // );
                                  // allcall("total2");
                                  setActive2("inactive");
                                  allcall("total2");
                                  setMain("total2");
                                }}
                              >
                                {" "}
                                {main == "total" ||
                                main == "total3" ||
                                main == "total4"
                                  ? total_Non_Live2
                                  : subactive2 == "subactive"
                                  ? active_non_live_machine2
                                  : subactive2 == "subinactive"
                                  ? expired_non_live_machine2
                                  : verify2 == "bas"
                                  ? total_Non_Live2
                                  : ""}
                              </TableCell>
                            </TableRow>
                          </TableHead>
                        </Table>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell
                                id="summaryhead1top"
                                sx={{
                                  background:
                                    main == "total3" ? "#527a6b" : "#6a9c89",
                                }}
                                onClick={() => {
                                  setMain("total3");
                                  setSubActive3("");
                                  allcall("total3");
                                  setActive3("");
                                }}
                              >
                                Medium
                              </TableCell>
                              <TableCell
                                id="summaryhead1top"
                                align="right"
                                sx={{
                                  background:
                                    main == "total3" ? "#527a6b" : "#6a9c89",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  setMain("total3");
                                  setSubActive3("");
                                  allcall("total3");
                                  setActive3("");
                                }}
                              >
                                {total3}
                              </TableCell>
                            </TableRow>

                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    subactive3 == "subactive" ? "#c4dad2" : "",
                                }}
                                onClick={() => {
                                  // setSubActive3(
                                  //   subactive3 == "subactive" ? "" : "subactive"
                                  // );
                                  setSubActive3("subactive");
                                  // setMain(
                                  //   subactive3 == "subactive" ? "total3" : ""
                                  // );
                                  setMain("");
                                  setActive3("");
                                  allcall("total3");
                                }}
                              >
                                Subcription Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{
                                  backgroundColor:
                                    subactive3 == "subactive" ? "#c4dad2" : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setSubActive3(
                                  //   subactive3 == "subactive" ? "" : "subactive"
                                  // );
                                  setSubActive3("subactive");
                                  // setMain(
                                  //   subactive3 == "subactive" ? "total3" : ""
                                  // );
                                  setMain("");
                                  setActive3("");
                                  allcall("total3");
                                }}
                              >
                                {" "}
                                {total_active3}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    subactive3 == "subinactive"
                                      ? "#c4dad2"
                                      : "",
                                }}
                                onClick={() => {
                                  // setSubActive3(
                                  //   subactive3 == "subinactive"
                                  //     ? ""
                                  //     : "subinactive"
                                  // );
                                  setSubActive3("subinactive");
                                  // setMain(
                                  //   subactive3 == "subinactive" ? "total3" : ""
                                  // );
                                  setMain("");
                                  setActive3("");
                                  allcall("total3");
                                }}
                              >
                                Subcription In-Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{
                                  backgroundColor:
                                    subactive3 == "subinactive"
                                      ? "#c4dad2"
                                      : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setSubActive3(
                                  //   subactive3 == "subinactive"
                                  //     ? ""
                                  //     : "subinactive"
                                  // );
                                  setSubActive3("subinactive");
                                  // setMain(
                                  //   subactive3 == "subinactive" ? "total3" : ""
                                  // );
                                  setMain("");
                                  setActive3("");
                                  allcall("total3");
                                }}
                              >
                                {total_expired3}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    active3 == "active" ? "#e6e6e6" : "",
                                }}
                                onClick={() => {
                                  // setActive3(
                                  //   active3 == "active" ? "" : "active"
                                  // );
                                  setActive3("active");
                                  allcall("total3");
                                  setMain("total3");
                                }}
                              >
                                Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{
                                  backgroundColor:
                                    active3 == "active" ? "#e6e6e6" : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setActive3(
                                  //   active3 == "active" ? "" : "active"
                                  // );
                                  setActive3("active");
                                  allcall("total3");
                                  setMain("total3");
                                }}
                              >
                                {main == "total" ||
                                main == "total2" ||
                                main == "total4"
                                  ? total_Live3
                                  : subactive3 == "subactive"
                                  ? active_live_machine3
                                  : subactive3 == "subinactive"
                                  ? expired_live_machine3
                                  : total_Live3}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    active3 == "inactive" ? "#e6e6e6" : "",
                                }}
                                onClick={() => {
                                  // setActive3(
                                  //   active3 == "inactive" ? "" : "inactive"
                                  // );
                                  setActive3("inactive");
                                  allcall("total3");
                                  setMain("total3");
                                }}
                              >
                                In-Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{
                                  backgroundColor:
                                    active3 == "inactive" ? "#e6e6e6" : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setActive3(
                                  //   active3 == "inactive" ? "" : "inactive"
                                  // );
                                  setActive3("inactive");
                                  allcall("total3");
                                  setMain("total3");
                                }}
                              >
                                {" "}
                                {main == "total" ||
                                main == "total2" ||
                                main == "total4"
                                  ? total_Non_Live3
                                  : subactive3 == "subactive"
                                  ? active_non_live_machine3
                                  : subactive3 == "subinactive"
                                  ? expired_non_live_machine3
                                  : total_Non_Live3}
                              </TableCell>
                            </TableRow>
                          </TableHead>
                        </Table>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell
                                id="summaryhead1top"
                                sx={{
                                  background:
                                    main == "total4" ? "#527a6b" : "#6a9c89",
                                }}
                                onClick={() => {
                                  setMain("total4");
                                  setSubActive4("");
                                  allcall("total4");
                                  setActive4("");
                                }}
                              >
                                Premium
                              </TableCell>
                              <TableCell
                                id="summaryhead1top"
                                align="right"
                                sx={{
                                  background:
                                    main == "total4" ? "#527a6b" : "#6a9c89",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  setMain("total4");
                                  setSubActive4("");
                                  allcall("total4");
                                  setActive4("");
                                }}
                              >
                                {total4}
                              </TableCell>
                            </TableRow>

                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    subactive4 == "subactive" ? "#c4dad2" : "",
                                }}
                                onClick={() => {
                                  // setSubActive4(
                                  //   subactive4 == "subactive" ? "" : "subactive"
                                  // );
                                  setSubActive4("subactive");
                                  // setMain(
                                  //   subactive4 == "subactive" ? "total" : ""
                                  // );
                                  setMain("subactive");
                                  setActive4("");
                                  allcall("total4");
                                }}
                              >
                                Subcription Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{
                                  backgroundColor:
                                    subactive4 == "subactive" ? "#c4dad2" : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setSubActive4(
                                  //   subactive4 == "subactive" ? "" : "subactive"
                                  // );
                                  setSubActive4("subactive");
                                  // setMain(
                                  //   subactive4 == "subactive" ? "total" : ""
                                  // );
                                  setMain("subactive");
                                  setActive4("");
                                  allcall("total4");
                                }}
                              >
                                {" "}
                                {total_active4}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    subactive4 == "subinactive"
                                      ? "#c4dad2"
                                      : "",
                                }}
                                onClick={() => {
                                  // setSubActive4(
                                  //   subactive4 == "subinactive"
                                  //     ? ""
                                  //     : "subinactive"
                                  // );
                                  setSubActive4("subinactive");
                                  // setMain(
                                  //   subactive4 == "subinactive" ? "total" : ""
                                  // );
                                  setMain("subinactive");
                                  setActive4("");
                                  allcall("total4");
                                }}
                              >
                                Subcription In-Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{
                                  backgroundColor:
                                    subactive4 == "subinactive"
                                      ? "#c4dad2"
                                      : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setSubActive4(
                                  //   subactive4 == "subinactive"
                                  //     ? ""
                                  //     : "subinactive"
                                  // );
                                  setSubActive4("subinactive");
                                  // setMain(
                                  //   subactive4 == "subinactive" ? "total" : ""
                                  // );
                                  setMain("subinactive");
                                  setActive4("");
                                  allcall("total4");
                                }}
                              >
                                {total_expired4}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    active4 == "active" ? "#e6e6e6" : "",
                                }}
                                onClick={() => {
                                  // setActive4(
                                  //   active4 == "active" ? "" : "active"
                                  // );
                                  setActive4("active");
                                  allcall("total4");
                                  setMain("total4");
                                }}
                              >
                                Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{
                                  backgroundColor:
                                    active4 == "active" ? "#e6e6e6" : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setActive4(
                                  //   active4 == "active" ? "" : "active"
                                  // );
                                  setActive4("active");
                                  allcall("total4");
                                  setMain("total4");
                                }}
                              >
                                {main == "total" ||
                                main == "total2" ||
                                main == "total3"
                                  ? total_Live4
                                  : subactive4 == "subactive"
                                  ? active_live_machine4
                                  : subactive4 == "subinactive"
                                  ? expired_live_machine4
                                  : total_Live4}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                id="summaryhead1"
                                sx={{
                                  backgroundColor:
                                    active4 == "inactive" ? "#e6e6e6" : "",
                                }}
                                onClick={() => {
                                  // setActive4(
                                  //   active4 == "inactive" ? "" : "inactive"
                                  // );
                                  setActive4("inactive");
                                  allcall("total4");
                                  setMain("total4");
                                }}
                              >
                                In-Active
                              </TableCell>
                              <TableCell
                                id="summaryhead"
                                align="right"
                                sx={{
                                  backgroundColor:
                                    active4 == "inactive" ? "#e6e6e6" : "",
                                  paddingRight: 10,
                                }}
                                onClick={() => {
                                  // setActive4(
                                  //   active4 == "inactive" ? "" : "inactive"
                                  // );
                                  setActive4("inactive");
                                  allcall("total4");
                                  setMain("total4");
                                }}
                              >
                                {" "}
                                {main == "total" ||
                                main == "total2" ||
                                main == "total3"
                                  ? total_Non_Live4
                                  : subactive4 == "subactive"
                                  ? active_non_live_machine4
                                  : subactive4 == "subinactive"
                                  ? expired_non_live_machine4
                                  : total_Non_Live4}
                              </TableCell>
                            </TableRow>
                          </TableHead>
                        </Table>
                      </TableContainer>
                    </Grid>
                  </Paper>
                ) : (
                  <Paper sx={{ border: "3px solid #e6e6e6" }} elevation={6}>
                    <Grid
                      sx={{
                        display: "flex",
                        justifyContent: "right",
                        cursor: "pointer",
                      }}
                    >
                      <SwapHorizIcon
                        onClick={() => {
                          setFirstShow(
                            firstShow == "table" ? "progress" : "table"
                          );
                          allcall("total4");
                        }}
                      />
                    </Grid>
                    <Grid container sx={{ padding: 2 }} spacing={2}>
                      <Grid item xs={12} sm={12} md={12} lg={6} xl={6}>
                        <Grid
                          sx={{
                            border: "2px solid gray",
                            backgroundColor: "#6a9c89",
                            color: "white",
                          }}
                          id="cardstyle"
                        >
                          Total Machine : 800
                        </Grid>
                      </Grid>
                      <Grid item xs={12} sm={12} md={12} lg={6} xl={6}>
                        <Grid sx={{ border: "2px solid gray" }} id="cardstyle">
                          Basic Track : 800
                        </Grid>
                      </Grid>
                      <Grid item xs={12} sm={12} md={12} lg={6} xl={6}>
                        <Grid sx={{ border: "2px solid gray" }} id="cardstyle">
                          Medium : 800
                        </Grid>
                      </Grid>
                      <Grid item xs={12} sm={12} md={12} lg={6} xl={6}>
                        <Grid sx={{ border: "2px solid gray" }} id="cardstyle">
                          Premium : 800
                        </Grid>
                      </Grid>
                    </Grid>

                    <Grid sx={{ mt: 2 }}>
                      <Grid id="topheadsummary">Total Machine</Grid>

                      <Grid
                        sx={{
                          display: "flex",
                          justifyContent: "space-around",
                        }}
                      >
                        <Grid sx={{ fontSize: "1.4rem", fontWeight: "bold" }}>
                          400
                        </Grid>
                      </Grid>
                    </Grid>

                    <Grid sx={{ mt: 3 }}>
                      <Grid id="topheadsummary">Subcription Active</Grid>

                      <Grid
                        sx={{
                          display: "flex",
                          justifyContent: "space-around",
                          mt: 1,
                        }}
                      >
                        <Grid sx={{ fontSize: "1.4rem", fontWeight: "bold" }}>
                          350 / 400 Active
                        </Grid>
                        <Grid>
                          <Grid
                            sx={{
                              fontSize: "1.3rem",

                              backgroundColor: "#e6e6e6",
                              paddingLeft: 2,
                              paddingRight: 2,
                              borderRadius: 2,
                            }}
                          >
                            50 Inactive
                          </Grid>
                        </Grid>
                      </Grid>
                      <Grid sx={{ paddingLeft: 7, paddingRight: 7, mt: 2 }}>
                        <Stack spacing={2} sx={{ flexGrow: 1 }}>
                          <BorderLinearProgress
                            variant="determinate"
                            value={50}
                          />
                        </Stack>
                      </Grid>
                    </Grid>
                    <Grid sx={{ mt: 3 }}>
                      <Grid id="topheadsummary">Active Machines</Grid>

                      <Grid
                        sx={{
                          display: "flex",
                          justifyContent: "space-around",
                        }}
                      >
                        <Grid sx={{ fontSize: "1.4rem", fontWeight: "bold" }}>
                          50 / 100 Active
                        </Grid>
                        <Grid>
                          <Grid
                            sx={{
                              fontSize: "1.3rem",

                              backgroundColor: "#e6e6e6",
                              paddingLeft: 2,
                              paddingRight: 2,
                              borderRadius: 2,
                            }}
                          >
                            50 Inactive
                          </Grid>
                        </Grid>
                      </Grid>
                      <Grid sx={{ paddingLeft: 7, paddingRight: 7, mt: 2 }}>
                        <Stack spacing={2} sx={{ flexGrow: 1 }}>
                          <BorderLinearProgress
                            variant="determinate"
                            value={30}
                          />
                        </Stack>
                      </Grid>
                    </Grid>
                    <br />
                  </Paper>
                )}
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={8.5}>
            {!loading ? (
              passTable == "total" ? (
                <SummaryTable
                  data={
                    subactive == "subactive" && active == "active"
                      ? active_live_detail
                      : subactive == "subactive" && active == "inactive"
                      ? active_non_live_detail
                      : subactive == "subinactive" && active == "active"
                      ? expired_live_details
                      : subactive == "subinactive" && active == "inactive"
                      ? expired_non_live_detail
                      : main == "total" && active == "active"
                      ? total_live_details
                      : main == "total" && active == "inactive"
                      ? total_non_live_details
                      : subactive == "subactive"
                      ? total_active_detail
                      : subactive == "subinactive"
                      ? total_expired_detail
                      : main == "total"
                      ? total_active_detail.concat(total_expired_detail)
                      : ""
                  }
                />
              ) : passTable == "total2" ? (
                <SummaryTable
                  data={
                    subactive2 == "subactive" && active2 == "active"
                      ? active_live_detail2
                      : subactive2 == "subactive" && active == "inactive"
                      ? active_non_live_detail2
                      : subactive2 == "subinactive" && active == "active"
                      ? expired_live_details2
                      : subactive2 == "subinactive" && active == "inactive"
                      ? expired_non_live_detail2
                      : main == "total2" && active2 == "active"
                      ? total_live_details2
                      : main == "total2" && active2 == "inactive"
                      ? total_non_live_details2
                      : subactive2 == "subactive"
                      ? total_active_detail2
                      : subactive2 == "subinactive"
                      ? total_expired_detail2
                      : main == "total2"
                      ? total_active_detail2.concat(total_expired_detail2)
                      : ""
                  }
                />
              ) : passTable == "total3" ? (
                <SummaryTable
                  data={
                    subactive3 == "subactive" && active3 == "active"
                      ? active_live_detail3
                      : subactive3 == "subactive" && active3 == "inactive"
                      ? active_non_live_detail3
                      : subactive3 == "subinactive" && active3 == "active"
                      ? expired_live_details3
                      : subactive3 == "subinactive" && active3 == "inactive"
                      ? expired_non_live_detail3
                      : main == "total3" && active3 == "active"
                      ? total_live_details3
                      : main == "total3" && active3 == "inactive"
                      ? total_non_live_details3
                      : subactive3 == "subactive"
                      ? total_active_detail3
                      : subactive3 == "subinactive"
                      ? total_expired_detail3
                      : main == "total3"
                      ? total_active_detail3.concat(total_expired_detail3)
                      : ""
                  }
                />
              ) : passTable == "total4" ? (
                <SummaryTable
                  data={
                    subactive4 == "subactive" && active4 == "active"
                      ? active_live_detail4
                      : subactive4 == "subactive" && active4 == "inactive"
                      ? active_non_live_detail4
                      : subactive4 == "subinactive" && active4 == "active"
                      ? expired_live_details4
                      : subactive4 == "subinactive" && active4 == "inactive"
                      ? expired_non_live_detail4
                      : main == "total4" && active4 == "active"
                      ? total_live_details4
                      : main == "total4" && active4 == "inactive"
                      ? total_non_live_details4
                      : subactive4 == "subactive"
                      ? total_active_detail4
                      : subactive4 == "subinactive"
                      ? total_expired_detail4
                      : main == "total4"
                      ? total_active_detail4.concat(total_expired_detail4)
                      : ""
                  }
                />
              ) : (
                ""
              )
            ) : (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <CircularProgress />
              </Box>
            )}
          </Grid>
        </Grid>
      </Grid>
    </div>
  );
}
