'use strict';

const { validateDetails, validatePrice } = require('../middleware/validate');

// Creating a service request opens an order for it in the same transaction,
// so the customer can follow the job on the orders screen right away.
function createRequest(req, res) {
  const { categoryId, details, price } = req.body || {};
  const error = validateDetails(details) || validatePrice(price);
  if (error) return res.status(400).json({ error });
  if (typeof categoryId !== 'string' || !categoryId) {
    return res.status(400).json({ error: 'categoryId is required.' });
  }

  const db = req.app.locals.db;
  const category = db.prepare('SELECT id FROM categories WHERE id = ?').get(categoryId);
  if (!category) return res.status(400).json({ error: 'Unknown category.' });

  const priceValue = price === undefined || price === null || price === '' ? null : Number(price);
  const insertRequest = db.prepare(
    'INSERT INTO service_requests (user_id, category_id, details, price) VALUES (?, ?, ?, ?)'
  );
  const insertOrder = db.prepare(
    "INSERT INTO orders (user_id, request_id, category_id, details, price, status) VALUES (?, ?, ?, ?, ?, 'current')"
  );

  db.exec('BEGIN');
  try {
    const requestId = insertRequest.run(req.userId, categoryId, details.trim(), priceValue).lastInsertRowid;
    const orderId = insertOrder.run(req.userId, requestId, categoryId, details.trim(), priceValue).lastInsertRowid;
    db.exec('COMMIT');
    const request = db.prepare('SELECT * FROM service_requests WHERE id = ?').get(requestId);
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
    return res.status(201).json({ request: toJson(request), order: orderToJson(order) });
  } catch (err) {
    try {
      db.exec('ROLLBACK');
    } catch {
      // already rolled back
    }
    throw err;
  }
}

function listMyRequests(req, res) {
  const db = req.app.locals.db;
  const rows = db
    .prepare('SELECT * FROM service_requests WHERE user_id = ? ORDER BY id DESC')
    .all(req.userId);
  res.json({ requests: rows.map(toJson) });
}

function getMyRequest(req, res) {
  const db = req.app.locals.db;
  const row = db
    .prepare('SELECT * FROM service_requests WHERE id = ? AND user_id = ?')
    .get(Number(req.params.id), req.userId);
  if (!row) return res.status(404).json({ error: 'Request not found.' });
  res.json({ request: toJson(row) });
}

function orderToJson(row) {
  return {
    id: row.id,
    requestId: row.request_id,
    categoryId: row.category_id,
    details: row.details,
    price: row.price,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toJson(row) {
  return {
    id: row.id,
    categoryId: row.category_id,
    details: row.details,
    price: row.price,
    status: row.status,
    createdAt: row.created_at,
  };
}

module.exports = { createRequest, listMyRequests, getMyRequest };
