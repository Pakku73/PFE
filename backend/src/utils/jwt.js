import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const generateAccessToken = (user) =>
  jwt.sign(
    { sub: user.id, roles: user.roles },
    env.jwtSecret,
    { expiresIn: '15m' }
  );

export const generateRefreshToken = (user) =>
  jwt.sign(
    { sub: user.id },
    env.jwtRefreshSecret,
    { expiresIn: '7d' }
  );

export const verifyAccessToken = (token) =>
  jwt.verify(token, env.jwtSecret);

export const verifyRefreshToken = (token) =>
  jwt.verify(token, env.jwtRefreshSecret);
