// src/utils/createUserDatabase.ts

import config from '@/config'
import { PrismaClient } from '@prisma/local/generated/company'
import { execSync } from 'child_process'
import fs from 'fs'
import path from 'path'

export const createCompanyDatabase = async (dbName: string) => {
  const dbUrl = `postgresql://${config.database_user}:${config.database_password}@${config.database_host}:${config.database_port}/${dbName}`

  // 1. Create the database
  execSync(
    `PGPASSWORD=${config.database_password} psql -U ${config.database_user} -c "CREATE DATABASE \"${dbName}\";"`,
    {
      stdio: 'inherit',
    },
  )

  // 2. Ensure schema directory exists
  const schemaDir = path.resolve('prisma/comapny-schemas')
  if (!fs.existsSync(schemaDir)) {
    fs.mkdirSync(schemaDir, { recursive: true })
  }

  // 3. Create the user schema file with the correct DB URL
  const schemaContent = fs
    .readFileSync('prisma/schema.company.prisma', 'utf8')
    .replace(/url\s*=\s*env\(".*?"\)/, `url = \"${dbUrl}\"`)

  const schemaPath = path.join(schemaDir, `${dbName}.prisma`)
  fs.writeFileSync(schemaPath, schemaContent)

  // 4b. Generate client for this schema
  execSync(`npx prisma generate --schema=${schemaPath}`, {
    stdio: 'inherit',
  })

  // 4. Run migration
  execSync(`npx prisma migrate dev --schema=${schemaPath} --name init`, {
    stdio: 'inherit',
  })

  // 5. Connect and insert initial todos
  const prisma = new PrismaClient({ datasources: { db: { url: dbUrl } } })

  await prisma.$disconnect()

  return dbName
}

export const dropCompanyDatabase = async (dbName: string) => {
  try {
    execSync(
      `PGPASSWORD=${config.database_password} psql -U ${config.database_user} -c "DROP DATABASE IF EXISTS \\"${dbName}\\";"`,
      { stdio: 'inherit' },
    )
  } catch (err) {
    console.error(`⚠️ Failed to drop database ${dbName}`, err)
  }
}
