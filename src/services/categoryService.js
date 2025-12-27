import apiClient from './api'

export default {
  async getAll() {
    const response = await apiClient.get('/categories')
    return response.data
  },

  async getById(id) {
    const response = await apiClient.get(`/categories/${id}`)
    return response.data
  },

  async create(category) {
    const response = await apiClient.post('/categories', category)
    return response.data
  },

  async update(id, category) {
    const response = await apiClient.patch(`/categories/${id}`, category, {
      headers: {
        'Content-Type': 'application/merge-patch+json'
      }
    })
    return response.data
  },

  async delete(id) {
    await apiClient.delete(`/categories/${id}`)
  }
}
