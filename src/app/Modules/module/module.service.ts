import ApiError from '@/errors/ApiError'
import prisma from '@/shared/prisma'

import { ICreateModule, IModule } from './module.interface'

const checkModuleExists = async ({
  id,
  name,
}: {
  id?: string
  name?: string
}): Promise<boolean> => {
  if (!id && !name) {
    throw new ApiError(400, 'Module ID or Name is required')
  }

  const moduleExistsWithSameIdOrName = await prisma.module.findFirst({
    where: {
      OR: [
        id ? { id } : {}, // only check id if provided
        name
          ? {
              name,
              ...(id ? { id: { not: id } } : {}), // add NOT only if id is defined
            }
          : {},
      ],
    },
  })

  return !!moduleExistsWithSameIdOrName
}

const createModule = async (moduleData: ICreateModule) => {
  const { name, status } = moduleData

  const moduleExists = await checkModuleExists({ name })
  if (moduleExists) {
    throw new ApiError(400, 'Module with this name already exists')
  }

  const createdModule = await prisma.module.create({
    data: {
      name,
      status,
    },
  })

  if (!createdModule) {
    throw new ApiError(400, 'Module not created')
  }

  return {
    message: 'Module created successfully',
    module: createdModule,
  }
}

const getAllModules = async (): Promise<IModule[]> => {
  const modules = await prisma.module.findMany({
    include: {
      permissions: true,
    },
  })
  return modules
}

const getModuleById = async (moduleId: string): Promise<IModule> => {
  const module = await prisma.module.findUnique({
    where: { id: moduleId },
  })

  if (!module) {
    throw new ApiError(404, 'Module not found')
  }
  return module
}

const updateModule = async (
  moduleId: string,
  moduleData: ICreateModule,
): Promise<{
  message: string
  module: IModule
}> => {
  const isModuleExist = await checkModuleExists({
    id: moduleId,
    name: moduleData.name,
  })
  if (!isModuleExist) {
    throw new ApiError(404, 'Module not found')
  }
  const updatedModule = await prisma.module.update({
    where: { id: moduleId },
    data: moduleData,
  })
  return {
    message: 'Module updated successfully',
    module: updatedModule,
  }
}

const deleteModule = async (
  moduleId: string,
): Promise<{
  message: string
}> => {
  const isModuleExist = await checkModuleExists({ id: moduleId })
  if (!isModuleExist) {
    throw new ApiError(404, 'Module not found')
  }
  await prisma.module.delete({
    where: { id: moduleId },
  })
  return {
    message: 'Module deleted successfully',
  }
}

export const moduleService = {
  createModule,
  getModuleById,
  updateModule,
  deleteModule,
  getAllModules,
}
