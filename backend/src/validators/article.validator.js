import { body } from 'express-validator';

export const createArticleValidator = [
  body('title')
    .isLength({ min: 5, max: 300 })
    .trim()
    .escape(),

  body('content')
    .custom((value) => {
      if (!value) return false;
      if (typeof value === 'string') return value.trim().length > 0;
      if (typeof value === 'object') return Array.isArray(value.blocks) && value.blocks.length > 0;
      return false;
    })
    .withMessage('Le contenu est requis'),

  body('chapo')
    .optional()
    .trim(),

  body('status')
    .optional()
    .isIn(['draft', 'in_review', 'to_fix', 'validated', 'published'])
    .withMessage('Statut invalide'),
];