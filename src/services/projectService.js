const projectRepository = require('../repositories/projectRepository');
const githubService = require('./githubService');

module.exports = {
  create: async ({ title, description, ownerId }) => {
    if (!title) throw { status: 400, message: 'title é obrigatório' };
    const created = await projectRepository.create({ title, description, ownerId });
    return created;
  },

  list: async ({ page = 1, pageSize = 10, title }) => {
    return await projectRepository.list({ page, pageSize, title });
  },
  

  getByIdWithTasks: async (projectId) => {
    const project = await projectRepository.findByIdWithTasks(projectId);
    if (!project) throw { status: 404, message: 'Projeto não encontrado' };
    return project;
  },

  update: async (projectId, data, userId) => {
    const project = await projectRepository.findById(projectId);
    if (!project) throw { status: 404, message: 'Projeto não encontrado' };
    if (project.ownerId !== userId) throw { status: 403, message: 'Somente o dono pode atualizar o projeto' };
    const updated = await projectRepository.update(projectId, data);
    return updated;
  },

  remove: async (projectId, userId) => {
    const project = await projectRepository.findById(projectId);
    if (!project) throw { status: 404, message: 'Projeto não encontrado' };
    if (project.ownerId !== userId) throw { status: 403, message: 'Somente o dono pode deletar o projeto' };
    const ok = await projectRepository.delete(projectId);
    if (!ok) throw { status: 500, message: 'Erro ao deletar projeto' };
    return true;
  },

  linkGithubRepos: async (projectId, username, userId) => {
    const project = await projectRepository.findById(projectId);
    if (!project) throw { status: 404, message: 'Projeto não encontrado' };
    if (project.ownerId !== userId) throw { status: 403, message: 'Somente o dono do projeto pode vincular repositórios do GitHub' };
    const repos = await githubService.getUserRepos(username);
    const saved = await projectRepository.setGithubRepos(projectId, repos);
    if (!saved) throw { status: 500, message: 'Erro ao salvar repositórios no projeto' };
    return repos;
  }
};
