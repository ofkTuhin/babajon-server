import { NextFunction, Request, Response } from 'express'
import httpStatus from 'http-status'
import { Secret } from 'jsonwebtoken'
import config from '@/config'
import ApiError from '@/errors/ApiError'
import { jwtHelpers } from '@/helper/jwtHelpers'
import prisma from '@/shared/prisma'

const checkAuth =
  (moduleName?: string, action?: string) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization?.split(' ')[1]

      if (!token) {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'No token provided')
      }

      const verifiedUser = jwtHelpers.verifyToken(
        token,
        config.jwt.secret as Secret,
      )

      if (!verifiedUser || !verifiedUser.userId) {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'Invalid token')
      }

      req.user = verifiedUser

      const rolePermission = await prisma.rolePermission.findFirst({
        where: {
          role_id: verifiedUser.roleId, // from User model
          permission: {
            module: { name: moduleName },
            action: action,
          },
        },
        include: { permission: { include: { module: true } } },
      })

      if (!rolePermission) {
        throw new ApiError(httpStatus.FORBIDDEN, 'Forbidden: No access')
      }
      next()
    } catch (error) {
      console.error(error)
      next(error)
    }
  }

export default checkAuth
