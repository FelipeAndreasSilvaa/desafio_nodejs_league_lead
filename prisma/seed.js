import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
 
  await prisma.user.create({
    data: {
      name: 'Felipe Andreas Silva',
      email: 'felipe@example.com',
    },
  });

  await prisma.project.create({
    data: {
        title: "Meu Projeto Novo 3.0",
        description: "Descrição do projeto novo 3.0",
    },
  });

  await prisma.task.create({
    data: {
        title: "Implementar autenticação 2 vexes",
        description: "Adicionar JWT ao backend e frontnend",
        status: "pendente"
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
