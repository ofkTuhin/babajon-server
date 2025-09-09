import { NextFunction, Request, Response } from 'express'
import { PrismaClient } from '@prisma/local/generated/global'
import { getTenantClient } from '@/shared/getTenantClient'

const globalDb = new PrismaClient()

export async function tenantResolver(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const tenantId = req.user?.companyId || req.headers['x-tenant-id']

    if (!tenantId) {
      return res.status(400).json({ error: 'Tenant ID required' })
    }

    const tenant = await globalDb.company.findUnique({
      where: { id: tenantId },
    })

    if (!tenant) {
      return res.status(404).json({ error: 'Tenant not found' })
    }

    req.tenantDb = getTenantClient(tenant.dbName)

    next()
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Tenant resolution failed' })
  }
}
