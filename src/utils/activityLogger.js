import ActivityLog from '../models/ActivityLog.js';
export async function logActivity({ taskId, actorId, action, meta = {} }) {
  await ActivityLog.create({ taskId, actorId, action, meta });
}
