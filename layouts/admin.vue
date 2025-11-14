<template>
  <div class="flex min-h-screen bg-gray-100">
    <!-- Sidebar -->
    <aside class="w-64 bg-gray-900 text-white p-6 sticky top-0 h-screen">
      <div class="mb-8">
        <h1 class="text-2xl font-bold">⚙️ Saints Strokes</h1>
        <p class="text-xs text-gray-400">Admin Panel</p>
      </div>

      <nav class="space-y-4">
        <NuxtLink to="/admin/dashboard" class="block px-4 py-2 rounded hover:bg-gray-800 transition">
          📊 Dashboard
        </NuxtLink>
        <NuxtLink to="/admin/bookings" class="block px-4 py-2 rounded hover:bg-gray-800 transition">
          📅 Booking
        </NuxtLink>
        <NuxtLink to="/admin/services" class="block px-4 py-2 rounded hover:bg-gray-800 transition">
          🔧 Layanan
        </NuxtLink>
        <NuxtLink to="/admin/gallery" class="block px-4 py-2 rounded hover:bg-gray-800 transition">
          🎨 Galeri
        </NuxtLink>
        <NuxtLink to="/admin/testimonials" class="block px-4 py-2 rounded hover:bg-gray-800 transition">
          ⭐ Testimoni
        </NuxtLink>
        <hr class="border-gray-700" />
        <button @click="logout" class="w-full text-left px-4 py-2 rounded hover:bg-gray-800 transition">
          🚪 Logout
        </button>
      </nav>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col">
      <header class="bg-white shadow p-6">
        <h2 class="text-2xl font-bold text-gray-900">Admin Panel</h2>
      </header>
      
      <main class="flex-grow p-6">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
const logout = () => {
  // TODO: Logout logic
  alert('Logged out!')
}
</script>
