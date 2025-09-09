import { z } from 'zod'
import { paramsSchema } from '@/shared/paramsValidation'

import { UserType } from '@prisma/local/generated/global'

// Update the import path below to the correct relative path if needed

const createUserSchema = z.object({
  body: z
    .object({
      firstName: z
        .string()
        .min(2, 'First Name must be at least 2 characters')
        .max(50, 'First Name must be between 2 and 50 characters')
        .optional(),
      lastName: z
        .string()
        .min(1, 'Last Name must be at least 2 characters')
        .max(50, 'Last Name must be between 2 and 50 characters')
        .optional(),
      phone: z
        .string()
        .min(10, 'Phone number must be at least 10 characters')
        .max(14, 'Phone number must be less than 14 characters')
        .regex(
          /^(\+\d{1,4}\s?)?(\d{1,4}[-.\s]?)?\(?\d{1,6}\)?[-.\s]?\d{1,9}([-.\s]?\d{1,5})?$/,
          'Phone number must be a valid number',
        ),
      email: z.string().email('Email must be a valid email'),
      password: z.string().min(8, 'Password must be at least 8 characters'),
      status: z.boolean().optional(),
      role_id: z.string().uuid().optional(),
      companyId: z.string().uuid().optional(),
      storeId: z.string().uuid().optional(),
      userType: z
        .enum(Object.values(UserType) as [string, ...string[]])
        .optional(),
    })
    .strict(),
})

const updateUserSchema = createUserSchema
  .partial()
  .extend({ ...paramsSchema.shape })

export const userValidation = {
  createUserSchema,
  updateUserSchema,
}
