const express = require('express');
const router = express.Router();
const { getAllPrices, approvePrice, rejectPrice, getDashboardStats, getAllUsers } = require('../controllers/admin.controller');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/adminOnly');

// All routes require admin access
router.use(protect, adminOnly);

router.get('/stats', getDashboardStats);
router.get('/prices', getAllPrices);
router.patch('/prices/:id/approve', approvePrice);
router.patch('/prices/:id/reject', rejectPrice);
router.get('/users', getAllUsers);

module.exports = router;
