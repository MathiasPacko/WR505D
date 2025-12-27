import apiClient from './api'

export default {
  async getAll() {
    const response = await apiClient.get('/users')
    return response.data
  },

  async getById(id) {
    const response = await apiClient.get(`/users/${id}`)
    return response.data
  },

  async create(user) {
    const response = await apiClient.post('/users', user)
    return response.data
  },

  async update(id, user) {
    const response = await apiClient.patch(`/users/${id}`, user, {
      headers: {
        'Content-Type': 'application/merge-patch+json'
      }
    })
    return response.data
  },

  async delete(id) {
    await apiClient.delete(`/users/${id}`)
  }
}
