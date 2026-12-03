'use strict';

// Central configuration. Values come from the environment; .env is loaded
// when present (see .env.example). Never commit real secrets.

try {
  require('dotenv').config();
} catch {
  // dotenv is only a convenience for local development.
}

const path = require('path');

const config = {
  env: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 4000),
  // ':memory:' is used by the test suite.
  dbPath: process.env.DB_PATH || path.join(__dirname, 'data', 'sanae3y.db'),
  jwtSecret: process.env.JWT_SECRET || '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
};

if (!config.jwtSecret) {
  if (config.env === 'production') {
    throw new Error('JWT_SECRET must be set in production. See .env.example.');
  }
  // Development-only fallback so the demo runs out of the box.
  config.jwtSecret = 'development-only-insecure-secret';
  console.warn('[config] JWT_SECRET not set; using an insecure development fallback. Do not use in production.');
}

module.exports = config;
