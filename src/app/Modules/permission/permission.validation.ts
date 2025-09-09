import { z } from 'zod'
import { paramsSchema } from '@/shared/paramsValidation'

const createPermissionSchema = z.object({
  body: z.object({
    id: z.string().uuid().optional(),
    action: z.string().min(1, 'Action is required'),
    module_id: z.string().uuid().optional(),
  }),
})

const updatePermissionSchema = createPermissionSchema
  .partial()
  .extend({ ...paramsSchema.shape })

export const permissionValidation = {
  createPermissionSchema,
  updatePermissionSchema,
}
