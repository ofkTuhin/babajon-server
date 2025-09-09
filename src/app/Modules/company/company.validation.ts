import { z } from 'zod'
import { paramsSchema } from '@/shared/paramsValidation'

const createCompanySchema = z.object({
  body: z.object({
    id: z.string().uuid().optional(),
    name: z.string().min(3, 'Name is required'),
    email: z.string().email('Invalid email format'),
    phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  }),
})

const updateCompanySchema = createCompanySchema
  .partial()
  .extend({ ...paramsSchema.shape })

export const companyValidation = {
  createCompanySchema,
  updateCompanySchema,
}
