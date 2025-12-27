import axios from 'axios'

const AUTH_URL = 'http://127.0.0.1:8000'

export default {
  async login(email, password) {
    const response = await axios.post(`${AUTH_URL}/auth`, {
      email,
      password
    })
    return response.data
  },

  async getCurrentUser(token) {
    const response = await axios.get(`${AUTH_URL}/api/me`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    return response.data
  },

  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  getToken() {
    return localStorage.getItem('token')
  },

  getUser() {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  },

  isAuthenticated() {
    return !!this.getToken()
  },

  hasRole(role) {
    const user = this.getUser()
    return user && user.roles && user.roles.includes(role)
  },

  isAdmin() {
    return this.hasRole('ROLE_ADMIN') || this.hasRole('ROLE_SUPER_ADMIN')
  }
}
