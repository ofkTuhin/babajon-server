import { Request, Response } from 'express'
import httpStatus from 'http-status'

import config from '@/config'
import catchAsync from '@/shared/catchAsync'
import sendResponse from '@/shared/sendResponse'

import { ILoginResponse } from './auth.interface'
import { authService } from './auth.service'

const loginUser = catchAsync(async (req: Request, res: Response) => {
  const loginUserData = req.body

  const result = await authService.loginUser(loginUserData)
  const { refreshToken, accessToken, ...others } = result

  const accessTokenCookieOptions = {
    secure: config.env === 'production',
    httpOnly: true,
    maxAge: 7 * 60 * 1000,
    expires: new Date(Date.now() + 7 * 60 * 1000),
  }

  const refreshTokenCookieOptions = {
    secure: config.env === 'production',
    httpOnly: true,
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days in ms
    expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  }

  res.cookie('refreshToken', refreshToken, refreshTokenCookieOptions)
  res.cookie('accessToken', accessToken, accessTokenCookieOptions)

  sendResponse<ILoginResponse>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'you are login successfully !',
    data: { user: others.user },
  })
})

const getAccessToken = catchAsync(async (req: Request, res: Response) => {
  const { refreshToken } = req.cookies

  const result = await authService.getAccessToken(refreshToken)

  const cookieOptions = {
    secure: config.env === 'production',
    httpOnly: true,
  }

  res.cookie('accessToken', result.accessToken, cookieOptions)

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'User logged in successfully !',
  })
})
const getLoggedInUser = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user || {}

  const user = await authService.getLoggedInUser(userId)

  sendResponse(res, {
    success: true,
    message: 'user retrieved successfully',
    statusCode: httpStatus.OK,
    data: user,
  })
})

export const authController = {
  loginUser,
  getAccessToken,
  getLoggedInUser,
}
