import ApiError from '@/errors/ApiError'
import {
  createCompanyDatabase,
  dropCompanyDatabase,
} from '@/helper/createCompanyDatabase'
import prisma from '@/shared/prisma'

import { ICompanyCreate } from './company.interface'

const checkCompanyExists = async ({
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

export const createCompany = async (payload: ICompanyCreate) => {
  // 1. Check if company with same name already exists
  const isCompanyExists = await checkCompanyExists({ name: payload.name })

  if (isCompanyExists) {
    throw new ApiError(400, 'Company with this name already exists')
  }

  let createdCompany: any = null
  let dbName: string | null = null

  try {
    // 2. Create company DB (cannot be inside a transaction)
    dbName = `${payload.name.trim().toLowerCase().replace(/\s+/g, '_').replace(/\s+/g, '_')}${Date.now()}`
    // 1. Create company record inside a transaction
    createdCompany = await prisma.$transaction(async tx => {
      return await tx.company.create({
        data: {
          ...payload,
          dbName: dbName!,
        },
      })
    })

    await createCompanyDatabase(dbName)

    return {
      company: createdCompany,
      message: 'Company created successfully',
    }
  } catch (err) {
    console.error('❌ Error creating company:', err)

    // manual rollback if DB creation fails
    if (createdCompany) {
      await prisma.company.delete({
        where: { id: createdCompany.id },
      })
    }

    if (dbName) {
      await dropCompanyDatabase(dbName)
    }

    throw err
  }
}

const getAllCompanies = async () => {
  const companies = await prisma.company.findMany()
  return companies
}

const getCompanyById = async (id: string) => {
  const company = await prisma.company.findUnique({
    where: { id },
  })
  if (!company) {
    throw new ApiError(404, 'Company not found')
  }
  return company
}

const updateCompany = async (id: string, data: any) => {
  const updatedCompany = await prisma.company.update({
    where: { id },
    data,
  })
  return {
    company: updatedCompany,
    message: 'Company updated successfully',
  }
}

const deleteCompany = async (id: string) => {
  const deletedCompany = await prisma.company.delete({
    where: { id },
  })
  return {
    company: deletedCompany,
    message: 'Company deleted successfully',
  }
}

export const companyService = {
  createCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
}
