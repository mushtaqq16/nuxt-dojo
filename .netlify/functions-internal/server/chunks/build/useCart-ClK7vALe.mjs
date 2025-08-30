import { computed, watch, toRef, isRef } from 'vue';
import { u as useNuxtApp } from './server.mjs';

const useStateKeyPrefix = "$s";
function useState(...args) {
  const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
  if (typeof args[0] !== "string") {
    args.unshift(autoKey);
  }
  const [_key, init] = args;
  if (!_key || typeof _key !== "string") {
    throw new TypeError("[nuxt] [useState] key must be a string: " + _key);
  }
  if (init !== void 0 && typeof init !== "function") {
    throw new Error("[nuxt] [useState] init must be a function: " + init);
  }
  const key = useStateKeyPrefix + _key;
  const nuxtApp = useNuxtApp();
  const state = toRef(nuxtApp.payload.state, key);
  if (state.value === void 0 && init) {
    const initialValue = init();
    if (isRef(initialValue)) {
      nuxtApp.payload.state[key] = initialValue;
      return initialValue;
    }
    state.value = initialValue;
  }
  return state;
}
const useCart = () => {
  const cart = useState("cart", () => []);
  const addItem = (item, qty = 1) => {
    const q = Math.max(1, Math.floor(qty));
    const existing = cart.value.find((i) => i.id === item.id);
    if (existing) existing.quantity += q;
    else cart.value.push({ ...item, quantity: q });
  };
  const updateQuantity = (id, qty) => {
    const it = cart.value.find((i) => i.id === id);
    if (it) it.quantity = Math.max(1, Number.isFinite(qty) ? Math.floor(qty) : 1);
  };
  const removeItem = (id) => {
    cart.value = cart.value.filter((i) => i.id !== id);
  };
  const clearCart = () => {
    cart.value = [];
  };
  const subtotal = computed(
    () => cart.value.reduce((s, i) => s + i.price * i.quantity, 0)
  );
  const itemCount = computed(
    () => cart.value.reduce((n, i) => n + i.quantity, 0)
  );
  watch(
    cart,
    (val) => {
    },
    { deep: true }
  );
  return { cart, addItem, updateQuantity, removeItem, clearCart, subtotal, itemCount };
};

export { useCart as u };
//# sourceMappingURL=useCart-ClK7vALe.mjs.map
