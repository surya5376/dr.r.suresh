// Booking form rules. Pure functions, so the same checks run on blur and on submit.

export type BookingValues = {
  name: string;
  phone: string;
  age: string;
  reason: string;
  day: string;
  message: string;
  consent: boolean;
};

export type BookingField = keyof BookingValues;

export type ErrorText = {
  nameRequired: string;
  phoneRequired: string;
  phoneInvalid: string;
  ageInvalid: string;
  dayPast: string;
  messageTooLong: string;
  consentRequired: string;
};

export const MESSAGE_MAX = 500;

/**
 * An Indian mobile number as +91XXXXXXXXXX, or null if it is not one.
 * Accepts spaces, dashes and brackets, and an optional +91, 91 or 0 in front.
 */
export function normalisePhone(value: string): string | null {
  const match = value.replace(/[\s\-().]/g, "").match(/^(?:\+91|91|0)?([6-9]\d{9})$/);
  return match ? `+91${match[1]}` : null;
}

/** Today as YYYY-MM-DD in the visitor's own time zone, to compare with a date input. */
export function todayISO(now = new Date()): string {
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

/** The error for one field, or "" if it is fine. Optional fields are only checked when filled in. */
export function validateField(field: BookingField, values: BookingValues, text: ErrorText): string {
  switch (field) {
    case "name":
      return values.name.trim().length > 0 ? "" : text.nameRequired;
    case "phone":
      if (values.phone.trim() === "") return text.phoneRequired;
      return normalisePhone(values.phone) ? "" : text.phoneInvalid;
    case "age": {
      const age = values.age.trim();
      if (age === "") return "";
      return /^\d{1,3}$/.test(age) && Number(age) <= 120 ? "" : text.ageInvalid;
    }
    case "day":
      return values.day === "" || values.day >= todayISO() ? "" : text.dayPast;
    case "message":
      return values.message.length <= MESSAGE_MAX ? "" : text.messageTooLong;
    case "consent":
      return values.consent ? "" : text.consentRequired;
    default:
      return "";
  }
}

export const FIELDS: BookingField[] = ["name", "phone", "age", "reason", "day", "message", "consent"];

export function validateAll(values: BookingValues, text: ErrorText): Partial<Record<BookingField, string>> {
  const errors: Partial<Record<BookingField, string>> = {};
  for (const field of FIELDS) {
    const error = validateField(field, values, text);
    if (error) errors[field] = error;
  }
  return errors;
}
