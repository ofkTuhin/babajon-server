export interface ICreateModule {
  name: string
  status: boolean
}

export interface IModule {
  id: string
  name: string
  status: boolean
  createdAt: Date
  updatedAt: Date
}
