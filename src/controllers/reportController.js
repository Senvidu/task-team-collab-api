import Task from '../models/Task.js';
import mongoose from 'mongoose';

export async function tasksPerTeam(req, res) {
  const agg = await Task.aggregate([
    { $group: { _id: '$teamId', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
  res.json(agg);
}

export async function tasksPerStatus(req, res) {
  const agg = await Task.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
  res.json(agg);
}

export async function overdueTasks(req, res) {
  const now = new Date();
  const agg = await Task.aggregate([
    { $match: { dueDate: { $lt: now }, status: { $ne: 'done' } } },
    { $project: { title: 1, dueDate: 1, assignedTo: 1, teamId: 1, status: 1 } }
  ]);
  res.json(agg);
}
