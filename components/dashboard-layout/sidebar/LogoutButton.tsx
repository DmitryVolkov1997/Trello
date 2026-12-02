'use client'
import { errorCatch } from '@/api/error'
import { authService } from '@/services/auth.service'
import { useMutation } from '@tanstack/react-query'
import { LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

export const LogoutButton = () => {
  const router = useRouter()
  const { mutate, isPending } = useMutation({
    mutationKey: ['profile logout'],
    mutationFn: () => authService.logout(),
    onSuccess() {
      toast.success('Successfully logout')
      router.replace('/auth')
    },
    onError(error) {
      toast.error(errorCatch(error))
    }
  })

  return (
    <button
      type='button'
      className='flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-300/80 transition-colors hover:bg-rose-400/10 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-400/20 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50'
      onClick={() => mutate()}
      disabled={isPending}
    >
      <LogOut size={18} strokeWidth={1.8} />
      Выйти
    </button>
  )
}
