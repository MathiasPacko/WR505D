<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import movieService from '../../services/movieService'
import actorService from '../../services/actorService'
import categoryService from '../../services/categoryService'
import userService from '../../services/userService'

const stats = ref({
  movies: 0,
  actors: 0,
  categories: 0,
  users: 0
})
const loading = ref(true)

onMounted(async () => {
  try {
    const [moviesRes, actorsRes, categoriesRes, usersRes] = await Promise.all([
      movieService.getAll(1, 1),
      actorService.getAll(1, 1),
      categoryService.getAll(1, 1),
      userService.getAll(1, 1)
    ])

    stats.value = {
      movies: moviesRes.totalItems || 0,
      actors: actorsRes.totalItems || 0,
      categories: categoriesRes.totalItems || 0,
      users: usersRes.totalItems || 0
    }
  } catch (error) {
    console.error('Error loading stats:', error)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <h1 class="text-5xl font-black mb-8 text-white">Tableau de bord Admin</h1>

    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-[#E50914]"></div>
    </div>

    <div v-else>
      <!-- Statistics Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="card bg-gradient-to-br from-red-600 to-pink-600 border-none">
          <h3 class="text-lg font-semibold text-white mb-2">Films</h3>
          <p class="text-5xl font-black text-white">{{ stats.movies }}</p>
          <RouterLink to="/admin/movies" class="text-sm text-white hover:text-gray-200 mt-2 inline-block font-semibold">
            Gérer →
          </RouterLink>
        </div>

        <div class="card bg-gradient-to-br from-blue-600 to-cyan-600 border-none">
          <h3 class="text-lg font-semibold text-white mb-2">Acteurs</h3>
          <p class="text-5xl font-black text-white">{{ stats.actors }}</p>
          <RouterLink to="/admin/actors" class="text-sm text-white hover:text-gray-200 mt-2 inline-block font-semibold">
            Gérer →
          </RouterLink>
        </div>

        <div class="card bg-gradient-to-br from-purple-600 to-indigo-600 border-none">
          <h3 class="text-lg font-semibold text-white mb-2">Catégories</h3>
          <p class="text-5xl font-black text-white">{{ stats.categories }}</p>
          <RouterLink to="/admin/categories" class="text-sm text-white hover:text-gray-200 mt-2 inline-block font-semibold">
            Gérer →
          </RouterLink>
        </div>

        <div class="card bg-gradient-to-br from-orange-600 to-yellow-600 border-none">
          <h3 class="text-lg font-semibold text-white mb-2">Utilisateurs</h3>
          <p class="text-5xl font-black text-white">{{ stats.users }}</p>
          <RouterLink to="/admin/users" class="text-sm text-white hover:text-gray-200 mt-2 inline-block font-semibold">
            Gérer →
          </RouterLink>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="card">
        <h2 class="text-3xl font-black mb-6 text-white">Actions rapides</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <RouterLink to="/admin/movies/new" class="btn-primary text-center">
            + Nouveau film
          </RouterLink>
          <RouterLink to="/admin/actors/new" class="btn-primary text-center">
            + Nouvel acteur
          </RouterLink>
          <RouterLink to="/admin/categories" class="btn-primary text-center">
            Gérer les catégories
          </RouterLink>
          <RouterLink to="/admin/users" class="btn-primary text-center">
            Gérer les utilisateurs
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
