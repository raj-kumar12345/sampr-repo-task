import { createSlice } from "@reduxjs/toolkit";

const serviceSlice = createSlice({
  name: "services",

  initialState: {
    services: [],
    service: null,
  },

  reducers: {
    setServices: (state, action) => {
      state.services = action.payload;
    },

    setService: (state, action) => {
      state.service = action.payload;
    },
  },
});

export const { setServices, setService } =
  serviceSlice.actions;

export default serviceSlice.reducer;