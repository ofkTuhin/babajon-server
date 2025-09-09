import { PrismaClient } from '@prisma/local/generated/global'

const prisma = new PrismaClient({
  errorFormat: 'minimal',
})

export default prisma
