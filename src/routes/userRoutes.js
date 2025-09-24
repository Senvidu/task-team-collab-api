import { Router } from 'express';
import { body } from 'express-validator';
import { assignUserToTeam } from '../controllers/userController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { handleValidation } from '../middleware/validate.js';

const router = Router();

router.post('/assign-team',
  authenticate,
  authorize('Admin'),
  body('userId').notEmpty(),
  body('teamId').notEmpty(),
  handleValidation,
  assignUserToTeam
);

export default router;
