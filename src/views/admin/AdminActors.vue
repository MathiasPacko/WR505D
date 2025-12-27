<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import actorService from '../../services/actorService'

const actors = ref([])
const loading = ref(true)
const currentPage = ref(1)
const totalItems = ref(0)
const itemsPerPage = ref(20)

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

const deleteActor = async (id) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cet acteur ?')) {
    return
  }

  try {
    await actorService.delete(id)
    loadActors()
  } catch (error) {
    console.error('Error deleting actor:', error)
    alert('Erreur lors de la suppression de l\'acteur')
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
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-5xl font-black text-white">Gestion des Acteurs</h1>
      <RouterLink to="/admin/actors/new" class="btn-primary">
        + Nouvel acteur
      </RouterLink>
    </div>

    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-[#E50914]"></div>
    </div>

    <div v-else>
      <div class="card overflow-x-auto">
        <table class="w-full">
          <thead class="bg-[#2F2F2F] border-b border-gray-700">
            <tr>
              <th class="px-6 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">
                Prénom
              </th>
              <th class="px-6 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">
                Nom
              </th>
              <th class="px-6 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">
                Date de naissance
              </th>
              <th class="px-6 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">
                Nationalité
              </th>
              <th class="px-6 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800">
            <tr v-for="actor in actors" :key="actor.id" class="hover:bg-[#2F2F2F] transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-bold text-white">{{ actor.firstname }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-bold text-white">{{ actor.lastname }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-400">
                  {{ actor.dob ? new Date(actor.dob).toLocaleDateString('fr-FR') : '-' }}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-400">{{ actor.nationality || '-' }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <RouterLink
                  :to="`/admin/actors/edit/${actor.id}`"
                  class="text-[#E50914] hover:text-[#f40612] mr-4 font-semibold"
                >
                  Modifier
                </RouterLink>
                <button
                  @click="deleteActor(actor.id)"
                  class="text-red-400 hover:text-red-300 font-semibold"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          </tbody>
        </table>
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
