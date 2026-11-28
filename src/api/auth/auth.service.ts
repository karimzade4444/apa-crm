import { api } from "@/lib/axios/axiosInstance";
import { CurrentUser } from "@/types/auth";

export const authService = {
  getCurrentUser: async (): Promise<CurrentUser> => {
    const { data } = await api.get<CurrentUser>("/auth/me");

    return data;
  },
};
