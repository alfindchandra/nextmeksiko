import { create } from "zustand";
import { Inventory, Product } from "@/lib/types";
import api from "@/lib/api";

interface InventoryState {
  inventories: Inventory[];
  products: Product[];
  isLoading: boolean;
  fetchInventories: (rukoId?: number) => Promise<void>;
  fetchProducts: () => Promise<void>;
}

export const useInventoryStore = create<InventoryState>((set, get) => ({
  inventories: [],
  products: [],
  isLoading: false,

  fetchInventories: async (rukoId?: number) => {
    set({ isLoading: true });
    try {
      const params = rukoId ? { ruko_id: rukoId } : {};
      const response = await api.get("/inventory", { params });
      set({ inventories: response.data.data.items, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  fetchProducts: async () => {
    try {
      const response = await api.get("/products");
      set({ products: response.data.data.data });
    } catch (error) {
      throw error;
    }
  },
}));
