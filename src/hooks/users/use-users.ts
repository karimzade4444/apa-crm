import { useQuery } from "@tanstack/react-query";

import { UsersParams } from "@/types/users.types";
import { usersService } from "@/api/users/users.service";

export const useUsers = (params: UsersParams) => {
  return useQuery({
    queryKey: ["users", params],
    queryFn: () => usersService.getUsers(params),
    placeholderData: (previousData) => previousData,
  });
};
