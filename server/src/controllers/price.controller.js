const { z } = require('zod');
const PriceSubmission = require('../models/PriceSubmission');
const Product = require('../models/Product');
const { ApiError } = require('../utils/ApiError');
const { getLocalPriceStats, checkPrice } = require('../services/priceIntelligence.service');

const submitPriceSchema = z.object({
  product: z.string().min(1, 'Product is required'),
  city: z.string().min(1, 'City is required'),
  area: z.string().min(1, 'Area is required'),
  price: z.number().positive('Price must be greater than 0'),
  shopName: z.string().optional().default(''),
});

// @desc    Submit a price
// @route   POST /api/prices
const submitPrice = async (req, res, next) => {
  try {
    const validated = submitPriceSchema.parse(req.body);

    // Verify product exists
    const product = await Product.findById(validated.product);
    if (!product) {
      throw new ApiError(404, 'Product not found.');
    }

    // Validate price anomalies against existing global data
    const approvedSubmissions = await PriceSubmission.find({
      product: product._id,
      status: 'approved'
    }).select('price');

    if (approvedSubmissions.length > 0) {
      const prices = approvedSubmissions.map(s => s.price).sort((a, b) => a - b);
      const mid = Math.floor(prices.length / 2);
      const globalMedian = prices.length % 2 === 0
        ? (prices[mid - 1] + prices[mid]) / 2
        : prices[mid];

      // Thresholds: block prices > 3x (300%) or < 0.1x (10%) of the global median
      const maxAllowed = globalMedian * 3;
      const minAllowed = globalMedian * 0.1;

      if (validated.price > maxAllowed) {
        throw new ApiError(
          400,
          `This price (Rs. ${validated.price}) seems unusually high for ${product.name} (typical rate is around Rs. ${Math.round(globalMedian)}). Please double-check your input.`
        );
      }

      if (validated.price < minAllowed) {
        throw new ApiError(
          400,
          `This price (Rs. ${validated.price}) seems unusually low for ${product.name} (typical rate is around Rs. ${Math.round(globalMedian)}). Please double-check your input.`
        );
      }
    } else {
      // Fallback for new products without approved records yet
      if (validated.price > 50000) {
        throw new ApiError(
          400,
          `This price (Rs. ${validated.price}) exceeds the safety threshold for everyday products. Please double-check.`
        );
      }
    }

    const submission = await PriceSubmission.create({
      ...validated,
      submittedBy: req.user._id,
    });

    const populated = await submission.populate([
      { path: 'product', select: 'name quantity unit' },
      { path: 'submittedBy', select: 'name' },
    ]);

    res.status(201).json({
      success: true,
      message: 'Price submitted successfully. It will be reviewed shortly.',
      data: populated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get approved prices for a product (filtered by location)
// @route   GET /api/prices/product/:productId
const getProductPrices = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const { city, area } = req.query;

    const query = { product: productId, status: 'approved' };
    if (city) query.city = city;
    if (area) query.area = area;

    const prices = await PriceSubmission.find(query)
      .populate('submittedBy', 'name')
      .sort({ submittedAt: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      count: prices.length,
      data: prices,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Compare price for a product in an area
// @route   GET /api/prices/compare/:productId
const comparePrices = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const { city, area, price } = req.query;

    if (!city || !area) {
      throw new ApiError(400, 'City and area are required.');
    }

    // If a price is provided, do a full comparison
    if (price) {
      const result = await checkPrice(productId, city, area, parseFloat(price));
      return res.status(200).json({
        success: true,
        data: result,
      });
    }

    // Otherwise, just return stats
    const stats = await getLocalPriceStats(productId, city, area);
    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user's submissions
// @route   GET /api/prices/my-submissions
const getMySubmissions = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    const query = { submittedBy: req.user._id };
    if (status) query.status = status;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await PriceSubmission.countDocuments(query);

    const submissions = await PriceSubmission.find(query)
      .populate('product', 'name quantity unit')
      .sort({ submittedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: submissions.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      data: submissions,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { submitPrice, getProductPrices, comparePrices, getMySubmissions };
