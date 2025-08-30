import { _ as __nuxt_component_0 } from './nuxt-link-DKXFUAeD.mjs';
import { ref, mergeProps, withCtx, createVNode, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrRenderComponent, ssrRenderAttr } from 'vue/server-renderer';
import { p as publicAssetsURL } from '../routes/renderer.mjs';
import { u as useHead } from './composables-BHM2bX2g.mjs';
import { _ as _export_sfc } from './server.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';

const _imports_0 = publicAssetsURL("/images/jacket.jpg");
const _imports_1 = publicAssetsURL("/images/lcd.jpg");
const _imports_2 = publicAssetsURL("/images/wtshirt.jpg");
const _imports_3 = publicAssetsURL("/images/jewl.jpg");
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    ref(null);
    const vIntersect = {
      mounted(el) {
        el.classList.add("reveal");
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                el.classList.add("show");
                io.unobserve(el);
              }
            });
          },
          { threshold: 0.15 }
        );
        io.observe(el);
      }
    };
    useHead({
      title: "GLOBAL BAZAR – Jackets, LCDs, Women’s T-Shirts & Jewelry",
      meta: [
        { name: "description", content: "Shop jackets, LCD screens, women’s t-shirts and jewelry at GLOBAL BAZAR. Fast delivery, secure checkout, easy returns." },
        { property: "og:title", content: "GLOBAL BAZAR – Shop Smart" },
        { property: "og:description", content: "Quality products. Unbeatable value." },
        { name: "viewport", content: "width=device-width, initial-scale=1" }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50" }, _attrs))} data-v-b55cd31a><section class="container mx-auto px-4 lg:px-8 pt-12 pb-16" data-v-b55cd31a><div class="grid items-center gap-10 md:grid-cols-2" data-v-b55cd31a><div${ssrRenderAttrs(mergeProps({ class: "reveal" }, ssrGetDirectiveProps(_ctx, vIntersect)))} data-v-b55cd31a><p class="text-sm font-medium tracking-wide text-blue-700" data-v-b55cd31a>Welcome to</p><h1 class="mt-2 text-4xl md:text-5xl font-semibold tracking-tight text-gray-900" data-v-b55cd31a><span class="bg-gradient-to-r from-gray-900 via-blue-700 to-purple-700 bg-clip-text text-transparent animate-gradient-x" data-v-b55cd31a> GLOBAL BAZAR </span></h1><p class="mt-4 text-gray-600 leading-relaxed" data-v-b55cd31a> Your one-stop shop for <span class="font-medium text-gray-900" data-v-b55cd31a>Jackets</span>, <span class="font-medium text-gray-900" data-v-b55cd31a>LCD Screens</span>, <span class="font-medium text-gray-900" data-v-b55cd31a>Women’s T-Shirts</span>, and <span class="font-medium text-gray-900" data-v-b55cd31a>Women’s Jewelry</span>. Fast delivery, secure checkout, and easy returns. </p><div class="mt-6 flex flex-wrap gap-3" data-v-b55cd31a>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/products",
        class: "relative rounded-md bg-blue-600 px-5 py-3 text-white font-semibold hover:bg-blue-500 hover:shadow-md transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="relative z-10" data-v-b55cd31a${_scopeId}>Shop Now</span><span aria-hidden="true" class="pointer-events-none absolute inset-0 rounded-md ring-1 ring-white/20 [mask-image:radial-gradient(120px_40px_at_var(--x,50%)_-20%,#0000,black)]" data-v-b55cd31a${_scopeId}></span>`);
          } else {
            return [
              createVNode("span", { class: "relative z-10" }, "Shop Now"),
              createVNode("span", {
                "aria-hidden": "true",
                class: "pointer-events-none absolute inset-0 rounded-md ring-1 ring-white/20 [mask-image:radial-gradient(120px_40px_at_var(--x,50%)_-20%,#0000,black)]"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/about",
        class: "rounded-md border border-gray-300 bg-white px-5 py-3 text-gray-800 font-semibold hover:bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-gray-300"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Learn More `);
          } else {
            return [
              createTextVNode(" Learn More ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><ul class="mt-6 grid gap-2 text-sm text-gray-600 sm:grid-cols-3" data-v-b55cd31a><li class="rounded-md border border-gray-200 bg-white px-3 py-2 text-center hover:shadow-sm transition" data-v-b55cd31a>Fast Delivery</li><li class="rounded-md border border-gray-200 bg-white px-3 py-2 text-center hover:shadow-sm transition" data-v-b55cd31a>Secure Checkout</li><li class="rounded-md border border-gray-200 bg-white px-3 py-2 text-center hover:shadow-sm transition" data-v-b55cd31a>Easy Returns</li></ul><button class="mt-8 inline-flex items-center gap-2 text-sm text-blue-700 hover:underline focus:outline-none" data-v-b55cd31a> Explore featured items <span class="inline-block animate-bounce" data-v-b55cd31a>↓</span></button></div><div class="grid grid-cols-2 gap-4" data-v-b55cd31a><div${ssrRenderAttrs(mergeProps({ class: "reveal aspect-[4/5] overflow-hidden rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1" }, ssrGetDirectiveProps(_ctx, vIntersect)))} data-v-b55cd31a><img${ssrRenderAttr("src", _imports_0)} alt="Classic jacket" class="h-full w-full object-cover" loading="lazy" decoding="async" sizes="(min-width:1024px) 40vw, 80vw" data-v-b55cd31a></div><div class="flex flex-col gap-4" data-v-b55cd31a><div${ssrRenderAttrs(mergeProps({ class: "reveal aspect-[4/3] overflow-hidden rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1" }, ssrGetDirectiveProps(_ctx, vIntersect)))} data-v-b55cd31a><img${ssrRenderAttr("src", _imports_1)} alt="High-definition LCD screen" class="h-full w-full object-cover" loading="lazy" decoding="async" sizes="(min-width:1024px) 40vw, 80vw" data-v-b55cd31a></div><div${ssrRenderAttrs(mergeProps({ class: "reveal aspect-[4/3] overflow-hidden rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1" }, ssrGetDirectiveProps(_ctx, vIntersect)))} data-v-b55cd31a><img${ssrRenderAttr("src", _imports_2)} alt="Women’s t-shirt" class="h-full w-full object-cover" loading="lazy" decoding="async" sizes="(min-width:1024px) 40vw, 80vw" data-v-b55cd31a></div><div${ssrRenderAttrs(mergeProps({ class: "reveal aspect-[4/3] overflow-hidden rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1" }, ssrGetDirectiveProps(_ctx, vIntersect)))} data-v-b55cd31a><img${ssrRenderAttr("src", _imports_3)} alt="Women’s jewelry set" class="h-full w-full object-cover" loading="lazy" decoding="async" sizes="(min-width:1024px) 40vw, 80vw" data-v-b55cd31a></div></div></div></div></section><section class="container mx-auto px-4 lg:px-8 pb-16" data-v-b55cd31a><div class="mb-6 flex items-end justify-between gap-4" data-v-b55cd31a><h2 class="text-2xl font-semibold text-gray-900" data-v-b55cd31a>Featured Products</h2>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/products",
        class: "text-blue-700 font-medium hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` View all `);
          } else {
            return [
              createTextVNode(" View all ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4" data-v-b55cd31a><article${ssrRenderAttrs(mergeProps({ class: "reveal group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md will-change-transform" }, ssrGetDirectiveProps(_ctx, vIntersect)))} data-v-b55cd31a><div class="relative aspect-[4/3] overflow-hidden" data-v-b55cd31a><img${ssrRenderAttr("src", _imports_0)} alt="Classic Jacket" class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" decoding="async" data-v-b55cd31a><span class="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" data-v-b55cd31a></span></div><div class="p-4" data-v-b55cd31a><h3 class="text-base font-medium text-gray-900" data-v-b55cd31a>Classic Jacket</h3><p class="mt-1 text-sm text-gray-500" data-v-b55cd31a>Durable, all-season outerwear.</p><div class="mt-4 flex items-center justify-between" data-v-b55cd31a>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/products?category=jackets",
        class: "text-sm font-semibold text-blue-700 hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`View details`);
          } else {
            return [
              createTextVNode("View details")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span class="text-xs text-gray-400 group-hover:translate-x-0.5 transition" data-v-b55cd31a>→</span></div></div></article><article${ssrRenderAttrs(mergeProps({ class: "reveal group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md will-change-transform" }, ssrGetDirectiveProps(_ctx, vIntersect)))} data-v-b55cd31a><div class="relative aspect-[4/3] overflow-hidden" data-v-b55cd31a><img${ssrRenderAttr("src", _imports_1)} alt="4K LCD Screen" class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" decoding="async" data-v-b55cd31a><span class="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" data-v-b55cd31a></span></div><div class="p-4" data-v-b55cd31a><h3 class="text-base font-medium text-gray-900" data-v-b55cd31a>4K LCD Screen</h3><p class="mt-1 text-sm text-gray-500" data-v-b55cd31a>Crisp visuals for work and play.</p><div class="mt-4 flex items-center justify-between" data-v-b55cd31a>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/products?category=lcd",
        class: "text-sm font-semibold text-blue-700 hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`View details`);
          } else {
            return [
              createTextVNode("View details")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span class="text-xs text-gray-400 group-hover:translate-x-0.5 transition" data-v-b55cd31a>→</span></div></div></article><article${ssrRenderAttrs(mergeProps({ class: "reveal group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md will-change-transform" }, ssrGetDirectiveProps(_ctx, vIntersect)))} data-v-b55cd31a><div class="relative aspect-[4/3] overflow-hidden" data-v-b55cd31a><img${ssrRenderAttr("src", _imports_2)} alt="Women’s T-Shirt" class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" decoding="async" data-v-b55cd31a><span class="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" data-v-b55cd31a></span></div><div class="p-4" data-v-b55cd31a><h3 class="text-base font-medium text-gray-900" data-v-b55cd31a>Women’s T-Shirt</h3><p class="mt-1 text-sm text-gray-500" data-v-b55cd31a>Soft fabric and modern fit.</p><div class="mt-4 flex items-center justify-between" data-v-b55cd31a>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/products?category=women-tshirt",
        class: "text-sm font-semibold text-blue-700 hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`View details`);
          } else {
            return [
              createTextVNode("View details")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span class="text-xs text-gray-400 group-hover:translate-x-0.5 transition" data-v-b55cd31a>→</span></div></div></article><article${ssrRenderAttrs(mergeProps({ class: "reveal group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md will-change-transform" }, ssrGetDirectiveProps(_ctx, vIntersect)))} data-v-b55cd31a><div class="relative aspect-[4/3] overflow-hidden" data-v-b55cd31a><img${ssrRenderAttr("src", _imports_3)} alt="Women’s Jewelry" class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" decoding="async" data-v-b55cd31a><span class="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" data-v-b55cd31a></span></div><div class="p-4" data-v-b55cd31a><h3 class="text-base font-medium text-gray-900" data-v-b55cd31a>Women’s Jewelry</h3><p class="mt-1 text-sm text-gray-500" data-v-b55cd31a>Elegant pieces for any occasion.</p><div class="mt-4 flex items-center justify-between" data-v-b55cd31a>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/products?category=jewelry",
        class: "text-sm font-semibold text-blue-700 hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`View details`);
          } else {
            return [
              createTextVNode("View details")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span class="text-xs text-gray-400 group-hover:translate-x-0.5 transition" data-v-b55cd31a>→</span></div></div></article></div></section><section class="bg-white border-y border-gray-200" data-v-b55cd31a><div class="container mx-auto px-4 lg:px-8 py-10" data-v-b55cd31a><h3 class="text-lg font-semibold text-gray-900 mb-4" data-v-b55cd31a>Shop by Category</h3><div class="flex gap-2 overflow-x-auto snap-x snap-mandatory pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden" data-v-b55cd31a>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/products?category=jackets",
        class: "chip snap-start"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Jackets`);
          } else {
            return [
              createTextVNode("Jackets")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/products?category=lcd",
        class: "chip snap-start"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`LCD Screens`);
          } else {
            return [
              createTextVNode("LCD Screens")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/products?category=women-tshirt",
        class: "chip snap-start"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Women’s T-Shirts`);
          } else {
            return [
              createTextVNode("Women’s T-Shirts")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/products?category=jewelry",
        class: "chip snap-start"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Women’s Jewelry`);
          } else {
            return [
              createTextVNode("Women’s Jewelry")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></section><section class="container mx-auto px-4 lg:px-8 py-12" data-v-b55cd31a><div class="grid gap-4 sm:grid-cols-3" data-v-b55cd31a><div${ssrRenderAttrs(mergeProps({ class: "reveal card" }, ssrGetDirectiveProps(_ctx, vIntersect)))} data-v-b55cd31a><p class="font-medium text-gray-900" data-v-b55cd31a>Quality Products</p><p class="text-sm text-gray-500" data-v-b55cd31a>Curated selection from trusted suppliers.</p></div><div${ssrRenderAttrs(mergeProps({ class: "reveal card [animation-delay:80ms]" }, ssrGetDirectiveProps(_ctx, vIntersect)))} data-v-b55cd31a><p class="font-medium text-gray-900" data-v-b55cd31a>Great Support</p><p class="text-sm text-gray-500" data-v-b55cd31a>We’re here to help anytime.</p></div><div${ssrRenderAttrs(mergeProps({ class: "reveal card [animation-delay:160ms]" }, ssrGetDirectiveProps(_ctx, vIntersect)))} data-v-b55cd31a><p class="font-medium text-gray-900" data-v-b55cd31a>Best Value</p><p class="text-sm text-gray-500" data-v-b55cd31a>Competitive pricing and offers.</p></div></div></section></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b55cd31a"]]);

export { index as default };
//# sourceMappingURL=index-DLiTtdDN.mjs.map
