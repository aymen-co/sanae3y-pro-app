'use strict';

const express = require('express');

const router = express.Router();
router.get('/health', (req, res) => res.json({ status: 'ok' }));
router.use('/auth', require('./auth'));
router.use('/categories', require('./categories'));
router.use('/requests', require('./requests'));
router.use('/orders', require('./orders'));
router.use('/profile', require('./profile'));

module.exports = router;
