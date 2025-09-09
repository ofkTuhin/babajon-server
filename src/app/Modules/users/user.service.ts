import httpStatus from 'http-status'

import ApiError from '@/errors/ApiError'
import { paginationHelpers } from '@/helper/paginationHelper'
import { IPaginationOptions } from '@/interfaces/pagination'
import { hashPassword } from '@/shared/bcrypt'
import prisma from '@/shared/prisma'

import { ICreateUser, TUserFilterOptions } from './user.interface'

export const checkUserExists = async ({
  phone,
  email,
  id,
}: {
  phone?: string
  email?: string
  id?: string
}): Promise<boolean> => {
  if (!phone || !email || !id) {
    new ApiError(httpStatus.BAD_REQUEST, 'Phone or email is required')
  }
  const user = await prisma.user.findFirst({
    where: {
      OR: [{ phone }, { email }, { id }],
    },
  })

  return !!user
}

const createUser = async (userData: ICreateUser) => {
  const { password, ...userCreateData } = userData

  const isUserExists = await checkUserExists({
    phone: userCreateData.phone,
    email: userCreateData.email,
  })

  if (isUserExists) {
    throw new Error('User already exists with this email or phone')
  }

  const encryptedPassword = await hashPassword(password)

  userCreateData.status = true
  const user = await prisma.user.create({
    data: {
      ...userCreateData,
      password: encryptedPassword,
    },
  })

  if (!user) {
    throw new Error('Failed to create user')
  }

  return user
}

const getAllUsers = async (
  paginationOptions: IPaginationOptions,
  filterOptions: TUserFilterOptions,
) => {
  const {
    page = 1,
    limit = 10,
    sortBy = 'createdAt',
    sortOrder = 'desc',
    skip,
  } = paginationHelpers.calculatePagination(paginationOptions)

  const where: any = {}

  const { searchTerm, userType, role } = filterOptions

  if (searchTerm) {
    where.OR = [
      { email: { contains: searchTerm, mode: 'insensitive' } },
      { firstName: { contains: searchTerm, mode: 'insensitive' } },
      { lastName: { contains: searchTerm, mode: 'insensitive' } },
    ]
  }

  if (userType) {
    where.userType = userType
  }

  if (role) {
    where.role = {
      name: { contains: role, mode: 'insensitive' },
    }
  }

  const [users, total] = await prisma.$transaction([
    prisma.user.findMany({
      where,
      skip: skip!,
      take: limit,
      orderBy: {
        [sortBy!]: sortOrder,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        status: true,
        userType: true,
        role: {
          select: {
            name: true,
          },
        },
      },
    }),
    prisma.user.count(),
  ])

  const totalPages = Math.ceil(total / limit!)

  return {
    users,
    meta: {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page! < totalPages,
      hasPrevPage: page! > 1,
    },
  }
}

const getUserById = async (id: string) => {
  const user = await prisma.user.findUnique({
    where: { id },
  })

  if (!user) {
    throw new Error('User not found')
  }

  return user
}

const updateUser = async (id: string, userData: Partial<ICreateUser>) => {
  const user = await prisma.user.update({
    where: { id },
    data: userData,
  })

  if (!user) {
    throw new Error('Failed to update user')
  }

  return {
    user,
    message: 'User updated successfully',
  }
}

const deleteUser = async (id: string) => {
  const user = await prisma.user.delete({
    where: { id },
  })

  if (!user) {
    throw new Error('Failed to delete user')
  }

  return {
    user,
    message: 'User deleted successfully',
  }
}

export const userService = {
  createUser,
  getAllUsers,
  updateUser,
  deleteUser,
  getUserById,
}
