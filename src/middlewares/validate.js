const { body, param, validationResult } = require('express-validator');

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

const validateRegister = [
  body('email').isEmail().withMessage('Email inválido').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Senha deve ter ao menos 6 caracteres'),
  handleValidation
];

const validateLogin = [
  body('email').isEmail().withMessage('Email inválido').normalizeEmail(),
  body('password').exists({ checkFalsy: true }).withMessage('Senha é obrigatória'),
  handleValidation
];

const validateCreateTask = [
  param('projectId').toInt().isInt({ gt: 0 }).withMessage('projectId deve ser um inteiro positivo'),
  body('title').exists().withMessage('title é obrigatório').isString().withMessage('title deve ser uma string').isLength({ min: 1 }).withMessage('title não pode ser vazio').trim(),
  body('description').optional().isString().withMessage('description deve ser uma string').trim(),
  body('status').optional().isIn(['todo', 'in_progress', 'done']).withMessage('status inválido').customSanitizer(v => v.toLowerCase()),
  handleValidation
];

const validateUpdateTask = [
  param('id').toInt().isInt({ gt: 0 }).withMessage('id da task deve ser inteiro positivo'),
  body('title').optional().isString().withMessage('title deve ser uma string').isLength({ min: 1 }).withMessage('title não pode ser vazio').trim(),
  body('description').optional().isString().withMessage('description deve ser uma string').trim(),
  body('status').optional().isIn(['todo', 'in_progress', 'done']).withMessage('status inválido').customSanitizer(v => v.toLowerCase()),
  handleValidation
];

const validateDeleteTask = [
  param('id').toInt().isInt({ gt: 0 }).withMessage('id da task deve ser inteiro positivo'),
  handleValidation
];

module.exports = {
  validateCreateTask,
  validateUpdateTask,
  validateDeleteTask,
  validateRegister,
  validateLogin
};
