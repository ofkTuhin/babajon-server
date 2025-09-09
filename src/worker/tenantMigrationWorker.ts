/* eslint-disable no-console */
import { execSync } from 'child_process'
import path from 'path'

import config from '@/config'
import { PrismaClient } from '@prisma/local/generated/global'

const globalPrisma = new PrismaClient()

async function runTenantMigrations() {
  const tenants = await globalPrisma.company.findMany()

  const schemaPath = path.resolve('prisma/schema.company.prisma')

  for (const tenant of tenants) {
    try {
      const tenantDbUrl = `postgresql://${config.database_user}:${config.database_password}@${config.database_host}:${config.database_port}/${tenant.dbName}`
      process.env.COMPANY_DATABASE_URL = tenantDbUrl

      console.log(`🔹 Migrating tenant: ${tenant.name} (${tenant.dbName})`)

      execSync(`npx prisma generate --schema=${schemaPath}`, {
        stdio: 'inherit',
      })
      // Run Prisma migration deploy
      execSync(`npx prisma db push --schema=${schemaPath}`, {
        stdio: 'inherit',
      })

      console.log(`✅ Migration complete for ${tenant.name}`)
    } catch (err) {
      console.error(`❌ Migration failed for ${tenant.name}`, err)
    }
  }
}

async function startWorker() {
  console.log('🚀 Tenant migration worker started')

  // Run immediately on startup
  await runTenantMigrations()
}

// Start the worker
startWorker().catch(err => console.error(err))
