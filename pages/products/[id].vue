<template>
  <div class="container mx-auto py-10 px-4">
    <div class="bg-white rounded-2xl shadow-lg overflow-hidden max-w-3xl mx-auto">
      <!-- Product Image -->
      <img
        :src="imageSrc"
        :alt="titleText"
        class="w-full h-80 object-contain bg-gray-50 p-6"
      />

      <!-- Product Info -->
      <div class="p-6">
        <h1 class="text-2xl font-bold mb-2">{{ titleText }}</h1>
        <p class="text-gray-500 mb-4">{{ product?.description }}</p>

        <div class="flex items-center justify-between">
          <span class="text-2xl font-bold text-blue-600">
            {{ formattedPrice }}
          </span>
          <span class="text-sm text-gray-400">ID: {{ product?.id ?? '—' }}</span>
        </div>

        <!-- Actions -->
        <div class="mt-6 flex flex-wrap gap-3">
          <button
            class="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            @click="addToCart"
          >
            Add to Cart
          </button>
          <button
            class="px-5 py-2 border border-gray-300 text-gray-800 rounded-lg hover:bg-gray-50"
            @click="buyNow"
          >
            Buy Now
          </button>
          <nuxt-link
            to="/products"
            class="px-5 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200"
          >
            ← Back to Products
          </nuxt-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Product {
  id: number
  title: string
  price: number
  description: string
  image: string
}

const route = useRoute()
const router = useRouter()

// Handle string | string[] safely for TypeScript
const idParam = route.params.id
const id = Array.isArray(idParam) ? idParam[0] : idParam

const { data: product } = await useFetch<Product>(`https://fakestoreapi.com/products/${id}`)

// Nuxt auto-imports composables in /composables, so no manual import needed:
// const { useCart } = await import('~/composables/useCart')  // not needed if you have composables/useCart.ts
const { addItem } = useCart()

// Computed helpers to avoid template type errors
const formattedPrice = computed(() =>
  product.value ? `$${product.value.price.toFixed(2)}` : ''
)
const imageSrc = computed(() => product.value?.image ?? '/images/placeholder.png')
const titleText = computed(() => product.value?.title ?? 'Product')

const addToCart = () => {
  const p = product.value
  if (!p) return
  addItem({ id: p.id, title: p.title, price: p.price, image: p.image }, 1)
}

const buyNow = () => {
  addToCart()
  router.push('/cart')
}

definePageMeta({ layout: 'products' })
</script>
