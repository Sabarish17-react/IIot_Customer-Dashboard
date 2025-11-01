import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import React, { useEffect, useState } from "react";
import Navbar from "../Shared/NavbarNew";
import {
  ProductionPaper1,
  ProductionPaper2,
  ProdMainGrid,
  SelectorPaper,
} from "../Styles/Styles";
import ProdDiffChart from "./../Components/ProdDiffChart";
import { themes } from "../Theme/themes";
import Chart from "../Components/DashChart";
import RecipeMaterialTable from "./../Components/RecipeMaterialTable";
import Footer from "../Components/Footer";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useDispatch, useSelector } from "react-redux";
import { fetchPlants } from "../../App/Features/PlantDropdownSlice";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import axios from "axios";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import dayjs from "dayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { pickersLayoutClasses } from "@mui/x-date-pickers";
import { Helmet, HelmetProvider } from "react-helmet-async";
import ProgressBar from "../Components/ProgressBar";
import TextField from "@mui/material/TextField";
import Search from "@mui/icons-material/Search";
import {
  resetAssignedCode,
  setDefaultData,
} from "../../App/Features/setDefaultAsset";
import { useLocation } from "react-router-dom";

const Production = () => {
  const [date, setDate] = useState(dayjs());
  const [year, setYear] = useState(dayjs());
  const [recipe, setRecipe] = useState(null);
  const [selectedR, setSelectedR] = useState(null);
  const [lastRecipe, setLastRecipe] = useState(null);

  const inputs = useSelector((state) => state.fetchAllPlants.data);
  const plantOne = useSelector((state) => state.fetchAllPlants.plant);
  const g_code = useSelector((state) => state.fetchAllPlants.gCode);
  const pName = useSelector((state) => state.fetchAllPlants.pName);
  const initialPlant = { name: pName, mCode: plantOne, gCode: g_code };
  const who = useSelector((state) => state.defaultAsset.who);
  const make = useSelector((state) => state.defaultAsset.make);

  const location = useLocation();

  const { item } = location.state || {};
  console.log(JSON.stringify(item));

  const [plantName, setPlantName] = useState({
    name: "",
    mCode: "",
    gCode: "",
  });
  const [xAxisMon, setXAxisMon] = useState([]);
  const [xAxisDiff, setXAxisDiff] = useState([]);
  const [xAxisYear, setXAxisYear] = useState([]);
  const [yAxisMon, setYAxisMon] = useState([]);
  const [yAxisYear, setYAxisYear] = useState([]);
  const [yAxisDiff, setYAxisDiff] = useState([]);
  const [fromMon, setFromMon] = useState(
    dayjs().startOf("month").format("YYYY-MM-DD")
  );
  const [toMon, setToMon] = useState(
    dayjs().endOf("month").format("YYYY-MM-DD")
  );
  const [fromYear, setFromYear] = useState(
    dayjs().startOf("year").format("YYYY-MM-DD")
  );
  const [toYear, setToYear] = useState(
    dayjs().endOf("year").format("YYYY-MM-DD")
  );

  const [toggleMY, setToggleMY] = useState("year");
  const [toggleChart, setToggleChart] = useState(true);
  const [tableData, setTableData] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const dispatch = useDispatch();

  const handleSearch = (val) => {
    const results = recipe.filter((obj) =>
      Object.values(obj).some((value) =>
        value.toString().toLowerCase().includes(val.toLowerCase())
      )
    );
    setSearchResults(results);
  };

  const handleYearChange = (newYear) => {
    setYear(newYear);
    setFromYear(dayjs(newYear).startOf("year").format("YYYY-MM-DD"));
    setToYear(dayjs(newYear).endOf("year").format("YYYY-MM-DD"));
  };

  const handleMonthChange = (newMonth) => {
    setDate(newMonth);
    setFromMon(dayjs(dayjs(newMonth).format("YYYY-MM")).toDate());
    setToMon(dayjs(dayjs(newMonth).format("YYYY-MM")).endOf("month").toDate());
  };

  const getRecipes = (from, to) => {
    const params = {
      json_type: "recipewise percentage",
      m_code: plantName.mCode ? plantName.mCode : initialPlant.mCode,
      g_code: plantName.gCode ? plantName.gCode : initialPlant.gCode,
      start: from,
      end: to,
    };
    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_dashboard",
        params,
        {
          headers: { "Content-Type": "application/text" },
        }
      )
      .then((response) => {
        const JsonData = JSON.parse(response.data);
        // console.log(JsonData);
        let data = [];
        for (let x in JsonData.data) {
          data.push(JsonData.data[x]);
        }
        setSearchResults(data);
        setRecipe(data);
        setLastRecipe(data[0].name);
      })
      .catch((err) => {
        //alert(err);
      });
  };

  const handlePlantChange = (event) => {
    const { value } = event.target;
    const selectedItem = inputs.find((item) => item.name === value);
    setPlantName({
      name: selectedItem.name,
      mCode: selectedItem.m_code,
      gCode: selectedItem.g_code,
    });
  };

  const handleRecipesReportMonth = (rec, month) => {
    const first = dayjs(dayjs(month).format("YYYY-MM")).toDate();
    const last = dayjs(dayjs(month).format("YYYY-MM")).endOf("month").toDate();
    const params = {
      json_type: "prod monthwise grade",
      m_code: plantName.mCode ? plantName.mCode : initialPlant.mCode,
      g_code: plantName.gCode ? plantName.gCode : initialPlant.gCode,
      year: dayjs(month).format("YYYY"),
      recipe_id: rec ? rec : lastRecipe, //"M 30",
      start: dayjs(first).format("YYYY-MM-DD"),
      end: dayjs(last).format("YYYY-MM-DD"),
    };

    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_dashboard",
        params,
        {
          headers: { "Content-Type": "application/text" },
        }
      )
      .then((response) => {
        const JsonData = JSON.parse(response.data);
        //console.log(JsonData);
        let data = [];
        let date = [];
        let prod = [];

        for (let x in JsonData.data) {
          data.push(JsonData.data[x]);
          date.push(JsonData.data[x].date);
          prod.push(JsonData.data[x].prod);
        }
        //console.log(data);

        setXAxisMon(date);
        setYAxisMon(prod);
      })
      .catch((err) => {
        alert(err);
      });
  };

  const handleRecipesReportYear = (rec) => {
    setSelectedR(rec);
    const params = {
      json_type: "prod yearwise grade",
      m_code: plantName.mCode ? plantName.mCode : initialPlant.mCode,
      g_code: plantName.gCode ? plantName.gCode : initialPlant.gCode,
      year: dayjs(year).format("YYYY"),
      recipe_id: rec ? rec : lastRecipe, //"M 30",
    };

    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_dashboard",
        params,
        {
          headers: { "Content-Type": "application/text" },
        }
      )
      .then((response) => {
        const JsonData = JSON.parse(response.data);
        //console.log(JsonData);
        let data = [];
        let date = [];
        let prod = [];

        for (let x in JsonData.data) {
          data.push(JsonData.data[x]);
          date.push(JsonData.data[x].mon);
          prod.push(JsonData.data[x].conc_prod);
        }
        // console.log(data);

        setXAxisYear(date);
        setYAxisYear(prod);
      })
      .catch((err) => {
        alert(err);
      });
  };

  const handleConsumptionDay = (rec, first, last) => {
    const params = {
      json_type: "consumption eachday",
      m_code: plantName.mCode ? plantName.mCode : initialPlant.mCode,
      g_code: plantName.gCode ? plantName.gCode : initialPlant.gCode,
      start: first, //dayjs(first).format("YYYY-MM-DD"),
      end: last, //dayjs(last).format("YYYY-MM-DD"),
      recipe_id: rec ? rec : lastRecipe,
    };

    axios
      .post(
        "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_dashboard",
        params,
        {
          headers: { "Content-Type": "application/text" },
        }
      )
      .then((response) => {
        const JsonData = JSON.parse(response.data);
        // console.log(JsonData);
        const data = JsonData.data.map((item) => ({
          diffKG: item.diff_kg,
          diffPer: item.diff_percent,
          atwt: item.mat_atwt_total,
          name: item.mat_name,
          stwt: item.mat_stwt_total,
        }));

        const xAxis = [];
        const yAxis = [];

        for (let i = 0; i < JsonData.data.length; i++) {
          xAxis.push(JsonData.data[i].diff_percent);
          yAxis.push(JsonData.data[i].mat_name);
        }

        //console.log(data);
        setTableData(data);
        setXAxisDiff(xAxis);
        setYAxisDiff(yAxis);
      })
      .catch((err) => {
        //alert(err);
      });
  };

  useEffect(() => {
    dispatch(fetchPlants());
  }, []);

  useEffect(() => {
    getRecipes(
      dayjs(year).startOf("year").format("YYYY-MM-DD"),
      dayjs(year).endOf("year").format("YYYY-MM-DD")
    );
  }, [initialPlant.mCode, plantName.mCode]);

  useEffect(() => {
    handleRecipesReportYear(lastRecipe);
    handleConsumptionDay(
      lastRecipe,
      dayjs(year).startOf("year").format("YYYY-MM-DD"),
      dayjs(year).endOf("year").format("YYYY-MM-DD")
    );
  }, [lastRecipe, year]);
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
    <HelmetProvider>
      <Grid>
        <Helmet>
          <title>Batching Plant - Production</title>
        </Helmet>
        <Grid container sx={{ padding: "1rem 2rem 0 2rem" }}>
          <Navbar item={item} whoNav={who} />
          <Grid item xs={12} sx={{ marginBottom: "1em" }}>
            <SelectorPaper elevation={3} className="center">
              <Grid
                item
                xs={6}
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                }}
              >
                <FormControl
                  sx={{ paddingTop: "8px", width: 900, marginRight: 2 }}
                >
                  <Select
                    displayEmpty
                    value={plantName.name ? plantName.name : initialPlant.name}
                    onChange={handlePlantChange}
                  >
                    <MenuItem disabled value="">
                      <em>Select Plant Name</em>
                    </MenuItem>
                    {inputs &&
                      inputs.map((item, key) => (
                        <MenuItem key={key} value={item.name}>
                          {item.name}
                        </MenuItem>
                      ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid
                item
                xs={6}
                sx={{ height: 80, padding: 1 }}
                className="spaceEvenly"
              >
                <Grid>
                  <ToggleButtonGroup
                    color="primary"
                    value={toggleMY}
                    onChange={(event) => setToggleMY(event.target.value)}
                    exclusive={true}
                    sx={{
                      "& .MuiToggleButton-root": {
                        backgroundColor: `${themes.main.color3}`,
                        border: `1px solid white`,
                        fontFamily: `${themes.font.family}`,
                        color: "black",
                        fontSize: "1.2rem",
                        "&:not(:first-of-type)": {
                          borderLeft: `1px solid white`,
                        },
                        "&:hover": {
                          backgroundColor: `${themes.main.color2}`,
                        },
                      },
                      "& .Mui-selected ": {
                        backgroundColor: `${themes.main.color1} !important`,
                        color: `white !important`,
                        fontFamily: `${themes.font.family} !important`,
                        fontSize: "1.2rem !important",
                      },
                    }}
                  >
                    <ToggleButton
                      value="year"
                      onClick={() => {
                        setToggleMY("year");
                        setToggleChart(true);
                        let rec = selectedR ? selectedR : lastRecipe;
                        handleRecipesReportYear(rec);
                        handleConsumptionDay(
                          rec,
                          dayjs(year).startOf("year").format("YYYY-MM-DD"),
                          dayjs(year).endOf("year").format("YYYY-MM-DD")
                        );
                        getRecipes(
                          dayjs(year).startOf("year").format("YYYY-MM-DD"),
                          dayjs(year).endOf("year").format("YYYY-MM-DD")
                        );
                      }}
                    >
                      Year
                    </ToggleButton>
                    <ToggleButton
                      value="month"
                      onClick={() => {
                        setToggleMY("month");
                        setToggleChart(true);
                        let rec = selectedR ? selectedR : lastRecipe;
                        handleRecipesReportMonth(rec, date);
                        handleConsumptionDay(
                          rec,
                          dayjs(
                            dayjs(dayjs(date).format("YYYY-MM")).toDate()
                          ).format("YYYY-MM-DD"),
                          dayjs(
                            dayjs(dayjs(date).format("YYYY-MM"))
                              .endOf("month")
                              .toDate()
                          ).format("YYYY-MM-DD")
                        );
                        getRecipes(
                          dayjs(
                            dayjs(dayjs(date).format("YYYY-MM")).toDate()
                          ).format("YYYY-MM-DD"),
                          dayjs(
                            dayjs(dayjs(date).format("YYYY-MM"))
                              .endOf("month")
                              .toDate()
                          ).format("YYYY-MM-DD")
                        );
                      }}
                    >
                      Month
                    </ToggleButton>
                  </ToggleButtonGroup>
                </Grid>

                <Grid>
                  {toggleMY === "month" && (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        openTo="month"
                        views={["month", "year"]}
                        value={date}
                        onMonthChange={(newMonth) =>
                          handleMonthChange(newMonth)
                        }
                        onYearChange={(newYear) => {
                          setDate(newYear);
                          handleMonthChange(newYear);
                          setToggleChart(false);
                          getRecipes(
                            dayjs(
                              dayjs(dayjs(newYear).format("YYYY-MM")).toDate()
                            ).format("YYYY-MM-DD"),
                            dayjs(
                              dayjs(dayjs(newYear).format("YYYY-MM"))
                                .endOf("month")
                                .toDate()
                            ).format("YYYY-MM-DD")
                          );
                          handleRecipesReportMonth(lastRecipe, newYear);
                          handleConsumptionDay(
                            lastRecipe,
                            dayjs(
                              dayjs(dayjs(newYear).format("YYYY-MM")).toDate()
                            ).format("YYYY-MM-DD"),
                            dayjs(
                              dayjs(dayjs(newYear).format("YYYY-MM"))
                                .endOf("month")
                                .toDate()
                            ).format("YYYY-MM-DD")
                          );
                        }}
                        slotProps={{
                          layout: {
                            sx: {
                              [`.${pickersLayoutClasses.contentWrapper}`]: {
                                "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                  {
                                    fontSize: "1.1rem !important",
                                  },
                                "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                  {
                                    fontSize: "1rem !important",
                                  },
                                "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                  {
                                    fontSize: "1rem !important",
                                    fontWeight: "bold !important",
                                    color: `${themes.bgColor.main} !important`,
                                  },
                              },
                            },
                          },
                        }}
                      />
                    </LocalizationProvider>
                  )}

                  {toggleMY === "year" && (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        slotProps={{
                          layout: {
                            sx: {
                              [`.${pickersLayoutClasses.contentWrapper}`]: {
                                "& .css-1qs309j-MuiButtonBase-root-MuiPickersDay-root":
                                  {
                                    fontSize: "1.1rem !important",
                                  },
                                "& .css-7oawqu-MuiButtonBase-root-MuiPickersDay-root:not(.Mui-selected)":
                                  {
                                    fontSize: "1rem !important",
                                  },
                                "& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel":
                                  {
                                    fontSize: "1rem !important",
                                    fontWeight: "bold !important",
                                    color: `${themes.bgColor.main} !important`,
                                  },
                              },
                            },
                          },
                        }}
                        views={["year"]}
                        value={year}
                        onChange={(newYear) => {
                          handleYearChange(newYear);
                          setToggleChart(true);
                          getRecipes(
                            dayjs(newYear).startOf("year").format("YYYY-MM-DD"),
                            dayjs(newYear).endOf("year").format("YYYY-MM-DD")
                          );
                        }}
                      />
                    </LocalizationProvider>
                  )}
                </Grid>
              </Grid>
            </SelectorPaper>
          </Grid>
          <ProdMainGrid item xs={12} gap={4} sx={{ marginTop: "1em" }}>
            <Grid item xs={9} sx={{ display: "flex", flexDirection: "column" }}>
              <Grid sx={{ marginBottom: "1.2em" }}>
                <ProductionPaper1 sx={{ height: 500 }} elevation={3}>
                  <Grid
                    sx={{
                      borderTopLeftRadius: `${themes.border.radius}`,
                      borderTopRightRadius: `${themes.border.radius}`,
                      backgroundColor: `${themes.main.color1}`,
                      width: "100%",
                      height: "12.6%",
                      fontSize: 25,
                      fontFamily: `${themes.font.family}`,
                      color: "#ffffff",
                    }}
                    className="center"
                  >
                    Concrete Production - {selectedR ? selectedR : lastRecipe}
                  </Grid>
                  <Grid
                    sx={{
                      width: "100%",
                      height: "88%",
                      padding: 1,
                    }}
                  >
                    {toggleChart && toggleMY === "year" ? (
                      <Chart
                        xAxis={xAxisYear}
                        yAxis={yAxisYear}
                        width="100%"
                        height="435"
                        interval={0}
                        rotate={0}
                        yr={dayjs(year).format("YYYY")}
                        gap={60}
                        recipe={selectedR ? selectedR : lastRecipe}
                      />
                    ) : (
                      <Chart
                        xAxis={xAxisMon}
                        yAxis={yAxisMon}
                        width="100%"
                        height="435"
                        interval={0}
                        rotate={30}
                        yr={dayjs(date).format("MMMM - YYYY")}
                        gap={60}
                        recipe={selectedR ? selectedR : lastRecipe}
                      />
                    )}
                  </Grid>
                </ProductionPaper1>
              </Grid>
              <Grid sx={{ marginTop: "1.2em", display: "flex" }} gap={4}>
                <Grid sx={{ width: "45%" }}>
                  <ProductionPaper1 sx={{ height: 600 }} elevation={3}>
                    <Grid
                      sx={{
                        borderTopLeftRadius: `${themes.border.radius}`,
                        borderTopRightRadius: `${themes.border.radius}`,
                        backgroundColor: `${themes.main.color1}`,
                        width: "100%",
                        height: "9%",
                        fontSize: 25,
                        fontFamily: `${themes.font.family}`,
                        color: "#ffffff",
                      }}
                      className="center"
                    >
                      % Difference
                    </Grid>
                    <Grid
                      sx={{
                        width: "100%",
                        height: "91%",
                      }}
                    >
                      <ProdDiffChart xAxis={xAxisDiff} yAxis={yAxisDiff} />
                    </Grid>
                  </ProductionPaper1>
                </Grid>
                <Grid sx={{ width: "55%" }}>
                  <ProductionPaper1 sx={{ height: 600 }} elevation={3}>
                    <Grid
                      sx={{
                        marginTop: 0,
                        width: "100%",
                        height: "100%",
                      }}
                    >
                      <RecipeMaterialTable data={tableData} />
                    </Grid>
                  </ProductionPaper1>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={3} sx={{ fontSize: 25, height: 1140 }}>
              <ProductionPaper2
                sx={{
                  backgroundColor: `${themes.main.color5}`,
                  height: "100%",
                }}
                elevation={3}
              >
                <Grid
                  item
                  sx={{
                    borderTopLeftRadius: `${themes.border.radius}`,
                    borderTopRightRadius: `${themes.border.radius}`,
                    backgroundColor: `${themes.main.color1}`,
                    width: "100%",
                    height: 63,
                    fontSize: 25,
                    fontFamily: `${themes.font.family}`,
                    color: "#ffffff",
                  }}
                  className="center"
                >
                  Production Based On Recipe
                </Grid>

                <Grid
                  sx={{
                    width: "96%",
                    borderRadius: `20px`,
                    border: `3px solid ${themes.main.color1}`,
                    borderRadius: `20px`,
                    mt: 1,
                    mb: 1,
                    ml: 1,
                    mr: 1,
                    p: "5px",
                  }}
                  className="center"
                >
                  <TextField
                    autoComplete="off"
                    variant="standard"
                    placeholder="Search..."
                    InputProps={{
                      disableUnderline: true,
                    }}
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      handleSearch(e.target.value);
                    }}
                    sx={{
                      width: "94%",
                      backgroundColor: "#FFFFFF",
                      borderRadius: `20px !important`,
                      "& .MuiInput-root": {
                        fontSize: "1.2rem !important",
                        pl: 2,
                        ml: 0,
                      },
                    }}
                  />
                  <Search
                    sx={{
                      color: `${themes.main.color1}`,
                      mr: 1,
                      width: 28,
                      height: 28,
                      cursor: "pointer",
                    }}
                  />
                </Grid>

                <Grid item sx={{ height: 1005, overflowY: "auto" }}>
                  {searchResults &&
                    searchResults.map((item, key) => {
                      return (
                        <Grid
                          key={key}
                          onClick={() => {
                            if (toggleMY === "month") {
                              handleRecipesReportMonth(item.name, date);
                              handleConsumptionDay(
                                item.name,
                                dayjs(fromMon).format("YYYY-MM-DD"),
                                dayjs(toMon).format("YYYY-MM-DD")
                              );
                            } else {
                              handleRecipesReportYear(item.name);
                              handleConsumptionDay(item.name, fromYear, toYear);
                            }
                            setSelectedR(item.name);
                          }}
                          sx={{
                            padding: "1.5rem 1.2rem",
                            cursor: "pointer",
                            backgroundColor:
                              selectedR === item.name
                                ? `rgb(179, 230, 255,0.5)`
                                : "white",

                            "&:hover": {
                              backgroundColor:
                                selectedR === item.name
                                  ? "rgb(179, 230, 255,0.8)"
                                  : `${themes.bgColor.light}`,
                            },
                          }}
                        >
                          <Grid className="spaceBetween">
                            <Grid
                              sx={{
                                fontSize: 21,
                                fontFamily: `${themes.font.family}`,
                                color: `black`,
                              }}
                              className="center"
                            >
                              {item.name}
                            </Grid>
                            <Grid
                              sx={{
                                fontSize: 21,
                                fontFamily: `${themes.font.family}`,
                                color: "black",
                              }}
                              className="center"
                            >
                              {`${item.pern}%`}
                            </Grid>
                          </Grid>
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Box
                              sx={{
                                width: "100%",
                                mt: 2,
                              }}
                            >
                              <ProgressBar
                                bgcolor={`${themes.main.color1}`}
                                progress={item.pern}
                              />
                            </Box>
                          </Box>
                        </Grid>
                      );
                    })}
                </Grid>
              </ProductionPaper2>
            </Grid>
          </ProdMainGrid>
        </Grid>
        <Grid sx={{ marginTop: "1em" }}>
          <Footer />
        </Grid>
      </Grid>
    </HelmetProvider>
  );
};

export default Production;
