const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userRepo = require('../repositories/userRepository');

const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1d';

module.exports = {
  register: async ({ name, email, password }) => {
    const existing = await userRepo.findByEmail(email);
    if (existing) throw new Error('Email já registrado');
    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await userRepo.create({ name, email, password: hashed });
    return { id: user.id, name: user.name, email: user.email };
  },

  login: async ({ email, password }) => {
    const user = await userRepo.findByEmail(email);
    if (!user) throw new Error('Credenciais inválidas');
    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new Error('Credenciais inválidas');
    const token = jwt.sign({ sub: user.id, id: user.id, email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    return { token, user: { id: user.id, name: user.name, email: user.email } };
  }
};
