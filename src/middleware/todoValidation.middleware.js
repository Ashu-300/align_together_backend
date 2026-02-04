const { body, validationResult } = require("express-validator");

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array(),
    });
  }
  next();
};

const validateCreateTodo = [
  body("title").notEmpty().withMessage("Title is required"),
  body("description").optional().isString().withMessage("Description must be a string"),
  body("dueDate").optional().isISO8601().withMessage("Due date must be a valid ISO 8601 date"),
  handleValidationErrors,
];

const validateUpdateTodo = [
  body("title").optional().notEmpty().withMessage("Title cannot be empty"),
  body("description").optional().isString().withMessage("Description must be a string"),
  body("dueDate").optional().isISO8601().withMessage("Due date must be a valid ISO 8601 date"),
  handleValidationErrors,
];

module.exports = {
  validateCreateTodo,
  validateUpdateTodo,
};
