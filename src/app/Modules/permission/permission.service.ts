import ApiError from '@/errors/ApiError'
import prisma from '@/shared/prisma'

import { ICreatePermission, IPermission } from './permission.interface'

const checkPermissionExists = async ({
  id,
  action,
  module_id,
}: {
  id?: string
  action?: string
  module_id?: string
}): Promise<boolean> => {
  if (!id && !action && !module_id) {
    throw new ApiError(400, 'Permission ID or Action is required')
  }

  const permissionExistsWithSameIdOrName = await prisma.permission.findFirst({
    where: {
      OR: [
        id ? { id } : {},
        action && module_id
          ? {
              action,
              ...(id ? { id: { not: id } } : {}),
              module_id,
            }
          : {},
      ],
    },
  })

  return !!permissionExistsWithSameIdOrName
}

const createPermission = async (permissionData: ICreatePermission) => {
  const { action, module_id } = permissionData

  const permissionExists = await checkPermissionExists({ action, module_id })
  if (permissionExists) {
    throw new ApiError(
      400,
      'Permission with this action and module already exists',
    )
  }

  const createdPermission = await prisma.permission.create({
    data: {
      action,
      module_id,
    },
  })

  if (!createdPermission) {
    throw new ApiError(400, 'Permission not created')
  }

  return {
    message: 'Permission created successfully',
    permission: createdPermission,
  }
}

const getAllPermissions = async (): Promise<IPermission[]> => {
  const permissions = await prisma.permission.findMany({
    include: {
      module: true,
    },
  })
  return permissions
}

const getPermissionById = async (
  permissionId: string,
): Promise<IPermission> => {
  const permission = await prisma.permission.findUnique({
    where: { id: permissionId },
  })

  if (!permission) {
    throw new ApiError(404, 'Permission not found')
  }
  return permission
}

const updatePermission = async (
  permissionId: string,
  permissionData: ICreatePermission,
): Promise<{
  message: string
  permission: IPermission
}> => {
  const isPermissionExist = await checkPermissionExists({
    id: permissionId,
    action: permissionData.action,
    module_id: permissionData.module_id,
  })

  if (!isPermissionExist) {
    throw new ApiError(404, 'Permission not found')
  }

  const updatedPermission = await prisma.permission.update({
    where: { id: permissionId },
    data: permissionData,
  })

  return {
    message: 'Permission updated successfully',
    permission: updatedPermission,
  }
}

const deletePermission = async (
  permissionId: string,
): Promise<{
  message: string
}> => {
  const isPermissionExist = await checkPermissionExists({ id: permissionId })

  if (!isPermissionExist) {
    throw new ApiError(404, 'Permission not found')
  }
  await prisma.permission.delete({
    where: { id: permissionId },
  })
  return {
    message: 'Permission deleted successfully',
  }
}

export const permissionService = {
  createPermission,
  getPermissionById,
  updatePermission,
  deletePermission,
  getAllPermissions,
}
