// Field checks shared by the contact and newsletter forms.
// Each returns an error message to show the visitor, or "" when the value is fine.

export function checkName(value: string) {
  const v = value.trim();
  if (!v) return "Enter your full name.";
  if (v.length < 2) return "Name must be at least 2 characters.";
  return "";
}

export function checkEmail(value: string) {
  const v = value.trim();
  if (!v) return "Enter your email address.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Enter an email like name@example.com.";
  return "";
}

/** Accepts Indian mobile numbers (10 digits, optional +91 / 0) or international numbers with +. */
export function checkPhone(value: string) {
  const v = value.trim();
  if (!v) return "Enter your phone number.";
  if (/[^\d\s()+-]/.test(v)) return "Use digits only, e.g. +91 98765 43210.";
  const digits = v.replace(/\D/g, "");
  const indian = /^(?:91|0)?[6-9]\d{9}$/.test(digits);
  const international = v.startsWith("+") && digits.length >= 8 && digits.length <= 15;
  if (!indian && !international) return "Enter a 10-digit mobile number, e.g. +91 98765 43210.";
  return "";
}
