<template>
  <section class="py-24 bg-dark-800">
    <div class="container mx-auto px-4 max-w-3xl">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-black text-white mb-4">Frequently Asked Questions</h2>
        <p class="text-gray-400 text-lg">Find answers to common questions about our services</p>
      </div>

      <div class="space-y-3">
        <div
          v-for="(item, index) in faqItems"
          :key="index"
          class="group bg-dark-700 border border-dark-600 rounded-lg overflow-hidden hover:border-accent transition-all duration-300"
        >
          <button
            @click="item.open = !item.open"
            class="w-full px-6 py-4 md:px-8 md:py-5 flex items-center justify-between hover:bg-dark-600 transition-colors duration-300 text-left"
          >
            <h3 class="text-white font-bold text-base md:text-lg pr-4">{{ item.question }}</h3>
            <div class="flex-shrink-0">
              <svg
                class="w-6 h-6 text-accent transform transition-transform duration-300"
                :class="{ 'rotate-180': item.open }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </div>
          </button>

          <Transition
            enter-active-class="transition-all duration-300 ease-out"
            leave-active-class="transition-all duration-300 ease-in"
            enter-from-class="opacity-0 max-h-0"
            enter-to-class="opacity-100 max-h-96"
            leave-from-class="opacity-100 max-h-96"
            leave-to-class="opacity-0 max-h-0"
          >
            <div v-show="item.open" class="overflow-hidden">
              <div class="px-6 py-4 md:px-8 md:py-5 border-t border-dark-600 bg-dark-900/50">
                <p class="text-gray-400 leading-relaxed text-sm md:text-base">{{ item.answer }}</p>
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <div class="mt-12 p-6 md:p-8 bg-accent/10 border border-accent/30 rounded-lg text-center">
        <p class="text-gray-300 mb-4">Didn't find what you're looking for?</p>
        <NuxtLink
          to="/contact"
          class="inline-block bg-accent text-dark-900 px-6 py-2 rounded-sm hover:bg-orange-500 transition-all duration-300 font-bold text-sm uppercase tracking-wide hover:shadow-lg hover:shadow-accent/50 transform hover:scale-105"
        >
          Contact Us
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const faqItems = ref([
  {
    question: 'How long does a custom build typically take?',
    answer: 'The timeline depends on the complexity of your project. A simple restoration might take 2-4 weeks, while a complete ground-up frame build can take 2-3 months. We\'ll give you a detailed timeline during the consultation phase.',
    open: false
  },
  {
    question: 'What types of motorcycles do you specialize in?',
    answer: 'We specialize in custom motorcycle fabrication, particularly chopper builds and cruiser modifications. We work with Harley-Davidson, Japanese cruisers, and other motorcycle platforms. If you have a specific model in mind, contact us for a consultation.',
    open: false
  },
  {
    question: 'Do you offer payment plans?',
    answer: 'Yes, we offer flexible payment plans for larger projects. We typically require a 30% deposit to start, 40% when the frame is complete, and the final 30% upon completion. Custom arrangements can be discussed based on your project scope.',
    open: false
  },
  {
    question: 'Can I bring my own parts for the build?',
    answer: 'Absolutely! Many customers bring their own engines, wheels, and custom parts. We can incorporate them into your build. Just make sure the parts are compatible with your design concept. We\'ll review everything during the consultation.',
    open: false
  },
  {
    question: 'What warranty do you offer on custom builds?',
    answer: 'We stand behind our work with a 1-year workmanship warranty covering welding, fabrication, and assembly. Paint and finish warranties vary based on the product used. We also offer extended warranties for an additional fee.',
    open: false
  },
  {
    question: 'How do I schedule a consultation?',
    answer: 'You can book a consultation through our website, contact us via WhatsApp, or DM us on Instagram. We typically respond within 24 hours. The initial consultation is free and helps us understand your vision and provide an accurate quote.',
    open: false
  }
])
</script>
