import { JwtPayload } from 'jsonwebtoken'

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload | null
    }
  }
}

declare global {
  namespace Express {
    interface Request {
      tenantDb?: ReturnType<typeof getTenantClient>
    }
  }
}
