import { isAxiosError } from 'axios'

/** Формат ответа API при ошибке валидации */
interface ApiErrorData {
  message?: string | string[]
}

export const errorCatch = (error: unknown): string => {
  if (isAxiosError<ApiErrorData>(error)) {
    const message = error.response?.data?.message

    if (message) {
      // class-validator отдаёт массив: ['Email уже существует']
      return Array.isArray(message) ? message[0] : message
    }
  }

  return error instanceof Error ? error.message : 'Неизвестная ошибка'
}
