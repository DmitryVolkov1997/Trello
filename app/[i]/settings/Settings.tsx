'use client'
import { Button } from '@/components/ui/buttons/Button'
import { Field } from '@/components/ui/fields/Field'
import { Loader } from '@/components/ui/loader/Loader'
import { UserForm } from '@/types/auth.types'
import { useForm } from 'react-hook-form'
import { useInitialData } from './use-initial-data'
import { useUpdateSettings } from './use-update-settings'

export const Settings = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid }
  } = useForm<UserForm>({ mode: 'onChange' })
  useInitialData(reset)
  const { mutate, isPending } = useUpdateSettings()

  const onSubmit = (data: UserForm) => {
    const { password, ...rest } = data

    mutate({
      ...rest,
      password: password || undefined
    })
  }

  if (isPending) {
    return <Loader />
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className='flex gap-x-6 max-w-2xl w-full'>
          <div className='flex flex-col gap-4 w-full'>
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
            <Field label='Name:' placeholder='Enter name:' {...register('name')} />
            <div className='relative space-y-5'>
              <Field
                label='Password:'
                type='password'
                autoComplete='current-password'
                placeholder='***************'
                state={errors.password ? 'error' : undefined}
                aria-invalid={!!errors.password}
                {...register('password', {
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

          <div className='flex flex-col gap-4 w-full'>
            <div className='relative space-y-5'>
              <Field
                type='number'
                label='Work interval (min.):'
                placeholder='Enter work interval (min.):'
                state={errors.workInterval ? 'error' : undefined}
                aria-invalid={!!errors.workInterval}
                {...register('workInterval', {
                  valueAsNumber: true,
                  min: { value: 1, message: 'Минимум — 1 минута' },
                  max: { value: 240, message: 'Максимум — 240 минут' },
                  validate: value => Number.isFinite(value) || 'Введите число'
                })}
              />

              {errors.workInterval && (
                <p className='text-sm text-rose-400'>{errors.workInterval.message}</p>
              )}
            </div>

            <div className='relative space-y-5'>
              <Field
                type='number'
                label='Break interval (min.):'
                placeholder='Enter break interval (min.):'
                state={errors.breakInterval ? 'error' : undefined}
                aria-invalid={!!errors.breakInterval}
                {...register('breakInterval', {
                  valueAsNumber: true,
                  min: { value: 1, message: 'Минимум — 1 минута' },
                  max: { value: 240, message: 'Максимум — 240 минут' },
                  validate: value => Number.isFinite(value) || 'Введите число'
                })}
              />

              {errors.breakInterval && (
                <p className='text-sm text-rose-400'>{errors.breakInterval.message}</p>
              )}
            </div>

            <div className='relative space-y-5'>
              <Field
                type='number'
                label='Intervals count (max 10):'
                placeholder='Enter intervals count (max 10):'
                state={errors.intervalsCount ? 'error' : undefined}
                aria-invalid={!!errors.intervalsCount}
                {...register('intervalsCount', {
                  valueAsNumber: true,
                  min: { value: 1, message: 'Минимум — 1 интервал' },
                  max: { value: 10, message: 'Максимум — 10 интервалов' },
                  validate: value => Number.isFinite(value) || 'Введите число'
                })}
              />

              {errors.intervalsCount && (
                <p className='text-sm text-rose-400'>{errors.intervalsCount.message}</p>
              )}
            </div>
          </div>
        </div>

        <Button
          disabled={isPending}
          variant={isValid ? 'primary' : 'danger'}
          type='submit'
          className='mt-8'
        >
          Сохранить
        </Button>
      </form>
    </div>
  )
}
