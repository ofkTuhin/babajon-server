import httpStatus from 'http-status'
import { Secret } from 'jsonwebtoken'

import config from '@/config'
import ApiError from '@/errors/ApiError'
import { jwtHelpers } from '@/helper/jwtHelpers'
import { comparePassword } from '@/shared/bcrypt'
import prisma from '@/shared/prisma'

import { ILogin, IRefreshTokenAccess } from './auth.interface'

const loginUser = async (payload: ILogin) => {
  const { email, password } = payload

  const user = await prisma.user.findFirst({
    where: {
      email,
    },
  })

  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found')
  }

  if (user.password && !(await comparePassword(password, user.password))) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Password in incorrect')
  }

  const jwtPayload = {
    userId: user.id,
    roleId: user.role_id,
    companyId: user.companyId,
    storeId: user.storeId,
  }

  const accessToken = jwtHelpers.createToken(
    jwtPayload,
    config.jwt.secret as Secret,
    String(config.jwt.expires_in) as string,
  )
  const refreshToken = jwtHelpers.createToken(
    jwtPayload,
    config.jwt.refresh_secret as Secret,
    String(config.jwt.refresh_expires_in) as string,
  )

  return { accessToken, user, refreshToken }
}

const getAccessToken = async (token: string): Promise<IRefreshTokenAccess> => {
  let verifiedToken
  try {
    verifiedToken = jwtHelpers.verifyToken(
      token,
      config.jwt.refresh_secret as Secret,
    )
  } catch (err) {
    console.error(err)
    throw new ApiError(httpStatus.FORBIDDEN, 'Invalid Refresh Token')
  }

  const { userId } = verifiedToken
  const isUserExist = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  })
  if (!isUserExist) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'User not found')
  }
  const newAccessToken = jwtHelpers.createToken(
    { id: isUserExist.id, roleId: isUserExist.role_id },
    config.jwt.secret as Secret,
    String(config.jwt.expires_in) as string,
  )
  return {
    accessToken: newAccessToken,
  }
}

const getLoggedInUser = async (id: string) => {
  const user = await prisma.user.findUnique({
    where: { id },
    include: {
      role: {
        include: {
          rolePermissions: {
            include: {
              permission: {
                include: {
                  module: true,
                },
              },
            },
          },
        },
      },
    },
  })

  if (!user) {
    throw new Error('User not found')
  }

  const permissions: Record<string, Record<string, boolean>> = {}

  for (const rp of user.role.rolePermissions) {
    const moduleName = rp.permission.module.name.toLowerCase() // e.g.
    const action = rp.permission.action.toLowerCase() // e.g. "create"

    if (!permissions[moduleName]) {
      permissions[moduleName] = {}
    }

    permissions[moduleName][action] = true
  }

  return {
    name: `${user.firstName} ${user.lastName}`,
    role: user.role.name,
    userType: user.userType,
    permissions,
  }
}

export const authService = {
  loginUser,
  getAccessToken,
  getLoggedInUser,
}
