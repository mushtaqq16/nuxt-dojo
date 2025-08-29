// composables/useCart.js
import { computed, onMounted, watch } from 'vue'

export const useCart = () => {
  // Keep a single reactive state across app
  const cart = useState('cart', () => []) // [] of { id, title, price, image, quantity }

  const addItem = (item, qty = 1) => {
    const existing = cart.value.find(i => i.id === item.id)
    if (existing) existing.quantity += qty
    else cart.value.push({ ...item, quantity: qty })
  }

  const updateQuantity = (id, qty) => {
    const it = cart.value.find(i => i.id === id)
    if (it) it.quantity = Math.max(1, Number.isFinite(qty) ? Math.floor(qty) : 1)
  }

  const removeItem = (id) => {
    cart.value = cart.value.filter(i => i.id !== id)
  }

  const clearCart = () => { cart.value = [] }

  const subtotal = computed(() =>
    cart.value.reduce((s, i) => s + i.price * i.quantity, 0)
  )

  // Persist to localStorage (client only)
  onMounted(() => {
    try {
      const raw = localStorage.getItem('gb_cart')
      if (raw) cart.value = JSON.parse(raw)
    } catch {}
  })

  watch(
    cart,
    (val) => {
      if (process.client) {
        localStorage.setItem('gb_cart', JSON.stringify(val))
      }
    },
    { deep: true }
  )

  return { cart, addItem, updateQuantity, removeItem, clearCart, subtotal }
}
