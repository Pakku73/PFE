import { body } from 'express-validator';

export const registerValidator = [
  body('email')
    .isEmail()
    .withMessage('Email invalide')
    .normalizeEmail(),

  body('username')
    .isLength({ min: 3 })
    .withMessage('Le nom d’utilisateur doit faire au moins 3 caractères')
    .trim()
    .escape(),

  body('password')
    .isLength({ min: 8 })
    .withMessage('Le mot de passe doit faire au moins 8 caractères')
    .trim(),
];

export const loginValidator = [
  body('email')
    .optional({ checkFalsy: true })
    .isEmail()
    .withMessage('Email invalide')
    .normalizeEmail(),

  body('username')
    .optional({ checkFalsy: true })
    .isLength({ min: 3 })
    .withMessage('Le nom d’utilisateur doit faire au moins 3 caractères')
    .trim()
    .escape(),

  body('password')
    .notEmpty()
    .withMessage('Le mot de passe est requis')
    .trim(),

  body().custom((value) => {
    if (!value.email && !value.username) {
      throw new Error('Email ou nom d’utilisateur requis');
    }
    return true;
  }),
];