<template>
  <div class="bg-dark-900">
    <!-- Hero -->
    <section class="bg-gradient-to-br from-dark-800 to-dark-900 py-24">
      <div class="container mx-auto px-4">
        <h1 class="text-5xl md:text-6xl font-black text-white mb-4">Get In Touch</h1>
        <p class="text-gray-400 text-xl max-w-2xl">Have questions about your metal fabrication project? Connect with us on social or send a message.</p>
      </div>
    </section>

    <!-- Contact Methods -->
    <section class="py-24 bg-dark-900">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div class="group bg-dark-800 border border-dark-700 p-6 rounded-lg hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/10">
            <div class="text-4xl mb-3 transform group-hover:scale-125 transition-transform duration-300">📱</div>
            <h3 class="text-lg font-bold text-white mb-1">Owner Instagram</h3>
            <p class="text-gray-400 text-xs mb-3">Sultan | Ethan | St.Strokes</p>
            <a href="https://instagram.com/sultan.falih" target="_blank" rel="noopener" class="text-accent font-bold hover:text-orange-500 transition-colors text-sm">@sultan.falih</a>
          </div>

          <div class="group bg-dark-800 border border-dark-700 p-6 rounded-lg hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/10">
            <div class="text-4xl mb-3 transform group-hover:scale-125 transition-transform duration-300">🏍️</div>
            <h3 class="text-lg font-bold text-white mb-1">Company Instagram</h3>
            <p class="text-gray-400 text-xs mb-3">Saint Strokes Works</p>
            <a href="https://instagram.com/saint.strokes" target="_blank" rel="noopener" class="text-accent font-bold hover:text-orange-500 transition-colors text-sm">@saint.strokes</a>
          </div>

          <div class="group bg-dark-800 border border-dark-700 p-6 rounded-lg hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/10">
            <div class="text-4xl mb-3 transform group-hover:scale-125 transition-transform duration-300">💬</div>
            <h3 class="text-lg font-bold text-white mb-1">WhatsApp</h3>
            <p class="text-gray-400 text-xs mb-3">Quick message & response</p>
            <a href="https://wa.me/62812345678" target="_blank" rel="noopener" class="text-accent font-bold hover:text-orange-500 transition-colors text-sm">Message Us</a>
          </div>

          <div class="group bg-dark-800 border border-dark-700 p-6 rounded-lg hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/10">
            <div class="text-4xl mb-3 transform group-hover:scale-125 transition-transform duration-300">🕐</div>
            <h3 class="text-lg font-bold text-white mb-1">Business Hours</h3>
            <p class="text-gray-400 text-xs mb-1">Mon-Fri: 08:00-17:00</p>
            <p class="text-gray-400 text-xs">Sat: 09:00-15:00</p>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="max-w-2xl mx-auto">
          <h2 class="text-3xl font-black text-white mb-8 text-center">Send A Message</h2>
          <form @submit.prevent="submitForm" class="space-y-6">
            <div>
              <label class="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wide">Full Name</label>
              <input v-model="form.name" type="text" placeholder="Your name" required class="w-full bg-dark-800 border border-dark-700 text-white px-4 py-3 rounded-sm focus:outline-none focus:border-accent transition-colors duration-300">
            </div>
            <div>
              <label class="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wide">Email</label>
              <input v-model="form.email" type="email" placeholder="your@email.com" required class="w-full bg-dark-800 border border-dark-700 text-white px-4 py-3 rounded-sm focus:outline-none focus:border-accent transition-colors duration-300">
            </div>
            <div>
              <label class="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wide">Subject</label>
              <input v-model="form.subject" type="text" placeholder="What's this about?" required class="w-full bg-dark-800 border border-dark-700 text-white px-4 py-3 rounded-sm focus:outline-none focus:border-accent transition-colors duration-300">
            </div>
            <div>
              <label class="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wide">Message</label>
              <textarea v-model="form.message" rows="6" placeholder="Tell us about your motorcycle build ideas..." required class="w-full bg-dark-800 border border-dark-700 text-white px-4 py-3 rounded-sm focus:outline-none focus:border-accent transition-colors duration-300 resize-none"></textarea>
            </div>
            <button type="submit" :disabled="isSubmitting" class="w-full bg-accent text-dark-900 px-8 py-3 rounded-sm hover:bg-orange-500 transition-all duration-300 font-bold text-lg uppercase tracking-wide hover:shadow-lg hover:shadow-accent/50 disabled:opacity-50 disabled:cursor-not-allowed">
              {{ isSubmitting ? 'Sending...' : 'Send Message' }}
            </button>
          </form>
          <Transition name="fade">
            <div v-if="submitted" class="mt-6 bg-dark-800 border border-green-600 text-green-400 px-6 py-4 rounded-sm text-center font-bold">
              ✓ Message sent! We'll get back to you soon.
            </div>
          </Transition>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)
const submitted = ref(false)

const submitForm = async () => {
  isSubmitting.value = true
  await new Promise(resolve => setTimeout(resolve, 1000))
  isSubmitting.value = false
  submitted.value = true
  form.name = ''
  form.email = ''
  form.subject = ''
  form.message = ''
  setTimeout(() => {
    submitted.value = false
  }, 5000)
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
