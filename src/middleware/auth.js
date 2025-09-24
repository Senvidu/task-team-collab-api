import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { ROLES } from '../utils/roles.js';

export async function authenticate(req, res, next) {
  try {
    const auth = req.headers.authorization || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
    if (!token) return res.status(401).json({ message: 'Missing token' });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id);
    if (!user) return res.status(401).json({ message: 'Invalid token user' });
    req.user = { id: user._id.toString(), role: user.role, teams: user.teams };
    next();
  } catch (e) {
    return res.status(401).json({ message: 'Unauthorized', error: e.message });
  }
}

export function authorize(...allowed) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
    if (!allowed.includes(req.user.role)) return res.status(403).json({ message: 'Forbidden' });
    next();
  };
}

export function restrictToSelfOrRoles(getOwnerId, ...roles) {
  return (req, res, next) => {
    if (roles.includes(req.user.role)) return next();
    const ownerId = getOwnerId(req);
    if (ownerId && ownerId === req.user.id) return next();
    return res.status(403).json({ message: 'Forbidden' });
  };
}
