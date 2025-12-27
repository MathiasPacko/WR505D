<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import movieService from '../../services/movieService'

const route = useRoute()
const movie = ref(null)
const loading = ref(true)

const formatDuration = (minutes) => {
  if (!minutes) return ''
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hours === 0) return `${mins}min`
  if (mins === 0) return `${hours}h`
  return `${hours}h ${mins}min`
}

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
    console.log('Loading movie with ID:', route.params.id)
    movie.value = await movieService.getById(route.params.id)
    console.log('Movie loaded:', movie.value)
  } catch (error) {
    console.error('Error loading movie:', error)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-[#E50914]"></div>
    </div>

    <div v-else-if="movie" class="max-w-6xl mx-auto">
      <div class="mb-6">
        <RouterLink to="/movies" class="text-[#E50914] hover:text-[#f40612] font-semibold text-lg">
          ← Retour aux films
        </RouterLink>
      </div>

      <div class="card overflow-hidden">
        <!-- Hero Section with Gradient Background -->
        <div :class="['relative -m-6 mb-6 h-96 overflow-hidden bg-gradient-to-br', getGradient(movie.id)]">
          <div class="absolute inset-0 flex items-center justify-center">
            <svg class="w-48 h-48 text-white opacity-30" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm12.553 1.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"></path>
            </svg>
          </div>
          <div class="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
          <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
          <div class="absolute bottom-0 left-0 right-0 p-8">
            <h1 class="text-5xl font-black mb-3 text-white drop-shadow-2xl" data-cy="movie-title">{{ movie.name }}</h1>
            <span
              :class="movie.online ? 'bg-green-600' : 'bg-gray-700'"
              class="px-4 py-2 rounded text-sm font-bold text-white shadow-xl"
            >
              {{ movie.online ? '✓ DISPONIBLE' : '✗ INDISPONIBLE' }}
            </span>
          </div>
        </div>

        <div class="space-y-8">
          <div>
            <h2 class="text-2xl font-bold mb-3 text-white">Synopsis</h2>
            <p class="text-gray-300 leading-relaxed text-lg" data-cy="movie-description">
              {{ movie.description }}
            </p>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div class="bg-[#2F2F2F] p-4 rounded-lg">
              <h3 class="text-xs font-semibold text-gray-400 mb-2 uppercase">Année</h3>
              <p class="text-white font-bold text-lg">{{ new Date(movie.createdAt).getFullYear() }}</p>
            </div>

            <div v-if="movie.duration" class="bg-[#2F2F2F] p-4 rounded-lg">
              <h3 class="text-xs font-semibold text-gray-400 mb-2 uppercase">Durée</h3>
              <p class="text-white font-bold text-lg">{{ formatDuration(movie.duration) }}</p>
            </div>

            <div v-if="movie.budget" class="bg-[#2F2F2F] p-4 rounded-lg">
              <h3 class="text-xs font-semibold text-gray-400 mb-2 uppercase">Budget</h3>
              <p class="text-white font-bold text-lg">{{ movie.budget.toLocaleString('fr-FR') }} €</p>
            </div>

            <div v-if="movie.director" class="bg-[#2F2F2F] p-4 rounded-lg">
              <h3 class="text-xs font-semibold text-gray-400 mb-2 uppercase">Réalisateur</h3>
              <p class="text-white font-bold text-lg">{{ movie.director.firstname }} {{ movie.director.lastname }}</p>
            </div>
          </div>

          <div v-if="movie.categories && movie.categories.length > 0">
            <h3 class="text-xl font-bold mb-3 text-white">Genres</h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="category in movie.categories"
                :key="category.id"
                class="bg-[#E50914] text-white px-4 py-2 rounded-full text-sm font-semibold"
              >
                {{ category.name }}
              </span>
            </div>
          </div>

          <div v-if="movie.actors && movie.actors.length > 0">
            <h3 class="text-2xl font-bold mb-6 text-white">Distribution</h3>
            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <RouterLink
                v-for="actor in movie.actors"
                :key="actor.id"
                :to="`/actors/${actor.id}`"
                class="bg-[#2F2F2F] p-5 rounded-lg hover:bg-[#3F3F3F] transition-all border border-gray-700 hover:border-[#E50914] group"
              >
                <p class="font-bold text-white group-hover:text-[#E50914] transition-colors">
                  {{ actor.firstname }} {{ actor.lastname }}
                </p>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-12">
      <p class="text-gray-400 text-xl">Film non trouvé</p>
    </div>
  </div>
</template>
