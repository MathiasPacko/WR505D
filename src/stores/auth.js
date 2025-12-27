import { defineStore } from 'pinia'
import authService from '../services/authService'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: authService.getUser(),
    token: authService.getToken(),
    isAuthenticated: authService.isAuthenticated()
  }),

  getters: {
    isAdmin: (state) => {
      return state.user && (state.user.roles.includes('ROLE_ADMIN') || state.user.roles.includes('ROLE_SUPER_ADMIN'))
    },

    hasRole: (state) => {
      return (role) => state.user && state.user.roles.includes(role)
    }
  },

  actions: {
    async login(email, password) {
      try {
        const data = await authService.login(email, password)
        this.token = data.token
        localStorage.setItem('token', data.token)

        // Récupérer les informations de l'utilisateur
        const user = await authService.getCurrentUser(data.token)
        this.user = user
        localStorage.setItem('user', JSON.stringify(user))
        this.isAuthenticated = true

        return true
      } catch (error) {
        console.error('Login error:', error)
        throw error
      }
    },

    logout() {
      authService.logout()
      this.user = null
      this.token = null
      this.isAuthenticated = false
    },

    async checkAuth() {
      if (this.token) {
        try {
          const user = await authService.getCurrentUser(this.token)
          this.user = user
          localStorage.setItem('user', JSON.stringify(user))
          this.isAuthenticated = true
        } catch (error) {
          this.logout()
        }
      }
    }
  }
})
