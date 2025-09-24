import { Router } from 'express';
import { body } from 'express-validator';
import { createTeam, listTeams } from '../controllers/teamController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { handleValidation } from '../middleware/validate.js';

const router = Router();

router.post('/',
  authenticate,
  authorize('Admin'),
  body('name').notEmpty(),
  handleValidation,
  createTeam
);

router.get('/', authenticate, listTeams);

export default router;
