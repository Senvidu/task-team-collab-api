import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { tasksPerTeam, tasksPerStatus, overdueTasks } from '../controllers/reportController.js';

const router = Router();

router.get('/tasks-per-team', authenticate, tasksPerTeam);
router.get('/tasks-per-status', authenticate, tasksPerStatus);
router.get('/overdue-tasks', authenticate, overdueTasks);

export default router;
