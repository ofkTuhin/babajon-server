import { Request, Response } from 'express'

import catchAsync from '@/shared/catchAsync'
import sendResponse from '@/shared/sendResponse'

import { companyService } from './company.service'

const createCompany = catchAsync(async (req: Request, res: Response) => {
  const company = await companyService.createCompany(req.body)
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: 'Company created successfully',
    data: company,
  })
})

const getAllCompanies = catchAsync(async (req: Request, res: Response) => {
  const companies = await companyService.getAllCompanies()
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Companies retrieved successfully',
    data: companies,
  })
})

const getCompanyById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params
  const company = await companyService.getCompanyById(id)
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Company retrieved successfully',
    data: company,
  })
})

const updateCompany = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params
  const company = await companyService.updateCompany(id, req.body)
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Company updated successfully',
    data: company,
  })
})

const deleteCompany = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params
  const company = await companyService.deleteCompany(id)
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Company deleted successfully',
    data: company,
  })
})

export const companyController = {
  createCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
}
