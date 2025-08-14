const taskRepository = require('../repositories/taskRepository');
const projectRepository = require('../repositories/projectRepository');

module.exports = {
  create: async ({ title, description, projectId, userId }) => {
    if (!title) throw { status: 400, message: 'title é obrigatório' };
    const project = await projectRepository.findById(projectId);
    if (!project) throw { status: 404, message: 'Projeto não encontrado' };
    if (project.ownerId !== userId) throw { status: 403, message: 'Somente o dono do projeto pode criar tarefas' };
    const created = await taskRepository.create({ title, description, projectId });
    return created;
  },

  listByProject: async (projectId) => {
    return await taskRepository.findByProjectId(projectId);
  },

  update: async (taskId, data, userId) => {
    const task = await taskRepository.findById(taskId);
    if (!task) throw { status: 404, message: 'Tarefa não encontrada' };
    const project = await projectRepository.findById(task.projectId);
    if (project.ownerId !== userId) throw { status: 403, message: 'Somente o dono do projeto pode atualizar tarefas' };
    return await taskRepository.update(taskId, data);
  },

  remove: async (taskId, userId) => {
    const task = await taskRepository.findById(taskId);
    if (!task) throw { status: 404, message: 'Tarefa não encontrada' };
    const project = await projectRepository.findById(task.projectId);
    if (project.ownerId !== userId) throw { status: 403, message: 'Somente o dono do projeto pode deletar tarefas' };
    const ok = await taskRepository.delete(taskId);
    if (!ok) throw { status: 500, message: 'Erro ao deletar tarefa' };
    return true;
  }
};
