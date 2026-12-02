'use client'
import { errorCatch } from '@/api/error'
import { Button } from '@/components/ui/buttons/Button'
import { Field } from '@/components/ui/fields/Field'
import { Heading } from '@/components/ui/heading/Heading'
import { PAGES } from '@/config/pages-routes'
import { authService } from '@/services/auth.service'
import { AuthForm } from '@/types/auth.types'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

export const Auth = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm<AuthForm>({
    mode: 'onChange'
  })
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const router = useRouter()

  const { mutate } = useMutation({
    mutationKey: ['auth', authMode],
    mutationFn: (data: AuthForm) => authService.main(authMode, data),
    onSuccess() {
      toast.success('Successfully login!')
      reset()
      router.push(PAGES.HOME)
    },
    onError(error) {
      toast.error(errorCatch(error))
    }
  })

  const onSubmit = (data: AuthForm) => {
    mutate(data)
  }

  return (
    <main className='flex min-h-screen items-center justify-center px-4 py-10 sm:px-6'>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='w-full max-w-md rounded-3xl border border-white/8 bg-[#141822]/85 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8'
      >
        <div className='mb-8 space-y-2'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300'>
            Trello workspace
          </p>
          <Heading as='h1'>Авторизация</Heading>
          <p className='text-sm leading-relaxed text-[#9ca3b4]'>
            Войдите в аккаунт, чтобы продолжить работу.
          </p>
        </div>

        <div className='space-y-5'>
          <div className='relative'>
            <Field
              label='Email:'
              type='email'
              autoComplete='email'
              placeholder='example@mail.ru'
              state={errors.email ? 'error' : undefined}
              aria-invalid={!!errors.email}
              {...register('email', {
                required: 'Введите email',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Введите корректный email'
                }
              })}
            />

            {errors.email && (
              <p className='text-sm text-rose-400 absolute left-0 -bottom-6'>
                {errors.email.message}
              </p>
            )}
          </div>

          <div className='relative'>
            <Field
              label='Password:'
              type='password'
              autoComplete='current-password'
              placeholder='***************'
              {...register('password', {
                required: 'Введите пароль',
                minLength: {
                  value: 8,
                  message: 'Пароль должен содержать не менее 8 символов'
                }
              })}
            />

            {errors.password && (
              <p className='text-sm text-rose-400 absolute left-0 -bottom-6'>
                {errors.password.message}
              </p>
            )}
          </div>
        </div>

        <div className='mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2'>
          <Button
            type='submit'
            variant='primary'
            className='w-full'
            onClick={() => setAuthMode('login')}
          >
            Войти
          </Button>
          <Button
            type='submit'
            variant='secondary'
            className='w-full'
            onClick={() => setAuthMode('register')}
          >
            Регистрация
          </Button>
        </div>
      </form>
    </main>
  )
}
