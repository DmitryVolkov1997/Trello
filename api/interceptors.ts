import { getAccessToken, removeFromStorage } from '@/services/auth-token.service'
import { authService } from '@/services/auth.service'
import axios, { type CreateAxiosDefaults } from 'axios'
import { errorCatch } from './error'

const options: CreateAxiosDefaults = {
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
}

export const axiosWithoutAuth = axios.create(options)
export const axiosWithAuth = axios.create(options)

axiosWithAuth.interceptors.request.use(config => {
  const accessToken = getAccessToken()

  if (config.headers && accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }

  return config
})

axiosWithAuth.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config

    const needsRefresh =
      error?.response?.status === 401 ||
      errorCatch(error) === 'jwt expired' ||
      errorCatch(error) === 'jwt must be provided'

    if (originalRequest && needsRefresh && !originalRequest.isRetry) {
      originalRequest.isRetry = true

      try {
        await authService.getNewTokens()

        return axiosWithAuth.request(originalRequest)
      } catch (error) {
        if (errorCatch(error) === 'jwt expired') {
          removeFromStorage()
        }

        throw error
      }
    }
    return Promise.reject(error)
  }
)
