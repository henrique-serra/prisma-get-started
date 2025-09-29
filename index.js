const { PrismaClient } = require('./generated/prisma');
const { getUsersWithPosts } = require('@prisma/client/sql');

const prisma = new PrismaClient();

async function main() {
  const usersWithPosts = await prisma.$queryRawTyped(getUsersWithPosts());

  console.log(usersWithPosts);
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
