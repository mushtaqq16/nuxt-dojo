<template>
  <div class="container mx-auto py-10 px-4">
    <h1 class="text-3xl font-bold text-center mb-8">Our Products</h1>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div
        v-for="p in products"
        :key="p.id"
        class="relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1"
      >
        <!-- Product Image (relative for overlay) -->
        <div class="relative">
          <nuxt-link :to="`/products/${p.id}`">
            <img
              :src="p.image"
              :alt="p.title"
              class="w-full h-48 object-contain p-4 bg-gray-50"
              loading="lazy"
            />
          </nuxt-link>

          <!-- ✅ Green Tick Overlay when in cart -->
          <div
            v-if="isInCart(p.id)"
            class="absolute top-3 right-3 bg-green-500 text-white rounded-full p-2 shadow-md"
            aria-label="In cart"
            title="In cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
          </div>
        </div>

        <!-- Product Info -->
        <div class="p-4">
          <h2 class="text-lg font-semibold truncate">{{ p.title }}</h2>
          <p class="text-gray-500 text-sm mt-1 line-clamp-2">{{ p.description }}</p>

          <div class="flex items-center justify-between mt-4">
            <span class="text-xl font-bold text-blue-600">
              ${{ Number(p.price).toFixed(2) }}
            </span>

            <div class="flex items-center gap-2">
              <!-- Add / Added -->
              <button
                v-if="!isInCart(p.id)"
                class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-300 text-gray-800 active:bg-green-600 transition-colors duration-200"
                @click="addToCart(p)"
                aria-label="Add to cart"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M3 3h2l.4 2M7 13h8l3-7H6.4M7 13L6 6M7 13l-2 5m12-5l1 5M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"/>
                </svg>
                Add
              </button>

              <div v-else class="flex items-center gap-2">
                <span class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-600 text-white text-sm font-semibold">
                  Added ✓
                </span>
                <button
                  class="px-3 py-1.5 rounded-lg border border-red-300 text-red-700 hover:bg-red-50 text-sm font-semibold"
                  @click="removeFromCart(p.id)"
                  aria-label="Remove from cart"
                >
                  Remove
                </button>
              </div>

              <!-- View -->
              <nuxt-link
                :to="`/products/${p.id}`"
                class="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
              >
                View
              </nuxt-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCart } from '~/composables/useCart'

definePageMeta({ layout: 'products' })

const { data: products } = await useFetch('https://fakestoreapi.com/products')

/**
 * Assumes your useCart composable exposes:
 *  - items: array of cart items { id, title, price, image, qty }
 *  - addItem(payload, qty)
 *  - removeItem(id)
 */
const { items, addItem, removeItem } = useCart()

// Build a Set for O(1) membership checks
const cartIdSet = computed(() => new Set((items?.value || []).map(i => i.id)))

const isInCart = (id) => cartIdSet.value.has(id)

const addToCart = (p) => {
  if (!p) return
  if (!isInCart(p.id)) {
    addItem({ id: p.id, title: p.title, price: p.price, image: p.image }, 1)
  }
}

const removeFromCart = (id) => {
  if (!id) return
  if (isInCart(id)) {
    removeItem(id)
  }
}
</script>

<style scoped>
/* Tailwind covers most styling */
</style>
