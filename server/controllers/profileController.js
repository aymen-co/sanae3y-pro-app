'use strict';

const { validateName } = require('../middleware/validate');

function getProfile(req, res) {
  const db = req.app.locals.db;
  const user = db.prepare('SELECT id, name, phone, created_at FROM users WHERE id = ?').get(req.userId);
  if (!user) return res.status(404).json({ error: 'User not found.' });
  res.json({ user: toJson(user) });
}

function updateProfile(req, res) {
  const { name } = req.body || {};
  const error = validateName(name);
  if (error) return res.status(400).json({ error });

  const db = req.app.locals.db;
  const result = db.prepare('UPDATE users SET name = ? WHERE id = ?').run(name.trim(), req.userId);
  if (result.changes === 0) return res.status(404).json({ error: 'User not found.' });
  const user = db.prepare('SELECT id, name, phone, created_at FROM users WHERE id = ?').get(req.userId);
  res.json({ user: toJson(user) });
}

function toJson(row) {
  return { id: row.id, name: row.name, phone: row.phone, createdAt: row.created_at };
}

module.exports = { getProfile, updateProfile };
