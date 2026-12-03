'use strict';

// Seed script: inserts categories and (outside tests) a demo user with two
// sample orders. Idempotent - safe to run repeatedly.

const bcrypt = require('bcryptjs');
const config = require('../config');
const { openDatabase } = require('./connection');
const { categories, demoUser, demoRequests } = require('./seed-data');

function seedCategories(db) {
  const insert = db.prepare(
    'INSERT INTO categories (id, label, min_price, sort_order) VALUES (?, ?, ?, ?) ' +
      'ON CONFLICT(id) DO UPDATE SET label = excluded.label, min_price = excluded.min_price, sort_order = excluded.sort_order'
  );
  categories.forEach((c, i) => insert.run(c.id, c.label, c.minPrice, i));
  return categories.length;
}

function seedDemoUser(db) {
  const existing = db.prepare('SELECT id FROM users WHERE phone = ?').get(demoUser.phone);
  let userId;
  if (existing) {
    userId = existing.id;
  } else {
    const hash = bcrypt.hashSync(demoUser.password, 10);
    userId = db
      .prepare('INSERT INTO users (name, phone, password_hash) VALUES (?, ?, ?)')
      .run(demoUser.name, demoUser.phone, hash).lastInsertRowid;
  }

  const hasRequests = db.prepare('SELECT COUNT(*) AS n FROM service_requests WHERE user_id = ?').get(userId).n;
  if (hasRequests === 0) {
    const insertRequest = db.prepare(
      'INSERT INTO service_requests (user_id, category_id, details, price) VALUES (?, ?, ?, ?)'
    );
    const insertOrder = db.prepare(
      'INSERT INTO orders (user_id, request_id, category_id, details, price, status) VALUES (?, ?, ?, ?, ?, ?)'
    );
    for (const r of demoRequests) {
      const requestId = insertRequest.run(userId, r.categoryId, r.details, r.price).lastInsertRowid;
      insertOrder.run(userId, requestId, r.categoryId, r.details, r.price, r.orderStatus);
    }
  }
  return userId;
}

function seed(db, { withDemoUser = true } = {}) {
  const count = seedCategories(db);
  if (withDemoUser) seedDemoUser(db);
  return count;
}

if (require.main === module) {
  const db = openDatabase(config.dbPath);
  const count = seed(db);
  console.log(`Seeded ${count} categories and demo user "${demoUser.name}" (${demoUser.phone}).`);
  db.close();
}

module.exports = { seed };
