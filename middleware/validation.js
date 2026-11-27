
const Joi = require("joi");

const email = Joi.string()
.trim()
.lowercase()
.email()
.required()
.messages({
  "string.empty": "Email is required",
  "string.email": "Please provide a valid email address",
  "any.required": "Email is required",
});

const otp = Joi.string()
.length(6)
.pattern(/^[0-9]+$/)
.required()
.messages({
  "string.length": "OTP must be exactly 6 digits",
  "string.pattern.base": "OTP must contain only numbers",
  "any.required": "OTP is required",
});

const newPassword = Joi.string()
.min(8)
.max(64)
.required()
.messages({
  "string.min": "Password must be at least 8 characters",
  "any.required": "Password is required",
});

exports.registerSchema = Joi.object({
  firstName: Joi.string().trim().min(2).required(),
  lastName: Joi.string().trim().min(2).required(),
  email,
  password: newPassword,
});

exports.verifyEmailSchema = Joi.object({ email, otp });

exports.loginSchema = Joi.object({
  email,
  password: Joi.string()
  .required()
  .messages({
    "string.empty": "Password is required",
    "any.required": "Password is required",
  }),
});

exports.forgotPasswordSchema = Joi.object({ email });

exports.resetPasswordSchema = Joi.object({
  email,
  otp,
  newPassword,
});

exports.onboardingSchema = Joi.object({
  phoneNumber: Joi.string()
    .pattern(/^\+?[0-9]{10,15}$/)
    .required()
    .messages({
      "string.pattern.base": "Phone number must be 10 to 15 digits (a leading + is allowed)",
      "any.required": "Phone number is required",
    }),
  gender: Joi.string()
  .valid("male", "female")
  .required()
  .messages({
    "any.only": "Gender must be male, female ",
    "any.required": "Gender is required",
  }),
  dateOfBirth: Joi.date()
  .iso()
  .max("now")
  .required()
  .messages({
    "date.base": "Date of birth must be a valid date",
    "date.format": "Use the format YYYY-MM-DD",
    "date.max": "Date of birth cannot be in the future",
    "any.required": "Date of birth is required",
  }),
  profilePicture: Joi.string()
  .uri().optional()
  .messages({
    "string.uri": "Profile picture must be a valid URL",
  }),
});