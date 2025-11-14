<template>
  <div class="bg-dark-900 min-h-screen flex items-center justify-center">
    <div class="w-full max-w-md">
      <div class="bg-dark-800 border border-dark-700 rounded-sm p-8">
        <h1 class="text-3xl font-bold text-white mb-2">Admin</h1>
        <p class="text-gray-400 text-sm mb-8">Sign in to manage your workshop</p>

        <form @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <label class="block text-white text-sm font-bold mb-2">Email</label>
            <input 
              v-model="credentials.email" 
              type="email" 
              required
              class="w-full px-4 py-3 bg-dark-700 border border-dark-700 rounded-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition"
              placeholder="admin@saintsworkshop.com"
            />
          </div>
          <div>
            <label class="block text-white text-sm font-bold mb-2">Password</label>
            <input 
              v-model="credentials.password" 
              type="password" 
              required
              class="w-full px-4 py-3 bg-dark-700 border border-dark-700 rounded-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition"
              placeholder="••••••••"
            />
          </div>
          <button 
            type="submit"
            class="w-full bg-accent text-dark-900 py-3 rounded-sm hover:bg-orange-500 transition font-semibold uppercase tracking-wide text-sm"
          >
            Sign In
          </button>
        </form>

        <p class="text-center text-gray-500 text-sm mt-8">
          Demo: admin@test.com / password123
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const credentials = ref({
  email: '',
  password: ''
})

const handleLogin = () => {
  if (credentials.value.email === 'admin@test.com' && credentials.value.password === 'password123') {
    alert('Login successful!')
    navigateTo('/admin/dashboard')
  } else {
    alert('Invalid credentials')
  }
}
</script>
