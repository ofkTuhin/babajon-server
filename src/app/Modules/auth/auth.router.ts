import express from 'express'

import checkAuth from '@/app/middleware/checkAuth'
import zodValidationHandler from '@/app/middleware/zodValidationHandler'

import { authController } from './auth.controller'
import { loginValidation } from './auth.validation'

const router = express.Router()

router.post(
  '/login',
  zodValidationHandler(loginValidation.loginUser),
  authController.loginUser,
)

router.get(
  '/access-token',
  // zodValidationHandler(loginValidation.getAccessToken),
  authController.getAccessToken,
)

router.get('/user', checkAuth(), authController.getLoggedInUser)

export const authRouter = router
