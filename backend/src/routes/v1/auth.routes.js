import { Router } from 'express';
import * as authController from '../../controllers/auth.controller.js';
import { validate } from '../../middlewares/validate.middleware.js';
import {
  registerValidator,
  loginValidator,
} from '../../validators/auth.validator.js';
import { authenticate } from '../../middlewares/auth.middleware.js';

const router = Router();

router.post('/register', registerValidator, validate, authController.register);

router.post('/login', loginValidator, validate, authController.login);
router.post('/refresh', authController.refreshToken);

router.get('/me', authenticate, (req, res) => {
  res.json({ user: req.user });
});

export default router;