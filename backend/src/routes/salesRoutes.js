const express = require('express');
const router = express.Router();
const salesController = require('../controllers/salesController');

// Get sales with search, filter, sort, and pagination
router.get('/', salesController.getSales);

// Get available filter options
router.get('/filters', salesController.getFilterOptions);

// Get sales statistics
router.get('/stats', salesController.getSalesStats);

module.exports = router;