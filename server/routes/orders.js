'use strict';

const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { listMyOrders, cancelOrder } = require('../controllers/orderController');

const router = express.Router();
router.use(requireAuth);
router.get('/', listMyOrders);
router.post('/:id/cancel', cancelOrder);

module.exports = router;
