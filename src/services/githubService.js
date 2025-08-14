const axios = require('axios');
const cache = require('../utils/cache');

const GITHUB_URL = 'https://api.github.com/users';

module.exports = {
  getUserRepos: async (username) => {
    const cacheKey = `github:${username}:repos`;
    const cached = await cache.get(cacheKey);
    if (cached) return JSON.parse(cached);

    const res = await axios.get(`${GITHUB_URL}/${encodeURIComponent(username)}/repos`, {
      params: { per_page: 100, sort: 'updated' },
      headers: { 'User-Agent': 'project-api' }
    });

    const repos = res.data
      .sort((a,b)=> new Date(b.updated_at) - new Date(a.updated_at))
      .slice(0,5)
      .map(r => ({ id: r.id, name: r.name, html_url: r.html_url, description: r.description }));

    await cache.set(cacheKey, JSON.stringify(repos), process.env.GITHUB_CACHE_TTL || 600);
    return repos;
  }
};
