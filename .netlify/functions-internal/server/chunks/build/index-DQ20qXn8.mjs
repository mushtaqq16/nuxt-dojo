import { _ as __nuxt_component_0 } from './nuxt-link-DKXFUAeD.mjs';
import { withAsyncContext, computed, mergeProps, unref, withCtx, createVNode, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
import { u as useCart } from './useCart-ClK7vALe.mjs';
import { u as useFetch } from './fetch-DChskNPi.mjs';
import { _ as _export_sfc } from './server.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import '@vue/shared';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { data: products } = ([__temp, __restore] = withAsyncContext(() => useFetch("https://fakestoreapi.com/products", "$hLVkyCIqQl")), __temp = await __temp, __restore(), __temp);
    const { items } = useCart();
    const cartIdSet = computed(() => new Set((items?.value || []).map((i) => i.id)));
    const isInCart = (id) => cartIdSet.value.has(id);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "container mx-auto py-10 px-4" }, _attrs))} data-v-242f8462><h1 class="text-3xl font-bold text-center mb-8" data-v-242f8462>Our Products</h1><div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" data-v-242f8462><!--[-->`);
      ssrRenderList(unref(products), (p) => {
        _push(`<div class="relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1" data-v-242f8462><div class="relative" data-v-242f8462>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: `/products/${p.id}`
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<img${ssrRenderAttr("src", p.image)}${ssrRenderAttr("alt", p.title)} class="w-full h-48 object-contain p-4 bg-gray-50" loading="lazy" data-v-242f8462${_scopeId}>`);
            } else {
              return [
                createVNode("img", {
                  src: p.image,
                  alt: p.title,
                  class: "w-full h-48 object-contain p-4 bg-gray-50",
                  loading: "lazy"
                }, null, 8, ["src", "alt"])
              ];
            }
          }),
          _: 2
        }, _parent));
        if (isInCart(p.id)) {
          _push(`<div class="absolute top-3 right-3 bg-green-500 text-white rounded-full p-2 shadow-md" aria-label="In cart" title="In cart" data-v-242f8462><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" data-v-242f8462><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" data-v-242f8462></path></svg></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="p-4" data-v-242f8462><h2 class="text-lg font-semibold truncate" data-v-242f8462>${ssrInterpolate(p.title)}</h2><p class="text-gray-500 text-sm mt-1 line-clamp-2" data-v-242f8462>${ssrInterpolate(p.description)}</p><div class="flex items-center justify-between mt-4" data-v-242f8462><span class="text-xl font-bold text-blue-600" data-v-242f8462> $${ssrInterpolate(Number(p.price).toFixed(2))}</span><div class="flex items-center gap-2" data-v-242f8462>`);
        if (!isInCart(p.id)) {
          _push(`<button class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-300 text-gray-800 active:bg-green-600 transition-colors duration-200" aria-label="Add to cart" data-v-242f8462><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-v-242f8462><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h8l3-7H6.4M7 13L6 6M7 13l-2 5m12-5l1 5M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z" data-v-242f8462></path></svg> Add </button>`);
        } else {
          _push(`<div class="flex items-center gap-2" data-v-242f8462><span class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-600 text-white text-sm font-semibold" data-v-242f8462> Added ✓ </span><button class="px-3 py-1.5 rounded-lg border border-red-300 text-red-700 hover:bg-red-50 text-sm font-semibold" aria-label="Remove from cart" data-v-242f8462> Remove </button></div>`);
        }
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: `/products/${p.id}`,
          class: "px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` View `);
            } else {
              return [
                createTextVNode(" View ")
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</div></div></div></div>`);
      });
      _push(`<!--]--></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-242f8462"]]);

export { index as default };
//# sourceMappingURL=index-DQ20qXn8.mjs.map
