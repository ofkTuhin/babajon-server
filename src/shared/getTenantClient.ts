import config from '@/config'

import { PrismaClient } from '@prisma/local/generated/company'

// cache clients so we don’t create new ones on every request
const clients: Record<string, PrismaClient> = {}

export function getTenantClient(dbName: string) {
  if (!clients[dbName]) {
    clients[dbName] = new PrismaClient({
      datasources: {
        db: {
          url: `postgresql://${config.database_user}:${config.database_password}@${config.database_host}:${config.database_port}/${dbName}`,
        },
      },
    })
  }
  return clients[dbName]
}
