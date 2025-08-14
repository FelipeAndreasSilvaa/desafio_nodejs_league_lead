// src/repositories/taskRepository.js
const prisma = require('../config/db');

module.exports = {
  // Cria uma nova task
  create: async (data) => {
    const task = await prisma.task.create({ data });
    return task;
  },

  // Busca por id
  findById: async (id) => {
    const task = await prisma.task.findUnique({ where: { id } });
    return task || null;
  },

  // Atualiza e retorna task atualizada
  update: async (id, data) => {
    try {
      const updated = await prisma.task.update({
        where: { id },
        data
      });
      return updated;
    } catch {
      return null;
    }
  },

  // Remove pelo id
  delete: async (id) => {
    try {
      await prisma.task.delete({ where: { id } });
      return true;
    } catch {
      return false;
    }
  },

  // Lista tasks de um projeto
  findByProjectId: async (projectId) => {
    return await prisma.task.findMany({ where: { projectId } });
  }
};
