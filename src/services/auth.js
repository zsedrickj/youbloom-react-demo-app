// Mock login: the only accepted number, as the task describes.
export const VALID_PHONE = '+254712345678';

// Returns an error message, or null when the number is accepted.
export function checkLogin(input) {
  const phone = (input ?? '').trim();
  if (!phone) return 'Phone number is required.';
  if (!phone.startsWith('+')) return 'Start with your country code, e.g. +254.';
  if (!/^\+\d{9,15}$/.test(phone)) return 'Enter a valid phone number: + followed by 9 to 15 digits.';
  if (phone !== VALID_PHONE) return 'This number is not registered. Try +254712345678.';
  return null;
}
