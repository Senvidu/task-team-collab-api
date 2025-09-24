import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth.js';
import { handleValidation } from '../middleware/validate.js';
import { createTask, listTasks, getTask, updateTask, deleteTask, updateMyTaskStatus } from '../controllers/taskController.js';

const router = Router();

// Create task: Admin or Manager
router.post('/',
  authenticate,
  authorize('Admin','Manager'),
  body('title').notEmpty(),
  body('teamId').notEmpty(),
  handleValidation,
  createTask
);

router.get('/', authenticate, listTasks);
router.get('/:id', authenticate, getTask);

// Update task: Admin or Manager (within team rule checked in controller)
router.put('/:id',
  authenticate,
  authorize('Admin','Manager'),
  handleValidation,
  updateTask
);

// Employee can update their own status
router.patch('/:id/status',
  authenticate,
  body('status').notEmpty(),
  handleValidation,
  updateMyTaskStatus
);

// Delete: Admin only
router.delete('/:id',
  authenticate,
  authorize('Admin'),
  deleteTask
);

export default router;
