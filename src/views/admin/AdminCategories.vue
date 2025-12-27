<script setup>
import { ref, onMounted } from 'vue'
import categoryService from '../../services/categoryService'

const categories = ref([])
const loading = ref(true)
const showForm = ref(false)
const isEdit = ref(false)
const currentId = ref(null)

const form = ref({
  name: ''
})

const loadCategories = async () => {
  loading.value = true
  try {
    const response = await categoryService.getAll(1, 100)
    categories.value = response.member || []
  } catch (error) {
    console.error('Error loading categories:', error)
  } finally {
    loading.value = false
  }
}

const openCreateForm = () => {
  isEdit.value = false
  currentId.value = null
  form.value.name = ''
  showForm.value = true
}

const openEditForm = (category) => {
  isEdit.value = true
  currentId.value = category.id
  form.value.name = category.name
  showForm.value = true
}

const closeForm = () => {
  showForm.value = false
  form.value.name = ''
  isEdit.value = false
  currentId.value = null
}

const handleSubmit = async () => {
  try {
    const payload = { name: form.value.name }

    if (isEdit.value) {
      await categoryService.update(currentId.value, payload)
    } else {
      await categoryService.create(payload)
    }

    closeForm()
    loadCategories()
  } catch (error) {
    console.error('Error saving category:', error)
    alert('Erreur lors de la sauvegarde de la catégorie')
  }
}

const deleteCategory = async (id) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
    return
  }

  try {
    await categoryService.delete(id)
    loadCategories()
  } catch (error) {
    console.error('Error deleting category:', error)
    alert('Erreur lors de la suppression de la catégorie')
  }
}

onMounted(loadCategories)
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-4xl font-bold">Gestion des Catégories</h1>
      <button @click="openCreateForm" class="btn-primary">
        + Nouvelle catégorie
      </button>
    </div>

    <!-- Form Modal -->
    <div v-if="showForm" class="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <h2 class="text-2xl font-bold mb-4">
          {{ isEdit ? 'Modifier la catégorie' : 'Nouvelle catégorie' }}
        </h2>
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label class="label">Nom de la catégorie *</label>
            <input
              v-model="form.name"
              type="text"
              required
              class="input-field"
              placeholder="Nom de la catégorie"
            />
          </div>
          <div class="flex gap-4">
            <button type="submit" class="btn-primary">
              {{ isEdit ? 'Mettre à jour' : 'Créer' }}
            </button>
            <button type="button" @click="closeForm" class="btn-secondary">
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>

    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>

    <div v-else>
      <div class="card">
        <div v-if="categories.length === 0" class="text-center py-8 text-gray-500">
          Aucune catégorie trouvée
        </div>
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            v-for="category in categories"
            :key="category.id"
            class="border rounded-lg p-4 flex justify-between items-center hover:shadow-md transition-shadow"
          >
            <span class="font-medium">{{ category.name }}</span>
            <div class="flex gap-2">
              <button
                @click="openEditForm(category)"
                class="text-blue-600 hover:text-blue-900 text-sm"
              >
                Modifier
              </button>
              <button
                @click="deleteCategory(category.id)"
                class="text-red-600 hover:text-red-900 text-sm"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
