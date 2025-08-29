<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
    <!-- Hero -->
    <section class="container mx-auto px-4 lg:px-8 pt-12 pb-16">
      <div class="grid items-center gap-10 md:grid-cols-2">
        <!-- Copy -->
        <div v-intersect class="reveal">
          <p class="text-sm font-medium tracking-wide text-blue-700">Welcome to</p>
          <h1 class="mt-2 text-4xl md:text-5xl font-semibold tracking-tight text-gray-900">
            <span class="bg-gradient-to-r from-gray-900 via-blue-700 to-purple-700 bg-clip-text text-transparent animate-gradient-x">
              GLOBAL BAZAR
            </span>
          </h1>
          <p class="mt-4 text-gray-600 leading-relaxed">
            Your one-stop shop for <span class="font-medium text-gray-900">Jackets</span>,
            <span class="font-medium text-gray-900">LCD Screens</span>,
            <span class="font-medium text-gray-900">Women’s T-Shirts</span>, and
            <span class="font-medium text-gray-900">Women’s Jewelry</span>.
            Fast delivery, secure checkout, and easy returns.
          </p>

          <div class="mt-6 flex flex-wrap gap-3">
            <nuxt-link
              to="/products"
              class="relative rounded-md bg-blue-600 px-5 py-3 text-white font-semibold hover:bg-blue-500 hover:shadow-md transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white"
            >
              <span class="relative z-10">Shop Now</span>
              <span
                aria-hidden="true"
                class="pointer-events-none absolute inset-0 rounded-md ring-1 ring-white/20 [mask-image:radial-gradient(120px_40px_at_var(--x,50%)_-20%,#0000,black)]"
              />
            </nuxt-link>

            <nuxt-link
              to="/about"
              class="rounded-md border border-gray-300 bg-white px-5 py-3 text-gray-800 font-semibold hover:bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              Learn More
            </nuxt-link>
          </div>

          <!-- Trust strip -->
          <ul class="mt-6 grid gap-2 text-sm text-gray-600 sm:grid-cols-3">
            <li class="rounded-md border border-gray-200 bg-white px-3 py-2 text-center hover:shadow-sm transition">Fast Delivery</li>
            <li class="rounded-md border border-gray-200 bg-white px-3 py-2 text-center hover:shadow-sm transition">Secure Checkout</li>
            <li class="rounded-md border border-gray-200 bg-white px-3 py-2 text-center hover:shadow-sm transition">Easy Returns</li>
          </ul>

          <!-- Scroll cue -->
          <button
            @click="scrollToFeatured"
            class="mt-8 inline-flex items-center gap-2 text-sm text-blue-700 hover:underline focus:outline-none"
          >
            Explore featured items
            <span class="inline-block animate-bounce">↓</span>
          </button>
        </div>

        <!-- Visual mosaic -->
        <div class="grid grid-cols-2 gap-4">
          <div v-intersect class="reveal aspect-[4/5] overflow-hidden rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <img
              src="/images/jacket.jpg"
              alt="Classic jacket"
              class="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              sizes="(min-width:1024px) 40vw, 80vw"
            />
          </div>
          <div class="flex flex-col gap-4">
            <div v-intersect class="reveal aspect-[4/3] overflow-hidden rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <img
                src="/images/lcd.jpg"
                alt="High-definition LCD screen"
                class="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                sizes="(min-width:1024px) 40vw, 80vw"
              />
            </div>
            <div v-intersect class="reveal aspect-[4/3] overflow-hidden rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <img
                src="/images/wtshirt.jpg"
                alt="Women’s t-shirt"
                class="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                sizes="(min-width:1024px) 40vw, 80vw"
              />
            </div>
            <div v-intersect class="reveal aspect-[4/3] overflow-hidden rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <img
                src="/images/jewl.jpg"
                alt="Women’s jewelry set"
                class="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                sizes="(min-width:1024px) 40vw, 80vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section ref="featuredRef" class="container mx-auto px-4 lg:px-8 pb-16">
      <div class="mb-6 flex items-end justify-between gap-4">
        <h2 class="text-2xl font-semibold text-gray-900">Featured Products</h2>
        <nuxt-link to="/products" class="text-blue-700 font-medium hover:underline">
          View all
        </nuxt-link>
      </div>

      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <article v-intersect class="reveal group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md will-change-transform">
          <div class="relative aspect-[4/3] overflow-hidden">
            <img src="/images/jacket.jpg" alt="Classic Jacket" class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" decoding="async" />
            <span class="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
          </div>
          <div class="p-4">
            <h3 class="text-base font-medium text-gray-900">Classic Jacket</h3>
            <p class="mt-1 text-sm text-gray-500">Durable, all-season outerwear.</p>
            <div class="mt-4 flex items-center justify-between">
              <nuxt-link to="/products?category=jackets" class="text-sm font-semibold text-blue-700 hover:underline">View details</nuxt-link>
              <span class="text-xs text-gray-400 group-hover:translate-x-0.5 transition">→</span>
            </div>
          </div>
        </article>

        <article v-intersect class="reveal group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md will-change-transform">
          <div class="relative aspect-[4/3] overflow-hidden">
            <img src="/images/lcd.jpg" alt="4K LCD Screen" class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" decoding="async" />
            <span class="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
          </div>
          <div class="p-4">
            <h3 class="text-base font-medium text-gray-900">4K LCD Screen</h3>
            <p class="mt-1 text-sm text-gray-500">Crisp visuals for work and play.</p>
            <div class="mt-4 flex items-center justify-between">
              <nuxt-link to="/products?category=lcd" class="text-sm font-semibold text-blue-700 hover:underline">View details</nuxt-link>
              <span class="text-xs text-gray-400 group-hover:translate-x-0.5 transition">→</span>
            </div>
          </div>
        </article>

        <article v-intersect class="reveal group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md will-change-transform">
          <div class="relative aspect-[4/3] overflow-hidden">
            <img src="/images/wtshirt.jpg" alt="Women’s T-Shirt" class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" decoding="async" />
            <span class="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
          </div>
          <div class="p-4">
            <h3 class="text-base font-medium text-gray-900">Women’s T-Shirt</h3>
            <p class="mt-1 text-sm text-gray-500">Soft fabric and modern fit.</p>
            <div class="mt-4 flex items-center justify-between">
              <nuxt-link to="/products?category=women-tshirt" class="text-sm font-semibold text-blue-700 hover:underline">View details</nuxt-link>
              <span class="text-xs text-gray-400 group-hover:translate-x-0.5 transition">→</span>
            </div>
          </div>
        </article>

        <article v-intersect class="reveal group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md will-change-transform">
          <div class="relative aspect-[4/3] overflow-hidden">
            <img src="/images/jewl.jpg" alt="Women’s Jewelry" class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" decoding="async" />
            <span class="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
          </div>
          <div class="p-4">
            <h3 class="text-base font-medium text-gray-900">Women’s Jewelry</h3>
            <p class="mt-1 text-sm text-gray-500">Elegant pieces for any occasion.</p>
            <div class="mt-4 flex items-center justify-between">
              <nuxt-link to="/products?category=jewelry" class="text-sm font-semibold text-blue-700 hover:underline">View details</nuxt-link>
              <span class="text-xs text-gray-400 group-hover:translate-x-0.5 transition">→</span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Categories -->
    <section class="bg-white border-y border-gray-200">
      <div class="container mx-auto px-4 lg:px-8 py-10">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Shop by Category</h3>
        <div class="flex gap-2 overflow-x-auto snap-x snap-mandatory pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <nuxt-link to="/products?category=jackets" class="chip snap-start">Jackets</nuxt-link>
          <nuxt-link to="/products?category=lcd" class="chip snap-start">LCD Screens</nuxt-link>
          <nuxt-link to="/products?category=women-tshirt" class="chip snap-start">Women’s T-Shirts</nuxt-link>
          <nuxt-link to="/products?category=jewelry" class="chip snap-start">Women’s Jewelry</nuxt-link>
        </div>
      </div>
    </section>

    <!-- Value props -->
    <section class="container mx-auto px-4 lg:px-8 py-12">
      <div class="grid gap-4 sm:grid-cols-3">
        <div v-intersect class="reveal card">
          <p class="font-medium text-gray-900">Quality Products</p>
          <p class="text-sm text-gray-500">Curated selection from trusted suppliers.</p>
        </div>
        <div v-intersect class="reveal card [animation-delay:80ms]">
          <p class="font-medium text-gray-900">Great Support</p>
          <p class="text-sm text-gray-500">We’re here to help anytime.</p>
        </div>
        <div v-intersect class="reveal card [animation-delay:160ms]">
          <p class="font-medium text-gray-900">Best Value</p>
          <p class="text-sm text-gray-500">Competitive pricing and offers.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const featuredRef = ref(null)

// Smooth scroll to Featured
const scrollToFeatured = () => {
  featuredRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/**
 * Local directive usable as v-intersect in <script setup>.
 * Any element with base 'reveal' class will animate when entering viewport.
 */
const vIntersect = {
  mounted(el) {
    el.classList.add('reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('show')
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.15 }
    )
    io.observe(el)
  }
}

// Meta
useHead({
  title: 'GLOBAL BAZAR – Jackets, LCDs, Women’s T-Shirts & Jewelry',
  meta: [
    { name: 'description', content: 'Shop jackets, LCD screens, women’s t-shirts and jewelry at GLOBAL BAZAR. Fast delivery, secure checkout, easy returns.' },
    { property: 'og:title', content: 'GLOBAL BAZAR – Shop Smart' },
    { property: 'og:description', content: 'Quality products. Unbeatable value.' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ]
})
</script>

<style scoped>
/* Gradient text animation for title */
@keyframes gradient-x {
  0% { background-position: 0% 50% }
  50% { background-position: 100% 50% }
  100% { background-position: 0% 50% }
}
.animate-gradient-x {
  background-size: 200% 200%;
  animation: gradient-x 6s ease infinite;
}

/* Reveal on scroll */
.reveal { opacity: 0; transform: translateY(14px); }
.reveal.show { animation: fade-up .6s ease forwards; }
@keyframes fade-up { to { opacity: 1; transform: translateY(0) } }

/* Cards */
.card { @apply rounded-lg border border-gray-200 bg-white p-4 text-center; }

/* Category chips */
.chip {
  @apply rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-50 transition whitespace-nowrap;
}

/* Optional: reduce motion */
@media (prefers-reduced-motion: reduce) {
  .animate-gradient-x, .reveal.show { animation: none !important }
}
</style>
