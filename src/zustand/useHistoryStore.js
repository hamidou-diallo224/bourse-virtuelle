// Section 7.E : Zustand, historique rapide
import { create } from "zustand";

const useHistoryStore = create((set) => ({
  transactions: [],

  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [...state.transactions, transaction],
    })),
}));

export default useHistoryStore;