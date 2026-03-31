import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { requirePermission } from '../../middlewares/rbac.middleware.js';
import * as adminController from '../../controllers/admin.controller.js';

const router = Router();

router.get(
  '/users',
  authenticate,
  requirePermission('user:manage'),
  adminController.listUsers
);


export default router;
