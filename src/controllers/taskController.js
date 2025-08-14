const taskService = require('../services/taskService');

exports.create = async (req, res, next) => {
  try {
    const task = await taskService.create({
      ...req.body,
      projectId: +req.params.projectId, // pega o projectId da URL
      userId: req.userId
    });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

exports.listByProject = async (req, res, next) => {
  try {
    const tasks = await taskService.listByProject(+req.params.projectId);
    res.json(tasks);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const updated = await taskService.update(+req.params.id, req.body, req.userId);
    res.json(updated);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await taskService.remove(+req.params.id, req.userId);
    res.status(204).send();
  } catch (err) { next(err); }
};
