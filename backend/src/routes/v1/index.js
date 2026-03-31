import { Router } from 'express';
import authRoutes from './auth.routes.js';
import articleRoutes from './article.routes.js';

const router = Router();

router.use('/auth', authRoutes);

router.use('/articles', articleRoutes);
router.get('/health', (_, res) => {
  res.json({ status: 'ok' });
});

export default router;

