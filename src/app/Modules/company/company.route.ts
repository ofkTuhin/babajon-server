import express from 'express'

import { paramsSchema } from '@/shared/paramsValidation'
import checkAuth from '@/app/middleware/checkAuth'
import zodValidationHandler from '@/app//middleware/zodValidationHandler'

import { companyController } from './company.controller'
import { companyValidation } from './company.validation'

const router = express.Router()

router.post(
  '/',
  checkAuth('Company', 'create'),
  zodValidationHandler(companyValidation.createCompanySchema),
  companyController.createCompany,
)

router.get('/', checkAuth('Company', 'view'), companyController.getAllCompanies)

router.get(
  '/:id',
  checkAuth('Company', 'view'),
  zodValidationHandler(paramsSchema),
  companyController.getCompanyById,
)

router.patch(
  '/:id',
  checkAuth('Company', 'update'),
  zodValidationHandler(companyValidation.updateCompanySchema),
  companyController.updateCompany,
)

router.delete(
  '/:id',
  checkAuth('Company', 'delete'),
  zodValidationHandler(paramsSchema),
  companyController.deleteCompany,
)

export const companyRouter = router
