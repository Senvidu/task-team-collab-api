import { Router } from 'express';
import { body } from 'express-validator';
import { register, login } from '../controllers/authController.js';
import { handleValidation } from '../middleware/validate.js';
import { ALL_ROLES } from '../utils/roles.js';

const router = Router();

router.post('/register',
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('role').optional().isIn(ALL_ROLES),
  handleValidation,
  register
);

router.post('/login',
  body('email').isEmail(),
  body('password').notEmpty(),
  handleValidation,
  login
);

export default router;
