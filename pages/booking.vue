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
              <div>
                <input 
                  v-model="booking.name" 
                  type="text" 
                  placeholder="Full name"
                  @blur="validateField('name')"
                  class="w-full px-4 py-3 bg-dark-700 border rounded-sm text-white placeholder-gray-500 focus:outline-none transition"
                  :class="errors.name ? 'border-red-500' : 'border-dark-700 focus:border-accent'"
                />
                <p v-if="errors.name" class="text-red-400 text-sm mt-1">{{ errors.name }}</p>
              </div>
              <div>
                <input 
                  v-model="booking.email" 
                  type="email" 
                  placeholder="Email"
                  @blur="validateField('email')"
                  class="w-full px-4 py-3 bg-dark-700 border rounded-sm text-white placeholder-gray-500 focus:outline-none transition"
                  :class="errors.email ? 'border-red-500' : 'border-dark-700 focus:border-accent'"
                />
                <p v-if="errors.email" class="text-red-400 text-sm mt-1">{{ errors.email }}</p>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <input 
                  v-model="booking.phone" 
                  type="tel" 
                  placeholder="Phone number"
                  @blur="validateField('phone')"
                  class="w-full px-4 py-3 bg-dark-700 border rounded-sm text-white placeholder-gray-500 focus:outline-none transition"
                  :class="errors.phone ? 'border-red-500' : 'border-dark-700 focus:border-accent'"
                />
                <p v-if="errors.phone" class="text-red-400 text-sm mt-1">{{ errors.phone }}</p>
              </div>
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
              <div>
                <select 
                  v-model="booking.vehicleType" 
                  @change="validateField('vehicleType')"
                  class="w-full px-4 py-3 bg-dark-700 border rounded-sm text-white focus:outline-none transition"
                  :class="errors.vehicleType ? 'border-red-500' : 'border-dark-700 focus:border-accent'"
                >
                  <option value="" disabled>-- Select vehicle type --</option>
                  <option value="motorcycle">Motorcycle</option>
                  <option value="car">Car</option>
                  <option value="truck">Truck</option>
                </select>
                <p v-if="errors.vehicleType" class="text-red-400 text-sm mt-1">{{ errors.vehicleType }}</p>
              </div>
              <div>
                <input 
                  v-model="booking.vehicleBrand" 
                  type="text" 
                  placeholder="Brand & model"
                  @blur="validateField('vehicleBrand')"
                  class="w-full px-4 py-3 bg-dark-700 border rounded-sm text-white placeholder-gray-500 focus:outline-none transition"
                  :class="errors.vehicleBrand ? 'border-red-500' : 'border-dark-700 focus:border-accent'"
                />
                <p v-if="errors.vehicleBrand" class="text-red-400 text-sm mt-1">{{ errors.vehicleBrand }}</p>
              </div>
            </div>
          </div>

          <!-- Service Selection -->
          <div>
            <h3 class="text-white font-bold mb-4">Select Service</h3>
            <div class="space-y-3">
              <div 
                v-for="svc in services" 
                :key="svc.id"
                @click="booking.serviceId = svc.id; validateField('serviceId')"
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
            <p v-if="errors.serviceId" class="text-red-400 text-sm mt-2">{{ errors.serviceId }}</p>
          </div>

          <!-- Date & Time -->
          <div>
            <h3 class="text-white font-bold mb-4">Schedule</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input 
                  v-model="booking.date" 
                  type="date" 
                  @change="validateField('date')"
                  class="w-full px-4 py-3 bg-dark-700 border rounded-sm text-white focus:outline-none transition"
                  :class="errors.date ? 'border-red-500' : 'border-dark-700 focus:border-accent'"
                />
                <p v-if="errors.date" class="text-red-400 text-sm mt-1">{{ errors.date }}</p>
              </div>
              <div>
                <select 
                  v-model="booking.time" 
                  @change="validateField('time')"
                  class="w-full px-4 py-3 bg-dark-700 border rounded-sm text-white focus:outline-none transition"
                  :class="errors.time ? 'border-red-500' : 'border-dark-700 focus:border-accent'"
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
                <p v-if="errors.time" class="text-red-400 text-sm mt-1">{{ errors.time }}</p>
              </div>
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
              @change="validateField('agreed')"
              class="w-4 h-4 mt-1 cursor-pointer"
            />
            <label for="terms" class="text-gray-400 text-sm cursor-pointer">
              I agree to the terms and conditions. I understand my booking is subject to confirmation.
            </label>
          </div>
          <p v-if="errors.agreed" class="text-red-400 text-sm">{{ errors.agreed }}</p>

          <!-- Submit -->
          <button 
            type="submit"
            :disabled="isSubmitting"
            class="w-full bg-accent text-dark-900 py-3 rounded-sm hover:bg-orange-500 transition font-semibold uppercase tracking-wide text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ isSubmitting ? 'Processing...' : 'Confirm Booking' }}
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
import { ref, reactive } from 'vue'
import { useToast } from '~/composables/useToast'

const { success, error } = useToast()

const booking = reactive({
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

const errors = reactive({
  name: '',
  email: '',
  phone: '',
  vehicleType: '',
  vehicleBrand: '',
  serviceId: '',
  date: '',
  time: '',
  agreed: ''
})

const isSubmitting = ref(false)

const services = [
  { id: 'maintenance', name: 'Maintenance', desc: 'Oil change, fluid checks, routine service', price: 'Rp 200K - 500K' },
  { id: 'restoration', name: 'Restoration', desc: 'Paintwork, detailing, body repair', price: 'Rp 500K - 5M' },
  { id: 'custom', name: 'Upgrades', desc: 'Performance tuning, custom modifications', price: 'Custom Quote' }
]

const validateField = (field: string) => {
  switch(field) {
    case 'name':
      errors.name = booking.name.trim() === '' ? 'Name is required' : ''
      break
    case 'email':
      if (booking.email.trim() === '') {
        errors.email = 'Email is required'
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email)) {
        errors.email = 'Invalid email format'
      } else {
        errors.email = ''
      }
      break
    case 'phone':
      errors.phone = booking.phone.trim() === '' ? 'Phone is required' : ''
      break
    case 'vehicleType':
      errors.vehicleType = booking.vehicleType === '' ? 'Vehicle type is required' : ''
      break
    case 'vehicleBrand':
      errors.vehicleBrand = booking.vehicleBrand.trim() === '' ? 'Vehicle brand is required' : ''
      break
    case 'serviceId':
      errors.serviceId = booking.serviceId === '' ? 'Please select a service' : ''
      break
    case 'date':
      errors.date = booking.date === '' ? 'Date is required' : ''
      break
    case 'time':
      errors.time = booking.time === '' ? 'Time is required' : ''
      break
    case 'agreed':
      errors.agreed = !booking.agreed ? 'You must agree to the terms' : ''
      break
  }
}

const validateAll = () => {
  validateField('name')
  validateField('email')
  validateField('phone')
  validateField('vehicleType')
  validateField('vehicleBrand')
  validateField('serviceId')
  validateField('date')
  validateField('time')
  validateField('agreed')

  return Object.values(errors).every(e => e === '')
}

const submitBooking = async () => {
  if (!validateAll()) {
    error('Please fix the errors above')
    return
  }

  isSubmitting.value = true
  await new Promise(resolve => setTimeout(resolve, 1000))
  isSubmitting.value = false

  console.log('Booking submitted:', booking)
  success('Booking received! We\'ll confirm within 24 hours.')
  
  Object.assign(booking, {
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
}
</script>
