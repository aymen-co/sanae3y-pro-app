'use strict';

const bcrypt = require('bcryptjs');
const { signToken } = require('../middleware/auth');
const {
  validatePhone,
  normalizePhone,
  validatePassword,
  validateName,
} = require('../middleware/validate');

function publicUser(row) {
  return { id: row.id, name: row.name, phone: row.phone, createdAt: row.created_at };
}

function register(req, res) {
  const { name, phone, password } = req.body || {};
  const error =
    validateName(name) || validatePhone(phone) || validatePassword(password);
  if (error) return res.status(400).json({ error });

  const db = req.app.locals.db;
  const normalizedPhone = normalizePhone(phone);
  const existing = db.prepare('SELECT id FROM users WHERE phone = ?').get(normalizedPhone);
  if (existing) {
    return res.status(409).json({ error: 'An account with this phone number already exists.' });
  }

  const hash = bcrypt.hashSync(password, 10);
  const { lastInsertRowid } = db
    .prepare('INSERT INTO users (name, phone, password_hash) VALUES (?, ?, ?)')
    .run(name.trim(), normalizedPhone, hash);
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(lastInsertRowid);
  return res.status(201).json({ token: signToken(user.id), user: publicUser(user) });
}

function login(req, res) {
  const { phone, password } = req.body || {};
  if (validatePhone(phone) || typeof password !== 'string' || !password) {
    return res.status(400).json({ error: 'Phone and password are required.' });
  }

  const db = req.app.locals.db;
  const user = db.prepare('SELECT * FROM users WHERE phone = ?').get(normalizePhone(phone));
  // Same response for unknown phone and wrong password so the endpoint does
  // not reveal which accounts exist.
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Incorrect phone number or password.' });
  }
  return res.json({ token: signToken(user.id), user: publicUser(user) });
}

module.exports = { register, login };
