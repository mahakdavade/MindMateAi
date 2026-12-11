
import { prisma } from "./config/prisma.js";

try {
  await prisma.$connect();
  console.log("Neon Database Connected Successfully!");
} catch (error) {
  console.error("Database Connection Failed:", error.message);
} finally {
  await prisma.$disconnect();
}
