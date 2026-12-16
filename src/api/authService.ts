import type { LoginData, RegisterData } from "../types/auth";
import { supabase } from "./supabaseClient";

export async function loginUser({ email, password }: LoginData) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) throw error;
  return data.user;
}

export async function registerUser(userData: RegisterData) {
  const { data, error } = await supabase.auth.signUp({
    email: userData.email,
    password: userData.password,
    options: {
      emailRedirectTo: new URL("/auth/confirm", window.location.origin).href,
      data: {
        first_name: userData.firstName,
        last_name: userData.lastName,
      },
    },
  });

  if (error) {
    throw error;
  }

  return data;
}

export async function requestPasswordReset(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: new URL("/reset-password", window.location.origin).href,
  });
  if (error) throw error;
}

export async function updatePassword(password: string) {
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw error;
}
