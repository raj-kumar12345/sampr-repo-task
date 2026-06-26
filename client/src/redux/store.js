import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authSlice";
import serviceReducer from "./serviceSlice";
import cartReducer from "./cartSlice";
import bookingReducer from "./bookingSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    services: serviceReducer,
    cart: cartReducer,
    bookings: bookingReducer,
  },
});