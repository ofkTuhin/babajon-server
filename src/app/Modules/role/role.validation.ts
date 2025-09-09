import { z } from 'zod'

import { paramsSchema } from '@/shared/paramsValidation'

const createRoleSchema = z.object({
  body: z
    .object({
      name: z
        .string()
        .min(2, 'Role Name must be at least 2 characters')
        .max(20, 'Role Name must be between 2 and 50 characters'),

      description: z.string().optional(),
      permission_ids: z.array(z.string()).optional(),
    })
    .strict(),
})

const updateRoleSchema = createRoleSchema
  .partial()
  .extend({ ...paramsSchema.shape })

export const RoleValidation = {
  createRoleSchema,
  updateRoleSchema,
}
