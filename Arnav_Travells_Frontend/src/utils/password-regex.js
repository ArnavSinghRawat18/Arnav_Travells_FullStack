export const validatePassword = (password) => {
  if (!password) return false;
  // Relaxed to align with backend rule (>=6 chars). Keep stronger rule as optional advisory.
  return password.length >= 6;
};
