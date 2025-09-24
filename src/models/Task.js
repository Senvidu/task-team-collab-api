import mongoose from 'mongoose';
import { TASK_STATUSES, TASK_PRIORITIES } from '../utils/constants.js';

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  status: { type: String, enum: TASK_STATUSES, default: 'todo' },
  priority: { type: String, enum: TASK_PRIORITIES, default: 'medium' },
  dueDate: Date,
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  teamId: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
}, { timestamps: true });

export default mongoose.model('Task', taskSchema);
