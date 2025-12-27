<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import movieService from '../../services/movieService'

const movies = ref([])
const loading = ref(true)
const currentPage = ref(1)
const totalItems = ref(0)
const itemsPerPage = ref(15)
const searchQuery = ref('')

const getGradient = (id) => {
  const gradients = [
    'from-red-600 to-pink-600',
    'from-blue-600 to-cyan-600',
    'from-purple-600 to-indigo-600',
    'from-green-600 to-teal-600',
    'from-yellow-600 to-orange-600',
    'from-pink-600 to-rose-600',
    'from-indigo-600 to-blue-600',
    'from-teal-600 to-green-600',
    'from-orange-600 to-red-600',
    'from-cyan-600 to-blue-600'
  ]
  return gradients[id % gradients.length]
}

const loadMovies = async () => {
  loading.value = true
  try {
    const response = await movieService.getAll(currentPage.value, itemsPerPage.value)
    movies.value = response.member || []
    totalItems.value = response.totalItems || 0
  } catch (error) {
    console.error('Error loading movies:', error)
  } finally {
    loading.value = false
  }
}

const searchMovies = async () => {
  if (!searchQuery.value.trim()) {
    loadMovies()
    return
  }

  loading.value = true
  try {
    const response = await movieService.search(searchQuery.value)
    movies.value = response.member || []
    totalItems.value = response.totalItems || 0
  } catch (error) {
    console.error('Error searching movies:', error)
  } finally {
    loading.value = false
  }
}

const nextPage = () => {
  if (currentPage.value * itemsPerPage.value < totalItems.value) {
    currentPage.value++
    loadMovies()
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    loadMovies()
  }
}

onMounted(loadMovies)
</script>

<template>
  <div>
    <div class="mb-8">
      <h1 class="text-5xl font-black mb-8 text-white">Films Populaires</h1>

      <!-- Search Bar -->
      <div class="flex gap-4">
        <input
          v-model="searchQuery"
          @keyup.enter="searchMovies"
          type="text"
          placeholder="Titres, genres, personnes..."
          class="input-field flex-1"
          data-cy="search-movies"
        />
        <button @click="searchMovies" class="btn-primary" data-cy="search-submit">
          Rechercher
        </button>
      </div>
    </div>

    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-[#E50914]"></div>
    </div>

    <div v-else>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        <RouterLink
          v-for="movie in movies"
          :key="movie.id"
          :to="`/movies/${movie.id}`"
          class="movie-card group"
          data-cy="movie-card"
        >
          <div class="card h-full flex flex-col cursor-pointer group-hover:shadow-2xl">
            <div :class="['h-64 rounded-t-lg mb-4 relative overflow-hidden bg-gradient-to-br', getGradient(movie.id)]">
              <div class="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <svg class="w-20 h-20 text-white opacity-60 mb-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm12.553 1.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"></path>
                </svg>
                <p class="text-white font-bold text-sm line-clamp-2 drop-shadow-lg">{{ movie.name }}</p>
              </div>
              <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent group-hover:from-black/60 transition-all"></div>
              <span
                :class="movie.online ? 'bg-green-600' : 'bg-gray-600'"
                class="absolute top-3 right-3 px-2 py-1 rounded text-xs font-bold shadow-lg z-10"
              >
                {{ movie.online ? 'DISPONIBLE' : 'INDISPONIBLE' }}
              </span>
            </div>
            <h3 class="text-lg font-bold mb-2 text-white group-hover:text-[#E50914] transition-colors">
              {{ movie.name }}
            </h3>
            <p class="text-gray-400 text-sm mb-3 line-clamp-2 flex-1">
              {{ movie.description }}
            </p>
            <div class="text-xs text-gray-500 mt-auto">
              {{ new Date(movie.createdAt).getFullYear() }}
            </div>
          </div>
        </RouterLink>
      </div>

      <!-- Pagination -->
      <div class="mt-12 flex justify-center items-center gap-6">
        <button
          @click="prevPage"
          :disabled="currentPage === 1"
          class="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ← Précédent
        </button>
        <span class="text-gray-300 font-semibold">
          Page {{ currentPage }} / {{ Math.ceil(totalItems / itemsPerPage) }}
        </span>
        <button
          @click="nextPage"
          :disabled="currentPage * itemsPerPage >= totalItems"
          class="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Suivant →
        </button>
      </div>
    </div>
  </div>
</template>
