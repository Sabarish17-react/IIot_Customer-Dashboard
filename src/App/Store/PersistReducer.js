import { configureStore, isPlain } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

// Import your reducers
import defaultAssetReducer from "../Features/setDefaultAsset";
import defaultCustomerReducer from "../Features/setDefaultCustomer";
import fetchPlants from "../Features/PlantDropdownSlice";

// Configure Redux Persist for each reducer
const assetPersistConfig = {
  key: "defaultAsset",
  storage,
};

const customerPersistConfig = {
  key: "defaultCustomer",
  storage,
};

const plantNameStore = {
  key: "plantName",
  storage,
};

// Create persisted reducers
const persistedAssetReducer = persistReducer(
  assetPersistConfig,
  defaultAssetReducer
);
const persistedCustomerReducer = persistReducer(
  customerPersistConfig,
  defaultCustomerReducer
);
const persistedplantNameReducer = persistReducer(plantNameStore, fetchPlants);

// Combine persisted reducers
const rootReducer = {
  defaultAsset: persistedAssetReducer,
  defaultCustomer: persistedCustomerReducer,
  fetchAllPlants: persistedplantNameReducer,
};

// Create the store
const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        isSerializable: isPlain,
        ignoredActions: ["persist/PERSIST"],
      },
    }),
});

// Create the persisted store
const persistor = persistStore(store);

export { store, persistor };
