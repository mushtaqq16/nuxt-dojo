// composables/useCart.ts
import { computed, onMounted, watch } from 'vue'

export interface CartItem {
  id: number
  title: string
  price: number
  image: string
  quantity: number
}

type AddItemInput = Omit<CartItem, 'quantity'>

export const useCart = () => {
  // Strongly type the state and initial value
  const cart = useState<CartItem[]>('cart', () => [] as CartItem[])

  const addItem = (item: AddItemInput, qty = 1) => {
    const q = Math.max(1, Math.floor(qty))
    const existing = cart.value.find(i => i.id === item.id)
    if (existing) existing.quantity += q
    else cart.value.push({ ...item, quantity: q })
  }

  const updateQuantity = (id: number, qty: number) => {
    const it = cart.value.find(i => i.id === id)
    if (it) it.quantity = Math.max(1, Number.isFinite(qty) ? Math.floor(qty) : 1)
  }

  const removeItem = (id: number) => {
    cart.value = cart.value.filter(i => i.id !== id)
  }

  const clearCart = () => {
    cart.value = []
  }

  const subtotal = computed<number>(() =>
    cart.value.reduce((s, i) => s + i.price * i.quantity, 0)
  )

  const itemCount = computed<number>(() =>
    cart.value.reduce((n, i) => n + i.quantity, 0)
  )

  // Load from localStorage (client only)
  onMounted(() => {
    try {
      if (typeof window === 'undefined') return
      const raw = localStorage.getItem('gb_cart')
      if (raw) {
        const parsed = JSON.parse(raw) as unknown
        if (Array.isArray(parsed)) {
          cart.value = parsed
            .map((x) => {
              const it = x as Partial<CartItem>
              if (
                typeof it?.id === 'number' &&
                typeof it?.title === 'string' &&
                typeof it?.price === 'number' &&
                typeof it?.image === 'string' &&
                typeof it?.quantity === 'number'
              ) {
                return {
                  id: it.id,
                  title: it.title,
                  price: it.price,
                  image: it.image,
                  quantity: Math.max(1, Math.floor(it.quantity))
                } as CartItem
              }
              return null
            })
            .filter((x): x is CartItem => x !== null)
        }
      }
    } catch {
      // ignore corrupted storage
    }
  })

  // Persist to localStorage (client only)
  watch(
    cart,
    (val) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('gb_cart', JSON.stringify(val))
      }
    },
    { deep: true }
  )

  return { cart, addItem, updateQuantity, removeItem, clearCart, subtotal, itemCount }
}
