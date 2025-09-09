import { Request, Response } from 'express'
import httpStatus from 'http-status'

import { paginationField } from '@/constants/pagination'
import { userFilterableFields } from '@/constants/user'
import catchAsync from '@/shared/catchAsync'
import pick from '@/shared/pick'
import sendResponse from '@/shared/sendResponse'

import { TUserFilterOptions } from './user.interface'
import { userService } from './user.service'

const createUserController = catchAsync(async (req: Request, res: Response) => {
  const user = await userService.createUser(req.body)

  const { phone, email, firstName, lastName } = user

  sendResponse(res, {
    success: true,
    message: 'user created successfully',
    statusCode: httpStatus.OK,
    data: {
      firstName,
      lastName,
      phone,
      email,
    },
  })
})

const getAllUsers = catchAsync(async (req: Request, res: Response) => {
  const paginationOptions = pick(req.query, paginationField)

  const filterOptions = pick(
    req.query,
    userFilterableFields,
  ) as TUserFilterOptions

  const { users, meta } = await userService.getAllUsers(
    paginationOptions,
    filterOptions,
  )

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Users retrieved successfully',
    data: users,
    meta,
  })
})

const getUserById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params

  const user = await userService.getUserById(id)

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'User retrieved successfully',
    data: user,
  })
})

const updateUser = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user || {}
  const userData = req.body

  const updatedUser = await userService.updateUser(userId, userData)

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: updatedUser.message,
    data: updatedUser.user,
  })
})

const deleteUser = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user || {}

  const deletedUser = await userService.deleteUser(userId)

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: deletedUser.message,
    data: deletedUser.user,
  })
})

export const userController = {
  createUserController,
  getAllUsers,
  getUserById,
  deleteUser,
  updateUser,
}
