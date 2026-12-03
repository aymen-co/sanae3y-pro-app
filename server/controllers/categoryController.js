'use strict';

function listCategories(req, res) {
  const db = req.app.locals.db;
  const rows = db
    .prepare('SELECT id, label, min_price AS minPrice FROM categories ORDER BY sort_order')
    .all();
  res.json({ categories: rows });
}

module.exports = { listCategories };
