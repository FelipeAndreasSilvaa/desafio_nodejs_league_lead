// src/repositories/userRepository.js
const prisma = require('../config/db');

module.exports = {
  // Cria um novo usuário
  create: async (data) => {
    const user = await prisma.user.create({ data });
    return user;
  },

  // Busca por email
  findByEmail: async (email) => {
    const user = await prisma.user.findUnique({ where: { email } });
    return user || null;
  },

  // Busca por id
  findById: async (id) => {
    const user = await prisma.user.findUnique({ where: { id } });
    return user || null;
  }
};
