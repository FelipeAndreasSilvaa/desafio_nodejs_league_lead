const request = require('supertest');
const app = require('../app');
const prisma = require('../config/db');

let token;
let projectId;
let taskId;

beforeAll(async () => {
  await prisma.$connect();
  await prisma.task.deleteMany();
  await prisma.project.deleteMany();
  await prisma.user.deleteMany();

  // Criar usuário e pegar token
  await request(app).post('/auth/register')
    .send({ name: 'TestUser', email: 'testuser@example.com', password: '123456' });

  const login = await request(app).post('/auth/login')
    .send({ email: 'testuser@example.com', password: '123456' });

  token = login.body.token;
});

afterAll(async () => {
  await prisma.task.deleteMany();
  await prisma.project.deleteMany();
  await prisma.user.deleteMany();
  await prisma.$disconnect();
});

describe('Project and Task API', () => {

  // ================= PROJECT TESTS =================
  test('Create a project', async () => {
    const res = await request(app)
      .post('/projects')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Meu Projeto', description: 'Descrição do projeto' });

    expect(res.statusCode).toBe(201);
    expect(res.body.id).toBeDefined();
    projectId = res.body.id;
  });

  test('Get project by ID', async () => {
    const res = await request(app)
      .get(`/projects/${projectId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('Meu Projeto');
  });

  test('Update project', async () => {
    const res = await request(app)
      .put(`/projects/${projectId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Projeto Atualizado', description: 'Nova descrição' });

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('Projeto Atualizado');
  });

  test('List projects (public)', async () => {
    const res = await request(app)
      .get('/projects');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThanOrEqual(1);
  });

  // ================= TASK TESTS =================
  test('Create a task in project', async () => {
    const res = await request(app)
      .post(`/projects/${projectId}/tasks`)
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Minha Tarefa', description: 'Detalhes da tarefa' });

    expect(res.statusCode).toBe(201);
    expect(res.body.id).toBeDefined();
    taskId = res.body.id;
  });

  test('Update task', async () => {
    const res = await request(app)
      .put(`/tasks/${taskId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'done', title: 'Tarefa Atualizada' });

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('done');
    expect(res.body.title).toBe('Tarefa Atualizada');
  });

  test('List tasks by project', async () => {
    const res = await request(app)
      .get(`/tasks/project/${projectId}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0].id).toBe(taskId);
  });

  test('Delete task', async () => {
    const res = await request(app)
      .delete(`/tasks/${taskId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(204);
  });

  // ================= GITHUB INTEGRATION TEST =================
  test('Link last 5 GitHub repos to project', async () => {
    const res = await request(app)
      .post(`/projects/${projectId}/link-github`)
      .set('Authorization', `Bearer ${token}`)
      .send({ username: 'octocat' });

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeLessThanOrEqual(5);
  });

  test('Delete project', async () => {
    const res = await request(app)
      .delete(`/projects/${projectId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(204);
  });

});
