<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import movieService from '../../services/movieService'
import categoryService from '../../services/categoryService'
import actorService from '../../services/actorService'

const route = useRoute()
const router = useRouter()

const isEdit = ref(false)
const loading = ref(false)
const error = ref('')

const form = ref({
  name: '',
  description: '',
  budget: '',
  duration: '',
  online: true,
  categories: [],
  actors: []
})

const availableCategories = ref([])
const availableActors = ref([])

const loadData = async () => {
  try {
    // Load categories and actors
    const [categoriesRes, actorsRes] = await Promise.all([
      categoryService.getAll(1, 100),
      actorService.getAll(1, 100)
    ])

    availableCategories.value = categoriesRes.member || []
    availableActors.value = actorsRes.member || []

    console.log('Available categories:', availableCategories.value.length)
    console.log('Available actors:', availableActors.value.length)

    // If editing, load movie data
    if (route.params.id && route.params.id !== 'new') {
      isEdit.value = true
      const movie = await movieService.getById(route.params.id)

      console.log('Editing movie:', movie)
      console.log('Movie actors:', movie.actors)
      console.log('Movie categories:', movie.categories)

      form.value = {
        name: movie.name || '',
        description: movie.description || '',
        budget: movie.budget || '',
        duration: movie.duration || '',
        online: movie.online !== false,
        categories: movie.categories?.map(c => c.id) || [],
        actors: movie.actors?.map(a => a.id) || []
      }

      console.log('Form initialized with:', form.value)
      console.log('Selected actor IDs:', form.value.actors)
      console.log('Selected category IDs:', form.value.categories)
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
      name: form.value.name,
      description: form.value.description,
      budget: parseFloat(form.value.budget) || null,
      duration: form.value.duration ? parseInt(form.value.duration) : null,
      online: form.value.online,
      categories: form.value.categories.map(id => `/api/categories/${id}`),
      actors: form.value.actors.map(id => `/api/actors/${id}`)
    }

    console.log('Submitting movie:', payload)
    console.log('Selected actors:', form.value.actors)
    console.log('Selected categories:', form.value.categories)

    if (isEdit.value) {
      await movieService.update(route.params.id, payload)
    } else {
      await movieService.create(payload)
    }

    router.push('/admin/movies')
  } catch (err) {
    console.error('Error saving movie:', err)
    console.error('Error details:', err.response?.data)
    console.error('Error status:', err.response?.status)

    // Afficher les violations de contraintes s'il y en a
    if (err.response?.data?.violations) {
      console.error('Violations:', err.response.data.violations)
      const violations = err.response.data.violations.map(v => `${v.propertyPath}: ${v.message}`).join(', ')
      error.value = `Erreur de validation: ${violations}`
    } else {
      error.value = `Erreur lors de la sauvegarde du film: ${err.response?.data?.message || err.message}`
    }
  } finally {
    loading.value = false
  }
}

onMounted(loadData)
</script>

<template>
  <div class="max-w-4xl mx-auto">
    <h1 class="text-5xl font-black mb-8 text-white">
      {{ isEdit ? 'Modifier le film' : 'Nouveau film' }}
    </h1>

    <div v-if="error" class="bg-[#E50914] border-2 border-red-700 text-white px-4 py-3 rounded-lg mb-6 font-semibold">
      ⚠ {{ error }}
    </div>

    <form @submit.prevent="handleSubmit" class="card space-y-6">
      <div>
        <label class="label">Nom du film *</label>
        <input
          v-model="form.name"
          type="text"
          required
          class="input-field"
          placeholder="Titre du film"
        />
      </div>

      <div>
        <label class="label">Description *</label>
        <textarea
          v-model="form.description"
          required
          rows="4"
          class="input-field"
          placeholder="Description du film"
        ></textarea>
      </div>

      <div>
        <label class="label">Budget (€)</label>
        <input
          v-model="form.budget"
          type="number"
          step="0.01"
          class="input-field"
          placeholder="Budget du film"
        />
      </div>

      <div>
        <label class="label">Durée (minutes)</label>
        <input
          v-model="form.duration"
          type="number"
          min="1"
          max="600"
          class="input-field"
          placeholder="Durée du film en minutes"
        />
        <p class="text-sm text-gray-500 mt-1">Entre 1 et 600 minutes</p>
      </div>

      <div>
        <label class="label">Catégories</label>
        <div class="border rounded p-4 max-h-48 overflow-y-auto space-y-2">
          <div v-for="category in availableCategories" :key="category.id" class="flex items-center">
            <input
              type="checkbox"
              :id="`category-${category.id}`"
              :value="category.id"
              v-model="form.categories"
              class="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label :for="`category-${category.id}`" class="text-sm text-gray-700 cursor-pointer">
              {{ category.name }}
            </label>
          </div>
          <p v-if="availableCategories.length === 0" class="text-sm text-gray-500">
            Aucune catégorie disponible
          </p>
        </div>
      </div>

      <div>
        <label class="label">Acteurs</label>
        <div class="border rounded p-4 max-h-48 overflow-y-auto space-y-2">
          <div v-for="actor in availableActors" :key="actor.id" class="flex items-center">
            <input
              type="checkbox"
              :id="`actor-${actor.id}`"
              :value="actor.id"
              v-model="form.actors"
              class="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label :for="`actor-${actor.id}`" class="text-sm text-gray-700 cursor-pointer">
              {{ actor.firstname }} {{ actor.lastname }}
            </label>
          </div>
          <p v-if="availableActors.length === 0" class="text-sm text-gray-500">
            Aucun acteur disponible
          </p>
        </div>
      </div>

      <div class="flex items-center">
        <input
          v-model="form.online"
          type="checkbox"
          id="online"
          class="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
        />
        <label for="online" class="text-sm font-medium text-gray-700">
          Film en ligne
        </label>
      </div>

      <div class="flex gap-4">
        <button
          type="submit"
          :disabled="loading"
          class="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ loading ? 'Enregistrement...' : isEdit ? 'Mettre à jour' : 'Créer' }}
        </button>
        <RouterLink to="/admin/movies" class="btn-secondary">
          Annuler
        </RouterLink>
      </div>
    </form>
  </div>
</template>
