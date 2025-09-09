import httpStatus from 'http-status'

import ApiError from '@/errors/ApiError'
import prisma from '@/shared/prisma'

import { IRole, IRoleCreate } from './role.interface'

export const checkRoleExists = async ({
  name,
  id,
}: {
  name?: string

  id?: string
}): Promise<boolean> => {
  if (!name || !id) {
    new ApiError(httpStatus.BAD_REQUEST, 'Role name or id is required')
  }
  const role = await prisma.role.findFirst({
    where: {
      OR: [{ name }, { id }],
    },
  })

  return !!role
}

const createRole = async (
  data: Partial<IRoleCreate>,
): Promise<{
  message: string
  data: Partial<IRole>
}> => {
  const { name, description, permission_ids } = data

  const isRoleExists = await checkRoleExists({ name })

  if (isRoleExists) {
    throw new Error('Role already exists')
  }

  const result = await prisma.$transaction(async transaction => {
    const newRole = await transaction.role.create({
      data: {
        name: name!,
        description: description,
      },
    })

    if (permission_ids && permission_ids.length > 0) {
      await transaction.rolePermission.createMany({
        data: permission_ids.map(permission_id => ({
          role_id: newRole.id,
          permission_id,
        })),
        skipDuplicates: true,
      })
    }

    const createdRole = await transaction.role.findUnique({
      where: { id: newRole.id },
      include: {
        rolePermissions: {
          include: { permission: true },
        },
      },
    })

    return createdRole!
  })

  return {
    message: 'Role created successfully',
    data: {
      ...result,
      description: result.description ?? undefined,
    },
  }
}

const getAllRoles = async () => {
  const roles = await prisma.role.findMany({
    include: {
      rolePermissions: {
        include: { permission: true },
      },
    },
  })

  return roles
}

const getRoleById = async (id: string) => {
  const role = await prisma.role.findUnique({
    where: { id: id }, // or { name: "admin" }
    select: {
      id: true,
      name: true,
      description: true,
      status: true,
      rolePermissions: {
        select: {
          permission: {
            select: {
              id: true,
              action: true,
              module_id: true,
              module: {
                select: {
                  id: true,
                  name: true,
                  status: true,
                },
              },
            },
          },
        },
      },
    },
  })
  if (!role) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Role not found')
  }
  const groupedModules: { [key: string]: any } = {}

  role?.rolePermissions.forEach(rp => {
    const { permission } = rp
    const { module } = permission

    if (!groupedModules[module.id]) {
      groupedModules[module.id] = {
        ...module,
        permissions: [],
      }
    }

    groupedModules[module.id].permissions.push({
      id: permission.id,
      action: permission.action,
      module_id: permission.module_id,
    })
  })

  return {
    name: role?.name,
    description: role?.description,
    id: role?.id,
    status: role?.status,
    module: Object.values(groupedModules),
  }
}

const updateRole = async (id: string, payload: Partial<IRoleCreate>) => {
  const roleExists = await prisma.role.findUnique({
    where: { id },
  })

  if (!roleExists) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Role not found')
  }

  const updatedRole = await prisma.$transaction(async transaction => {
    await transaction.role.update({
      where: { id },
      data: {
        name: payload.name,
        description: payload.description,
      },
    })

    await transaction.rolePermission.deleteMany({
      where: { role_id: id },
    })

    if (payload.permission_ids && payload.permission_ids.length > 0) {
      await transaction.rolePermission.createMany({
        data: payload.permission_ids.map(permission_id => ({
          role_id: id,
          permission_id,
        })),
        skipDuplicates: true,
      })
    }

    return transaction.role.findUnique({
      where: { id },
      include: {
        rolePermissions: {
          include: { permission: true },
        },
      },
    })
  })

  return {
    message: 'Role Update Successfully',
    role: updatedRole,
  }
}

const deleteRole = async (id: string) => {
  const roleExists = await prisma.role.findUnique({
    where: { id },
  })

  if (!roleExists) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Role not found')
  }

  await prisma.role.delete({
    where: { id },
  })

  return {
    message: 'Role deleted successfully',
  }
}

export const roleService = {
  createRole,
  getAllRoles,
  getRoleById,
  updateRole,
  deleteRole,
}
