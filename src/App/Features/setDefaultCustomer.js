import { createSlice } from "@reduxjs/toolkit";

const customerDetails = {
  userId: "", // L0003
  custCode: "", // C0002
  custName: "", // M / S Balamurugan
  userName: "", // bala
};

const setDefaultCustomerSlice = createSlice({
  name: "setDefaultCustomer",
  initialState: customerDetails,
  reducers: {
    setDefaultCustomerData: (state, action) => {
      state.userId = action.payload.userId;
      state.custCode = action.payload.custCode;
      state.custName = action.payload.custName;
      state.userName = action.payload.userName;
    },
  },
});

export const { setDefaultCustomerData } = setDefaultCustomerSlice.actions;

export default setDefaultCustomerSlice.reducer;
