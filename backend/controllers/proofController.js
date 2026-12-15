const ProofSubmission = require('../models/ProofSubmission');
const { cleanupUploadedFile } = require('../middleware/errorHandler');

/**
 * POST /api/proof-submissions
 * Store payment proof details and uploaded receipt file.
 */
const createProofSubmission = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Payment proof file (JPG, PNG, or PDF) is required.',
        data: null,
      });
    }

    const {
      fullName,
      email,
      phone,
      category,
      utrNumber,
      paymentDate,
      amountPaid,
      remarks,
      registrationId,
    } = req.body;

    const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

    const submission = await ProofSubmission.create({
      fullName,
      email: email.trim().toLowerCase(),
      phone,
      category: category || 'Author (Academic)',
      utrNumber,
      paymentDate,
      amountPaid: Number(amountPaid),
      remarks: remarks || '',
      proofFileName: req.file.originalname,
      proofFilePath: `/uploads/${req.file.filename}`,
      proofFileUrl: fileUrl,
      proofFileMimeType: req.file.mimetype,
      proofFileSize: req.file.size,
      registrationId: registrationId || null,
      status: 'pending',
    });

    return res.status(201).json({
      success: true,
      message: 'Payment proof submitted successfully.',
      data: submission,
    });
  } catch (error) {
    if (req.file) {
      cleanupUploadedFile(req.file);
    }
    return next(error);
  }
};

/**
 * GET /api/proof-submissions
 * Admin endpoint to list payment proof submissions, optionally filtered by status.
 */
const getProofSubmissions = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }

    const submissions = await ProofSubmission.find(filter).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      message: 'Proof submissions retrieved successfully.',
      data: submissions,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * PATCH /api/proof-submissions/:id/status
 * Admin endpoint to update verification status (pending | verified | rejected).
 */
const updateProofStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updated = await ProofSubmission.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Proof submission not found.',
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: `Submission status updated to "${status}".`,
      data: updated,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createProofSubmission,
  getProofSubmissions,
  updateProofStatus,
};
