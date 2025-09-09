import express from 'express'

import checkAuth from '@/app/middleware/checkAuth'
import { tenantResolver } from '@/app/middleware/tenantResolver'

import { storeController } from './store.controller'

const router = express.Router()

router.post(
  '/',
  checkAuth('Store', 'create'),
  tenantResolver,
  storeController.createStore,
)

router.get(
  '/',
  checkAuth('Store', 'view'),
  tenantResolver,
  storeController.getAllStores,
)

router.get(
  '/tenant',
  checkAuth('Store', 'view'),
  tenantResolver,
  storeController.getTenantStores,
)

router.get(
  '/:id',
  checkAuth('Store', 'view'),
  tenantResolver,
  storeController.getAllStoresByCompanyId,
)

router.patch(
  '/:id',
  checkAuth('Store', 'update'),
  tenantResolver,
  storeController.updateStore,
)

router.delete(
  '/:id',
  checkAuth('Store', 'delete'),
  tenantResolver,
  storeController.deleteStore,
)

export const storeRouter = router
