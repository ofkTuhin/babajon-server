export interface ICompany {
  id: string
  name: string
  email: string
  phone: string
  dbName: string
  createdAt: Date
  updatedAt: Date
}

export interface ICompanyCreate {
  name: string
  email: string
  phone: string
  dbName: string
}
