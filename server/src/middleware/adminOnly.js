const { ApiError } = require('../utils/ApiError');

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  next(new ApiError(403, 'Access denied. Admin privileges required.'));
};

module.exports = { adminOnly };
