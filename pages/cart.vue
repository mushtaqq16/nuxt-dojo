<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-2xl font-semibold text-gray-900 mb-6">Your Cart</h1>

    <div v-if="!cart.length" class="rounded-xl border border-gray-200 bg-white p-8 text-center">
      <p class="text-gray-600">Your cart is empty.</p>
      <nuxt-link to="/products" class="mt-4 inline-block rounded-md bg-blue-600 px-4 py-2 text-white font-semibold hover:bg-blue-500">
        Continue Shopping
      </nuxt-link>
    </div>

    <div v-else class="grid gap-6 lg:grid-cols-3">
      <!-- Items -->
      <div class="lg:col-span-2 space-y-4">
        <article
          v-for="item in cart"
          :key="item.id"
          class="flex gap-4 rounded-xl border border-gray-200 bg-white p-4"
        >
          <img :src="item.image" :alt="item.title" class="h-24 w-24 rounded-md object-contain bg-gray-50 p-2 border" />
          <div class="flex-1">
            <h3 class="font-medium text-gray-900">{{ item.title }}</h3>
            <p class="text-sm text-gray-500 mt-1">${{ item.price.toFixed(2) }}</p>

            <div class="mt-3 flex items-center gap-3">
              <label class="text-sm text-gray-600">Qty</label>
              <input
                type="number"
                min="1"
                class="w-20 rounded-md border border-gray-300 px-2 py-1"
                :value="item.quantity"
                @input="updateQuantity(item.id, Number(($event.target as HTMLInputElement).value))"
              />
              <button
                class="ml-auto rounded-md border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50"
                @click="removeItem(item.id)"
              >
                Remove
              </button>
            </div>
          </div>
        </article>
      </div>

      <!-- Summary -->
      <aside class="rounded-xl border border-gray-200 bg-white p-5 h-fit">
        <h2 class="text-lg font-semibold text-gray-900">Summary</h2>
        <dl class="mt-4 space-y-2 text-sm">
          <div class="flex justify-between">
            <dt class="text-gray-600">Subtotal</dt>
            <dd class="font-medium text-gray-900">${{ subtotal.toFixed(2) }}</dd>
          </div>
          <div class="flex justify-between">
            <dt class="text-gray-600">Shipping</dt>
            <dd class="text-gray-600">Free</dd>
          </div>
          <div class="flex justify-between border-t pt-2">
            <dt class="text-gray-900 font-semibold">Total</dt>
            <dd class="text-gray-900 font-semibold">${{ subtotal.toFixed(2) }}</dd>
          </div>
        </dl>

        <button
          class="mt-5 w-full rounded-md bg-blue-600 px-4 py-2.5 text-white font-semibold hover:bg-blue-500"
          :disabled="loading"
          @click="checkout"
        >
          <span v-if="!loading">Pay by Card</span>
          <span v-else>Processing…</span>
        </button>

        <button
          class="mt-3 w-full rounded-md border border-gray-300 px-4 py-2.5 text-gray-800 hover:bg-gray-50"
          @click="clearCart"
        >
          Clear Cart
        </button>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { loadStripe } from '@stripe/stripe-js'

const { cart, updateQuantity, removeItem, clearCart, subtotal } = useCart()
const runtimeConfig = useRuntimeConfig()
const loading = ref(false)

// Change currency if needed
const currency = 'usd'

const checkout = async () => {
  if (!cart.value.length || loading.value) return
  loading.value = true
  try {
    const { data, error } = await useFetch('/api/create-checkout-session', {
      method: 'POST',
      body: {
        items: cart.value.map(i => ({
          id: i.id, title: i.title, price: i.price, image: i.image, quantity: i.quantity
        })),
        currency
      }
    })
    if (error.value) throw error.value

    const stripe = await loadStripe(runtimeConfig.public.stripePublicKey as string)
    if (!stripe) throw new Error('Stripe failed to load')
    await stripe.redirectToCheckout({ sessionId: data.value?.id as string })
  } catch (e) {
    console.error(e)
    alert('Checkout failed. Please try again.')
  } finally {
    loading.value = false
  }
}
</script>
