import { _ as __nuxt_component_0 } from './nuxt-link-DKXFUAeD.mjs';
import { mergeProps, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import { _ as _export_sfc } from './server.mjs';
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

const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_nuxt_link = __nuxt_component_0;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "container mx-auto px-4 py-16 text-center" }, _attrs))}><h1 class="text-2xl font-semibold text-gray-900">Payment successful 🎉</h1><p class="mt-2 text-gray-600">Thank you for your purchase.</p>`);
  _push(ssrRenderComponent(_component_nuxt_link, {
    to: "/products",
    class: "mt-6 inline-block rounded-md bg-blue-600 px-4 py-2 text-white font-semibold hover:bg-blue-500"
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
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/checkout/success.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const success = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { success as default };
//# sourceMappingURL=success-BNe4vDz8.mjs.map
