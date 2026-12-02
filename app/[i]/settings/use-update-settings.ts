import { userService } from '@/services/user.service'
import { UserForm } from '@/types/auth.types'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

export const useUpdateSettings = () => {
  const queryClient = useQueryClient()

  const { mutate, isPending } = useMutation({
    mutationKey: ['update profile'],
    mutationFn: (data: UserForm) => userService.updateProfile(data),
    onSuccess() {
      toast.success('Successfully update profile!')
      queryClient.invalidateQueries({ queryKey: ['get profile'] })
    }
  })

  return {
    mutate,
    isPending
  }
}
