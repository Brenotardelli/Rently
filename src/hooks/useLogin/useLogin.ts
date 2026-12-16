import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../../api/authService";

export function useLogin() {
  return useMutation({
    mutationFn: loginUser,
    gcTime: 0,
    retry: false,
  });
}
