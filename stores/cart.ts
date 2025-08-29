import { defineStore } from 'pinia'
type CartItem = { id: string|number; title: string; image: string; price: number; qty: number }

export const useCartStore = defineStore('cart', {
  state: () => ({ items: [] as CartItem[] }),
  getters: {
    isInCart: (state) => (id: CartItem['id']) => state.items.some(i => i.id === id),
  },
  actions: {
    add(item: Omit<CartItem, 'qty'>) {
      const found = this.items.find(i => i.id === item.id)
      if (found) found.qty += 1
      else this.items.push({ ...item, qty: 1 })
    },
    remove(id: CartItem['id']) {
      this.items = this.items.filter(i => i.id !== id)
    },
  },
})
