import axios from 'axios'

const API_URL = 'http://127.0.0.1:8000/api'

export default {
  async upload(file) {
    const formData = new FormData()
    formData.append('file', file)

    const token = localStorage.getItem('token')
    const response = await axios.post(`${API_URL}/media_objects`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${token}`
      }
    })
    return response.data
  },

  async getAll() {
    const token = localStorage.getItem('token')
    const response = await axios.get(`${API_URL}/media_objects`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    return response.data
  },

  async delete(id) {
    const token = localStorage.getItem('token')
    await axios.delete(`${API_URL}/media_objects/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
  },

  getMediaUrl(contentUrl) {
    return `http://127.0.0.1:8000${contentUrl}`
  }
}
