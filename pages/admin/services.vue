<template>
  <div class="bg-dark-900 min-h-screen">
    <div class="bg-dark-800 border-b border-dark-700 p-4 mb-8">
      <div class="container mx-auto px-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-white">Services</h1>
        <button @click="navigateTo('/admin/dashboard')" class="text-gray-400 hover:text-white text-sm">← Back</button>
      </div>
    </div>

    <div class="container mx-auto px-4">
      <button @click="showForm = !showForm" class="bg-accent text-dark-900 px-4 py-2 rounded-sm text-sm font-bold mb-6">+ New Service</button>

      <div v-if="showForm" class="bg-dark-800 border border-dark-700 rounded-sm p-6 mb-6">
        <h3 class="text-white font-bold mb-4">Add Service</h3>
        <div class="space-y-4">
          <input type="text" placeholder="Service name" class="w-full px-4 py-2 bg-dark-700 border border-dark-700 rounded-sm text-white text-sm" />
          <textarea placeholder="Description" rows="3" class="w-full px-4 py-2 bg-dark-700 border border-dark-700 rounded-sm text-white text-sm resize-none"></textarea>
          <input type="text" placeholder="Price" class="w-full px-4 py-2 bg-dark-700 border border-dark-700 rounded-sm text-white text-sm" />
          <button class="bg-accent text-dark-900 px-4 py-2 rounded-sm text-sm font-bold">Save</button>
        </div>
      </div>

      <div class="bg-dark-800 border border-dark-700 rounded-sm overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-dark-700">
              <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Service</th>
              <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Description</th>
              <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Price</th>
              <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="svc in services" :key="svc.id" class="border-b border-dark-700 hover:bg-dark-700 transition">
              <td class="px-6 py-4 text-white text-sm">{{ svc.name }}</td>
              <td class="px-6 py-4 text-gray-400 text-sm">{{ svc.desc }}</td>
              <td class="px-6 py-4 text-white text-sm">{{ svc.price }}</td>
              <td class="px-6 py-4 text-sm flex gap-2">
                <button class="text-accent hover:text-orange-500 text-xs">Edit</button>
                <button class="text-gray-400 hover:text-red-400 text-xs">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

definePageMeta({ layout: 'default' })

const showForm = ref(false)
const services = ref([
  { id: 1, name: 'Maintenance', desc: 'Oil change, filter replacement', price: 'Rp 200K - 500K' },
  { id: 2, name: 'Restoration', desc: 'Paintwork, detailing', price: 'Rp 500K - 5M' },
  { id: 3, name: 'Custom Work', desc: 'Upgrades and modifications', price: 'Quote' }
])
</script>
