import { useMutation } from "@tanstack/react-query";
import { registerUser } from "../../api/authService";

export function useRegister() {
  return useMutation({
    mutationFn: registerUser,
    gcTime: 0,
    retry: false,
  });
}
