// Section 7.D : Redux Toolkit, portefeuille global
import { createSlice } from "@reduxjs/toolkit";

const portfolioSlice = createSlice({
  name: "portfolio",

  initialState: {
    stocks: [],
  },

  reducers: {
    addStock: (state, action) => {
      state.stocks.push(action.payload);
    },

    removeStock: (state, action) => {
      state.stocks = state.stocks.filter(
        (stock) => stock.id !== action.payload
      );
    },
  },
});

export const { addStock, removeStock } = portfolioSlice.actions;

export default portfolioSlice.reducer;