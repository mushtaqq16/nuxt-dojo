<!-- components/ProductCard.vue -->
<template>
  <div
    class="relative rounded-2xl shadow-lg overflow-hidden bg-white border border-gray-100 hover:shadow-2xl transition-all duration-300"
  >
    <!-- Product Image -->
    <div class="relative">
      <img
        :src="product.image"
        :alt="product.title"
        class="w-full h-56 object-cover"
        loading="lazy"
      />

      <!-- ✅ Green Tick Overlay when in cart -->
      <div
        v-if="inCart"
        class="absolute top-3 right-3 bg-green-500 text-white rounded-full p-2 shadow-md"
        aria-label="In cart"
        title="In cart"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>
      </div>
    </div>

    <!-- Content -->
    <div class="p-4">
      <h3 class="font-semibold text-lg line-clamp-2">{{ product.title }}</h3>
      <p class="text-gray-500 mt-1">
        {{ currency }}{{ formatPrice(product.price) }}
      </p>

      <!-- Actions -->
      <div class="mt-4 flex items-center gap-2">
        <button
          v-if="!inCart"
          @click="add()"
          class="flex-1 px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 active:scale-[0.99] transition"
        >
          Add to cart
        </button>

        <button
          v-else
          @click="remove()"
          class="flex-1 px-4 py-2 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 active:scale-[0.99] transition"
        >
          Added ✓
        </button>

        <!-- Optional: Quick view / wishlist icons (placeholders) -->
        <button
          class="p-2 rounded-lg border hover:bg-gray-50 transition"
          aria-label="Quick View"
          title="Quick View"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M4 6h8m-8 6h8m-8 6h8" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

type Product = {
  id: string | number
  title: string
  image: string
  price: number
}

const props = defineProps<{
  product: Product
  /** If you want to control initial state from parent */
  initialInCart?: boolean
  /** Currency symbol to show (default: ₨ or $ depending on your preference) */
  currency?: string
}>()

const emit = defineEmits<{
  /** Fired when user adds the item */
  (e: 'add', payload: { id: Product['id'], product: Product }): void
  /** Fired when user removes the item */
  (e: 'remove', payload: { id: Product['id'], product: Product }): void
}>()

// Local state (works standalone). For global cart, see notes below.
const inCart = ref(!!props.initialInCart)

watch(() => props.initialInCart, (val) => {
  if (typeof val === 'boolean') inCart.value = val
})

const currency = computed(() => props.currency ?? '₨')

function formatPrice(n: number) {
  try {
    return new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(n)
  } catch {
    return String(n)
  }
}

function add() {
  inCart.value = true
  emit('add', { id: props.product.id, product: props.product })
}

function remove() {
  inCart.value = false
  emit('remove', { id: props.product.id, product: props.product })
}
</script>

<style scoped>
/* optional: multi-line clamp if not using @tailwind line-clamp plugin */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  overflow: hidden;
  -webkit-box-orient: vertical;
}
</style>
