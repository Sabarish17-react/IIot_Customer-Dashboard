import { configureStore } from "@reduxjs/toolkit";
import defaultAssetReducer from "../Features/setDefaultAsset";
import defaultCustomerReducer from "../Features/setDefaultCustomer";

export const store = configureStore({
  reducer: {
    setDefaultAsset: defaultAssetReducer,
    setDefaultCustomer: defaultCustomerReducer,
  },
});
