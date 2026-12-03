'use strict';

// Small validation helpers shared by controllers. Each returns an error
// message string, or null when the value is acceptable.

function validatePhone(phone) {
  if (typeof phone !== 'string') return 'Phone number is required.';
  const normalized = phone.replace(/[\s-]/g, '');
  if (!/^\+?\d{8,15}$/.test(normalized)) return 'Enter a valid phone number (8-15 digits).';
  return null;
}

function normalizePhone(phone) {
  return String(phone).replace(/[\s-]/g, '');
}

function validatePassword(password) {
  if (typeof password !== 'string' || password.length < 6) {
    return 'Password must be at least 6 characters.';
  }
  if (password.length > 128) return 'Password is too long.';
  return null;
}

function validateName(name) {
  if (typeof name !== 'string' || name.trim().length < 2) {
    return 'Name must be at least 2 characters.';
  }
  if (name.trim().length > 100) return 'Name is too long.';
  return null;
}

function validatePrice(price) {
  if (price === undefined || price === null || price === '') return null; // optional
  const n = Number(price);
  if (!Number.isFinite(n) || n < 0 || n > 1_000_000) return 'Price must be a number between 0 and 1,000,000.';
  return null;
}

function validateDetails(details) {
  if (typeof details !== 'string' || details.trim().length < 3) {
    return 'Details must be at least 3 characters.';
  }
  if (details.length > 2000) return 'Details are too long (max 2000 characters).';
  return null;
}

module.exports = {
  validatePhone,
  normalizePhone,
  validatePassword,
  validateName,
  validatePrice,
  validateDetails,
};
