<template>
  <header class="bg-dark-900/95 backdrop-blur-sm border-b border-dark-700 sticky top-0 z-50 shadow-lg">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="text-white text-2xl font-bold tracking-wider hover:text-accent transition-colors duration-300 flex-shrink-0">
          SAINTS<span class="text-accent">.</span>STROKES<br><span class="text-xs text-gray-400 font-normal">METAL WORKS</span>
        </NuxtLink>
        
        <!-- Desktop Menu -->
        <nav class="hidden lg:flex items-center gap-1">
          <NuxtLink to="/" class="text-gray-400 hover:text-accent transition-colors text-sm uppercase tracking-wide px-3 py-2 rounded-sm hover:bg-dark-800 relative group">
            Home
            <span class="absolute bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
          </NuxtLink>
          
          <div class="relative group">
            <button class="text-gray-400 hover:text-accent transition-colors text-sm uppercase tracking-wide px-3 py-2 rounded-sm hover:bg-dark-800 flex items-center gap-1 cursor-pointer">
              About
              <svg class="w-4 h-4 transition-transform group-hover:rotate-180 duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </button>
            <div class="absolute left-0 mt-0 w-48 bg-dark-800 border border-dark-700 rounded-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 shadow-xl top-full">
              <NuxtLink to="/about" class="block px-4 py-3 text-gray-400 hover:text-accent hover:bg-dark-700 transition-colors text-sm">Company Story</NuxtLink>
              <div class="border-t border-dark-700"></div>
              <NuxtLink to="/about" class="block px-4 py-3 text-gray-400 hover:text-accent hover:bg-dark-700 transition-colors text-sm">Our Team</NuxtLink>
            </div>
          </div>

          <NuxtLink to="/services" class="text-gray-400 hover:text-accent transition-colors text-sm uppercase tracking-wide px-3 py-2 rounded-sm hover:bg-dark-800 relative group">
            Services
            <span class="absolute bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
          </NuxtLink>
          
          <NuxtLink to="/gallery" class="text-gray-400 hover:text-accent transition-colors text-sm uppercase tracking-wide px-3 py-2 rounded-sm hover:bg-dark-800 relative group">
            Builds
            <span class="absolute bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
          </NuxtLink>
          
          <NuxtLink to="/contact" class="text-gray-400 hover:text-accent transition-colors text-sm uppercase tracking-wide px-3 py-2 rounded-sm hover:bg-dark-800 relative group">
            Contact
            <span class="absolute bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
          </NuxtLink>
        </nav>

        <!-- Desktop CTA -->
        <NuxtLink to="/booking" class="hidden lg:inline-block bg-accent text-dark-900 px-6 py-2 rounded-sm hover:bg-orange-500 transition-all duration-300 font-semibold text-sm uppercase tracking-wide hover:shadow-lg hover:shadow-accent/50 flex-shrink-0">
          Start Build
        </NuxtLink>

        <!-- Mobile Menu Button -->
        <button @click="mobileMenuOpen = !mobileMenuOpen" class="lg:hidden text-gray-400 hover:text-accent transition-colors p-2">
          <svg class="w-6 h-6" :class="{ 'rotate-90': mobileMenuOpen }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <nav v-show="mobileMenuOpen" class="lg:hidden border-t border-dark-700 py-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
        <NuxtLink to="/" @click="mobileMenuOpen = false" class="block px-4 py-2 text-gray-400 hover:text-accent hover:bg-dark-800 rounded-sm transition-colors text-sm uppercase tracking-wide">Home</NuxtLink>
        <NuxtLink to="/about" @click="mobileMenuOpen = false" class="block px-4 py-2 text-gray-400 hover:text-accent hover:bg-dark-800 rounded-sm transition-colors text-sm uppercase tracking-wide">About</NuxtLink>
        <NuxtLink to="/services" @click="mobileMenuOpen = false" class="block px-4 py-2 text-gray-400 hover:text-accent hover:bg-dark-800 rounded-sm transition-colors text-sm uppercase tracking-wide">Services</NuxtLink>
        <NuxtLink to="/gallery" @click="mobileMenuOpen = false" class="block px-4 py-2 text-gray-400 hover:text-accent hover:bg-dark-800 rounded-sm transition-colors text-sm uppercase tracking-wide">Builds</NuxtLink>
        <NuxtLink to="/contact" @click="mobileMenuOpen = false" class="block px-4 py-2 text-gray-400 hover:text-accent hover:bg-dark-800 rounded-sm transition-colors text-sm uppercase tracking-wide">Contact</NuxtLink>
        <NuxtLink to="/booking" @click="mobileMenuOpen = false" class="block bg-accent text-dark-900 px-4 py-2 rounded-sm hover:bg-orange-500 transition-colors font-semibold text-sm uppercase tracking-wide mt-4">Start Build</NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
const mobileMenuOpen = ref(false)
</script>
