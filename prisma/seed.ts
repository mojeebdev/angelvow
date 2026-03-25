import { prisma } from "@/lib/prisma"

async function main() {
  console.log("Seeding...")
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
