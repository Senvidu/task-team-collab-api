import Task from '../models/Task.js';
import User from '../models/User.js';
import { notifyUser } from '../services/notificationService.js';
import { logActivity } from '../utils/activityLogger.js';

function userInTeam(user, teamId) {
  return (user.teams || []).map(String).includes(String(teamId));
}

export async function createTask(req, res) {
  try {
    const { title, description, priority, dueDate, assignedTo, teamId } = req.body;
    // Managers can create tasks only within their teams
    if (req.user.role === 'Manager' && !userInTeam(req.user, teamId)) {
      return res.status(403).json({ message: 'Managers can only create tasks in their teams' });
    }
    const task = await Task.create({ title, description, priority, dueDate, assignedTo, teamId });
    await logActivity({ taskId: task._id, actorId: req.user.id, action: 'created', meta: { title } });
    if (assignedTo) notifyUser(assignedTo, 'task_assigned', { taskId: task._id, title });
    res.status(201).json(task);
  } catch (e) {
    res.status(500).json({ message: 'Create task failed', error: e.message });
  }
}

export async function listTasks(req, res) {
  const filter = {};
  if (req.query.teamId) filter.teamId = req.query.teamId;
  if (req.query.assignedTo) filter.assignedTo = req.query.assignedTo;
  const tasks = await Task.find(filter).populate('assignedTo', 'name email').populate('teamId', 'name');
  res.json(tasks);
}

export async function getTask(req, res) {
  const task = await Task.findById(req.params.id).populate('assignedTo', 'name').populate('teamId', 'name');
  if (!task) return res.status(404).json({ message: 'Not found' });
  res.json(task);
}

export async function updateTask(req, res) {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    // Managers may update only within their team(s)
    if (req.user.role === 'Manager' && !userInTeam(req.user, task.teamId)) {
      return res.status(403).json({ message: 'Not your team' });
    }
    Object.assign(task, req.body);
    await task.save();
    await logActivity({ taskId: task._id, actorId: req.user.id, action: 'updated', meta: req.body });
    if (req.body.assignedTo) notifyUser(req.body.assignedTo, 'task_assigned', { taskId: task._id, title: task.title });
    if (req.body.status) notifyUser(task.assignedTo, 'task_status_changed', { taskId: task._id, status: task.status });
    res.json(task);
  } catch (e) {
    res.status(500).json({ message: 'Update failed', error: e.message });
  }
}

export async function deleteTask(req, res) {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
}

export async function updateMyTaskStatus(req, res) {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Not found' });
  if (String(task.assignedTo) !== String(req.user.id)) {
    return res.status(403).json({ message: 'Employees can update only their tasks' });
  }
  task.status = req.body.status || task.status;
  await task.save();
  await logActivity({ taskId: task._id, actorId: req.user.id, action: 'status_changed', meta: { status: task.status } });
  notifyUser(task.assignedTo, 'task_status_changed', { taskId: task._id, status: task.status });
  res.json(task);
}
