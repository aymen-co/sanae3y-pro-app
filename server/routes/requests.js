'use strict';

const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { createRequest, listMyRequests, getMyRequest } = require('../controllers/requestController');

const router = express.Router();
router.use(requireAuth);
router.post('/', createRequest);
router.get('/mine', listMyRequests);
router.get('/:id', getMyRequest);

module.exports = router;
