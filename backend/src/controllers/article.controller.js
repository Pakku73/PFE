
import * as articleService from '../services/article.service.js';

export const createArticle = async (req, res, next) => {
  try {
    const article = await articleService.createArticle(req.body, req.user.id);
    res.status(201).json(article);
  } catch (error) {
    next(error);
  }
};

// Récupérer par slug
export const getArticle = async (req, res, next) => {
  try {
    const article = await articleService.getArticleBySlug(req.params.slug);
    if (!article) return res.status(404).json({ error: 'Article not found' });
    res.json(article);
  } catch (error) {
    next(error);
  }
};

export const getArticles = async (req, res, next) => {
  try {
    const articles = await articleService.getAllArticles();
    res.json(articles);
  } catch (error) {
    next(error);
  }
};

export const getMyArticles = async (req, res, next) => {
  try {
    const isAdmin = req.user.roles?.some((role) => ['admin', 'Admin'].includes(role));
    const isChiefEditor = req.user.roles?.some((role) => ['chiefeditor', 'ChiefEditor'].includes(role));
    const articles = isAdmin || isChiefEditor
      ? await articleService.getAllArticlesForAdmin()
      : await articleService.getArticlesByAuthor(req.user.id);
    res.json(articles);
  } catch (error) {
    next(error);
  }
};

export const getArticleById = async (req, res, next) => {
  try {
    const article = await articleService.getArticleById(req.params.id);
    if (!article) return res.status(404).json({ error: 'Article not found' });
    const isAdmin = req.user.roles?.some((role) => ['admin', 'Admin'].includes(role));
    const isChiefEditor = req.user.roles?.some((role) => ['chiefeditor', 'ChiefEditor'].includes(role));
    if (article.author_id !== req.user.id && !isAdmin && !isChiefEditor) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    res.json(article);
  } catch (error) {
    next(error);
  }
};

export const updateArticle = async (req, res, next) => {
  try {
    const updated = await articleService.updateArticle(req.params.id, req.body);
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteArticle = async (req, res, next) => {
  try {
    const article = await articleService.getArticleById(req.params.id);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    const isAdmin = req.user.roles?.some((role) => ['admin', 'Admin'].includes(role));
    const isChiefEditor = req.user.roles?.some((role) => ['chiefeditor', 'ChiefEditor'].includes(role));

    if (!isAdmin && !isChiefEditor && article.author_id !== req.user.id) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    await articleService.deleteArticle(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export const submitArticle = async (req, res, next) => {
  try {
    const article = await articleService.submitArticle(req.params.id, req.user.id);
    res.json(article);
  } catch (error) {
    next(error);
  }
};

export const requestFixArticle = async (req, res, next) => {
  try {
    const article = await articleService.requestFixArticle(req.params.id, req.user.id);
    res.json(article);
  } catch (error) {
    next(error);
  }
};

export const validateArticle = async (req, res, next) => {
  try {
    const article = await articleService.validateArticle(req.params.id, req.user.id);
    res.json(article);
  } catch (error) {
    next(error);
  }
};

export const publishArticle = async (req, res, next) => {
  try {
    const isAdmin = req.user.roles?.some((role) => ['admin', 'Admin'].includes(role));
    const isChiefEditor = req.user.roles?.some((role) => ['ChiefEditor', 'chiefeditor'].includes(role));
    const allowedAuthors = isAdmin || isChiefEditor ? [] : [req.user.id];
    const article = await articleService.publishArticle(req.params.id, req.user.id, allowedAuthors);
    res.json(article);
  } catch (error) {
    next(error);
  }
};