<template>
  <div class="bg-dark-900 min-h-screen">
    <div class="bg-dark-800 border-b border-dark-700 p-4 mb-8">
      <div class="container mx-auto px-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-white">Bookings</h1>
        <button @click="navigateTo('/admin/dashboard')" class="text-gray-400 hover:text-white text-sm">← Back</button>
      </div>
    </div>

    <div class="container mx-auto px-4">
      <div class="bg-dark-800 border border-dark-700 rounded-sm overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-dark-700">
              <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Name</th>
              <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Service</th>
              <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Date</th>
              <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Status</th>
              <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="booking in bookings" :key="booking.id" class="border-b border-dark-700 hover:bg-dark-700 transition">
              <td class="px-6 py-4 text-white text-sm">{{ booking.name }}</td>
              <td class="px-6 py-4 text-gray-400 text-sm">{{ booking.service }}</td>
              <td class="px-6 py-4 text-gray-400 text-sm">{{ booking.date }}</td>
              <td class="px-6 py-4 text-sm">
                <select v-model="booking.status" class="bg-dark-600 text-white text-xs py-1 px-2 rounded border border-dark-700">
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                </select>
              </td>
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

const bookings = ref([
  { id: 1, name: 'Budi Santoso', service: 'Maintenance', date: '2024-11-15', status: 'pending' },
  { id: 2, name: 'Siti Nurhaliza', service: 'Restoration', date: '2024-11-16', status: 'confirmed' },
  { id: 3, name: 'Ahmad Wijaya', service: 'Custom', date: '2024-11-17', status: 'completed' }
])
</script>
