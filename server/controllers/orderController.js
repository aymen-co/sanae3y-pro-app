'use strict';

function listMyOrders(req, res) {
  const { status } = req.query;
  if (status && !['current', 'completed', 'canceled'].includes(status)) {
    return res.status(400).json({ error: 'status must be one of: current, completed, canceled.' });
  }
  const db = req.app.locals.db;
  const rows = status
    ? db.prepare('SELECT * FROM orders WHERE user_id = ? AND status = ? ORDER BY id DESC').all(req.userId, status)
    : db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC').all(req.userId);
  res.json({ orders: rows.map(toJson) });
}

// The customer cancels an open order; its service request is canceled too.
function cancelOrder(req, res) {
  const db = req.app.locals.db;
  const order = db
    .prepare('SELECT * FROM orders WHERE id = ? AND user_id = ?')
    .get(Number(req.params.id), req.userId);
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.status !== 'current') {
    return res.status(409).json({ error: 'Only a current order can be canceled.' });
  }

  db.exec('BEGIN');
  try {
    db.prepare(
      "UPDATE orders SET status = 'canceled', updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?"
    ).run(order.id);
    if (order.request_id) {
      db.prepare("UPDATE service_requests SET status = 'canceled' WHERE id = ?").run(order.request_id);
    }
    db.exec('COMMIT');
  } catch (err) {
    try {
      db.exec('ROLLBACK');
    } catch {
      // already rolled back
    }
    throw err;
  }
  const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(order.id);
  res.json({ order: toJson(updated) });
}

function toJson(row) {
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

module.exports = { listMyOrders, cancelOrder };
