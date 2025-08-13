import { useInventoryStore } from "@/store/inventoryStore";
import { useAuth } from "./useAuth";
import { useEffect } from "react";

export const useInventory = () => {
  const { user } = useAuth();
  const { inventories, products, isLoading, fetchInventories, fetchProducts } =
    useInventoryStore();

  useEffect(() => {
    if (user) {
      const rukoId = user.role === "admin_ruko" ? user.ruko_id : undefined;
      fetchInventories(rukoId);
      fetchProducts();
    }
  }, [user, fetchInventories, fetchProducts]);

  return {
    inventories,
    products,
    isLoading,
    fetchInventories,
    fetchProducts,
  };
};
