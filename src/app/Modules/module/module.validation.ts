import { z } from 'zod'

import { paramsSchema } from '@/shared/paramsValidation'

const createModuleSchema = z.object({
  body: z.object({
    id: z.string().uuid().optional(),
    name: z.string().min(1, 'Module name is required'),
    status: z.boolean().default(true),
  }),
})

const updateModuleSchema = createModuleSchema
  .partial()
  .extend({ ...paramsSchema.shape })

export const moduleValidation = {
  createModuleSchema,
  updateModuleSchema,
}
