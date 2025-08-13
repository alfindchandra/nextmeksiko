import { create } from "zustand";
import { Sale } from "@/lib/types";
import api from "@/lib/api";

interface SalesState {
  sales: Sale[];
  isLoading: boolean;
  fetchSales: (filters?: any) => Promise<void>;
  createSale: (saleData: any) => Promise<Sale>;
}

export const useSalesStore = create<SalesState>((set, get) => ({
  sales: [],
  isLoading: false,

  fetchSales: async (filters = {}) => {
    set({ isLoading: true });
    try {
      const response = await api.get("/sales", { params: filters });
      set({ sales: response.data.data.data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  createSale: async (saleData) => {
    const response = await api.post("/sales", saleData);
    const newSale = response.data.data;
    set((state) => ({ sales: [newSale, ...state.sales] }));
    return newSale;
  },
}));
