export interface ICreatePermission {
  action: string
  module_id: string
}

export interface IPermission {
  id: string
  action: string
  module_id: string
  createdAt: Date
  updatedAt: Date
}
