<template>
  <div class="bg-dark-900">
    <!-- Hero -->
    <section class="bg-dark-800 py-20">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">Book Service</h1>
        <p class="text-gray-400 text-lg">Schedule your vehicle service</p>
      </div>
    </section>

    <!-- Form -->
    <section class="py-24 bg-dark-900">
      <div class="container mx-auto px-4 max-w-2xl">
        <form @submit.prevent="submitBooking" class="bg-dark-800 border border-dark-700 p-8 rounded-sm space-y-6">
          <!-- Personal Info -->
          <div>
            <h3 class="text-white font-bold mb-4">Your Information</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                v-model="booking.name" 
                type="text" 
                placeholder="Full name"
                required
                class="px-4 py-3 bg-dark-700 border border-dark-700 rounded-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition"
              />
              <input 
                v-model="booking.email" 
                type="email" 
                placeholder="Email"
                required
                class="px-4 py-3 bg-dark-700 border border-dark-700 rounded-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition"
              />
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <input 
                v-model="booking.phone" 
                type="tel" 
                placeholder="Phone number"
                required
                class="px-4 py-3 bg-dark-700 border border-dark-700 rounded-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition"
              />
              <input 
                v-model="booking.platNumber" 
                type="text" 
                placeholder="License plate"
                class="px-4 py-3 bg-dark-700 border border-dark-700 rounded-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition"
              />
            </div>
          </div>

          <!-- Vehicle Info -->
          <div>
            <h3 class="text-white font-bold mb-4">Vehicle Information</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select 
                v-model="booking.vehicleType" 
                required
                class="px-4 py-3 bg-dark-700 border border-dark-700 rounded-sm text-white focus:outline-none focus:border-accent transition"
              >
                <option value="" disabled>-- Select vehicle type --</option>
                <option value="motorcycle">Motorcycle</option>
                <option value="car">Car</option>
                <option value="truck">Truck</option>
              </select>
              <input 
                v-model="booking.vehicleBrand" 
                type="text" 
                placeholder="Brand & model"
                required
                class="px-4 py-3 bg-dark-700 border border-dark-700 rounded-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition"
              />
            </div>
          </div>

          <!-- Service Selection -->
          <div>
            <h3 class="text-white font-bold mb-4">Select Service</h3>
            <div class="space-y-3">
              <div 
                v-for="svc in services" 
                :key="svc.id"
                @click="booking.serviceId = svc.id"
                :class="booking.serviceId === svc.id ? 'border-accent bg-dark-700' : 'border-dark-700 hover:border-gray-600'"
                class="cursor-pointer border rounded-sm p-4 transition"
              >
                <div class="flex justify-between items-start">
                  <div class="flex-1">
                    <p class="text-white font-bold">{{ svc.name }}</p>
                    <p class="text-gray-400 text-sm">{{ svc.desc }}</p>
                  </div>
                  <p class="text-accent font-bold text-sm ml-4">{{ svc.price }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Date & Time -->
          <div>
            <h3 class="text-white font-bold mb-4">Schedule</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                v-model="booking.date" 
                type="date" 
                required
                class="px-4 py-3 bg-dark-700 border border-dark-700 rounded-sm text-white focus:outline-none focus:border-accent transition"
              />
              <select 
                v-model="booking.time" 
                required
                class="px-4 py-3 bg-dark-700 border border-dark-700 rounded-sm text-white focus:outline-none focus:border-accent transition"
              >
                <option value="" disabled>-- Select time --</option>
                <option value="08:00">08:00</option>
                <option value="09:00">09:00</option>
                <option value="10:00">10:00</option>
                <option value="11:00">11:00</option>
                <option value="13:00">13:00</option>
                <option value="14:00">14:00</option>
                <option value="15:00">15:00</option>
                <option value="16:00">16:00</option>
              </select>
            </div>
          </div>

          <!-- Notes -->
          <div>
            <h3 class="text-white font-bold mb-4">Additional Notes</h3>
            <textarea 
              v-model="booking.notes" 
              placeholder="Describe any issues or special requests"
              rows="3"
              class="w-full px-4 py-3 bg-dark-700 border border-dark-700 rounded-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition resize-none"
            ></textarea>
          </div>

          <!-- Terms -->
          <div class="flex items-start gap-3 p-4 bg-dark-700 rounded-sm">
            <input 
              v-model="booking.agreed" 
              type="checkbox"
              id="terms"
              required
              class="w-4 h-4 mt-1"
            />
            <label for="terms" class="text-gray-400 text-sm">
              I agree to the terms and conditions. I understand my booking is subject to confirmation.
            </label>
          </div>

          <!-- Submit -->
          <button 
            type="submit"
            class="w-full bg-accent text-dark-900 py-3 rounded-sm hover:bg-orange-500 transition font-semibold uppercase tracking-wide text-sm"
          >
            Confirm Booking
          </button>

          <p class="text-center text-gray-500 text-sm">
            We will contact you within 24 hours to confirm your booking.
          </p>
        </form>
      </div>
    </section>

    <!-- Info -->
    <section class="py-24 bg-dark-800">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <p class="text-4xl mb-2">✓</p>
            <h3 class="text-white font-bold mb-1">Instant Confirmation</h3>
            <p class="text-gray-400 text-sm">You'll receive a confirmation email</p>
          </div>
          <div>
            <p class="text-4xl mb-2">📞</p>
            <h3 class="text-white font-bold mb-1">Call For Questions</h3>
            <p class="text-gray-400 text-sm">We're here to help and answer questions</p>
          </div>
          <div>
            <p class="text-4xl mb-2">🔄</p>
            <h3 class="text-white font-bold mb-1">Easy to Change</h3>
            <p class="text-gray-400 text-sm">Reschedule anytime before your appointment</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const booking = ref({
  name: '',
  email: '',
  phone: '',
  platNumber: '',
  vehicleType: '',
  vehicleBrand: '',
  serviceId: '',
  date: '',
  time: '',
  notes: '',
  agreed: false
})

const services = [
  { id: 'maintenance', name: 'Maintenance', desc: 'Oil change, fluid checks, routine service', price: 'Rp 200K - 500K' },
  { id: 'restoration', name: 'Restoration', desc: 'Paintwork, detailing, body repair', price: 'Rp 500K - 5M' },
  { id: 'custom', name: 'Upgrades', desc: 'Performance tuning, custom modifications', price: 'Custom Quote' }
]

const submitBooking = () => {
  if (!booking.value.agreed) {
    alert('Please agree to the terms')
    return
  }
  console.log('Booking submitted:', booking.value)
  alert('Booking received! We\'ll confirm within 24 hours.')
  booking.value = {
    name: '',
    email: '',
    phone: '',
    platNumber: '',
    vehicleType: '',
    vehicleBrand: '',
    serviceId: '',
    date: '',
    time: '',
    notes: '',
    agreed: false
  }
}
</script>
