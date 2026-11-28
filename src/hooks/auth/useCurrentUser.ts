import { useQuery } from "@tanstack/react-query";
import { authService } from "@/api/auth/auth.service";

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ["current-user"],
    queryFn: authService.getCurrentUser,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
};
