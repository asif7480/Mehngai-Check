const Location = require('../models/Location');

// @desc    Get all locations (optionally grouped by city)
// @route   GET /api/locations
const getLocations = async (req, res, next) => {
  try {
    const { grouped } = req.query;
    const locations = await Location.find({ isActive: true }).sort({ city: 1, area: 1 });

    if (grouped === 'true') {
      // Group locations by city
      const grouped = {};
      locations.forEach((loc) => {
        if (!grouped[loc.city]) {
          grouped[loc.city] = [];
        }
        grouped[loc.city].push({
          _id: loc._id,
          area: loc.area,
        });
      });

      return res.status(200).json({
        success: true,
        data: grouped,
      });
    }

    res.status(200).json({
      success: true,
      count: locations.length,
      data: locations,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getLocations };
