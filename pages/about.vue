<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
    <!-- Hero with background image -->
    <section
      class="relative text-white"
      style="background-image: url('/images/bg.jpg');"
    >
      <div class="absolute inset-0 bg-black/50"></div>
      <div class="relative container mx-auto px-6 py-16 md:py-24 text-center">
        <!-- Brand mark -->
        <div class="mx-auto w-28 h-28 md:w-32 md:h-32 rounded-full bg-white/90 ring-1 ring-white/30 shadow-xl p-1 animate-float-slow">
          <img
            src="../public/images/brand.jpg"
            alt="GLOBAL BAZAR"
            class="w-full h-full rounded-full object-cover"
          />
        </div>

        <h1 class="mt-6 text-4xl md:text-5xl font-semibold tracking-tight animate-fade-up">
          GLOBAL BAZAR
        </h1>
        <p class="mt-3 text-lg md:text-xl text-gray-100 animate-fade-up [animation-delay:120ms]">
          Quality Products • Fair Prices • Fast Delivery
        </p>
      </div>
    </section>

    <!-- Content -->
    <section class="container mx-auto px-6 py-12 md:py-16">
      <!-- About -->
      <div class="max-w-5xl mx-auto grid gap-10 lg:grid-cols-2">
        <article class="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 lg:p-10 animate-fade-up">
          <h2 class="text-2xl md:text-3xl font-semibold text-gray-900">About Our Store</h2>
          <p class="mt-4 text-gray-600 leading-relaxed">
            At <span class="font-medium text-gray-900">GLOBAL BAZAR</span>, we curate everyday essentials and trending items
            with a focus on value and reliability. From durable outerwear to crisp displays and elegant accessories,
            our goal is to make quality accessible—and checkout effortless.
          </p>
          <p class="mt-4 text-gray-600 leading-relaxed">
            We keep our collections updated, our prices fair, and our service responsive, so you can shop with confidence.
            Enjoy secure payments, fast shipping, and friendly support whenever you need it.
          </p>

          <!-- Value chips -->
          <div class="mt-6 flex flex-wrap gap-2">
            <span class="chip">Jackets</span>
            <span class="chip">LCD Screens</span>
            <span class="chip">Women’s T-Shirts</span>
            <span class="chip">Women’s Jewelry</span>
            <span class="chip">Secure Payments</span>
            <span class="chip">Fast Delivery</span>
          </div>

          <!-- Stats -->
          <div class="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div class="stat">
              <span class="stat-number">1K+</span>
              <span class="stat-label">Items Shipped</span>
            </div>
            <div class="stat">
              <span class="stat-number">99%</span>
              <span class="stat-label">Happy Customers</span>
            </div>
            <div class="stat">
              <span class="stat-number">24/7</span>
              <span class="stat-label">Support</span>
            </div>
            <div class="stat">
              <span class="stat-number">100%</span>
              <span class="stat-label">Secure</span>
            </div>
          </div>
        </article>

        <!-- Contact / Socials -->
        <aside class="space-y-6">
          <!-- Direct Contact -->
          <div class="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 animate-fade-up [animation-delay:120ms]">
            <h3 class="text-xl font-semibold text-gray-900">Contact</h3>
            <p class="mt-1 text-sm text-gray-500">Reach us directly.</p>

            <ul class="mt-5 space-y-3">
              <li>
                <a
                  href="mailto:mushhtaq16@gmail.com"
                  class="link-card"
                  aria-label="Email GLOBAL BAZAR"
                >
                  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <div>
                    <p class="link-title">Email</p>
                    <p class="link-sub">mushhtaq16@gmail.com</p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href="https://www.linkedin.com/in/mushtaq-ahmad-7511421b8"
                  target="_blank"
                  rel="noopener"
                  class="link-card"
                  aria-label="LinkedIn"
                >
                  <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path
                      d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zm7 0h3.8v2.1h.1c.5-1 1.8-2.1 3.8-2.1 4 0 4.7 2.6 4.7 6v7.5h-4V15c0-2.1 0-4.8-3-4.8s-3.4 2.3-3.4 4.6V24h-4V8.5z"/>
                  </svg>
                  <div>
                    <p class="link-title">LinkedIn</p>
                    <p class="link-sub">/in/mushtaq-ahmad-7511421b8</p>
                  </div>
                </a>
              </li>
            </ul>
          </div>

          <!-- Store Social (random other store links) -->
          <div class="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 animate-fade-up [animation-delay:220ms]">
            <h3 class="text-xl font-semibold text-gray-900">Shop Social</h3>
            <p class="mt-1 text-sm text-gray-500">Discover what other stores are doing.</p>

            <ul class="mt-5 space-y-3">
              <li>
                <a
                  href="https://facebook.com/marketplacehub"
                  target="_blank"
                  rel="noopener"
                  class="link-card"
                  aria-label="Random store on Facebook"
                >
                  <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M22 12.06C22 6.53 17.52 2.06 12 2.06S2 6.53 2 12.06c0 4.99 3.66 9.13 8.44 9.94v-7.03H7.9v-2.91h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.91h-2.34v7.03C18.34 21.19 22 17.05 22 12.06z"/>
                  </svg>
                  <div>
                    <p class="link-title">Facebook</p>
                    <p class="link-sub">facebook.com/marketplacehub</p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href="https://instagram.com/randomstore.shop"
                  target="_blank"
                  rel="noopener"
                  class="link-card"
                  aria-label="Random store on Instagram"
                >
                  <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3h10zm-5 3.5A5.5 5.5 0 1012 20a5.5 5.5 0 000-11.5zm0 2A3.5 3.5 0 1112 17a3.5 3.5 0 010-7zm5.25-2.25a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z"/>
                  </svg>
                  <div>
                    <p class="link-title">Instagram</p>
                    <p class="link-sub">@randomstore.shop</p>
                  </div>
                </a>
              </li>
            </ul>

            <div class="mt-6">
              <a
                href="mailto:mushhtaq16@gmail.com"
                class="inline-flex items-center justify-center rounded-xl bg-gray-900 px-5 py-3 text-white font-semibold hover:bg-black hover:shadow-md transition"
              >
                Contact via Email
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup>
// SEO
useHead({
  title: 'About – GLOBAL BAZAR',
  meta: [
    { name: 'description', content: 'GLOBAL BAZAR — quality products at fair prices with secure payment and fast delivery.' }
  ]
})
</script>

<style scoped>
/* Subtle chips */
.chip {
  @apply px-3 py-1.5 rounded-full text-sm font-medium bg-gray-100 text-gray-800 border border-gray-200;
}

/* Stats */
.stat {
  @apply rounded-xl border border-gray-200 bg-white text-center p-4;
}
.stat-number {
  @apply text-2xl font-semibold text-gray-900;
}
.stat-label {
  @apply text-xs text-gray-500;
}

/* Link cards */
.link-card {
  @apply flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 hover:bg-gray-50 hover:shadow-md transition;
}
.link-title {
  @apply text-sm font-medium text-gray-900;
}
.link-sub {
  @apply text-xs text-gray-500;
}
.icon { width: 2.25rem; height: 2.25rem; }

/* Animations */
@keyframes fade-up {
  from { opacity: 0; transform: translateY(12px) }
  to   { opacity: 1; transform: translateY(0) }
}
@keyframes float-slow {
  0%,100% { transform: translateY(0) }
  50%     { transform: translateY(-6px) }
}
.animate-fade-up { animation: fade-up .7s ease forwards }
.animate-float-slow { animation: float-slow 4s ease-in-out infinite }
</style>
