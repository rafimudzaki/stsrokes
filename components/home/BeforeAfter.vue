<template>
  <section class="py-24 bg-dark-900">
    <div class="container mx-auto px-4">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-black text-white mb-4">Transformation Showcase</h2>
        <p class="text-gray-400 text-lg">See the incredible transformations we've done</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div
          v-for="(showcase, index) in showcases"
          :key="index"
          class="group bg-dark-800 border border-dark-700 rounded-lg overflow-hidden hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/10"
        >
          <!-- Before/After Slider -->
          <div class="relative h-96 overflow-hidden bg-dark-700">
            <!-- Before Image -->
            <div class="absolute inset-0 w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
              <div class="text-center">
                <p class="text-gray-400 text-sm uppercase tracking-widest mb-2">BEFORE</p>
                <p class="text-gray-500 text-2xl">{{ showcase.beforeEmoji }}</p>
              </div>
            </div>

            <!-- After Image (Slider) -->
            <div
              class="absolute inset-0 w-full h-full bg-gradient-to-br from-accent/30 to-orange-600/30 flex items-center justify-center overflow-hidden"
              :style="{ width: `${showcase.sliderPosition}%` }"
            >
              <div class="text-center w-full">
                <p class="text-accent text-sm uppercase tracking-widest mb-2">AFTER</p>
                <p class="text-accent text-2xl">{{ showcase.afterEmoji }}</p>
              </div>
            </div>

            <!-- Slider Handle -->
            <div
              class="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize hover:w-2 transition-all duration-200 z-10"
              :style="{ left: `${showcase.sliderPosition}%` }"
              @mousedown="startDrag($event, index)"
              @touchstart="startDrag($event, index)"
            >
              <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
                <svg class="w-4 h-4 text-dark-900" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8 16a1 1 0 01-1-1V5a1 1 0 011-1h.01a1 1 0 110 2H9v8h-.01a1 1 0 01-1-1zm4 0a1 1 0 001-1V5a1 1 0 00-1-1h-.01a1 1 0 000 2H11v8h.01a1 1 0 001-1z"></path>
                </svg>
              </div>
            </div>

            <!-- Instructions -->
            <div class="absolute bottom-4 left-4 right-4 bg-black/60 px-3 py-2 rounded-sm text-center text-white text-xs">
              Drag slider to compare
            </div>
          </div>

          <!-- Info -->
          <div class="p-6">
            <h3 class="text-white font-bold text-lg mb-2">{{ showcase.title }}</h3>
            <p class="text-gray-400 text-sm mb-4">{{ showcase.description }}</p>
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-xs uppercase tracking-widest">Timeline</p>
                <p class="text-accent font-bold">{{ showcase.timeline }}</p>
              </div>
              <div class="text-right">
                <p class="text-gray-500 text-xs uppercase tracking-widest">Result</p>
                <p class="text-accent font-bold">{{ showcase.result }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center mt-12">
        <NuxtLink
          to="/gallery"
          class="inline-block bg-accent text-dark-900 px-8 py-3 rounded-sm hover:bg-orange-500 transition-all duration-300 font-bold uppercase tracking-wide hover:shadow-lg hover:shadow-accent/50 transform hover:scale-105"
        >
          View Full Gallery
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

interface Showcase {
  title: string
  description: string
  beforeEmoji: string
  afterEmoji: string
  timeline: string
  result: string
  sliderPosition: number
}

const showcases = reactive<Showcase[]>([
  {
    title: 'Classic Chopper Build',
    description: 'Ground-up frame fabrication with extended forks and custom exhaust system. Complete restoration with custom paint.',
    beforeEmoji: '🏍️',
    afterEmoji: '✨',
    timeline: '12 weeks',
    result: '$85k+',
    sliderPosition: 50
  },
  {
    title: 'Street Cruiser Upgrade',
    description: 'Custom frame stretch, hardtail conversion, and performance welding. Full mechanical overhaul included.',
    beforeEmoji: '🚗',
    afterEmoji: '⚡',
    timeline: '8 weeks',
    result: '$45k+',
    sliderPosition: 50
  },
  {
    title: 'Engine Bay Custom Fab',
    description: 'Custom engine mounts, fabricated brackets, and precision welding for perfect fitment and function.',
    beforeEmoji: '🔧',
    afterEmoji: '🏆',
    timeline: '4 weeks',
    result: '$12k+',
    sliderPosition: 50
  },
  {
    title: 'Paint & Graphics',
    description: 'Premium custom paint with hand-sprayed graphics and chrome detailing. Professional quality finish.',
    beforeEmoji: '🎨',
    afterEmoji: '✨',
    timeline: '3 weeks',
    result: '$8k+',
    sliderPosition: 50
  }
])

let activeIndex = -1
let startX = 0

const startDrag = (e: MouseEvent | TouchEvent, index: number) => {
  activeIndex = index
  startX = (e as MouseEvent).clientX || (e as TouchEvent).touches[0].clientX
  document.addEventListener('mousemove', drag)
  document.addEventListener('touchmove', drag)
  document.addEventListener('mouseup', stopDrag)
  document.addEventListener('touchend', stopDrag)
}

const drag = (e: MouseEvent | TouchEvent) => {
  if (activeIndex === -1) return

  const currentX = (e as MouseEvent).clientX || (e as TouchEvent).touches[0].clientX
  const container = (e.target as HTMLElement)?.closest('.relative') as HTMLElement
  if (!container) return

  const rect = container.getBoundingClientRect()
  const newPosition = ((currentX - rect.left) / rect.width) * 100

  if (newPosition >= 0 && newPosition <= 100) {
    showcases[activeIndex].sliderPosition = newPosition
  }
}

const stopDrag = () => {
  activeIndex = -1
  document.removeEventListener('mousemove', drag)
  document.removeEventListener('touchmove', drag)
  document.removeEventListener('mouseup', stopDrag)
  document.removeEventListener('touchend', stopDrag)
}
</script>
