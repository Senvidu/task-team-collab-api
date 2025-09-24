import { Router } from 'express';
import { body } from 'express-validator';
import { addComment, listComments } from '../controllers/commentController.js';
import { authenticate } from '../middleware/auth.js';
import { handleValidation } from '../middleware/validate.js';

const router = Router();

router.post('/',
  authenticate,
  body('taskId').notEmpty(),
  body('content').notEmpty(),
  handleValidation,
  addComment
);

router.get('/:taskId', authenticate, listComments);

export default router;
