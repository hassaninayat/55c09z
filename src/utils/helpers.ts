// src/utils/helpers.ts

// Formatting Utilities

/**
 * Formats a number to local currency (USD by default).
 * @param value - Number to format.
 * @param currency - Currency string "USD", "EUR" etc.
 * @param locale - Locale string, e.g. "en-US".
 */
export function formatCurrency(
  value: number,
  currency: string = "USD",
  locale: string = "en-US"
): string {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(value);
}

/**
 * Formats a date string or object to a pretty format ("22 Sep 2025").
 * @param date - Date object or string.
 * @param locale - Language locale.
 */
export function formatDate(date: Date | string, locale: string = "en-US"): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

/**
 * Truncates text to a specific length, appending "…" at the end if needed.
 * @param text - The string to truncate.
 * @param maxLength - Maximum length allowed.
 */
export function truncateText(text: string, maxLength: number): string {
  if (!text) return "";
  return text.length > maxLength ? text.slice(0, maxLength - 1) + "…" : text;
}

/**
 * Capitalizes the first letter of each word.
 * @param str - String to capitalize.
 */
export function capitalizeWords(str: string): string {
  return str.replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Converts a color in hex code to an RGB string.
 * @param hex - Hex code (e.g., "#1e3a8a").
 */
export function hexToRgb(hex: string): string {
  let h = hex.replace(/^#/, "");
  if (h.length === 3) h = h.split("").map((x) => x + x).join("");
  const num = parseInt(h, 16);
  return `${(num >> 16) & 255},${(num >> 8) & 255},${num & 255}`;
}

// Helper Functions

/**
 * Scrolls smoothly to a specific HTML element by id.
 * @param id - The element id.
 */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * Generates a friendly slug from a string.
 * @param str - String to slugify.
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

/**
 * Joins class names conditionally (shorthand utility).
 * Accepts strings or objects whose values are true/false.
 */
export function cn(...args: any[]): string {
  return args
    .flat()
    .map((a) => {
      if (!a) return "";
      if (typeof a === "string") return a;
      if (typeof a === "object")
        return Object.entries(a)
          .filter(([_, v]) => !!v)
          .map(([k]) => k)
          .join(" ");
      return "";
    })
    .filter(Boolean)
    .join(" ");
}

// Validation Helpers

/**
 * Validates an email address using REGEX pattern (very forgiving).
 * @param val - Email string to validate.
 */
export function isValidEmail(val: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

/**
 * Validates a phone number (for simple US, adapts for international patterns as fallback).
 * Accepts only digits, spaces, (), +, -, .
 */
export function isValidPhone(val: string): boolean {
  const cleaned = val.replace(/[\s\-().]/g, "");
  return /^(\+?\d{7,16})$/.test(cleaned);
}

/**
 * Checks if a value is not empty (for simple required fields).
 * @param val - Value to check.
 */
export function isRequired(val: any): boolean {
  if (typeof val === "string") return !!val.trim();
  if (Array.isArray(val)) return val.length > 0;
  return val !== null && val !== undefined;
}

/**
 * Returns the color contrast (AA/AAA compliance) between two hex colors.
 * @param hexA - First color.
 * @param hexB - Second color.
 */
export function getContrastRatio(hexA: string, hexB: string): number {
  function luminance(hex: string) {
    const rgb = hexToRgb(hex)
      .split(",")
      .map(Number)
      .map((c) => {
        c /= 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }
  const lum1 = luminance(hexA);
  const lum2 = luminance(hexB);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return Number(((brightest + 0.05) / (darkest + 0.05)).toFixed(2));
}

/**
 * Checks if the text/background contrast ratio passes AA compliance.
 * @param fg - Foreground hex, e.g. "#111"
 * @param bg - Background hex, e.g. "#fff"
 * @param isLarge - True if the text is large (>=18pt bold/24px normal)
 */
export function isAACompliant(fg: string, bg: string, isLarge: boolean = false): boolean {
  const ratio = getContrastRatio(fg, bg);
  return isLarge ? ratio >= 3.0 : ratio >= 4.5;
}

/**
 * Generates a visually-random avatar color by name/email seed (stable for same string).
 * @param text - String (e.g., user name or email).
 */
export function getAvatarColor(text: string): string {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = text.charCodeAt(i) + ((hash << 5) - hash);
  }
  const color = `hsl(${hash % 360},70%,${58 + (hash % 13)}%)`;
  return color;
}

const helpers = {
  formatCurrency,
  formatDate,
  truncateText,
  capitalizeWords,
  hexToRgb,
  scrollToId,
  slugify,
  cn,
  isValidEmail,
  isValidPhone,
  isRequired,
  getContrastRatio,
  isAACompliant,
  getAvatarColor,
};

export default helpers