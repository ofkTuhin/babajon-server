import { Request, Response } from 'express'

import catchAsync from '@/shared/catchAsync'
import sendResponse from '@/shared/sendResponse'

import { storeService } from './store.service'

const createStore = catchAsync(async (req: Request, res: Response) => {
  const companyId = req.user?.companyId || req.headers['x-tenant-id']
  const tenantDb = req.tenantDb
  const store = await storeService.createStore(req.body, tenantDb, companyId)
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: 'Store created successfully',
    data: store,
  })
})

const getTenantStores = catchAsync(async (req: Request, res: Response) => {
  const tenantDb = req.tenantDb
  const stores = await storeService.getTenantStores(tenantDb)
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Stores retrieved successfully',
    data: stores,
  })
})

const getAllStores = catchAsync(async (req: Request, res: Response) => {
  const stores = await storeService.getAllStores()
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Store retrieved successfully',
    data: stores,
  })
})

const getAllStoresByCompanyId = catchAsync(
  async (req: Request, res: Response) => {
    const companyId = req.user?.companyId || req.headers['x-tenant-id']
    const stores = await storeService.getAllStoresByCompanyId(companyId)
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Stores retrieved successfully',
      data: stores,
    })
  },
)

const updateStore = catchAsync(async (req: Request, res: Response) => {
  const tenantDb = req.tenantDb
  const storeId = req.params.id
  const updatedStore = await storeService.updateStore(
    storeId,
    req.body,
    tenantDb,
  )
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Store updated successfully',
    data: updatedStore,
  })
})

const deleteStore = catchAsync(async (req: Request, res: Response) => {
  const tenantDb = req.tenantDb
  const storeId = req.params.id
  await storeService.deleteStore(storeId, tenantDb)
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Store deleted successfully',
  })
})

export const storeController = {
  createStore,
  getTenantStores,
  getAllStores,
  getAllStoresByCompanyId,
  updateStore,
  deleteStore,
}
