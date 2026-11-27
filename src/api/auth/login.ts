import { api } from "@/lib/axios/axiosInstance";
import { ILogin } from "@/types/auth";

export const login = async (data: ILogin) => {
  return await api.post("/auth/login", data);
};
