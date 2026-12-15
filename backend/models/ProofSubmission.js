const mongoose = require('mongoose');

const PROOF_CATEGORIES = [
  'Author (Academic)',
  'Research Scholar',
  'Student',
  'Industry Delegate',
  'Co-Author',
  'Other',
];

const PROOF_STATUSES = ['pending', 'verified', 'rejected'];

const proofSubmissionSchema = new mongoose.Schema(
  {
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
    category: {
      type: String,
      required: [true, 'Registration category is required'],
      enum: {
        values: PROOF_CATEGORIES,
        message: 'Invalid registration category',
      },
      default: 'Author (Academic)',
    },
    utrNumber: {
      type: String,
      required: [true, 'UTR / Transaction ID is required'],
      trim: true,
      maxlength: [100, 'UTR / Transaction ID cannot exceed 100 characters'],
    },
    paymentDate: {
      type: String,
      required: [true, 'Payment date is required'],
      trim: true,
    },
    amountPaid: {
      type: Number,
      required: [true, 'Amount paid is required'],
      min: [1, 'Amount paid must be at least 1'],
    },
    remarks: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Remarks cannot exceed 1000 characters'],
    },
    proofFileName: {
      type: String,
      required: [true, 'Original proof filename is required'],
    },
    proofFilePath: {
      type: String,
      required: [true, 'Proof file path is required'],
    },
    proofFileUrl: {
      type: String,
      required: [true, 'Proof file URL is required'],
    },
    proofFileMimeType: {
      type: String,
      required: [true, 'Proof file MIME type is required'],
    },
    proofFileSize: {
      type: Number,
      required: [true, 'Proof file size is required'],
    },
    registrationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Registration',
      default: null,
    },
    status: {
      type: String,
      enum: {
        values: PROOF_STATUSES,
        message: 'Status must be pending, verified, or rejected',
      },
      default: 'pending',
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: true },
  }
);

module.exports = mongoose.model('ProofSubmission', proofSubmissionSchema);
module.exports.PROOF_CATEGORIES = PROOF_CATEGORIES;
module.exports.PROOF_STATUSES = PROOF_STATUSES;
