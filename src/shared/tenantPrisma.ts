import { PrismaClient } from '@prisma/local/generated/company'

const tenantPrisma = new PrismaClient({
  errorFormat: 'minimal',
})

export default tenantPrisma
