// const AuthService = require('../../../services/AuthService');

 import * as AuthService  from '../services/AuthService';

export const register = async (req, res, next) => {
  try {
    const { name, email, password, user_type } = req.body;
    const id = await AuthService.registerSystemUser({ name, email, password});
    res.json({ id });
  } catch (err) { next(err); }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await AuthService.loginSystemUser(email, password);
    if (!result) return res.status(401).json({ error: 'Invalid credentials' });
    res.json(result);
  } catch (err) { next(err); }
};

