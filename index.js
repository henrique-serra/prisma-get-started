const { PrismaClient } = require('./generated/prisma');

const prisma = new PrismaClient();

async function main() {
  let includePosts = false;
  let user;

  if (includePosts) {
    user = {
      email: 'frozen@prisma.io',
      name: 'Frozen Prisma',
      posts: {
        create: {
          title: 'Include this post!',
        },
      },
    };
  }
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
