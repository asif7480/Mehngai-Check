const PriceSubmission = require('../models/PriceSubmission');
const Product = require('../models/Product');
const Category = require('../models/Category');
const User = require('../models/User');
const Location = require('../models/Location');
const { ApiError } = require('../utils/ApiError');

// @desc    Get all price submissions (admin)
// @route   GET /api/admin/prices
const getAllPrices = async (req, res, next) => {
  try {
    const { status, product, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status) query.status = status;
    if (product) query.product = product;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await PriceSubmission.countDocuments(query);

    const submissions = await PriceSubmission.find(query)
      .populate('product', 'name quantity unit')
      .populate('submittedBy', 'name email')
      .populate('reviewedBy', 'name')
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

// @desc    Approve a price submission
// @route   PATCH /api/admin/prices/:id/approve
const approvePrice = async (req, res, next) => {
  try {
    const submission = await PriceSubmission.findById(req.params.id);

    if (!submission) {
      throw new ApiError(404, 'Price submission not found.');
    }

    submission.status = 'approved';
    submission.reviewedBy = req.user._id;
    submission.reviewedAt = new Date();
    await submission.save();

    const populated = await submission.populate([
      { path: 'product', select: 'name quantity unit' },
      { path: 'submittedBy', select: 'name email' },
      { path: 'reviewedBy', select: 'name' },
    ]);

    res.status(200).json({
      success: true,
      message: 'Price submission approved.',
      data: populated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Reject a price submission
// @route   PATCH /api/admin/prices/:id/reject
const rejectPrice = async (req, res, next) => {
  try {
    const submission = await PriceSubmission.findById(req.params.id);

    if (!submission) {
      throw new ApiError(404, 'Price submission not found.');
    }

    submission.status = 'rejected';
    submission.reviewedBy = req.user._id;
    submission.reviewedAt = new Date();
    await submission.save();

    const populated = await submission.populate([
      { path: 'product', select: 'name quantity unit' },
      { path: 'submittedBy', select: 'name email' },
      { path: 'reviewedBy', select: 'name' },
    ]);

    res.status(200).json({
      success: true,
      message: 'Price submission rejected.',
      data: populated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalProducts,
      totalCategories,
      totalUsers,
      totalLocations,
      pendingPrices,
      approvedPrices,
      rejectedPrices,
    ] = await Promise.all([
      Product.countDocuments(),
      Category.countDocuments(),
      User.countDocuments(),
      Location.countDocuments(),
      PriceSubmission.countDocuments({ status: 'pending' }),
      PriceSubmission.countDocuments({ status: 'approved' }),
      PriceSubmission.countDocuments({ status: 'rejected' }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalProducts,
        totalCategories,
        totalUsers,
        totalLocations,
        pendingPrices,
        approvedPrices,
        rejectedPrices,
        totalPrices: pendingPrices + approvedPrices + rejectedPrices,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all users (admin)
// @route   GET /api/admin/users
const getAllUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await User.countDocuments();

    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: users.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllPrices, approvePrice, rejectPrice, getDashboardStats, getAllUsers };
