import { axiosWithAuth, axiosWithoutAuth } from '@/api/interceptors'
import { AuthForm, AuthRes } from '@/types/auth.types'
import { removeFromStorage, saveTokenStorage } from './auth-token.service'

export const authService = {
  async main(type: 'login' | 'register', data: AuthForm) {
    const res = await axiosWithoutAuth.post<AuthRes>(`/auth/${type}`, data)

    if (res.data.accessToken) {
      saveTokenStorage(res.data.accessToken)
    }

    return res
  },

  async getNewTokens() {
    const res = await axiosWithoutAuth.post<AuthRes>(`/auth/login/access-token`)

    if (res.data.accessToken) {
      saveTokenStorage(res.data.accessToken)
    }

    return res
  },

  async logout() {
    const res = await axiosWithAuth.post<boolean>('/auth/logout')

    if (res.data) {
      removeFromStorage()
    }

    return res
  }
}
