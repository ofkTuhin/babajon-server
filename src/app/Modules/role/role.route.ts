import { Router } from 'express'

import zodValidationHandler from '@/app/middleware/zodValidationHandler'

import { roleController } from './role.controller'
import { RoleValidation } from './role.validation'

const router = Router()

router.post(
  '/',

  zodValidationHandler(RoleValidation.createRoleSchema),
  roleController.createRole,
)

router.get('/', roleController.getAllRoles)

router.get('/:id', roleController.getRoleById)

router.patch(
  '/:id',

  zodValidationHandler(RoleValidation.updateRoleSchema),
  roleController.updateRole,
)

router.delete('/:id', roleController.deleteRole)

export const roleRoute = router
