<template>
  <div class="container mx-auto py-10 px-4">
    <div class="bg-white rounded-2xl shadow-lg overflow-hidden max-w-3xl mx-auto">
      <!-- Product Image -->
      <img
        :src="product?.image"
        :alt="product?.title || 'Product image'"
        class="w-full h-80 object-contain bg-gray-50 p-6"
      />

      <!-- Product Info -->
      <div class="p-6">
        <h1 class="text-2xl font-bold mb-2">{{ product?.title }}</h1>
        <p class="text-gray-500 mb-4">{{ product?.description }}</p>

        <div class="flex items-center justify-between">
          <span class="text-2xl font-bold text-blue-600">
            ${{ product ? product.price.toFixed(2) : '' }}
          </span>
          <span class="text-sm text-gray-400">ID: {{ product?.id }}</span>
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
import { useCart } from '~/composables/useCart'

interface Product {
  id: number
  title: string
  price: number
  description: string
  image: string
}

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const { data: product } = await useFetch<Product>(`https://fakestoreapi.com/products/${id}`)
const { addItem } = useCart()

const addToCart = () => {
  if (!product.value) return
  const p = product.value
  addItem({ id: p.id, title: p.title, price: p.price, image: p.image }, 1)
}

const buyNow = () => {
  addToCart()
  router.push('/cart')
}

definePageMeta({ layout: 'products' })
</script>
