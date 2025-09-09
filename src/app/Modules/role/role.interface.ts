export interface IRole {
  id: string
  name: string
  description?: string
  created_at: Date
  updated_at: Date
}

export interface IRoleCreate extends IRole {
  permission_ids?: string[]
}
