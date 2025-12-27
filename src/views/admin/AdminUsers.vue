<script setup>
import { ref, onMounted } from 'vue'
import userService from '../../services/userService'

const users = ref([])
const loading = ref(true)
const showForm = ref(false)
const isEdit = ref(false)
const currentId = ref(null)

const form = ref({
  email: '',
  plainPassword: '',
  roles: []
})

const availableRoles = [
  { value: 'ROLE_USER', label: 'Utilisateur' },
  { value: 'ROLE_ADMIN', label: 'Administrateur' },
  { value: 'ROLE_SUPER_ADMIN', label: 'Super Administrateur' }
]

const loadUsers = async () => {
  loading.value = true
  try {
    const response = await userService.getAll(1, 100)
    users.value = response.member || []
  } catch (error) {
    console.error('Error loading users:', error)
  } finally {
    loading.value = false
  }
}

const openCreateForm = () => {
  isEdit.value = false
  currentId.value = null
  form.value = {
    email: '',
    plainPassword: '',
    roles: ['ROLE_USER']
  }
  showForm.value = true
}

const openEditForm = (user) => {
  isEdit.value = true
  currentId.value = user.id
  form.value = {
    email: user.email,
    plainPassword: '',
    roles: user.roles || ['ROLE_USER']
  }
  showForm.value = true
}

const closeForm = () => {
  showForm.value = false
  form.value = {
    email: '',
    plainPassword: '',
    roles: []
  }
  isEdit.value = false
  currentId.value = null
}

const handleSubmit = async () => {
  try {
    const payload = {
      email: form.value.email,
      roles: form.value.roles
    }

    // Only include password if it's set
    if (form.value.plainPassword) {
      payload.plainPassword = form.value.plainPassword
    }

    if (isEdit.value) {
      await userService.update(currentId.value, payload)
    } else {
      if (!form.value.plainPassword) {
        alert('Le mot de passe est requis pour créer un utilisateur')
        return
      }
      await userService.create(payload)
    }

    closeForm()
    loadUsers()
  } catch (error) {
    console.error('Error saving user:', error)
    alert('Erreur lors de la sauvegarde de l\'utilisateur')
  }
}

const deleteUser = async (id) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
    return
  }

  try {
    await userService.delete(id)
    loadUsers()
  } catch (error) {
    console.error('Error deleting user:', error)
    alert('Erreur lors de la suppression de l\'utilisateur')
  }
}

const getRoleBadgeClass = (role) => {
  if (role === 'ROLE_SUPER_ADMIN') return 'bg-red-100 text-red-800'
  if (role === 'ROLE_ADMIN') return 'bg-purple-100 text-purple-800'
  return 'bg-blue-100 text-blue-800'
}

const getRoleLabel = (role) => {
  const roleObj = availableRoles.find(r => r.value === role)
  return roleObj ? roleObj.label : role
}

onMounted(loadUsers)
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-4xl font-bold">Gestion des Utilisateurs</h1>
      <button @click="openCreateForm" class="btn-primary">
        + Nouvel utilisateur
      </button>
    </div>

    <!-- Form Modal -->
    <div v-if="showForm" class="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <h2 class="text-2xl font-bold mb-4">
          {{ isEdit ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur' }}
        </h2>
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label class="label">Email *</label>
            <input
              v-model="form.email"
              type="email"
              required
              class="input-field"
              placeholder="email@example.com"
            />
          </div>

          <div>
            <label class="label">
              {{ isEdit ? 'Nouveau mot de passe (laisser vide pour ne pas changer)' : 'Mot de passe *' }}
            </label>
            <input
              v-model="form.plainPassword"
              type="password"
              :required="!isEdit"
              class="input-field"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label class="label">Rôles</label>
            <div class="space-y-2">
              <div v-for="role in availableRoles" :key="role.value" class="flex items-center">
                <input
                  v-model="form.roles"
                  type="checkbox"
                  :value="role.value"
                  :id="role.value"
                  class="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label :for="role.value" class="text-sm font-medium text-gray-700">
                  {{ role.label }}
                </label>
              </div>
            </div>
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
      <div class="card overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rôles
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="user in users" :key="user.id">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">{{ user.email }}</div>
              </td>
              <td class="px-6 py-4">
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="role in user.roles"
                    :key="role"
                    :class="getRoleBadgeClass(role)"
                    class="px-2 py-1 rounded-full text-xs font-semibold"
                  >
                    {{ getRoleLabel(role) }}
                  </span>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button
                  @click="openEditForm(user)"
                  class="text-blue-600 hover:text-blue-900 mr-4"
                >
                  Modifier
                </button>
                <button
                  @click="deleteUser(user.id)"
                  class="text-red-600 hover:text-red-900"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
