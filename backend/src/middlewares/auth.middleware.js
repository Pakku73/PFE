import jwt from 'jsonwebtoken';
import { query } from '../config/database.js';
import { env } from '../config/env.js';

export const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = jwt.verify(token, env.jwtSecret);

    // récupérer rôles permissions
    const result = await query(
      `
      SELECT r.name AS role, p.name AS permission
      FROM user_roles ur
      JOIN roles r ON r.id = ur.role_id
      LEFT JOIN role_permissions rp ON rp.role_id = r.id
      LEFT JOIN permissions p ON p.id = rp.permission_id
      WHERE ur.user_id = $1
      `,
      [payload.sub]
    );

    const roles = new Set();
    const permissions = new Set();

    result.rows.forEach(row => {
      if (row.role) roles.add(row.role);
      if (row.permission) permissions.add(row.permission);
    });

    req.user = {
      id: payload.sub,
      roles: [...roles],
      permissions: [...permissions],
    };

    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expiré' });
    }
    return res.status(401).json({ error: 'Invalid token' });
  }
};