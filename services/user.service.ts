import { axiosWithAuth } from '@/api/interceptors'
import { UserForm } from '@/types/auth.types'

class UserService {
  private BASE_URL = 'user/profile'

  async getProfile() {
    const res = await axiosWithAuth.get(this.BASE_URL)

    return res.data
  }
  async updateProfile(data: UserForm) {
    const res = await axiosWithAuth.put(this.BASE_URL, data)

    return res.data
  }
}

export const userService = new UserService()
