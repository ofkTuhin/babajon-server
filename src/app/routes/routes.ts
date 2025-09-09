import express from 'express'
import { authRouter } from '../modules/auth/auth.router'
import { companyRouter } from '../modules/company/company.route'
import { moduleRouter } from '../modules/module/module.route'
import { permissionRouter } from '../modules/permission/permission.route'
import { roleRoute } from '../modules/role/role.route'
import { storeRouter } from '../modules/store/store.route'
import { userRouter } from '../modules/users/user.router'

const router = express.Router()

const moduleRoutes = [
  {
    path: '/user',
    route: userRouter,
  },

  {
    path: '/auth',
    route: authRouter,
  },
  {
    path: '/module',
    route: moduleRouter,
  },
  {
    path: '/permission',
    route: permissionRouter,
  },
  {
    path: '/role',
    route: roleRoute,
  },
  {
    path: '/company',
    route: companyRouter,
  },
  {
    path: '/store',
    route: storeRouter,
  },
]

moduleRoutes.forEach(route => router.use(route.path, route.route))
export default router
