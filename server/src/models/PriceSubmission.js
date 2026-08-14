const mongoose = require('mongoose');

const priceSubmissionSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: [true, 'Product is required'],
  },
  city: {
    type: String,
    required: [true, 'City is required'],
    trim: true,
  },
  area: {
    type: String,
    required: [true, 'Area is required'],
    trim: true,
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0.01, 'Price must be greater than 0'],
  },
  shopName: {
    type: String,
    trim: true,
    default: '',
  },
  submittedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Submitter is required'],
  },
  submittedAt: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  reviewedAt: {
    type: Date,
    default: null,
  },
  isSeedData: {
    type: Boolean,
    default: false,
  },
});

// Index for the price comparison engine — fast lookups by product + location + status
priceSubmissionSchema.index({ product: 1, city: 1, area: 1, status: 1 });

// Index for user's own submissions
priceSubmissionSchema.index({ submittedBy: 1, submittedAt: -1 });

module.exports = mongoose.model('PriceSubmission', priceSubmissionSchema);
