<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import movieService from '../../services/movieService'

const featuredMovies = ref([])
const loading = ref(true)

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

onMounted(async () => {
  try {
    const response = await movieService.getAll(1, 5)
    featuredMovies.value = response.member || []
  } catch (error) {
    console.error('Error loading movies:', error)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="space-y-16">
    <!-- Hero Section -->
    <div class="bg-gradient-to-r from-[#E50914] to-red-900 rounded-2xl shadow-2xl p-16 text-white relative overflow-hidden">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="relative z-10">
        <h1 class="text-6xl font-black mb-6">Films, séries TV et bien plus en illimité.</h1>
        <p class="text-2xl mb-8 text-gray-100">
          Regardez où vous voulez. Annulez à tout moment.
        </p>
        <div class="flex gap-4">
          <RouterLink to="/movies" class="bg-white text-[#E50914] px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl">
            ▶ Parcourir les films
          </RouterLink>
          <RouterLink to="/actors" class="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-[#E50914] transition-all transform hover:scale-105">
            Découvrir les acteurs
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- Featured Movies -->
    <div>
      <h2 class="text-3xl font-black mb-8 text-white">Tendances actuelles</h2>

      <div v-if="loading" class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-[#E50914]"></div>
      </div>

      <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <RouterLink
          v-for="movie in featuredMovies"
          :key="movie.id"
          :to="`/movies/${movie.id}`"
          class="movie-card group"
        >
          <div class="card h-full flex flex-col cursor-pointer group-hover:shadow-2xl">
            <div :class="['h-80 rounded-t-lg mb-4 relative overflow-hidden bg-gradient-to-br', getGradient(movie.id)]">
              <div class="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <svg class="w-24 h-24 text-white opacity-60 mb-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm12.553 1.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"></path>
                </svg>
                <p class="text-white font-bold text-base line-clamp-2 drop-shadow-lg px-2">{{ movie.name }}</p>
              </div>
              <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent group-hover:from-black/60 transition-all"></div>
              <span
                :class="movie.online ? 'bg-green-600' : 'bg-gray-600'"
                class="absolute top-3 right-3 px-2 py-1 rounded text-xs font-bold shadow-lg z-10"
              >
                {{ movie.online ? 'DISPONIBLE' : 'INDISPONIBLE' }}
              </span>
            </div>
            <h3 class="text-base font-bold mb-2 text-white group-hover:text-[#E50914] transition-colors">
              {{ movie.name }}
            </h3>
            <p class="text-gray-400 text-xs line-clamp-2 flex-1">
              {{ movie.description }}
            </p>
          </div>
        </RouterLink>
      </div>

      <div class="text-center mt-12">
        <RouterLink to="/movies" class="btn-primary text-xl">
          Voir tous les films →
        </RouterLink>
      </div>
    </div>
  </div>
</template>
