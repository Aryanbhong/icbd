const Registration = require('../models/Registration');

/**
 * Sanitize a single free-form extra field value.
 */
const sanitizeField = (value, max = 200) => {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
};

/**
 * POST /api/registrations
 * Store a category-specific registration submission in MongoDB.
 */
const createRegistration = async (req, res, next) => {
  try {
    const { categoryId, category, fullName, email, phone, extraFields } =
      req.body;

    const cleanExtra = {};
    if (extraFields && typeof extraFields === 'object') {
      Object.entries(extraFields).forEach(([key, value]) => {
        const safeKey = String(key).trim().slice(0, 50);
        if (safeKey) {
          cleanExtra[safeKey] = sanitizeField(value);
        }
      });
    }

    const registration = await Registration.create({
      categoryId: Number(categoryId),
      category,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      extraFields: cleanExtra,
      status: 'pending',
    });

    return res.status(201).json({
      success: true,
      message: 'Registration saved successfully.',
      data: registration,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /api/registrations
 * Admin endpoint to list all registrations, newest first.
 */
const getRegistrations = async (_req, res, next) => {
  try {
    const registrations = await Registration.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: 'Registrations retrieved successfully.',
      data: registrations,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createRegistration,
  getRegistrations,
};
