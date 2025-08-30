import { mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderAttr } from 'vue/server-renderer';
import { u as useHead } from './composables-BHM2bX2g.mjs';
import { _ as _export_sfc } from './server.mjs';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';

const _imports_0 = "" + __buildAssetsURL("brand.6nr4hLkV.jpg");
const _sfc_main = {
  __name: "about",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "About – GLOBAL BAZAR",
      meta: [
        { name: "description", content: "GLOBAL BAZAR — quality products at fair prices with secure payment and fast delivery." }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50" }, _attrs))} data-v-dc51b284><section class="relative text-white" style="${ssrRenderStyle({ "background-image": "url('/images/bg.jpg')" })}" data-v-dc51b284><div class="absolute inset-0 bg-black/50" data-v-dc51b284></div><div class="relative container mx-auto px-6 py-16 md:py-24 text-center" data-v-dc51b284><div class="mx-auto w-28 h-28 md:w-32 md:h-32 rounded-full bg-white/90 ring-1 ring-white/30 shadow-xl p-1 animate-float-slow" data-v-dc51b284><img${ssrRenderAttr("src", _imports_0)} alt="GLOBAL BAZAR" class="w-full h-full rounded-full object-cover" data-v-dc51b284></div><h1 class="mt-6 text-4xl md:text-5xl font-semibold tracking-tight animate-fade-up" data-v-dc51b284> GLOBAL BAZAR </h1><p class="mt-3 text-lg md:text-xl text-gray-100 animate-fade-up [animation-delay:120ms]" data-v-dc51b284> Quality Products • Fair Prices • Fast Delivery </p></div></section><section class="container mx-auto px-6 py-12 md:py-16" data-v-dc51b284><div class="max-w-5xl mx-auto grid gap-10 lg:grid-cols-2" data-v-dc51b284><article class="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 lg:p-10 animate-fade-up" data-v-dc51b284><h2 class="text-2xl md:text-3xl font-semibold text-gray-900" data-v-dc51b284>About Our Store</h2><p class="mt-4 text-gray-600 leading-relaxed" data-v-dc51b284> At <span class="font-medium text-gray-900" data-v-dc51b284>GLOBAL BAZAR</span>, we curate everyday essentials and trending items with a focus on value and reliability. From durable outerwear to crisp displays and elegant accessories, our goal is to make quality accessible—and checkout effortless. </p><p class="mt-4 text-gray-600 leading-relaxed" data-v-dc51b284> We keep our collections updated, our prices fair, and our service responsive, so you can shop with confidence. Enjoy secure payments, fast shipping, and friendly support whenever you need it. </p><div class="mt-6 flex flex-wrap gap-2" data-v-dc51b284><span class="chip" data-v-dc51b284>Jackets</span><span class="chip" data-v-dc51b284>LCD Screens</span><span class="chip" data-v-dc51b284>Women’s T-Shirts</span><span class="chip" data-v-dc51b284>Women’s Jewelry</span><span class="chip" data-v-dc51b284>Secure Payments</span><span class="chip" data-v-dc51b284>Fast Delivery</span></div><div class="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4" data-v-dc51b284><div class="stat" data-v-dc51b284><span class="stat-number" data-v-dc51b284>1K+</span><span class="stat-label" data-v-dc51b284>Items Shipped</span></div><div class="stat" data-v-dc51b284><span class="stat-number" data-v-dc51b284>99%</span><span class="stat-label" data-v-dc51b284>Happy Customers</span></div><div class="stat" data-v-dc51b284><span class="stat-number" data-v-dc51b284>24/7</span><span class="stat-label" data-v-dc51b284>Support</span></div><div class="stat" data-v-dc51b284><span class="stat-number" data-v-dc51b284>100%</span><span class="stat-label" data-v-dc51b284>Secure</span></div></div></article><aside class="space-y-6" data-v-dc51b284><div class="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 animate-fade-up [animation-delay:120ms]" data-v-dc51b284><h3 class="text-xl font-semibold text-gray-900" data-v-dc51b284>Contact</h3><p class="mt-1 text-sm text-gray-500" data-v-dc51b284>Reach us directly.</p><ul class="mt-5 space-y-3" data-v-dc51b284><li data-v-dc51b284><a href="mailto:mushhtaq16@gmail.com" class="link-card" aria-label="Email GLOBAL BAZAR" data-v-dc51b284><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" data-v-dc51b284><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" data-v-dc51b284></path></svg><div data-v-dc51b284><p class="link-title" data-v-dc51b284>Email</p><p class="link-sub" data-v-dc51b284>mushhtaq16@gmail.com</p></div></a></li><li data-v-dc51b284><a href="https://www.linkedin.com/in/mushtaq-ahmad-7511421b8" target="_blank" rel="noopener" class="link-card" aria-label="LinkedIn" data-v-dc51b284><svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-v-dc51b284><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zm7 0h3.8v2.1h.1c.5-1 1.8-2.1 3.8-2.1 4 0 4.7 2.6 4.7 6v7.5h-4V15c0-2.1 0-4.8-3-4.8s-3.4 2.3-3.4 4.6V24h-4V8.5z" data-v-dc51b284></path></svg><div data-v-dc51b284><p class="link-title" data-v-dc51b284>LinkedIn</p><p class="link-sub" data-v-dc51b284>/in/mushtaq-ahmad-7511421b8</p></div></a></li></ul></div><div class="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 animate-fade-up [animation-delay:220ms]" data-v-dc51b284><h3 class="text-xl font-semibold text-gray-900" data-v-dc51b284>Shop Social</h3><p class="mt-1 text-sm text-gray-500" data-v-dc51b284>Discover what other stores are doing.</p><ul class="mt-5 space-y-3" data-v-dc51b284><li data-v-dc51b284><a href="https://facebook.com/marketplacehub" target="_blank" rel="noopener" class="link-card" aria-label="Random store on Facebook" data-v-dc51b284><svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-v-dc51b284><path d="M22 12.06C22 6.53 17.52 2.06 12 2.06S2 6.53 2 12.06c0 4.99 3.66 9.13 8.44 9.94v-7.03H7.9v-2.91h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.91h-2.34v7.03C18.34 21.19 22 17.05 22 12.06z" data-v-dc51b284></path></svg><div data-v-dc51b284><p class="link-title" data-v-dc51b284>Facebook</p><p class="link-sub" data-v-dc51b284>facebook.com/marketplacehub</p></div></a></li><li data-v-dc51b284><a href="https://instagram.com/randomstore.shop" target="_blank" rel="noopener" class="link-card" aria-label="Random store on Instagram" data-v-dc51b284><svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-v-dc51b284><path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3h10zm-5 3.5A5.5 5.5 0 1012 20a5.5 5.5 0 000-11.5zm0 2A3.5 3.5 0 1112 17a3.5 3.5 0 010-7zm5.25-2.25a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z" data-v-dc51b284></path></svg><div data-v-dc51b284><p class="link-title" data-v-dc51b284>Instagram</p><p class="link-sub" data-v-dc51b284>@randomstore.shop</p></div></a></li></ul><div class="mt-6" data-v-dc51b284><a href="mailto:mushhtaq16@gmail.com" class="inline-flex items-center justify-center rounded-xl bg-gray-900 px-5 py-3 text-white font-semibold hover:bg-black hover:shadow-md transition" data-v-dc51b284> Contact via Email </a></div></div></aside></div></section></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const about = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-dc51b284"]]);

export { about as default };
//# sourceMappingURL=about-BdGq6MCH.mjs.map
