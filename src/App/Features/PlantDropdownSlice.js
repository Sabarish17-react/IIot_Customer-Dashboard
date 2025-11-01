import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchPlants = createAsyncThunk("fetchPlants", async () => {
  const custCode = sessionStorage.getItem("Batch_cCode");
  try {
    const params = {
      json_type: "plant name",
      c_code: `${custCode}`,
    };
    let url =
      "https://iot-api.schwingcloud.com/SAP_api.svc/batching_plant_masters";
    const response = await axios.post(url, params, {
      headers: { "Content-Type": "application/text" },
    });
    const JsonData = JSON.parse(response.data);
    let data = [];
    for (let x in JsonData.data) {
      data.push(JsonData.data[x]);
    }
    return data;
  } catch (err) {
    return err.message;
  }
});

const plantNameSlice = createSlice({
  name: "plantNames",
  initialState: {
    isLoading: false,
    data: [],
    plant: "",
    gCode: "",
    isError: false,
    pName: "",
  },
  extraReducers: (builder) => {
    builder.addCase(fetchPlants.pending, (state, action) => {
      state.isLoading = true;
    });

    builder.addCase(fetchPlants.fulfilled, (state, action) => {
      const DATA = action.payload;
      if (!Array.isArray(DATA) || DATA.length === 0) {
        state.data = [];
        state.plant = "";
        state.gCode = "";
        state.pName = "";
      } else {
        state.isLoading = false;
        state.data = action.payload;
        state.plant = action.payload[0].m_code;
        state.gCode = action.payload[0].g_code;
        state.pName = action.payload[0].name;
      }
    });

    builder.addCase(fetchPlants.rejected, (state, action) => {
      console.log("Error!  ", action.payload);
      state.isError = true;
    });
  },
});

export default plantNameSlice.reducer;
