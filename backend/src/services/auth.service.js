import { query } from '../config/database.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from '../utils/jwt.js';

export const register = async ({ email, username, password }) => {
  const passwordHash = await hashPassword(password);

  const res = await query(
    `INSERT INTO users (email, username, password_hash)
     VALUES ($1, $2, $3)
     RETURNING id, email, username`,
    [email, username, passwordHash]
  );

  return res.rows[0];
};

export const login = async ({ email, username, password }) => {
  const res = await query(
    `SELECT u.*, json_agg(r.name) FILTER (WHERE r.name IS NOT NULL) AS roles
     FROM users u
     LEFT JOIN user_roles ur ON ur.user_id = u.id
     LEFT JOIN roles r ON r.id = ur.role_id
     WHERE (u.email = $1 OR u.username = $2) AND u.is_active = true
     GROUP BY u.id`,
    [email || null, username || null]
  );

  const user = res.rows[0];
  if (!user) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

  const valid = await verifyPassword(user.password_hash, password);
  if (!valid) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

  user.roles = user.roles || [];
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  await query(
    `INSERT INTO refresh_tokens (user_id, token, expires_at)
     VALUES ($1, $2, now() + interval '7 days')`,
    [user.id, refreshToken]
  );

  return { accessToken, refreshToken };
};

export const refreshAccessToken = async (refreshToken) => {
  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch (err) {
    throw Object.assign(new Error('Refresh token invalide'), { status: 401 });
  }

  const tokenRes = await query(
    `SELECT * FROM refresh_tokens WHERE token = $1 AND expires_at > now()`,
    [refreshToken]
  );
  const tokenRecord = tokenRes.rows[0];
  if (!tokenRecord) {
    throw Object.assign(new Error('Refresh token invalide ou expiré'), { status: 401 });
  }

  const userRes = await query(
    `SELECT u.*, json_agg(r.name) FILTER (WHERE r.name IS NOT NULL) AS roles
     FROM users u
     LEFT JOIN user_roles ur ON ur.user_id = u.id
     LEFT JOIN roles r ON r.id = ur.role_id
     WHERE u.id = $1
     GROUP BY u.id`,
    [payload.sub]
  );
  const user = userRes.rows[0];
  if (!user) {
    throw Object.assign(new Error('Utilisateur introuvable'), { status: 401 });
  }

  user.roles = user.roles || [];
  const accessToken = generateAccessToken(user);
  return { accessToken };
};
