import { defineStore } from 'pinia'
import { ref } from 'vue'

interface Booking {
  id?: string
  name: string
  phone: string
  email: string
  service: string
  date: string
  time: string
  notes?: string
  status?: 'pending' | 'confirmed' | 'completed'
  createdAt?: Date
}

export const useBookingStore = defineStore('booking', () => {
  const bookings = ref<Booking[]>([])

  const addBooking = (booking: Booking) => {
    bookings.value.push({
      ...booking,
      id: Date.now().toString(),
      status: 'pending',
      createdAt: new Date()
    })
  }

  const getBookings = () => {
    return bookings.value
  }

  const updateBookingStatus = (id: string, status: 'pending' | 'confirmed' | 'completed') => {
    const booking = bookings.value.find(b => b.id === id)
    if (booking) {
      booking.status = status
    }
  }

  return {
    bookings,
    addBooking,
    getBookings,
    updateBookingStatus
  }
})
