import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

async function main() {
  const groups = await prisma.group.createMany({
    data: [
      { name: 'Руководство' },
      { name: 'Бухгалтерия' },
      { name: 'Отдел кадров' },
      { name: 'IT' },
    ],
  });

  const allGroups = await prisma.group.findMany();

  const users: {
    name: string;
    email: string;
    groupId: number | null;
  }[] = [];
  for (let i = 0; i < 300; i++) {
    let groupId: number | null = null;
    if (allGroups && allGroups.length > 0 && Math.random() > 0.2) {
      const randomGroup = allGroups[Math.floor(Math.random() * allGroups.length)];
      groupId = randomGroup?.id ?? null;
    }
    users.push({
      name: faker.person.fullName(),
      email: faker.internet.email(),
      groupId,
    });
  }

  await prisma.user.createMany({
    data: users,
  });

  console.log('✅ Сиды загружены: 4 группы, 300+ пользователей');
}

main()
  .catch(e => {
    console.error(e);
    throw e;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });