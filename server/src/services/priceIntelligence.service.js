const PriceSubmission = require('../models/PriceSubmission');

/**
 * Calculate the median of a sorted array of numbers.
 */
const calculateMedian = (sortedValues) => {
  const len = sortedValues.length;
  if (len === 0) return 0;

  const mid = Math.floor(len / 2);

  if (len % 2 === 0) {
    return (sortedValues[mid - 1] + sortedValues[mid]) / 2;
  }
  return sortedValues[mid];
};

/**
 * Classify the price verdict based on percentage difference from median.
 */
const classifyVerdict = (percentageDifference) => {
  const absDiff = Math.abs(percentageDifference);

  if (absDiff <= 10) {
    return {
      verdict: 'TYPICAL',
      label: 'Typical Price',
      message: 'This price is within the typical range for your area.',
    };
  }

  if (percentageDifference < -10) {
    if (absDiff > 30) {
      return {
        verdict: 'ANOMALY',
        label: 'Potential Price Anomaly',
        message:
          'This price is significantly lower than recent prices submitted in your area. It may be a special deal or an unusual price.',
      };
    }
    return {
      verdict: 'BELOW_TYPICAL',
      label: 'Below Typical',
      message: `This price is approximately ${absDiff.toFixed(1)}% below recent local prices. This appears to be a good deal.`,
    };
  }

  if (percentageDifference > 10) {
    if (absDiff > 30) {
      return {
        verdict: 'ANOMALY',
        label: 'Potential Price Anomaly',
        message:
          'This price is significantly higher than recent prices submitted in your area. You may want to compare with other shops.',
      };
    }
    return {
      verdict: 'ABOVE_TYPICAL',
      label: 'Above Typical',
      message: `This price is approximately ${absDiff.toFixed(1)}% above the recent local median. Based on recent approved submissions.`,
    };
  }

  return {
    verdict: 'TYPICAL',
    label: 'Typical Price',
    message: 'This price is within the typical range for your area.',
  };
};

/**
 * Get local price statistics for a product in a specific area.
 *
 * @param {string} productId - MongoDB ObjectId of the product
 * @param {string} city - City name
 * @param {string} area - Area name
 * @returns {Object} Price statistics or insufficient data indicator
 */
const getLocalPriceStats = async (productId, city, area) => {
  const submissions = await PriceSubmission.find({
    product: productId,
    city,
    area,
    status: 'approved',
  })
    .select('price submittedAt shopName isSeedData')
    .sort({ price: 1 });

  const submissionCount = submissions.length;

  if (submissionCount < 5) {
    return {
      insufficientData: true,
      submissionCount,
      message: `We currently have ${submissionCount} approved price submission${submissionCount !== 1 ? 's' : ''} for this product in ${area}, ${city}. Submit your price to help improve MehngaiCheck.`,
    };
  }

  const prices = submissions.map((s) => s.price);
  const minimum = prices[0];
  const maximum = prices[prices.length - 1];
  const median = calculateMedian(prices);
  const hasSeedData = submissions.some((s) => s.isSeedData);

  return {
    insufficientData: false,
    minimum,
    maximum,
    median: Math.round(median * 100) / 100,
    submissionCount,
    hasSeedData,
    recentPrices: submissions.slice(-10).map((s) => ({
      price: s.price,
      shopName: s.shopName,
      submittedAt: s.submittedAt,
      isSeedData: s.isSeedData,
    })),
  };
};

/**
 * Check a submitted price against local statistics.
 *
 * @param {string} productId - MongoDB ObjectId of the product
 * @param {string} city - City name
 * @param {string} area - Area name
 * @param {number} submittedPrice - The price to check
 * @returns {Object} Full comparison result with verdict
 */
const checkPrice = async (productId, city, area, submittedPrice) => {
  const stats = await getLocalPriceStats(productId, city, area);

  if (stats.insufficientData) {
    return stats;
  }

  const percentageDifference =
    ((submittedPrice - stats.median) / stats.median) * 100;

  const verdictInfo = classifyVerdict(percentageDifference);

  return {
    insufficientData: false,
    median: stats.median,
    minimum: stats.minimum,
    maximum: stats.maximum,
    submissionCount: stats.submissionCount,
    submittedPrice,
    percentageDifference: Math.round(percentageDifference * 100) / 100,
    hasSeedData: stats.hasSeedData,
    ...verdictInfo,
  };
};

module.exports = { getLocalPriceStats, checkPrice, calculateMedian };
