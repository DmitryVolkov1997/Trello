export type AuthForm = {
  email: string
  password: string
}

export type User = {
  id: string
  email: string
  name?: string

  workInterval?: number
  breakInterval?: number
  intervalsCount?: number
}

export type AuthRes = {
  user: User
  accessToken: string
}

export type UserForm = Omit<User, 'id'> & {
  password?: string
}
