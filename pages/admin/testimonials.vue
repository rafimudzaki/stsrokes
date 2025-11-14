<template>
  <div class="bg-dark-900 min-h-screen">
    <div class="bg-dark-800 border-b border-dark-700 p-4 mb-8">
      <div class="container mx-auto px-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-white">Testimonials</h1>
        <button @click="navigateTo('/admin/dashboard')" class="text-gray-400 hover:text-white text-sm">← Back</button>
      </div>
    </div>

    <div class="container mx-auto px-4">
      <div class="bg-dark-800 border border-dark-700 rounded-sm overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-dark-700">
              <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Customer</th>
              <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Message</th>
              <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Rating</th>
              <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Status</th>
              <th class="px-6 py-3 text-left text-sm font-bold text-gray-400">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="testimonial in testimonials" :key="testimonial.id" class="border-b border-dark-700 hover:bg-dark-700 transition">
              <td class="px-6 py-4 text-white text-sm">{{ testimonial.name }}</td>
              <td class="px-6 py-4 text-gray-400 text-sm">{{ testimonial.message }}</td>
              <td class="px-6 py-4 text-yellow-400 text-sm">{{ '⭐'.repeat(testimonial.rating) }}</td>
              <td class="px-6 py-4 text-sm">
                <span :class="testimonial.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'" class="px-2 py-1 rounded text-xs font-bold">
                  {{ testimonial.status }}
                </span>
              </td>
              <td class="px-6 py-4 text-sm flex gap-2">
                <button v-if="testimonial.status === 'pending'" class="text-green-400 hover:text-green-300 text-xs">Approve</button>
                <button class="text-red-400 hover:text-red-300 text-xs">Reject</button>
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

const testimonials = ref([
  { id: 1, name: 'Budi Santoso', message: 'Great service, very professional', rating: 5, status: 'pending' },
  { id: 2, name: 'Siti Nurhaliza', message: 'Excellent work quality', rating: 5, status: 'approved' },
  { id: 3, name: 'Ahmad Wijaya', message: 'Fair pricing and quick service', rating: 4, status: 'approved' }
])
</script>
