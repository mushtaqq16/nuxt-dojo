import { _ as __nuxt_component_0 } from './nuxt-link-DKXFUAeD.mjs';
import { ref, withCtx, createVNode, createTextVNode, unref, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderAttr, ssrRenderClass, ssrRenderSlot, ssrInterpolate } from 'vue/server-renderer';
import { _ as _imports_0 } from './gb-BNkdA3CX.mjs';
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

const _sfc_main = {
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    const isMobileMenuOpen = ref(false);
    const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
    const closeMobileMenu = () => {
      isMobileMenuOpen.value = false;
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<!--[--><header class="bg-white/90 backdrop-blur border-b border-gray-200 text-gray-900 sticky top-0 z-50" data-v-079fafe1><nav class="container mx-auto px-4 lg:px-8" data-v-079fafe1><div class="flex items-center justify-between h-16 lg:h-20" data-v-079fafe1><div class="flex-shrink-0" data-v-079fafe1>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/",
        "aria-label": "GLOBAL BAZAR home",
        class: "group inline-flex items-center gap-3"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="w-10 h-10 md:w-12 md:h-12 rounded-lg overflow-hidden shadow-sm ring-1 ring-gray-200 transition-transform duration-300 group-hover:scale-105" data-v-079fafe1${_scopeId}><video${ssrRenderAttr("src", _imports_0)} autoplay loop muted playsinline class="w-full h-full object-cover" data-v-079fafe1${_scopeId}></video></div><span class="text-lg md:text-2xl lg:text-3xl font-semibold tracking-tight text-gray-900" data-v-079fafe1${_scopeId}>GLOBAL BAZAR</span>`);
          } else {
            return [
              createVNode("div", { class: "w-10 h-10 md:w-12 md:h-12 rounded-lg overflow-hidden shadow-sm ring-1 ring-gray-200 transition-transform duration-300 group-hover:scale-105" }, [
                createVNode("video", {
                  src: _imports_0,
                  autoplay: "",
                  loop: "",
                  muted: "",
                  playsinline: "",
                  class: "w-full h-full object-cover"
                })
              ]),
              createVNode("span", { class: "text-lg md:text-2xl lg:text-3xl font-semibold tracking-tight text-gray-900" }, "GLOBAL BAZAR")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="hidden md:block" data-v-079fafe1><ul class="flex items-center space-x-1 lg:space-x-4 xl:space-x-6" data-v-079fafe1><li data-v-079fafe1>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/",
        class: "px-3 py-2 lg:px-4 lg:py-2.5 rounded-md text-sm lg:text-base font-medium hover:bg-gray-100 text-gray-700 hover:text-gray-900 transition-all duration-200",
        "active-class": "bg-gray-100 text-gray-900 font-semibold shadow-[inset_0_0_0_1px_rgba(0,0,0,0.04)]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Home `);
          } else {
            return [
              createTextVNode(" Home ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li data-v-079fafe1>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/about",
        class: "px-3 py-2 lg:px-4 lg:py-2.5 rounded-md text-sm lg:text-base font-medium hover:bg-gray-100 text-gray-700 hover:text-gray-900 transition-all duration-200",
        "active-class": "bg-gray-100 text-gray-900 font-semibold shadow-[inset_0_0_0_1px_rgba(0,0,0,0.04)]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` About `);
          } else {
            return [
              createTextVNode(" About ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li data-v-079fafe1>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/contact",
        class: "px-3 py-2 lg:px-4 lg:py-2.5 rounded-md text-sm lg:text-base font-medium hover:bg-gray-100 text-gray-700 hover:text-gray-900 transition-all duration-200",
        "active-class": "bg-gray-100 text-gray-900 font-semibold shadow-[inset_0_0_0_1px_rgba(0,0,0,0.04)]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Contact `);
          } else {
            return [
              createTextVNode(" Contact ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div class="hidden lg:block" data-v-079fafe1>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/products",
        class: "bg-blue-600 text-white px-4 py-2 xl:px-5 xl:py-2.5 rounded-md font-semibold hover:bg-blue-500 hover:shadow-md transition-all duration-200"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Shop Now `);
          } else {
            return [
              createTextVNode(" Shop Now ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="md:hidden" data-v-079fafe1><button class="text-gray-900 hover:text-blue-700 focus:outline-none focus:text-blue-700 transition-colors duration-200"${ssrRenderAttr("aria-expanded", isMobileMenuOpen.value)} aria-label="Toggle mobile menu" data-v-079fafe1><svg class="${ssrRenderClass([{ "rotate-90": isMobileMenuOpen.value }, "w-6 h-6 transform transition-transform duration-200"])}" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-079fafe1>`);
      if (!isMobileMenuOpen.value) {
        _push(`<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" data-v-079fafe1></path>`);
      } else {
        _push(`<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" data-v-079fafe1></path>`);
      }
      _push(`</svg></button></div></div>`);
      if (isMobileMenuOpen.value) {
        _push(`<div class="${ssrRenderClass([{ "animate-slide-down": isMobileMenuOpen.value }, "md:hidden bg-white border border-gray-200 rounded-lg mt-2 shadow-lg"])}" data-v-079fafe1><ul class="px-2 py-2" data-v-079fafe1><li data-v-079fafe1>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/",
          class: "flex items-center px-3 py-3 rounded-md hover:bg-gray-100 transition-colors duration-150",
          "active-class": "bg-gray-100 text-gray-900 font-semibold",
          onClick: closeMobileMenu
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Home `);
            } else {
              return [
                createTextVNode(" Home ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li><li data-v-079fafe1>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/about",
          class: "flex items-center px-3 py-3 rounded-md hover:bg-gray-100 transition-colors duration-150",
          "active-class": "bg-gray-100 text-gray-900 font-semibold",
          onClick: closeMobileMenu
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` About `);
            } else {
              return [
                createTextVNode(" About ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li><li data-v-079fafe1>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/products",
          class: "flex items-center px-3 py-3 rounded-md hover:bg-gray-100 transition-colors duration-150",
          "active-class": "bg-gray-100 text-gray-900 font-semibold",
          onClick: closeMobileMenu
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Products `);
            } else {
              return [
                createTextVNode(" Products ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li><li data-v-079fafe1>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/contact",
          class: "flex items-center px-3 py-3 rounded-md hover:bg-gray-100 transition-colors duration-150",
          "active-class": "bg-gray-100 text-gray-900 font-semibold",
          onClick: closeMobileMenu
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Contact `);
            } else {
              return [
                createTextVNode(" Contact ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li><li class="pt-2 border-t border-gray-200" data-v-079fafe1>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/get-started",
          class: "flex items-center justify-center bg-blue-600 text-white px-4 py-3 rounded-md font-semibold hover:bg-blue-500 transition-colors duration-150",
          onClick: closeMobileMenu
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Shop Now `);
            } else {
              return [
                createTextVNode(" Shop Now ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li></ul></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</nav></header><main class="min-h-screen bg-white" data-v-079fafe1>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main><footer class="bg-white border-t border-gray-200 text-gray-600" data-v-079fafe1><div class="container mx-auto px-4 lg:px-8 py-8 lg:py-10" data-v-079fafe1><div class="flex flex-col md:flex-row items-center justify-between gap-4" data-v-079fafe1><div class="text-center md:text-left" data-v-079fafe1><p class="font-semibold text-gray-900" data-v-079fafe1>GLOBAL BAZAR</p><p class="text-sm text-gray-500" data-v-079fafe1>Quality products. Unbeatable value.</p></div><div class="flex items-center gap-6 text-sm" data-v-079fafe1>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/privacy",
        class: "hover:text-gray-900 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Privacy`);
          } else {
            return [
              createTextVNode("Privacy")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/terms",
        class: "hover:text-gray-900 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Terms`);
          } else {
            return [
              createTextVNode("Terms")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/contact",
        class: "hover:text-gray-900 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Contact`);
          } else {
            return [
              createTextVNode("Contact")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="mt-6 text-center md:text-left text-xs text-gray-400" data-v-079fafe1>© ${ssrInterpolate(unref(currentYear))} GLOBAL BAZAR. All rights reserved.</div></div></footer><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _default = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-079fafe1"]]);

export { _default as default };
//# sourceMappingURL=default-Bbz8mAbC.mjs.map
