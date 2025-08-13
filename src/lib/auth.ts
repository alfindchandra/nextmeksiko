import api from "./api";
import { User, ApiResponse } from "./types";

export const authService = {
  async login(
    email: string,
    password: string
  ): Promise<{ user: User; token: string }> {
    const response = await api.post<ApiResponse<{ user: User; token: string }>>(
      "/login",
      {
        email,
        password,
      }
    );
    return response.data.data;
  },

  async logout(): Promise<void> {
    await api.post("/logout");
  },

  async getMe(): Promise<User> {
    const response = await api.get<ApiResponse<User>>("/me");
    return response.data.data;
  },
};
