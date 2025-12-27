<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const handleLogin = async () => {
  error.value = ''
  loading.value = true

  try {
    await authStore.login(email.value, password.value)
    router.push('/')
  } catch (err) {
    error.value = 'Email ou mot de passe incorrect'
    console.error('Login error:', err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="max-w-md mx-auto mt-16">
    <div class="card">
      <h1 class="text-4xl font-black mb-8 text-center text-white">Se connecter</h1>

      <div v-if="error" class="bg-[#E50914] border-2 border-red-700 text-white px-4 py-3 rounded-lg mb-6 font-semibold">
        ⚠ {{ error }}
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <div>
          <label class="label text-base">Email ou numéro de téléphone</label>
          <input
            v-model="email"
            type="email"
            required
            class="input-field"
            placeholder="nom@exemple.com"
            data-cy="login-email"
          />
        </div>

        <div>
          <label class="label text-base">Mot de passe</label>
          <input
            v-model="password"
            type="password"
            required
            class="input-field"
            placeholder="••••••••"
            data-cy="login-password"
          />
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full btn-primary text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          data-cy="login-submit"
        >
          {{ loading ? 'Connexion en cours...' : 'Se connecter' }}
        </button>
      </form>

      <div class="mt-8 text-center text-sm text-gray-400 bg-[#2F2F2F] p-4 rounded-lg">
        <p class="font-semibold mb-2 text-gray-300">Comptes de test :</p>
        <p class="mt-2 space-y-1">
          <span class="block"><strong class="text-[#E50914]">Admin:</strong> admin@example.com / admin123</span>
          <span class="block"><strong class="text-[#E50914]">User:</strong> test@example.com / password123</span>
        </p>
      </div>
    </div>
  </div>
</template>
