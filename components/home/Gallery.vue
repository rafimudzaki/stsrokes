<template>
  <div class="py-16 bg-gray-50">
    <div class="container mx-auto px-4">
      <h2 class="text-4xl font-bold text-center text-gray-900 mb-12">Galeri Pekerjaan Kami</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div v-for="i in 8" :key="i" class="bg-gray-200 rounded-lg h-48 flex items-center justify-center hover:shadow-lg transition cursor-pointer">
          <span class="text-gray-500">Foto {{ i }}</span>
        </div>
      </div>

      <div class="text-center mt-12">
        <NuxtLink to="/gallery" class="text-blue-600 font-bold hover:underline">
          Lihat Galeri Lengkap →
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>
