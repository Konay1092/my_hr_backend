const ModuleService = require('../services/ModuleService');

const list = async (req, res, next) => {
  try {
    const rows = await ModuleService.listModules();
    res.json(rows);
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    if (req.systemUser.user_type !== 'SYSTEM_ADMIN') return res.status(403).json({ error: 'Only system admin' });
    const { name, description } = req.body;
    const id = await ModuleService.createModule(name, description);
    res.json({ id, name, description });
  } catch (err) { next(err); }
};

module.exports = { list, create };
