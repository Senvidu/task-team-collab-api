import User from '../models/User.js';
import Team from '../models/Team.js';

export async function assignUserToTeam(req, res) {
  try {
    const { userId, teamId } = req.body;
    const team = await Team.findById(teamId);
    if (!team) return res.status(404).json({ message: 'Team not found' });
    await User.findByIdAndUpdate(userId, { $addToSet: { teams: teamId } });
    await Team.findByIdAndUpdate(teamId, { $addToSet: { members: userId } });
    res.json({ message: 'Assigned' });
  } catch (e) {
    res.status(500).json({ message: 'Assign failed', error: e.message });
  }
}
