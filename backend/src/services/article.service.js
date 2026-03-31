import { pool } from '../config/database.js';
import slugify from '../utils/slugify.js';

export const createArticle = async (data, authorId) => {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const slug = slugify(data.title);
    const content = typeof data.content === 'object' ? JSON.stringify(data.content) : data.content;

    const result = await client.query(
      `
      INSERT INTO articles
      (title, slug, chapo, content, status, author_id, featured_image)
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *
      `,
      [
        data.title,
        slug,
        data.chapo,
        content,
        data.status || 'draft',
        authorId,
        data.featured_image || null,
      ]
    );

    await client.query('COMMIT');

    return result.rows[0];

  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

export const getAllArticles = async () => {
  const result = await pool.query(
    `SELECT * FROM articles WHERE status = 'published' ORDER BY published_at DESC NULLS LAST, created_at DESC`
  );
  return result.rows;
};

export const getAllArticlesForAdmin = async () => {
  const result = await pool.query(
    `SELECT * FROM articles ORDER BY created_at DESC`
  );
  return result.rows;
};

export const getArticleBySlug = async (slug) => {
  const result = await pool.query(
    `SELECT * FROM articles WHERE slug = $1 AND status = 'published'`,
    [slug]
  );
  return result.rows[0];
};

export const getArticleById = async (id) => {
  const result = await pool.query(
    `SELECT * FROM articles WHERE id = $1`,
    [id]
  );
  return result.rows[0];
};

export const getArticlesByAuthor = async (authorId) => {
  const result = await pool.query(
    `SELECT * FROM articles WHERE author_id = $1 ORDER BY created_at DESC`,
    [authorId]
  );
  return result.rows;
};

export const updateArticle = async (id, data) => {
  const content = typeof data.content === 'object' ? JSON.stringify(data.content) : data.content;
  const result = await pool.query(
    `UPDATE articles SET title=$1, chapo=$2, content=$3, status=$4, featured_image=$5, updated_at=now()
     WHERE id=$6 RETURNING *`,
    [data.title, data.chapo, content, data.status || 'draft', data.featured_image || null, id]
  );
  return result.rows[0];
};

export const deleteArticle = async (id) => {
  await pool.query('DELETE FROM articles WHERE id=$1', [id]);
};

export const submitArticle = async (articleId, userId) => {
  const articleRes = await pool.query('SELECT * FROM articles WHERE id = $1', [articleId]);
  const article = articleRes.rows[0];
  if (!article) throw Object.assign(new Error('Article not found'), { status: 404 });
  if (article.author_id !== userId) throw Object.assign(new Error('Forbidden'), { status: 403 });
  if (article.status === 'published') throw Object.assign(new Error('Cannot submit published article'), { status: 400 });

  const result = await pool.query(
    `UPDATE articles SET status = 'in_review', updated_at = now() WHERE id = $1 RETURNING *`,
    [articleId]
  );
  return result.rows[0];
};

export const requestFixArticle = async (articleId, userId) => {
  const articleRes = await pool.query('SELECT * FROM articles WHERE id = $1', [articleId]);
  const article = articleRes.rows[0];
  if (!article) throw Object.assign(new Error('Article not found'), { status: 404 });
  if (article.status !== 'in_review') throw Object.assign(new Error('Only articles in review can be marked to fix'), { status: 400 });

  const result = await pool.query(
    `UPDATE articles SET status = 'to_fix', updated_at = now() WHERE id = $1 RETURNING *`,
    [articleId]
  );
  return result.rows[0];
};

export const validateArticle = async (articleId, userId) => {
  const articleRes = await pool.query('SELECT * FROM articles WHERE id = $1', [articleId]);
  const article = articleRes.rows[0];
  if (!article) throw Object.assign(new Error('Article not found'), { status: 404 });
  if (article.status !== 'in_review' && article.status !== 'to_fix') {
    throw Object.assign(new Error('Article must be in review or to_fix to validate'), { status: 400 });
  }

  const result = await pool.query(
    `UPDATE articles SET status = 'validated', updated_at = now() WHERE id = $1 RETURNING *`,
    [articleId]
  );
  return result.rows[0];
};

export const publishArticle = async (articleId, userId, allowedAuthors = []) => {
  const articleRes = await pool.query('SELECT * FROM articles WHERE id = $1', [articleId]);
  const article = articleRes.rows[0];
  if (!article) throw Object.assign(new Error('Article not found'), { status: 404 });
  if (article.status !== 'validated') {
    throw Object.assign(new Error('Only validated articles can be published'), { status: 400 });
  }
  if (allowedAuthors.length > 0 && !allowedAuthors.includes(article.author_id)) {
    throw Object.assign(new Error('Forbidden'), { status: 403 });
  }

  const result = await pool.query(
    `UPDATE articles SET status = 'published', published_at = now(), updated_at = now() WHERE id = $1 RETURNING *`,
    [articleId]
  );
  return result.rows[0];
};