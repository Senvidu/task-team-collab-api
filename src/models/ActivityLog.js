import mongoose from 'mongoose';

const activityLogSchema = new mongoose.Schema({
  taskId: { type: mongoose.Schema.Types.ObjectId, ref: 'Task', required: true },
  actorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  action: { type: String, enum: ['created', 'updated', 'commented', 'reassigned', 'status_changed'], required: true },
  meta: { type: Object, default: {} },
}, { timestamps: true });

export default mongoose.model('ActivityLog', activityLogSchema);
