<template>
  <div class="bg-dark-900">
    <!-- Hero -->
    <section class="bg-gradient-to-br from-dark-800 to-dark-900 py-24">
      <div class="container mx-auto px-4">
        <h1 class="text-5xl md:text-6xl font-black text-white mb-4">Fabrication Gallery</h1>
        <p class="text-gray-400 text-xl max-w-2xl">Showcase of our custom metal fabrication and welding projects</p>
      </div>
    </section>

    <!-- Gallery Section -->
    <section class="py-24 bg-dark-900">
      <div class="container mx-auto px-4">
        <!-- Filters -->
        <div class="flex flex-wrap gap-3 mb-16 justify-center">
          <button 
            @click="activeFilter = 'all'"
            :class="activeFilter === 'all' ? 'bg-accent text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'"
            class="px-6 py-2 rounded-sm font-semibold text-sm transition-all duration-300 uppercase tracking-wide hover:border-accent border border-dark-700"
          >
            All Projects
          </button>
          <button 
            @click="activeFilter = 'frame'"
            :class="activeFilter === 'frame' ? 'bg-accent text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'"
            class="px-6 py-2 rounded-sm font-semibold text-sm transition-all duration-300 uppercase tracking-wide hover:border-accent border border-dark-700"
          >
            Frame Fabrication
          </button>
          <button 
            @click="activeFilter = 'metal'"
            :class="activeFilter === 'metal' ? 'bg-accent text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'"
            class="px-6 py-2 rounded-sm font-semibold text-sm transition-all duration-300 uppercase tracking-wide hover:border-accent border border-dark-700"
          >
            Metal Work
          </button>
          <button 
            @click="activeFilter = 'paint'"
            :class="activeFilter === 'paint' ? 'bg-accent text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'"
            class="px-6 py-2 rounded-sm font-semibold text-sm transition-all duration-300 uppercase tracking-wide hover:border-accent border border-dark-700"
          >
            Paint & Finish
          </button>
        </div>

        <!-- Gallery Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div 
            v-for="item in filteredGallery" 
            :key="item.id"
            @click="selectedItem = item"
            class="group relative overflow-hidden rounded-lg border border-dark-700 aspect-square hover:border-accent transition-all duration-300 cursor-pointer"
          >
            <div class="w-full h-full bg-gradient-to-br from-accent/20 to-orange-600/20 flex items-center justify-center group-hover:from-accent/40 group-hover:to-orange-600/40 transition-all duration-300">
              <span class="text-6xl group-hover:scale-125 transition-transform duration-300">{{ item.icon }}</span>
            </div>
            <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-end justify-end p-4">
              <div class="text-white">
                <p class="font-bold text-sm mb-1">{{ item.title }}</p>
                <p class="text-gray-300 text-xs">{{ item.date }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="selectedItem" class="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" @click.self="selectedItem = null">
          <div class="bg-dark-800 border border-dark-700 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div class="sticky top-0 bg-dark-800 border-b border-dark-700 flex justify-between items-center p-6">
              <h2 class="text-2xl font-black text-white">{{ selectedItem.title }}</h2>
              <button @click="selectedItem = null" class="text-gray-400 hover:text-white transition-colors">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            <div class="p-6">
              <div class="bg-gradient-to-br from-accent/20 to-orange-600/20 rounded-lg aspect-video flex items-center justify-center mb-6">
                <span class="text-9xl">{{ selectedItem.icon }}</span>
              </div>
              <div class="space-y-4">
                <div>
                  <p class="text-gray-400 text-sm uppercase tracking-wide mb-1">Category</p>
                  <p class="text-white text-lg font-bold">{{ selectedItem.category }}</p>
                </div>
                <div>
                  <p class="text-gray-400 text-sm uppercase tracking-wide mb-1">Description</p>
                  <p class="text-gray-300 leading-relaxed">{{ selectedItem.description }}</p>
                </div>
                <div>
                  <p class="text-gray-400 text-sm uppercase tracking-wide mb-1">Completed</p>
                  <p class="text-white font-bold">{{ selectedItem.date }}</p>
                </div>
                <div class="pt-4">
                  <NuxtLink to="/contact" class="inline-block bg-accent text-dark-900 px-6 py-2 rounded-sm hover:bg-orange-500 transition-all duration-300 font-bold text-sm uppercase tracking-wide">
                    Interested? Contact Us
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
interface GalleryItem {
  id: string
  title: string
  category: string
  icon: string
  description: string
  date: string
}

const activeFilter = ref('all')
const selectedItem = ref<GalleryItem | null>(null)

const gallery: GalleryItem[] = [
  { id: '1', title: '1975 Hardtail Frame', category: 'Frame Fabrication', icon: '🔗', description: 'Custom hardtail frame fabrication from scratch. Steel construction with precision TIG welding, extended geometry, and reinforced backbone for durability.', date: 'Nov 2024' },
  { id: '2', title: 'Custom Mounts & Brackets', category: 'Metal Work', icon: '⚒️', description: 'Fabricated engine mounts and custom brackets. MIG welded steel components with smooth welds and reinforced joints for stability.', date: 'Nov 2024' },
  { id: '3', title: 'Flame Paint & Finish', category: 'Paint & Finish', icon: '🎨', description: 'Custom flame design over deep black base coat. Professional multi-coat finish with clear coat protection and flawless application.', date: 'Oct 2024' },
  { id: '4', title: 'Extended Fork Tubes', category: 'Frame Fabrication', icon: '🔗', description: 'Extended fork tubes with welded tube extensions. Precision sizing and alignment for proper geometry and smooth handling.', date: 'Oct 2024' },
  { id: '5', title: 'Custom Exhaust Pipe', category: 'Metal Work', icon: '⚒️', description: 'Hand-bent and TIG welded stainless steel exhaust. Custom diameter tubing with smooth interior and professional fitment.', date: 'Oct 2024' },
  { id: '6', title: 'Chrome & Detailing', category: 'Paint & Finish', icon: '🎨', description: 'Full motorcycle polishing and chrome restoration. Professional detailing brings out the shine and protects the finish.', date: 'Sep 2024' },
  { id: '7', title: 'Stretched Tank Fabrication', category: 'Frame Fabrication', icon: '🔗', description: 'Custom stretched fuel tank fabricated from sheet metal. Precision shaping, welding, and finishing with modern proportions.', date: 'Sep 2024' },
  { id: '8', title: 'Custom Brake Lines', category: 'Metal Work', icon: '⚒️', description: 'Stainless steel braided brake lines with custom routing. Precision fitting and professional termination for safety and appearance.', date: 'Sep 2024' },
]

const filteredGallery = computed(() => {
  if (activeFilter.value === 'all') return gallery
  return gallery.filter(item => item.category.toLowerCase() === activeFilter.value)
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
