import Comment from '../models/Comment.js';
import Task from '../models/Task.js';
import { notifyUser } from '../services/notificationService.js';
import { logActivity } from '../utils/activityLogger.js';

export async function addComment(req, res) {
  const { taskId, content } = req.body;
  const task = await Task.findById(taskId);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  const comment = await Comment.create({ taskId, userId: req.user.id, content });
  await logActivity({ taskId, actorId: req.user.id, action: 'commented', meta: { content } });
  if (task.assignedTo) notifyUser(task.assignedTo, 'task_commented', { taskId, content });
  res.status(201).json(comment);
}

export async function listComments(req, res) {
  const comments = await Comment.find({ taskId: req.params.taskId }).populate('userId', 'name');
  res.json(comments);
}
