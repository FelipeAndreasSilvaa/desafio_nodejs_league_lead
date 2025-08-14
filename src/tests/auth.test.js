const request = require('supertest');
const app = require('../app');
const prisma = require('../config/db');

beforeAll(async () => {
  await prisma.$connect();
  await prisma.task.deleteMany();
  await prisma.project.deleteMany();
  await prisma.user.deleteMany();
});

afterAll(async () => {
  await prisma.task.deleteMany();
  await prisma.project.deleteMany();
  await prisma.user.deleteMany();
  await prisma.$disconnect();
});

describe('Auth', () => {
  test('register and login', async () => {
    const reg = await request(app)
      .post('/auth/register')
      .send({ name: 'T', email: 't@t.com', password: '123456' });
    expect(reg.statusCode).toBe(201);
    expect(reg.body.id).toBeDefined();

    const login = await request(app)
      .post('/auth/login')
      .send({ email: 't@t.com', password: '123456' });
    expect(login.statusCode).toBe(200);
    expect(login.body.token).toBeDefined();
  });
});
