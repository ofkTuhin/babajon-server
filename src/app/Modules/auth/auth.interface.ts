import { IUserResponse } from '../users/user.interface'

export type IAuth = {
  id: string
  password: string
}

export interface ILogin {
  email: string
  password: string
}

export interface ILoginResponse {
  user?: Partial<IUserResponse>
}

export interface IRefreshTokenAccess {
  accessToken: string
}
