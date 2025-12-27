<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useAuthStore } from './stores/auth'
import { onMounted } from 'vue'

const authStore = useAuthStore()

onMounted(() => {
  authStore.checkAuth()
})

const handleLogout = () => {
  authStore.logout()
  window.location.href = '/'
}
</script>

<template>
  <div class="min-h-screen bg-[#141414] text-white">
    <!-- Navigation -->
    <nav class="bg-black shadow-2xl sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-20">
          <div class="flex items-center">
            <div class="flex-shrink-0 flex items-center">
              <RouterLink to="/" class="text-4xl font-black text-[#E50914] tracking-tight hover:scale-105 transition-transform">
                RELLFLIX
              </RouterLink>
            </div>
            <div class="hidden sm:ml-10 sm:flex sm:space-x-6">
              <RouterLink
                to="/"
                class="inline-flex items-center px-3 py-2 text-sm font-semibold text-gray-300 hover:text-white transition-colors"
              >
                Accueil
              </RouterLink>
              <RouterLink
                to="/movies"
                class="inline-flex items-center px-3 py-2 text-sm font-semibold text-gray-300 hover:text-white transition-colors"
              >
                Films
              </RouterLink>
              <RouterLink
                to="/actors"
                class="inline-flex items-center px-3 py-2 text-sm font-semibold text-gray-300 hover:text-white transition-colors"
              >
                Acteurs
              </RouterLink>
              <RouterLink
                v-if="authStore.isAdmin"
                to="/admin"
                class="inline-flex items-center px-3 py-2 text-sm font-semibold text-gray-300 hover:text-white transition-colors"
              >
                Administration
              </RouterLink>
            </div>
          </div>
          <div class="flex items-center">
            <div v-if="authStore.isAuthenticated" class="flex items-center space-x-4">
              <span class="text-sm text-gray-300 font-medium">
                {{ authStore.user.email }}
              </span>
              <button
                @click="handleLogout"
                class="bg-[#E50914] text-white px-5 py-2 rounded font-semibold hover:bg-[#f40612] transition-all"
                data-cy="logout-button"
              >
                Déconnexion
              </button>
            </div>
            <div v-else>
              <RouterLink
                to="/login"
                class="bg-[#E50914] text-white px-5 py-2 rounded font-semibold hover:bg-[#f40612] transition-all"
              >
                Connexion
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
      <RouterView />
    </main>

    <!-- Footer -->
    <footer class="bg-black border-t border-gray-800 mt-16">
      <div class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <p class="text-center text-gray-500 text-sm">
          © 2025 Rellflix - Streaming Platform
        </p>
      </div>
    </footer>
  </div>
</template>

<style>
/* Global styles are in main.css */
</style>
