import { axiosWithAuth } from '@/api/interceptors'
import type { TaskFormState, TaskRes } from '@/types/task.types'

class TaskService {
  private BASE_URL = '/user/tasks'

  async getTasks() {
    const res = await axiosWithAuth.get<TaskRes[]>(this.BASE_URL)

    return res.data
  }

  async createTask(data: TaskFormState) {
    const res = await axiosWithAuth.post(this.BASE_URL, data)

    return res.data
  }

  async updateTask(id: string, data: TaskFormState) {
    const res = await axiosWithAuth.put(`${this.BASE_URL}/${id}`, data)

    return res.data
  }

  async deleteTask(id: string) {
    const res = await axiosWithAuth.delete(`${this.BASE_URL}/${id}`)

    return res.data
  }
}

export const taskService = new TaskService()
