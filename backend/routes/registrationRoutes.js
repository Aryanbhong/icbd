const express = require('express');
const { body } = require('express-validator');

const {
  createRegistration,
  getRegistrations,
} = require('../controllers/registrationController');
const { validateRequest, isValidPhone } = require('../middleware/validate');

const router = express.Router();

const registrationValidationRules = [
  body('categoryId')
    .notEmpty()
    .withMessage('Registration category is required.')
    .isInt()
    .withMessage('Invalid category identifier.'),
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Category name is required.')
    .isLength({ max: 120 })
    .withMessage('Category name must be at most 120 characters.'),
  body('fullName')
    .trim()
    .notEmpty()
    .withMessage('Full name is required.')
    .isLength({ max: 150 })
    .withMessage('Full name must be at most 150 characters.'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required.')
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .toLowerCase(),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required.')
    .custom(isValidPhone)
    .withMessage('Please provide a valid phone number (7 to 15 digits).'),
  body('extraFields')
    .optional()
    .isObject()
    .withMessage('Extra fields must be an object.'),
];

router.post('/', registrationValidationRules, validateRequest, createRegistration);

router.get('/', getRegistrations);

module.exports = router;
