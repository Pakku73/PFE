

import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { requireRole } from '../../middlewares/rbac.middleware.js';
import { createArticleValidator } from '../../validators/article.validator.js';
import { validate } from '../../middlewares/validate.middleware.js';
import * as articleController from '../../controllers/article.controller.js';

const router = Router();

/* 
   PUBLIC ROUTES
*/

// Récupérer tous les articles publiés
router.get('/', articleController.getArticles);

// Articles de l’utilisateur connecté
router.get('/my', authenticate, articleController.getMyArticles);

// Récupérer un article par id pour édition
router.get('/id/:id', authenticate, articleController.getArticleById);

// Récupérer un article par slug
router.get('/:slug', articleController.getArticle);

/* 
   EDITOR ROUTES
*/

// Créer un article (draft)
router.post(
  '/',
  authenticate,
  requireRole('editor', 'Editor', 'chiefeditor', 'ChiefEditor', 'admin', 'Admin'),
  createArticleValidator,
  validate,
  articleController.createArticle
);

// Modifier un article (uniquement si auteur ou admin)
router.patch(
  '/:id',
  authenticate,
  requireRole('editor', 'Editor', 'chiefeditor', 'ChiefEditor', 'admin', 'Admin'),
  articleController.updateArticle
);

// Soumettre un article pour validation
router.patch(
  '/:id/submit',
  authenticate,
  requireRole('editor', 'Editor', 'chiefeditor', 'ChiefEditor', 'admin', 'Admin'),
  articleController.submitArticle
);

// Marquer un article en correction
router.patch(
  '/:id/to_fix',
  authenticate,
  requireRole('chiefeditor', 'ChiefEditor', 'admin', 'Admin'),
  articleController.requestFixArticle
);

/*
   CHIEF EDITOR ROUTES
*/

// Valider un article
router.patch(
  '/:id/validate',
  authenticate,
  requireRole('chiefeditor', 'ChiefEditor', 'admin', 'Admin'),
  articleController.validateArticle
);

// Publier un article
router.patch(
  '/:id/publish',
  authenticate,
  requireRole('editor', 'Editor', 'chiefeditor', 'ChiefEditor', 'admin', 'Admin'),
  articleController.publishArticle
);

/* 
   ADMIN ROUTES
*/

// Supprimer un article
router.delete(
  '/:id',
  authenticate,
  requireRole('editor', 'Editor', 'chiefeditor', 'ChiefEditor', 'admin', 'Admin'),
  articleController.deleteArticle
);

export default router;