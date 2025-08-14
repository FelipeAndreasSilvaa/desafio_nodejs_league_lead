require('dotenv').config();
const app = require('./app');
const prisma = require('./config/db');
const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await prisma.$connect();
    console.log('✅ Conectado ao banco de dados com Prisma.');

    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Falha ao iniciar aplicação:', err);
    process.exit(1);
  }
})();
