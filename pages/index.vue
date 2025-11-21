<template>
  <div class="bg-dark-900">
    <!-- Hero Section -->
    <section class="min-h-screen bg-gradient-to-br from-dark-800 via-dark-900 to-dark-900 flex items-center pt-20">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="space-y-8">
            <div>
              <h1 class="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-4">
                Custom <span class="text-accent">Metal</span> Fabrication
              </h1>
              <p class="text-gray-400 text-lg md:text-xl leading-relaxed max-w-xl">
                Precision welding, custom frame fabrication, and metal work for chopper builds. From concept to finished steel.
              </p>
            </div>
            <div class="flex flex-col sm:flex-row gap-4 pt-4">
              <NuxtLink to="/booking" class="bg-accent text-dark-900 px-8 py-4 rounded-sm hover:bg-orange-500 transition-all duration-300 font-bold text-lg uppercase tracking-wide hover:shadow-xl hover:shadow-accent/50 transform hover:scale-105 text-center">
                Start Build
              </NuxtLink>
              <NuxtLink to="/gallery" class="border-2 border-accent text-accent px-8 py-4 rounded-sm hover:bg-accent hover:text-dark-900 transition-all duration-300 font-bold text-lg uppercase tracking-wide transform hover:scale-105 text-center">
                See Builds
              </NuxtLink>
            </div>
          </div>
          <div class="hidden lg:flex items-center justify-center">
            <div class="relative w-96 h-96">
              <div class="absolute inset-0 bg-gradient-to-br from-accent to-orange-600 rounded-lg blur-3xl opacity-20 animate-pulse"></div>
              <div class="relative bg-dark-800 border-2 border-accent rounded-lg p-8 flex items-center justify-center h-full transform hover:scale-105 transition-transform duration-300">
                <div class="text-center">
                  <div class="text-8xl mb-4">🏍️</div>
                  <p class="text-accent text-xl font-bold">SAINTS.STROKES</p>
                  <p class="text-gray-400 text-sm mt-2">Metal Fabrication & Welding</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-20 bg-dark-800 border-y border-dark-700">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div class="text-center group">
            <div class="text-5xl font-black text-accent mb-2 group-hover:scale-110 transition-transform duration-300">200+</div>
            <p class="text-gray-400 uppercase text-sm tracking-wide">Custom Builds</p>
          </div>
          <div class="text-center group">
            <div class="text-5xl font-black text-accent mb-2 group-hover:scale-110 transition-transform duration-300">15+</div>
            <p class="text-gray-400 uppercase text-sm tracking-wide">Years Building</p>
          </div>
          <div class="text-center group">
            <div class="text-5xl font-black text-accent mb-2 group-hover:scale-110 transition-transform duration-300">12</div>
            <p class="text-gray-400 uppercase text-sm tracking-wide">Expert Builders</p>
          </div>
          <div class="text-center group">
            <div class="text-5xl font-black text-accent mb-2 group-hover:scale-110 transition-transform duration-300">97%</div>
            <p class="text-gray-400 uppercase text-sm tracking-wide">Riders Love It</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="py-24 bg-dark-900">
      <div class="container mx-auto px-4">
        <h2 class="text-4xl md:text-5xl font-black text-white mb-16 text-center">What We Fabricate</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="group bg-dark-800 border border-dark-700 p-8 rounded-lg hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 transform hover:-translate-y-2">
            <div class="text-6xl mb-4 transform group-hover:scale-125 transition-transform duration-300">🔗</div>
            <h3 class="text-2xl font-bold text-white mb-3">Frame & Fab</h3>
            <p class="text-gray-400 text-sm leading-relaxed mb-4">
              Ground-up frame fabrication, hardtail conversions, extended forks, stretched tanks. Custom geometry and precision welding.
            </p>
            <div class="text-accent font-bold text-lg">From Rp 50M</div>
          </div>
          <div class="group bg-dark-800 border border-dark-700 p-8 rounded-lg hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 transform hover:-translate-y-2">
            <div class="text-6xl mb-4 transform group-hover:scale-125 transition-transform duration-300">⚒️</div>
            <h3 class="text-2xl font-bold text-white mb-3">Welding & Metal</h3>
            <p class="text-gray-400 text-sm leading-relaxed mb-4">
              MIG/TIG welding, custom mounts, fabricated brackets, exhaust work. Precision metal work for any custom project.
            </p>
            <div class="text-accent font-bold text-lg">From Rp 5M</div>
          </div>
          <div class="group bg-dark-800 border border-dark-700 p-8 rounded-lg hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 transform hover:-translate-y-2">
            <div class="text-6xl mb-4 transform group-hover:scale-125 transition-transform duration-300">🎨</div>
            <h3 class="text-2xl font-bold text-white mb-3">Paint & Graphics</h3>
            <p class="text-gray-400 text-sm leading-relaxed mb-4">
              Custom paint, graphics, chrome work, and detailing. Professional quality finishes.
            </p>
            <div class="text-accent font-bold text-lg">From Rp 5M</div>
          </div>
        </div>
        <div class="text-center mt-12">
          <NuxtLink to="/services" class="inline-block border-2 border-accent text-accent px-8 py-3 rounded-sm hover:bg-accent hover:text-dark-900 transition-all duration-300 font-bold uppercase tracking-wide transform hover:scale-105">
            All Services
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Recent Builds -->
    <section class="py-24 bg-dark-800">
      <div class="container mx-auto px-4">
        <h2 class="text-4xl md:text-5xl font-black text-white mb-4 text-center">Recent Fabrication Projects</h2>
        <p class="text-gray-400 text-center mb-16 text-lg">Metal work from custom frames to completed choppers</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="i in 4" :key="i" class="group relative overflow-hidden rounded-lg border border-dark-700 aspect-square hover:border-accent transition-all duration-300 cursor-pointer">
            <div class="w-full h-full bg-gradient-to-br from-accent/20 to-orange-600/20 flex items-center justify-center group-hover:from-accent/40 group-hover:to-orange-600/40 transition-all duration-300">
              <div class="text-center">
                <div class="text-6xl mb-2">🏍️</div>
                <p class="text-white font-bold">Build {{ i }}</p>
              </div>
            </div>
            <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-4">
              <button class="w-full bg-accent text-dark-900 py-2 rounded-sm font-bold text-sm hover:bg-orange-500 transition-colors">View</button>
            </div>
          </div>
        </div>
        <div class="text-center mt-12">
          <NuxtLink to="/gallery" class="inline-block bg-accent text-dark-900 px-8 py-3 rounded-sm hover:bg-orange-500 transition-all duration-300 font-bold uppercase tracking-wide hover:shadow-lg hover:shadow-accent/50 transform hover:scale-105">
            View All Builds
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="py-24 bg-dark-900">
      <div class="container mx-auto px-4">
        <h2 class="text-4xl md:text-5xl font-black text-white mb-16 text-center">How It Works</h2>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div class="relative">
            <div class="bg-dark-800 border-2 border-accent rounded-lg p-8 text-center">
              <div class="text-5xl font-black text-accent mb-4">1</div>
              <h3 class="text-white font-bold mb-2">Consult</h3>
              <p class="text-gray-400 text-sm">Share your vision and bike ideas</p>
            </div>
            <div class="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-accent"></div>
          </div>
          <div class="relative">
            <div class="bg-dark-800 border-2 border-dark-700 rounded-lg p-8 text-center hover:border-accent transition-colors">
              <div class="text-5xl font-black text-gray-600 mb-4">2</div>
              <h3 class="text-white font-bold mb-2">Design</h3>
              <p class="text-gray-400 text-sm">We create detailed plans and sketches</p>
            </div>
            <div class="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-dark-700"></div>
          </div>
          <div class="relative">
            <div class="bg-dark-800 border-2 border-dark-700 rounded-lg p-8 text-center hover:border-accent transition-colors">
              <div class="text-5xl font-black text-gray-600 mb-4">3</div>
              <h3 class="text-white font-bold mb-2">Build</h3>
              <p class="text-gray-400 text-sm">Expert fabrication and assembly</p>
            </div>
            <div class="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-dark-700"></div>
          </div>
          <div>
            <div class="bg-dark-800 border-2 border-dark-700 rounded-lg p-8 text-center hover:border-accent transition-colors">
              <div class="text-5xl font-black text-gray-600 mb-4">4</div>
              <h3 class="text-white font-bold mb-2">Ride</h3>
              <p class="text-gray-400 text-sm">Enjoy your custom motorcycle</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-24 bg-gradient-to-r from-accent/20 to-orange-600/20 border-y border-dark-700">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-4xl md:text-5xl font-black text-white mb-6">Got a Build Idea?</h2>
        <p class="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
          From ground-up chopper builds to custom engine work, let's bring your vision to life.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink to="/booking" class="bg-accent text-dark-900 px-8 py-4 rounded-sm hover:bg-orange-500 transition-all duration-300 font-bold text-lg uppercase tracking-wide hover:shadow-lg hover:shadow-accent/50 transform hover:scale-105">
            Start Build
          </NuxtLink>
          <NuxtLink to="/contact" class="border-2 border-accent text-accent px-8 py-4 rounded-sm hover:bg-accent hover:text-dark-900 transition-all duration-300 font-bold text-lg uppercase tracking-wide transform hover:scale-105">
            Contact Us
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Before/After Showcase -->
    <HomeBeforeAfter />

    <!-- FAQ Section -->
    <HomeFaq />
  </div>
</template>

<script setup lang="ts">
// Home page with interactive components
</script>
