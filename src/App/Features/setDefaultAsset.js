import { createSlice } from "@reduxjs/toolkit";

const defaultMachine = {
  productCode: "",
  assignedCode: "",
  make: "",
  updatedOn: "",
  who: "",
  swap_cust: "",
  rp1: "",
  rp2: "",
  rp3: "",
  rp4: "",
  rp5: "",
  rp6: "",
  rp7: "",
  rp8: "",
  rp9: "",
  rp10: "",
  rp11: "",
  rp12: "",
  rp13: "",
  rp14: "",
  rp15: "",
  rp16: "",
  rp17: "",
};

const setDefaultAssetSlice = createSlice({
  name: "setDefaultAsset",
  initialState: defaultMachine,
  reducers: {
    setDefaultData: (state, action) => {
      state.productCode = action.payload.productCode;
      state.assignedCode = action.payload.assignedCode;
      state.make = action.payload.make;
      state.updatedOn = action.payload.updatedOn;
      state.who = action.payload.who;
      state.swap_cust = action.payload.swap_cust;
      state.rp1 = action.payload.rp1;
      state.rp2 = action.payload.rp2;
      state.rp3 = action.payload.rp3;
      state.rp4 = action.payload.rp4;
      state.rp5 = action.payload.rp5;
      state.rp6 = action.payload.rp6;
      state.rp7 = action.payload.rp7;
      state.rp8 = action.payload.rp8;
      state.rp9 = action.payload.rp9;
      state.rp10 = action.payload.rp10;
      state.rp11 = action.payload.rp11;
      state.rp12 = action.payload.rp12;
      state.rp13 = action.payload.rp13;
      state.rp14 = action.payload.rp14;
      state.rp15 = action.payload.rp15;
      state.rp16 = action.payload.rp16;
      state.rp17 = action.payload.rp17;
    },
    resetAssignedCode: (state) => {
      state.assignedCode = undefined;
    },
  },
});

export const { setDefaultData, resetAssignedCode } =
  setDefaultAssetSlice.actions;

export default setDefaultAssetSlice.reducer;
