import { isAuthError } from "@supabase/supabase-js";
import type { RegisterData, RegisterErrors } from "../../types/auth";

export function validateRegistration(data: RegisterData, confirmPassword: string, form: HTMLFormElement) {
  const errors: RegisterErrors = {};
  const emailField = form.elements.namedItem("email");

  if (!data.firstName) errors.firstName = "Enter your first name.";
  if (!data.lastName) errors.lastName = "Enter your last name.";
  if (!data.email || !(emailField instanceof HTMLInputElement) || emailField.validity.typeMismatch) {
    errors.email = "Enter a valid email address.";
  }
  if (data.password.length < 8) errors.password = "Use at least 8 characters.";
  if (!confirmPassword) errors.confirmPassword = "Confirm your password.";
  else if (data.password !== confirmPassword) errors.confirmPassword = "Passwords do not match.";

  return errors;
}

export function registrationErrorMessage(error: Error) {
  if (isAuthError(error)) {
    if (error.status === 429) return "Too many attempts. Please wait a few minutes and try again.";
    switch (error.code) {
      case "weak_password":
        return "Choose a stronger password and try again.";
      case "email_address_invalid":
        return "Check your email address and try again.";
      case "user_already_exists":
      case "email_exists":
        return "Try signing in or use a different email address.";
      case "signup_disabled":
        return "Registration is currently unavailable.";
    }
  }
  return "We couldn’t create your account. Please try again later.";
}
