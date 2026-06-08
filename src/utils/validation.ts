export const allowOnlyLetters = (value: string): string => {
  return value.replace(/[^a-zA-Z\s]/g, "");
};

export const allowOnlyNumbers = (
  value: string,
  maxLength: number = 10,
): string => {
  return value.replace(/[^0-9]/g, "").slice(0, maxLength);
};

export const allowAddress = (value: string, maxLength: number = 50): string => {
  return value.replace(/[^a-zA-Z0-9\s,./-]/g, "").slice(0, maxLength);
};

export const isValidEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};