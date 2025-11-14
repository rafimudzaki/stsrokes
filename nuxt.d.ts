declare module '#app' {
  export const definePageMeta: typeof import('nuxt').definePageMeta
  export const navigateTo: typeof import('nuxt').navigateTo
  export const useRouter: typeof import('vue-router').useRouter
  export const useRoute: typeof import('vue-router').useRoute
}
