const express = require('express');
const router = express.Router();
const { submitPrice, getProductPrices, comparePrices, getMySubmissions } = require('../controllers/price.controller');
const { protect } = require('../middleware/auth');

router.post('/', protect, submitPrice);
router.get('/my-submissions', protect, getMySubmissions);
router.get('/product/:productId', getProductPrices);
router.get('/compare/:productId', comparePrices);

module.exports = router;
