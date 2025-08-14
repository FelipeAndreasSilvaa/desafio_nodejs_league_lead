// src/repositories/projectRepository.js
const prisma = require('../config/db');

module.exports = {
  create: async (data) => {
    const project = await prisma.project.create({ data });
    return project;
  },

  list: async ({ page = 1, pageSize = 10, title }) => {
    const where = title ? { title: { contains: title, mode: 'insensitive' } } : {};
    const skip = (page - 1) * pageSize;
  
    const [items, total] = await Promise.all([
      prisma.project.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { updatedAt: 'desc' }
      }),
      prisma.project.count({ where })
    ]);
  
    // 🔹 Retorna sempre apenas o array — paginação pode ir como metadata separada
    return {
      data: items,
      total,
      page,
      pageSize
    };
  },
  

  findById: async (id) => {
    return await prisma.project.findUnique({ where: { id } });
  },

  findByIdWithTasks: async (id) => {
    return await prisma.project.findUnique({ where: { id }, include: { tasks: true } });
  },

  update: async (id, data) => {
    try {
      const updated = await prisma.project.update({ where: { id }, data });
      return updated;
    } catch (err) {
      return null;
    }
  },

  delete: async (id) => {
    try {
      await prisma.project.delete({ where: { id } });
      return true;
    } catch {
      return false;
    }
  },

  findByIdAndOwner: async (id, ownerId) => {
    return await prisma.project.findFirst({ where: { id, ownerId } });
  },

  setGithubRepos: async (projectId, repos) => {
    try {
      const updated = await prisma.project.update({
        where: { id: projectId },
        data: { githubRepos: repos }
      });
      return updated;
    } catch (err) {
      return null;
    }
  }
};
