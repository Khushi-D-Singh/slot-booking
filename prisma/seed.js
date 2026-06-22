require("dotenv/config");
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const bcrypt = require("bcryptjs");

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const hashed = await bcrypt.hash("test123", 10);

  const user = await prisma.user.create({
    data: {
      email: "test@test.com",
      password: hashed,
      name: "Test User",
      timezone: "Asia/Kolkata",
    },
  });

  console.log("Created user:", user.email);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());