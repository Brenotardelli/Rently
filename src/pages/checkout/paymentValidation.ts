function isValidExpiry(value: string) {
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) return false;

  const [month, year] = value.split("/").map(Number);
  // With zero-based months, this is the first day after the expiration month.
  return new Date(2000 + year, month, 1).getTime() > Date.now();
}

export function validatePayment(form: HTMLFormElement) {
  // Look up inputs by id so card details stay out of FormData.
  const holder = form.elements.namedItem("cardholder");
  const number = form.elements.namedItem("cardNumber");
  const expiry = form.elements.namedItem("expiry");
  const code = form.elements.namedItem("securityCode");

  if (
    !(holder instanceof HTMLInputElement) ||
    !(number instanceof HTMLInputElement) ||
    !(expiry instanceof HTMLInputElement) ||
    !(code instanceof HTMLInputElement)
  ) return false;

  const digits = number.value.replace(/[ -]/g, "");

  if (!/^\p{L}[\p{L}\p{M} .’'-]*$/u.test(holder.value.trim())) {
    holder.setCustomValidity("Enter the name on the card without numbers or symbols.");
  }
  if (!/^\d{16}$/.test(digits)) {
    number.setCustomValidity("Enter a 16-digit card number.");
  }
  if (!isValidExpiry(expiry.value)) {
    expiry.setCustomValidity("Enter an unexpired date in MM/YY format.");
  }
  if (!/^\d{3}$/.test(code.value)) {
    code.setCustomValidity("Enter a 3-digit security code.");
  }

  return form.reportValidity();
}
