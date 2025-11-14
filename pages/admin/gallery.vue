<template>
  <div class="bg-dark-900 min-h-screen">
    <div class="bg-dark-800 border-b border-dark-700 p-4 mb-8">
      <div class="container mx-auto px-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-white">Gallery</h1>
        <button @click="navigateTo('/admin/dashboard')" class="text-gray-400 hover:text-white text-sm">← Back</button>
      </div>
    </div>

    <div class="container mx-auto px-4">
      <button class="bg-accent text-dark-900 px-4 py-2 rounded-sm text-sm font-bold mb-6">+ Upload Image</button>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div v-for="img in gallery" :key="img.id" class="bg-dark-800 border border-dark-700 aspect-square rounded-sm flex items-center justify-center group relative">
          <span class="text-4xl">{{ img.icon }}</span>
          <div class="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition rounded-sm flex items-center justify-center gap-2">
            <button class="bg-accent text-dark-900 px-2 py-1 rounded text-xs">Edit</button>
            <button class="bg-red-600 text-white px-2 py-1 rounded text-xs">Delete</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

definePageMeta({ layout: 'default' })

const gallery = ref([
  { id: 1, icon: '🔧' },
  { id: 2, icon: '🎨' },
  { id: 3, icon: '⚙️' },
  { id: 4, icon: '🛠️' }
])
</script>
