// Section 7.B : useReducer, gestion des transactions

export const initialState = {
  loading: false,
  portfolio: [],
  error: null,
};

export function reducer(state, action) {
  switch (action.type) {
    case "BUY_STOCK":
      return {
        ...state,
        portfolio: [...state.portfolio, action.payload],
      };

    case "SELL_STOCK":
      return {
        ...state,
        portfolio: state.portfolio.filter((item) => item.id !== action.payload),
      };

    default:
      return state;
  }
}
