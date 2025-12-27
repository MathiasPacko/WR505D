<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import actorService from '../../services/actorService'

const route = useRoute()
const actor = ref(null)
const loading = ref(true)

const getActorColor = (id) => {
  const colors = [
    'from-red-500 to-pink-500',
    'from-blue-500 to-cyan-500',
    'from-purple-500 to-indigo-500',
    'from-green-500 to-teal-500',
    'from-yellow-500 to-orange-500',
    'from-pink-500 to-rose-500',
    'from-indigo-500 to-blue-500',
    'from-teal-500 to-green-500',
    'from-orange-500 to-red-500',
    'from-violet-500 to-purple-500'
  ]
  return colors[id % colors.length]
}

const getInitials = (firstname, lastname) => {
  return `${firstname?.[0] || ''}${lastname?.[0] || ''}`.toUpperCase()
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
    console.log('Loading actor with ID:', route.params.id)
    actor.value = await actorService.getById(route.params.id)
    console.log('Actor loaded:', actor.value)
  } catch (error) {
    console.error('Error loading actor:', error)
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

    <div v-else-if="actor" class="max-w-6xl mx-auto">
      <div class="mb-6">
        <RouterLink to="/actors" class="text-[#E50914] hover:text-[#f40612] font-semibold text-lg">
          ← Retour aux acteurs
        </RouterLink>
      </div>

      <div class="card overflow-hidden">
        <!-- Hero Section with Background -->
        <div :class="['relative -m-6 mb-6 h-80 overflow-hidden bg-gradient-to-r', getActorColor(actor.id)]">
          <div class="absolute inset-0 flex items-center justify-center">
            <div class="w-48 h-48 rounded-full border-4 border-[#E50914] shadow-2xl bg-black/30 flex items-center justify-center">
              <span class="text-white text-8xl font-black drop-shadow-2xl">
                {{ getInitials(actor.firstname, actor.lastname) }}
              </span>
            </div>
          </div>
        </div>

        <div class="text-center -mt-6 mb-8">
          <h1 class="text-5xl font-black text-white mb-2" data-cy="actor-name">
            {{ actor.firstname }} {{ actor.lastname }}
          </h1>
        </div>

        <div class="space-y-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div v-if="actor.dob" class="bg-[#2F2F2F] p-6 rounded-lg">
              <h3 class="text-xs font-semibold text-gray-400 mb-2 uppercase">Date de naissance</h3>
              <p class="text-white text-xl font-bold">{{ new Date(actor.dob).toLocaleDateString('fr-FR') }}</p>
            </div>

            <div v-if="actor.nationality" class="bg-[#2F2F2F] p-6 rounded-lg">
              <h3 class="text-xs font-semibold text-gray-400 mb-2 uppercase">Nationalité</h3>
              <p class="text-white text-xl font-bold">{{ actor.nationality }}</p>
            </div>
          </div>

          <div v-if="actor.movies && actor.movies.length > 0">
            <h3 class="text-2xl font-black mb-6 text-white">Filmographie ({{ actor.movies.length }} films)</h3>
            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <RouterLink
                v-for="movie in actor.movies"
                :key="movie.id"
                :to="`/movies/${movie.id}`"
                class="movie-card group"
              >
                <div class="card p-0 overflow-hidden h-full flex flex-col">
                  <div :class="['h-56 relative overflow-hidden bg-gradient-to-br', getGradient(movie.id)]">
                    <div class="absolute inset-0 flex items-center justify-center">
                      <svg class="w-20 h-20 text-white opacity-50" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm12.553 1.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"></path>
                      </svg>
                    </div>
                    <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent group-hover:from-black/60 transition-all"></div>
                  </div>
                  <div class="p-4 flex-1 flex flex-col">
                    <h4 class="font-bold text-white group-hover:text-[#E50914] transition-colors mb-2">{{ movie.name }}</h4>
                    <p class="text-sm text-gray-400 line-clamp-2 flex-1">{{ movie.description }}</p>
                    <p class="text-xs text-gray-500 mt-2">
                      {{ new Date(movie.createdAt).getFullYear() }}
                    </p>
                  </div>
                </div>
              </RouterLink>
            </div>
          </div>

          <div v-else class="bg-[#2F2F2F] rounded-lg p-12">
            <p class="text-gray-400 text-center text-lg">Aucun film trouvé pour cet acteur</p>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-12">
      <p class="text-gray-400 text-xl">Acteur non trouvé</p>
    </div>
  </div>
</template>
