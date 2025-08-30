import { _ as __nuxt_component_0 } from './nuxt-link-DKXFUAeD.mjs';
import { defineComponent, withAsyncContext, computed, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
import { a as useRoute, b as useRouter } from './server.mjs';
import { u as useFetch } from './fetch-DChskNPi.mjs';
import { u as useCart } from './useCart-ClK7vALe.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';
import '@vue/shared';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    useRouter();
    const idParam = route.params.id;
    const id = Array.isArray(idParam) ? idParam[0] : idParam;
    const { data: product } = ([__temp, __restore] = withAsyncContext(() => useFetch(`https://fakestoreapi.com/products/${id}`, "$83Bjh-UP0v")), __temp = await __temp, __restore(), __temp);
    useCart();
    const formattedPrice = computed(
      () => product.value ? `$${product.value.price.toFixed(2)}` : ""
    );
    const imageSrc = computed(() => product.value?.image ?? "/images/placeholder.png");
    const titleText = computed(() => product.value?.title ?? "Product");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "container mx-auto py-10 px-4" }, _attrs))}><div class="bg-white rounded-2xl shadow-lg overflow-hidden max-w-3xl mx-auto"><img${ssrRenderAttr("src", unref(imageSrc))}${ssrRenderAttr("alt", unref(titleText))} class="w-full h-80 object-contain bg-gray-50 p-6"><div class="p-6"><h1 class="text-2xl font-bold mb-2">${ssrInterpolate(unref(titleText))}</h1><p class="text-gray-500 mb-4">${ssrInterpolate(unref(product)?.description)}</p><div class="flex items-center justify-between"><span class="text-2xl font-bold text-blue-600">${ssrInterpolate(unref(formattedPrice))}</span><span class="text-sm text-gray-400">ID: ${ssrInterpolate(unref(product)?.id ?? "—")}</span></div><div class="mt-6 flex flex-wrap gap-3"><button class="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"> Add to Cart </button><button class="px-5 py-2 border border-gray-300 text-gray-800 rounded-lg hover:bg-gray-50"> Buy Now </button>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/products",
        class: "px-5 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` ← Back to Products `);
          } else {
            return [
              createTextVNode(" ← Back to Products ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_id_-Cs2w7ElW.mjs.map
