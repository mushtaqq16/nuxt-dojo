<template>
  <header class="bg-white/90 backdrop-blur border-b border-gray-200 text-gray-900 sticky top-0 z-50">
    <nav class="container mx-auto px-4 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-20">
        
        <!-- Logo Section (Video) -->
        <div class="flex-shrink-0">
          <nuxt-link 
            to="/" 
            aria-label="GLOBAL BAZAR home"
            class="group inline-flex items-center gap-3"
          >
            <div class="w-10 h-10 md:w-12 md:h-12 rounded-lg overflow-hidden shadow-sm ring-1 ring-gray-200 transition-transform duration-300 group-hover:scale-105">
              <video 
                src="../public/videos/gb.mp4" 
                autoplay 
                loop 
                muted 
                playsinline 
                class="w-full h-full object-cover"
              ></video>
            </div>
            <span class="text-lg md:text-2xl lg:text-3xl font-semibold tracking-tight text-gray-900">GLOBAL BAZAR</span>
          </nuxt-link>
        </div>

        <!-- Desktop Navigation Links -->
        <div class="hidden md:block">
          <ul class="flex items-center space-x-1 lg:space-x-4 xl:space-x-6">
            <li>
              <nuxt-link 
                to="/" 
                class="px-3 py-2 lg:px-4 lg:py-2.5 rounded-md text-sm lg:text-base font-medium hover:bg-gray-100 text-gray-700 hover:text-gray-900 transition-all duration-200"
                active-class="bg-gray-100 text-gray-900 font-semibold shadow-[inset_0_0_0_1px_rgba(0,0,0,0.04)]"
              >
                Home
              </nuxt-link>
            </li>
            <li>
              <nuxt-link 
                to="/about" 
                class="px-3 py-2 lg:px-4 lg:py-2.5 rounded-md text-sm lg:text-base font-medium hover:bg-gray-100 text-gray-700 hover:text-gray-900 transition-all duration-200"
                active-class="bg-gray-100 text-gray-900 font-semibold shadow-[inset_0_0_0_1px_rgba(0,0,0,0.04)]"
              >
                About
              </nuxt-link>
            </li>
           
            <li>
              <nuxt-link 
                to="/contact" 
                class="px-3 py-2 lg:px-4 lg:py-2.5 rounded-md text-sm lg:text-base font-medium hover:bg-gray-100 text-gray-700 hover:text-gray-900 transition-all duration-200"
                active-class="bg-gray-100 text-gray-900 font-semibold shadow-[inset_0_0_0_1px_rgba(0,0,0,0.04)]"
              >
                Contact
              </nuxt-link>
            </li>
          </ul>
        </div>

        <!-- CTA Button (Desktop only) -->
        <div class="hidden lg:block">
          <nuxt-link 
            to="/products" 
            class="bg-blue-600 text-white px-4 py-2 xl:px-5 xl:py-2.5 rounded-md font-semibold hover:bg-blue-500 hover:shadow-md transition-all duration-200"
          >
            Shop Now
          </nuxt-link>
        </div>

        <!-- Mobile Hamburger Button -->
        <div class="md:hidden">
          <button 
            class="text-gray-900 hover:text-blue-700 focus:outline-none focus:text-blue-700 transition-colors duration-200"
            @click="toggleMobileMenu"
            :aria-expanded="isMobileMenuOpen"
            aria-label="Toggle mobile menu"
          >
            <svg 
              class="w-6 h-6 transform transition-transform duration-200"
              :class="{ 'rotate-90': isMobileMenuOpen }"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                v-if="!isMobileMenuOpen"
                stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
              <path 
                v-else
                stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div 
        v-if="isMobileMenuOpen" 
        class="md:hidden bg-white border border-gray-200 rounded-lg mt-2 shadow-lg"
        :class="{ 'animate-slide-down': isMobileMenuOpen }"
      >
        <ul class="px-2 py-2">
          <li>
            <nuxt-link 
              to="/" 
              class="flex items-center px-3 py-3 rounded-md hover:bg-gray-100 transition-colors duration-150"
              active-class="bg-gray-100 text-gray-900 font-semibold"
              @click="closeMobileMenu"
            >
              Home
            </nuxt-link>
          </li>
          <li>
            <nuxt-link 
              to="/about" 
              class="flex items-center px-3 py-3 rounded-md hover:bg-gray-100 transition-colors duration-150"
              active-class="bg-gray-100 text-gray-900 font-semibold"
              @click="closeMobileMenu"
            >
              About
            </nuxt-link>
          </li>
          <li>
            <nuxt-link 
              to="/products" 
              class="flex items-center px-3 py-3 rounded-md hover:bg-gray-100 transition-colors duration-150"
              active-class="bg-gray-100 text-gray-900 font-semibold"
              @click="closeMobileMenu"
            >
              Products
            </nuxt-link>
          </li>
          <li>
            <nuxt-link 
              to="/contact" 
              class="flex items-center px-3 py-3 rounded-md hover:bg-gray-100 transition-colors duration-150"
              active-class="bg-gray-100 text-gray-900 font-semibold"
              @click="closeMobileMenu"
            >
              Contact
            </nuxt-link>
          </li>
          <li class="pt-2 border-t border-gray-200">
            <nuxt-link 
              to="/get-started" 
              class="flex items-center justify-center bg-blue-600 text-white px-4 py-3 rounded-md font-semibold hover:bg-blue-500 transition-colors duration-150"
              @click="closeMobileMenu"
            >
              Shop Now
            </nuxt-link>
          </li>
        </ul>
      </div>
    </nav>
  </header>
  
  <!-- Main Content -->
  <main class="min-h-screen bg-white">
    <slot />
  </main>

  <!-- Footer (Simple) -->
  <footer class="bg-white border-t border-gray-200 text-gray-600">
    <div class="container mx-auto px-4 lg:px-8 py-8 lg:py-10">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="text-center md:text-left">
          <p class="font-semibold text-gray-900">GLOBAL BAZAR</p>
          <p class="text-sm text-gray-500">Quality products. Unbeatable value.</p>
        </div>
        <div class="flex items-center gap-6 text-sm">
          <nuxt-link to="/privacy" class="hover:text-gray-900 transition-colors">Privacy</nuxt-link>
          <nuxt-link to="/terms" class="hover:text-gray-900 transition-colors">Terms</nuxt-link>
          <nuxt-link to="/contact" class="hover:text-gray-900 transition-colors">Contact</nuxt-link>
        </div>
      </div>
      <div class="mt-6 text-center md:text-left text-xs text-gray-400">© {{ currentYear }} GLOBAL BAZAR. All rights reserved.</div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue"

const isMobileMenuOpen = ref(false)
const currentYear = new Date().getFullYear()

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Close mobile menu when clicking outside
const handleClickOutside = (event) => {
  const mobileMenu = event.target.closest('nav')
  if (!mobileMenu && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

// Close mobile menu on escape key
const handleEscape = (event) => {
  if (event.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleEscape)
})
</script>

<style scoped>
@keyframes slide-down {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-down {
  animation: slide-down 0.2s ease-out;
}
</style>
