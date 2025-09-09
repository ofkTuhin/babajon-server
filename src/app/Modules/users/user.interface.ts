import { UserType } from '@prisma/local/generated/global'
import { userFilterableFields } from '@/constants/user'

export interface ICreateUser {
  email: string
  password: string
  firstName: string
  lastName: string
  phone: string
  status: boolean
  role_id: string
  userType: UserType
}

export interface IUserResponse {
  id: string
  email: string
  password: string
  firstName: string
  lastName: string
  phone?: string
  status: boolean
  role_id: string
  userType: UserType
  created_at: Date
  updated_at: Date
}

export type TUserFilterOptions = {
  [key in (typeof userFilterableFields)[number]]?: string
}
