
import { api } from "@/lib/axios/axiosInstance";
import { UsersParams, UsersResponse } from "@/types/users.types";

export const usersService = {
  getUsers: async (params: UsersParams): Promise<UsersResponse> => {
    const { data } = await api.get("/users", {
      params: {
        ...params,
        lang: params.lang ?? "ru",
      },
    });

    return data;
  },
};
