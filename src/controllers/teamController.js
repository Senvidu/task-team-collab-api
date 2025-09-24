import Team from '../models/Team.js';
import User from '../models/User.js';

export async function createTeam(req, res) {
  try {
    const { name, description, managerIds = [] } = req.body;
    const team = await Team.create({ name, description, managers: managerIds });
    // attach managers to team
    await User.updateMany({ _id: { $in: managerIds } }, { $addToSet: { teams: team._id } });
    res.status(201).json(team);
  } catch (e) {
    res.status(500).json({ message: 'Create team failed', error: e.message });
  }
}

export async function listTeams(req, res) {
  const teams = await Team.find().populate('managers', 'name email');
  res.json(teams);
}
