const IORedis = require('ioredis');

let redis;
try {
  redis = new IORedis({ host: process.env.REDIS_HOST, port: process.env.REDIS_PORT });
  redis.on('error', ()=>{ console.warn('Redis indisponível — fallback in-memory'); redis = null; });
} catch (err) { redis = null; }

const memoryCache = new Map();

module.exports = {
  get: async (key) => {
    if (redis) return await redis.get(key);
    const item = memoryCache.get(key);
    if (!item) return null;
    if (Date.now() > item.expire) { memoryCache.delete(key); return null; }
    return item.value;
  },

  set: async (key, value, ttlSeconds=600) => {
    if (redis) { await redis.set(key, value, 'EX', ttlSeconds); return; }
    memoryCache.set(key, { value, expire: Date.now() + ttlSeconds * 1000 });
  },

  del: async (key) => {
    if (redis) await redis.del(key); else memoryCache.delete(key);
  }
};
