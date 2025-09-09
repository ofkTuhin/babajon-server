import express from 'express'

import { paramsSchema } from '@/shared/paramsValidation'
import checkAuth from '@/app/middleware/checkAuth'
import zodValidationHandler from '@/app/middleware/zodValidationHandler'

import { userController } from './user.controller'
import { userValidation } from './user.validation'

const router = express.Router()

router.post(
  '/',
  zodValidationHandler(userValidation.createUserSchema),
  userController.createUserController,
)

router.get('/', checkAuth(), userController.getAllUsers)

router.get('/:id', checkAuth(), userController.getUserById)

router.patch(
  '/:id',
  checkAuth(),
  zodValidationHandler(userValidation.updateUserSchema),
  userController.updateUser,
)

router.delete(
  '/:id',
  checkAuth(),
  zodValidationHandler(paramsSchema),
  userController.deleteUser,
)

export const userRouter = router
