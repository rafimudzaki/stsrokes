<template>
  <div class="bg-dark-900 min-h-screen">
    <!-- Header -->
    <div class="bg-dark-800 border-b border-dark-700 p-4">
      <div class="container mx-auto px-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-white">Dashboard</h1>
        <button @click="handleLogout" class="text-gray-400 hover:text-white text-sm">Logout</button>
      </div>
    </div>

    <!-- Content -->
    <div class="container mx-auto px-4 py-12">
      <!-- Stats -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div class="bg-dark-800 border border-dark-700 p-6 rounded-sm">
          <p class="text-gray-400 text-sm">Total Bookings</p>
          <p class="text-4xl font-bold text-white mt-2">24</p>
        </div>
        <div class="bg-dark-800 border border-dark-700 p-6 rounded-sm">
          <p class="text-gray-400 text-sm">Pending</p>
          <p class="text-4xl font-bold text-accent mt-2">3</p>
        </div>
        <div class="bg-dark-800 border border-dark-700 p-6 rounded-sm">
          <p class="text-gray-400 text-sm">Confirmed</p>
          <p class="text-4xl font-bold text-white mt-2">15</p>
        </div>
        <div class="bg-dark-800 border border-dark-700 p-6 rounded-sm">
          <p class="text-gray-400 text-sm">Completed</p>
          <p class="text-4xl font-bold text-white mt-2">6</p>
        </div>
      </div>

      <!-- Recent Bookings -->
      <div class="bg-dark-800 border border-dark-700 rounded-sm">
        <div class="p-6 border-b border-dark-700">
          <h2 class="text-xl font-bold text-white">Recent Bookings</h2>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-dark-700">
                <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Name</th>
                <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Service</th>
                <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Date</th>
                <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="booking in recentBookings" :key="booking.id" class="border-b border-dark-700 hover:bg-dark-700 transition">
                <td class="px-6 py-4 text-white text-sm">{{ booking.name }}</td>
                <td class="px-6 py-4 text-gray-400 text-sm">{{ booking.service }}</td>
                <td class="px-6 py-4 text-gray-400 text-sm">{{ booking.date }}</td>
                <td class="px-6 py-4 text-sm">
                  <span :class="booking.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : booking.status === 'confirmed' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'" class="px-2 py-1 rounded text-xs font-bold">
                    {{ booking.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

definePageMeta({
  layout: 'default'
})

const recentBookings = ref([
  { id: 1, name: 'Budi Santoso', service: 'Maintenance', date: '2024-11-15', status: 'pending' },
  { id: 2, name: 'Siti Nurhaliza', service: 'Restoration', date: '2024-11-16', status: 'confirmed' },
  { id: 3, name: 'Ahmad Wijaya', service: 'Maintenance', date: '2024-11-17', status: 'confirmed' }
])

const handleLogout = () => {
  alert('Logged out')
  navigateTo('/admin/login')
}
</script>
