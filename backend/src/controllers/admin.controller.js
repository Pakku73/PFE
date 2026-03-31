import { query } from '../config/database.js';

export const listUsers = async (req, res) => {
  const result = await query(
    `
    SELECT id, email, username, is_active, created_at
    FROM users
    ORDER BY created_at DESC
    `
  );

  res.json(result.rows);
};
