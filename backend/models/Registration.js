const mongoose = require('mongoose');

const REGISTRATION_STATUSES = ['pending', 'verified', 'rejected'];

const registrationSchema = new mongoose.Schema(
  {
    categoryId: {
      type: Number,
      required: [true, 'Registration category is required'],
    },
    category: {
      type: String,
      required: [true, 'Category name is required'],
      trim: true,
      maxlength: [120, 'Category name cannot exceed 120 characters'],
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: [150, 'Full name cannot exceed 150 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      maxlength: [254, 'Email address is too long'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: [25, 'Phone number is too long'],
    },
    extraFields: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    status: {
      type: String,
      enum: {
        values: REGISTRATION_STATUSES,
        message: 'Status must be pending, verified, or rejected',
      },
      default: 'pending',
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: true },
  }
);

module.exports = mongoose.model('Registration', registrationSchema);
module.exports.REGISTRATION_STATUSES = REGISTRATION_STATUSES;
