import { PrismaClient } from '@/../prisma/generated/company'
import prisma from '@/shared/prisma'

import { ICreateStore } from './store.interface'

export const createStore = async (
  payload: ICreateStore,
  tenantDb: PrismaClient,
  companyId: string,
) => {
  const createdStore = await prisma.store.create({
    data: {
      ...payload,
      companyId,
    },
  })

  await tenantDb.store.create({
    data: {
      id: createdStore.id,
      name: payload.name,
    },
  })

  return createdStore
}

const getAllStores = async () => {
  const stores = await prisma.store.findMany()
  return stores
}

const getAllStoresByCompanyId = async (companyId: string) => {
  const isCompanyExists = await prisma.company.findUnique({
    where: {
      id: companyId,
    },
  })

  if (!isCompanyExists) {
    throw new Error('Company not found')
  }

  const stores = await prisma.store.findMany({
    where: {
      companyId,
    },
  })
  return stores
}

const getTenantStores = async (tenantDb: PrismaClient) => {
  const stores = await tenantDb.store.findMany()
  return stores
}

const updateStore = async (
  id: string,
  data: ICreateStore,
  tenantDb: PrismaClient,
) => {
  const updatedStore = await prisma.store.update({
    where: {
      id,
    },
    data,
  })

  tenantDb.store.update({
    where: {
      id,
    },
    data,
  })
  return updatedStore
}

const deleteStore = async (id: string, tenantDb: PrismaClient) => {
  await prisma.store.delete({
    where: {
      id,
    },
  })

  await tenantDb.store.delete({
    where: {
      id,
    },
  })
}

export const storeService = {
  createStore,
  getAllStores,
  getAllStoresByCompanyId,
  getTenantStores,
  updateStore,
  deleteStore,
}
