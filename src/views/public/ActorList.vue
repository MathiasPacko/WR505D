<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import actorService from '../../services/actorService'

const actors = ref([])
const loading = ref(true)
const currentPage = ref(1)
const totalItems = ref(0)
const itemsPerPage = ref(30)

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

const loadActors = async () => {
  loading.value = true
  try {
    const response = await actorService.getAll(currentPage.value, itemsPerPage.value)
    actors.value = response.member || []
    totalItems.value = response.totalItems || 0
  } catch (error) {
    console.error('Error loading actors:', error)
  } finally {
    loading.value = false
  }
}

const nextPage = () => {
  if (currentPage.value * itemsPerPage.value < totalItems.value) {
    currentPage.value++
    loadActors()
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    loadActors()
  }
}

onMounted(loadActors)
</script>

<template>
  <div>
    <h1 class="text-5xl font-black mb-8 text-white">Acteurs</h1>

    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-[#E50914]"></div>
    </div>

    <div v-else>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <RouterLink
          v-for="actor in actors"
          :key="actor.id"
          :to="`/actors/${actor.id}`"
          class="movie-card group"
          data-cy="actor-card"
        >
          <div class="card hover:shadow-2xl transition-all text-center p-0 overflow-hidden">
            <div :class="['relative h-72 overflow-hidden bg-gradient-to-br flex items-center justify-center', getActorColor(actor.id)]">
              <div class="text-white text-8xl font-black drop-shadow-2xl">
                {{ getInitials(actor.firstname, actor.lastname) }}
              </div>
              <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent group-hover:from-black/60 transition-all"></div>
            </div>
            <div class="p-4">
              <h3 class="text-lg font-bold text-white group-hover:text-[#E50914] transition-colors">
                {{ actor.firstname }} {{ actor.lastname }}
              </h3>
              <p v-if="actor.dob" class="text-sm text-gray-400 mt-1">
                Né(e) le {{ new Date(actor.dob).toLocaleDateString('fr-FR') }}
              </p>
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
