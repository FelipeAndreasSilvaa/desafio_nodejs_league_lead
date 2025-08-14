const projectService = require('../services/projectService');
const axios = require('axios');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.create = async (req, res, next) => {
  try {
    const project = await projectService.create({ ...req.body, ownerId: req.userId });
    res.status(201).json(project);
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try {
    const { page = 1, pageSize = 10, title } = req.query;
    const result = await projectService.list({ page: +page, pageSize: +pageSize, title });

    // 🔹 Garante que `data` será sempre um array
    const data = Array.isArray(result)
      ? result
      : Array.isArray(result.data)
        ? result.data
        : [];

    res.status(200).json({ data });
  } catch (err) {
    next(err);
  }
};


exports.get = async (req, res, next) => {
  try {
    const project = await projectService.getByIdWithTasks(+req.params.id);
    res.json(project);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const updated = await projectService.update(+req.params.id, req.body, req.userId);
    res.json(updated);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await projectService.remove(+req.params.id, req.userId);
    res.status(204).send();
  } catch (err) { next(err); }
};

exports.linkGithub = async (req, res, next) => {
  try {
    const { username } = req.body;
    const repos = await projectService.linkGithubRepos(+req.params.id, username, req.userId);
    res.json(repos);
  } catch (err) { next(err); }
};

exports.getGithubRepos = async (req, res, next) => {
  try {
    const projectId = parseInt(req.params.id, 10);
    const { username } = req.params;

    // (Opcional mas recomendado) garantir que o dono está chamando
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: { ownerId: true }
    });
    if (!project) return res.status(404).json({ message: 'Projeto não encontrado' });
    if (project.ownerId !== req.userId) {
      return res.status(403).json({ message: 'Apenas o dono pode vincular repositórios' });
    }

    // Buscar no GitHub (pega 100, ordena por updated e corta para 5)
    const { data } = await axios.get(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos`,
      {
        params: { per_page: 100, sort: 'updated' },
        headers: { 'User-Agent': 'desafio-node-api' } // ajuda a evitar rate limit
      }
    );

    const repos = data
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
      .slice(0, 5)
      .map(r => ({
        id: r.id,
        name: r.name,
        html_url: r.html_url,
        description: r.description
      }));

    // Salvar direto no campo Json (NÃO stringify)
    await prisma.project.update({
      where: { id: projectId },
      data: { githubRepos: repos }
    });

    return res.json({ message: 'Repositórios vinculados', repos });
  } catch (error) {
    return next(error);
  }
};