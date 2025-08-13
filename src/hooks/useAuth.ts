import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Hook useAuth yang diperbarui untuk menyertakan fungsi login
export const useAuth = (requireAuth = true) => {
  const { user, token, logout, login } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (requireAuth && !token) {
      router.push("/login");
    }
  }, [token, requireAuth, router]);

  const isAdminPusat = user?.role === "admin_pusat";
  const isAdminRuko = user?.role === "admin_ruko";

  return {
    user,
    token,
    logout,
    login,
    isAuthenticated: !!token,
    isAdminPusat,
    isAdminRuko,
  };
};
