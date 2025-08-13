import { useSalesStore } from "@/store/salesStore";
import { useAuth } from "./useAuth";
import { useEffect } from "react";

export const useSales = () => {
  const { user } = useAuth();
  const { sales, isLoading, fetchSales, createSale } = useSalesStore();

  useEffect(() => {
    if (user) {
      fetchSales();
    }
  }, [user, fetchSales]);

  return {
    sales,
    isLoading,
    fetchSales,
    createSale,
  };
};
