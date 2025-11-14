<template>
  <footer class="bg-dark-900 border-t border-dark-700 text-white py-16">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div>
          <h3 class="text-sm font-bold uppercase tracking-wide mb-4 text-accent">SAINTS.STROKES</h3>
          <p class="text-gray-400 text-sm leading-relaxed">Custom metal fabrication and welding for choppers and custom motorcycles. Precision frame building, engine mounts, and custom fabrication since 2009.</p>
        </div>

        <div>
          <h4 class="text-sm font-bold uppercase tracking-wide mb-4">Quick Links</h4>
          <ul class="space-y-2">
            <li><NuxtLink to="/" class="text-gray-400 hover:text-accent transition text-sm">Home</NuxtLink></li>
            <li><NuxtLink to="/about" class="text-gray-400 hover:text-accent transition text-sm">About</NuxtLink></li>
            <li><NuxtLink to="/services" class="text-gray-400 hover:text-accent transition text-sm">Services</NuxtLink></li>
            <li><NuxtLink to="/gallery" class="text-gray-400 hover:text-accent transition text-sm">Builds</NuxtLink></li>
            <li><NuxtLink to="/contact" class="text-gray-400 hover:text-accent transition text-sm">Contact</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h4 class="text-sm font-bold uppercase tracking-wide mb-4">Connect</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="https://instagram.com/sultan.falih" target="_blank" rel="noopener" class="text-gray-400 hover:text-accent transition">@sultan.falih</a></li>
            <li><a href="https://instagram.com/saint.strokes" target="_blank" rel="noopener" class="text-gray-400 hover:text-accent transition">@saint.strokes</a></li>
            <li><a href="https://wa.me/62812345678" target="_blank" rel="noopener" class="text-gray-400 hover:text-accent transition">WhatsApp</a></li>
            <li><a href="mailto:info@saintsstrokes.com" class="text-gray-400 hover:text-accent transition">Email Us</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-sm font-bold uppercase tracking-wide mb-4">Hours</h4>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li>Mon - Fri: 08:00 - 17:00</li>
            <li>Saturday: 09:00 - 15:00</li>
            <li>Sunday: Closed</li>
          </ul>
        </div>
      </div>

      <div class="border-t border-dark-700 pt-8 text-center text-gray-500 text-sm">
        <p>&copy; 2024 SAINTS.STROKES Custom Motorcycles. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
</script>
