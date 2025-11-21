<template>
  <Teleport to="body">
    <div class="fixed top-0 right-0 z-50 p-4 space-y-3 max-w-sm">
      <TransitionGroup name="toast" tag="div" class="space-y-3">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          :class="[
            'px-6 py-4 rounded-lg text-white font-medium shadow-lg backdrop-blur-sm border animate-in fade-in slide-in-from-right-2 duration-300',
            {
              'bg-green-500/90 border-green-600': toast.type === 'success',
              'bg-red-500/90 border-red-600': toast.type === 'error',
              'bg-blue-500/90 border-blue-600': toast.type === 'info',
              'bg-orange-500/90 border-orange-600': toast.type === 'warning'
            }
          ]"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="flex items-start gap-3">
              <span class="text-xl">
                {{ toast.type === 'success' ? '✓' : toast.type === 'error' ? '✕' : toast.type === 'warning' ? '⚠' : 'ℹ' }}
              </span>
              <p>{{ toast.message }}</p>
            </div>
            <button
              @click="removeToast(toast.id)"
              class="text-lg font-bold hover:opacity-75 transition-opacity flex-shrink-0"
            >
              ✕
            </button>
          </div>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { useToast } from '~/composables/useToast'

const { toasts, removeToast } = useToast()
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100px);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100px);
}

.toast-move {
  transition: all 0.3s ease;
}
</style>
