import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create admin user
  const adminPassword = await bcrypt.hash("admin123456", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@aiinterview.com" },
    update: {},
    create: {
      email: "admin@aiinterview.com",
      name: "Admin User",
      hashedPassword: adminPassword,
      role: "ADMIN",
      totalInterviews: 0,
      totalScore: 0,
    },
  });

  console.log("Created admin user:", admin.email);

  // Create demo user
  const userPassword = await bcrypt.hash("demo123456", 12);
  const user = await prisma.user.upsert({
    where: { email: "demo@aiinterview.com" },
    update: {},
    create: {
      email: "demo@aiinterview.com",
      name: "Demo User",
      hashedPassword: userPassword,
      role: "USER",
      totalInterviews: 5,
      totalScore: 400,
      streak: 3,
      xp: 500,
      level: 5,
    },
  });

  console.log("Created demo user:", user.email);

  console.log("Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
