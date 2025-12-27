<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import actorService from '../../services/actorService'
import movieService from '../../services/movieService'

const route = useRoute()
const router = useRouter()

const isEdit = ref(false)
const loading = ref(false)
const error = ref('')

const form = ref({
  firstname: '',
  lastname: '',
  dob: '',
  nationality: '',
  movies: []
})

const availableMovies = ref([])

const loadData = async () => {
  try {
    // Load movies
    const moviesRes = await movieService.getAll(1, 100)
    availableMovies.value = moviesRes.member || []

    // If editing, load actor data
    if (route.params.id && route.params.id !== 'new') {
      isEdit.value = true
      const actor = await actorService.getById(route.params.id)

      form.value = {
        firstname: actor.firstname || '',
        lastname: actor.lastname || '',
        dob: actor.dob ? actor.dob.split('T')[0] : '',
        nationality: actor.nationality || '',
        movies: actor.movies?.map(m => m.id) || []
      }
    }
  } catch (err) {
    console.error('Error loading data:', err)
    error.value = 'Erreur lors du chargement des données'
  }
}

const handleSubmit = async () => {
  error.value = ''
  loading.value = true

  try {
    const payload = {
      firstname: form.value.firstname,
      lastname: form.value.lastname,
      dob: form.value.dob || null,
      nationality: form.value.nationality || null,
      movies: form.value.movies.map(id => `/api/movies/${id}`)
    }

    if (isEdit.value) {
      await actorService.update(route.params.id, payload)
    } else {
      await actorService.create(payload)
    }

    router.push('/admin/actors')
  } catch (err) {
    console.error('Error saving actor:', err)
    error.value = 'Erreur lors de la sauvegarde de l\'acteur'
  } finally {
    loading.value = false
  }
}

onMounted(loadData)
</script>

<template>
  <div class="max-w-4xl mx-auto">
    <h1 class="text-4xl font-bold mb-8">
      {{ isEdit ? 'Modifier l\'acteur' : 'Nouvel acteur' }}
    </h1>

    <div v-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
      {{ error }}
    </div>

    <form @submit.prevent="handleSubmit" class="card space-y-6">
      <div>
        <label class="label">Prénom *</label>
        <input
          v-model="form.firstname"
          type="text"
          required
          class="input-field"
          placeholder="Prénom de l'acteur"
        />
      </div>

      <div>
        <label class="label">Nom *</label>
        <input
          v-model="form.lastname"
          type="text"
          required
          class="input-field"
          placeholder="Nom de l'acteur"
        />
      </div>

      <div>
        <label class="label">Date de naissance</label>
        <input
          v-model="form.dob"
          type="date"
          class="input-field"
        />
      </div>

      <div>
        <label class="label">Nationalité</label>
        <input
          v-model="form.nationality"
          type="text"
          class="input-field"
          placeholder="Nationalité de l'acteur"
        />
      </div>

      <div>
        <label class="label">Films</label>
        <div class="border rounded p-4 max-h-48 overflow-y-auto space-y-2">
          <div v-for="movie in availableMovies" :key="movie.id" class="flex items-center">
            <input
              type="checkbox"
              :id="`movie-${movie.id}`"
              :value="movie.id"
              v-model="form.movies"
              class="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label :for="`movie-${movie.id}`" class="text-sm text-gray-700 cursor-pointer">
              {{ movie.name }}
            </label>
          </div>
          <p v-if="availableMovies.length === 0" class="text-sm text-gray-500">
            Aucun film disponible
          </p>
        </div>
      </div>

      <div class="flex gap-4">
        <button
          type="submit"
          :disabled="loading"
          class="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ loading ? 'Enregistrement...' : isEdit ? 'Mettre à jour' : 'Créer' }}
        </button>
        <RouterLink to="/admin/actors" class="btn-secondary">
          Annuler
        </RouterLink>
      </div>
    </form>
  </div>
</template>
