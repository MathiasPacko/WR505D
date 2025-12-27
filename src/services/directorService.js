import apiClient from './api'

export default {
  async getAll(page = 1, itemsPerPage = 100) {
    const response = await apiClient.get(`/directors?page=${page}&itemsPerPage=${itemsPerPage}`)
    return response.data
  },

  async getById(id) {
    const response = await apiClient.get(`/directors/${id}`)
    return response.data
  },

  async create(director) {
    const response = await apiClient.post('/directors', director, {
      headers: {
        'Content-Type': 'application/ld+json'
      }
    })
    return response.data
  },

  async update(id, director) {
    const response = await apiClient.patch(`/directors/${id}`, director, {
      headers: {
        'Content-Type': 'application/merge-patch+json'
      }
    })
    return response.data
  },

  async delete(id) {
    await apiClient.delete(`/directors/${id}`)
  }
}
