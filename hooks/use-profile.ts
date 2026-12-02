import { userService } from '@/services/user.service'
import { useQuery } from '@tanstack/react-query'

export const useProfile = () => {
  const { data, isPending, isSuccess } = useQuery({
    queryKey: ['get profile'],
    queryFn: () => userService.getProfile()
  })

  return {
    data,
    isPending,
    isSuccess
  }
}
