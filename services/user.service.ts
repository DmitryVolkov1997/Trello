import { axiosWithAuth } from '@/api/interceptors'
import { User, UserForm } from '@/types/auth.types'

type ProfileRes = {
  user: User
  statistics: {
    label: string
    value: string
  }[]
}

class UserService {
  private BASE_URL = 'user/profile'

  async getProfile() {
    const res = await axiosWithAuth.get<ProfileRes>(this.BASE_URL)

    return res.data
  }
  async updateProfile(data: UserForm) {
    const res = await axiosWithAuth.put(this.BASE_URL, data)

    return res.data
  }
}

export const userService = new UserService()
