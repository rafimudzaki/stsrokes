<template>
  <div class="bg-dark-900">
    <!-- Hero -->
    <section class="bg-dark-800 py-20">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">Metal Fabrication Services</h1>
        <p class="text-gray-400 text-lg">Precision welding, custom fabrication, and frame building for choppers</p>
      </div>
    </section>

    <!-- Services -->
    <section class="py-24 bg-dark-900">
      <div class="container mx-auto px-4">
        <div class="space-y-12">
          <!-- Frame Fabrication -->
          <div class="bg-dark-800 border border-dark-700 p-8 rounded-sm">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div class="text-5xl mb-4">🔗</div>
                <h2 class="text-2xl font-bold text-white mb-3">Frame Fabrication</h2>
                <p class="text-gray-400 mb-6">Ground-up custom frame fabrication and modifications. Precision welding, extended geometry, and hardtail conversions for choppers.</p>
                <ul class="space-y-2 mb-6 text-sm">
                  <li class="text-gray-400 flex gap-2"><span class="text-accent">•</span> Ground-up frame design and build</li>
                  <li class="text-gray-400 flex gap-2"><span class="text-accent">•</span> Hardtail conversions and softail mods</li>
                  <li class="text-gray-400 flex gap-2"><span class="text-accent">•</span> Extended fork tubes and front ends</li>
                  <li class="text-gray-400 flex gap-2"><span class="text-accent">•</span> Custom stretched tanks and fuel cells</li>
                </ul>
              </div>
              <div class="flex items-end">
                <div>
                  <p class="text-gray-400 text-sm mb-2">Starting from</p>
                  <p class="text-3xl font-bold text-accent mb-4">Rp 50M</p>
                  <NuxtLink to="/booking" class="bg-accent text-dark-900 px-6 py-2 rounded-sm hover:bg-orange-500 transition font-semibold text-sm inline-block">Consult</NuxtLink>
                </div>
              </div>
            </div>
          </div>

          <!-- Welding & Metal Work -->
          <div class="bg-dark-800 border border-dark-700 p-8 rounded-sm">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div class="text-5xl mb-4">⚒️</div>
                <h2 class="text-2xl font-bold text-white mb-3">Welding & Metal Work</h2>
                <p class="text-gray-400 mb-6">Professional MIG and TIG welding for custom parts, mounts, brackets, and fabrication. Precision metal work for any custom project.</p>
                <ul class="space-y-2 mb-6 text-sm">
                  <li class="text-gray-400 flex gap-2"><span class="text-accent">•</span> MIG/TIG welding and fabrication</li>
                  <li class="text-gray-400 flex gap-2"><span class="text-accent">•</span> Custom engine mounts and brackets</li>
                  <li class="text-gray-400 flex gap-2"><span class="text-accent">•</span> Hand-bent exhaust pipes and systems</li>
                  <li class="text-gray-400 flex gap-2"><span class="text-accent">•</span> Custom brake lines and conduits</li>
                </ul>
              </div>
              <div class="flex items-end">
                <div>
                  <p class="text-gray-400 text-sm mb-2">Starting from</p>
                  <p class="text-3xl font-bold text-accent mb-4">Rp 5M</p>
                  <NuxtLink to="/booking" class="bg-accent text-dark-900 px-6 py-2 rounded-sm hover:bg-orange-500 transition font-semibold text-sm inline-block">Consult</NuxtLink>
                </div>
              </div>
            </div>
          </div>

          <!-- Paint & Finishing -->
          <div class="bg-dark-800 border border-dark-700 p-8 rounded-sm">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div class="text-5xl mb-4">🎨</div>
                <h2 class="text-2xl font-bold text-white mb-3">Paint & Finishing</h2>
                <p class="text-gray-400 mb-6">Professional custom paint, chrome polishing, and detailed finishing. Complete your fabrication with premium paint and protective coatings.</p>
                <ul class="space-y-2 mb-6 text-sm">
                  <li class="text-gray-400 flex gap-2"><span class="text-accent">•</span> Custom paint and graphics design</li>
                  <li class="text-gray-400 flex gap-2"><span class="text-accent">•</span> Chrome polishing and detailing</li>
                  <li class="text-gray-400 flex gap-2"><span class="text-accent">•</span> Protective clear coat finishes</li>
                  <li class="text-gray-400 flex gap-2"><span class="text-accent">•</span> Metal restoration and prep</li>
                </ul>
              </div>
              <div class="flex items-end">
                <div>
                  <p class="text-gray-400 text-sm mb-2">Starting from</p>
                  <p class="text-3xl font-bold text-accent mb-4">Rp 5M</p>
                  <NuxtLink to="/booking" class="bg-accent text-dark-900 px-6 py-2 rounded-sm hover:bg-orange-500 transition font-semibold text-sm inline-block">Consult</NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Specialty -->
    <section class="py-24 bg-dark-800">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-white mb-12">Specialty Fabrication</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-dark-700 border border-dark-700 p-6 rounded-sm hover:border-accent transition">
            <h3 class="text-white font-bold mb-2">Suspension Components</h3>
            <p class="text-gray-400 text-sm">Springer front fabrication, rear end mods, custom geometry and mounting brackets</p>
          </div>
          <div class="bg-dark-700 border border-dark-700 p-6 rounded-sm hover:border-accent transition">
            <h3 class="text-white font-bold mb-2">Brake & Electrical</h3>
            <p class="text-gray-400 text-sm">Custom brake line fabrication, electrical conduits, lighting mounts, and custom wiring</p>
          </div>
          <div class="bg-dark-700 border border-dark-700 p-6 rounded-sm hover:border-accent transition">
            <h3 class="text-white font-bold mb-2">Transmission & Drive</h3>
            <p class="text-gray-400 text-sm">Belt drive brackets, sprocket mounting, custom transmission mounts</p>
          </div>
          <div class="bg-dark-700 border border-dark-700 p-6 rounded-sm hover:border-accent transition">
            <h3 class="text-white font-bold mb-2">Custom Parts Fabrication</h3>
            <p class="text-gray-400 text-sm">One-off fabrication, sheet metal work, tube bending, and custom design solutions</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-24 bg-dark-900">
      <div class="container mx-auto px-4">
        <h2 class="text-4xl font-bold text-white mb-6">Got a fabrication project in mind?</h2>
        <p class="text-gray-400 text-lg mb-8">Ground-up frame build or custom metal work, let's turn your vision into steel.</p>
        <div class="flex gap-4 flex-wrap">
          <NuxtLink to="/booking" class="bg-accent text-dark-900 px-8 py-3 rounded-sm hover:bg-orange-500 transition font-semibold uppercase tracking-wide text-sm">Start Project</NuxtLink>
          <NuxtLink to="/contact" class="border border-gray-600 text-white px-8 py-3 rounded-sm hover:border-accent transition font-semibold uppercase tracking-wide text-sm">Discuss</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Services page
</script>
