import { _ as __nuxt_component_0 } from './nuxt-link-DKXFUAeD.mjs';
import { defineComponent, ref, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { u as useCart } from './useCart-ClK7vALe.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import './server.mjs';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "cart",
  __ssrInlineRender: true,
  setup(__props) {
    const { cart, subtotal } = useCart();
    const loading = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "container mx-auto px-4 py-8" }, _attrs))}><h1 class="text-2xl font-semibold text-gray-900 mb-6">Your Cart</h1>`);
      if (!unref(cart).length) {
        _push(`<div class="rounded-xl border border-gray-200 bg-white p-8 text-center"><p class="text-gray-600">Your cart is empty.</p>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/products",
          class: "mt-4 inline-block rounded-md bg-blue-600 px-4 py-2 text-white font-semibold hover:bg-blue-500"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Continue Shopping `);
            } else {
              return [
                createTextVNode(" Continue Shopping ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="grid gap-6 lg:grid-cols-3"><div class="lg:col-span-2 space-y-4"><!--[-->`);
        ssrRenderList(unref(cart), (item) => {
          _push(`<article class="flex gap-4 rounded-xl border border-gray-200 bg-white p-4"><img${ssrRenderAttr("src", item.image)}${ssrRenderAttr("alt", item.title)} class="h-24 w-24 rounded-md object-contain bg-gray-50 p-2 border"><div class="flex-1"><h3 class="font-medium text-gray-900">${ssrInterpolate(item.title)}</h3><p class="text-sm text-gray-500 mt-1">$${ssrInterpolate(item.price.toFixed(2))}</p><div class="mt-3 flex items-center gap-3"><label class="text-sm text-gray-600">Qty</label><input type="number" min="1" class="w-20 rounded-md border border-gray-300 px-2 py-1"${ssrRenderAttr("value", item.quantity)}><button class="ml-auto rounded-md border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50"> Remove </button></div></div></article>`);
        });
        _push(`<!--]--></div><aside class="rounded-xl border border-gray-200 bg-white p-5 h-fit"><h2 class="text-lg font-semibold text-gray-900">Summary</h2><dl class="mt-4 space-y-2 text-sm"><div class="flex justify-between"><dt class="text-gray-600">Subtotal</dt><dd class="font-medium text-gray-900">$${ssrInterpolate(unref(subtotal).toFixed(2))}</dd></div><div class="flex justify-between"><dt class="text-gray-600">Shipping</dt><dd class="text-gray-600">Free</dd></div><div class="flex justify-between border-t pt-2"><dt class="text-gray-900 font-semibold">Total</dt><dd class="text-gray-900 font-semibold">$${ssrInterpolate(unref(subtotal).toFixed(2))}</dd></div></dl><button class="mt-5 w-full rounded-md bg-blue-600 px-4 py-2.5 text-white font-semibold hover:bg-blue-500"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""}>`);
        if (!unref(loading)) {
          _push(`<span>Pay by Card</span>`);
        } else {
          _push(`<span>Processing…</span>`);
        }
        _push(`</button><button class="mt-3 w-full rounded-md border border-gray-300 px-4 py-2.5 text-gray-800 hover:bg-gray-50"> Clear Cart </button></aside></div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/cart.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=cart-DqK5bpgM.mjs.map
