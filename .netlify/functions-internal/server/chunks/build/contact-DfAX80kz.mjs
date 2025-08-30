import { ref, reactive, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderAttr, ssrRenderClass, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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

const _sfc_main = {
  __name: "contact",
  __ssrInlineRender: true,
  setup(__props) {
    const loading = ref(false);
    const status = ref < "idle" | "success" | "error" > "idle";
    const form = reactive({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
    const errors = reactive({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
    const validate = () => {
      errors.name = form.name.length >= 2 ? "" : "Please enter your full name.";
      errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? "" : "Please enter a valid email address.";
      errors.subject = form.subject.length >= 3 ? "" : "Please provide a subject (min 3 characters).";
      errors.message = form.message.length >= 10 ? "" : "Message should be at least 10 characters.";
      return !errors.name && !errors.email && !errors.subject && !errors.message;
    };
    const isValid = computed(() => validate());
    useHead({
      title: "Contact – GLOBAL BAZAR",
      meta: [
        { name: "description", content: "Get in touch with GLOBAL BAZAR for product questions, orders, or support. We typically reply within 24 hours." }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50" }, _attrs))} data-v-0e96a1d1><section class="relative text-white" style="${ssrRenderStyle({ "background-image": "url('/images/bg.jpg')" })}" data-v-0e96a1d1><div class="absolute inset-0 bg-black/50" data-v-0e96a1d1></div><div class="relative container mx-auto px-6 py-16 md:py-24 text-center" data-v-0e96a1d1><h1 class="text-4xl md:text-5xl font-semibold tracking-tight" data-v-0e96a1d1>Contact GLOBAL BAZAR</h1><p class="mt-3 text-lg md:text-xl text-gray-100" data-v-0e96a1d1> We’re here to help—questions, orders, or support. </p></div></section><section class="container mx-auto px-6 py-12 md:py-16" data-v-0e96a1d1><div class="grid gap-10 lg:grid-cols-3" data-v-0e96a1d1><aside class="space-y-6 lg:col-span-1" data-v-0e96a1d1><div class="bg-white rounded-2xl shadow-lg border border-gray-100 p-6" data-v-0e96a1d1><h2 class="text-xl font-semibold text-gray-900" data-v-0e96a1d1>Reach Us Directly</h2><ul class="mt-4 space-y-3" data-v-0e96a1d1><li data-v-0e96a1d1><a href="mailto:mushhtaq16@gmail.com" class="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 hover:bg-gray-50 hover:shadow-md transition" data-v-0e96a1d1><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" data-v-0e96a1d1><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" data-v-0e96a1d1></path></svg><div data-v-0e96a1d1><p class="text-sm font-medium text-gray-900" data-v-0e96a1d1>Email</p><p class="text-xs text-gray-500" data-v-0e96a1d1>mushhtaq16@gmail.com</p></div></a></li><li data-v-0e96a1d1><a href="https://www.linkedin.com/in/mushtaq-ahmad-7511421b8" target="_blank" rel="noopener" class="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 hover:bg-gray-50 hover:shadow-md transition" data-v-0e96a1d1><svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-v-0e96a1d1><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zm7 0h3.8v2.1h.1c.5-1 1.8-2.1 3.8-2.1 4 0 4.7 2.6 4.7 6v7.5h-4V15c0-2.1 0-4.8-3-4.8s-3.4 2.3-3.4 4.6V24h-4V8.5z" data-v-0e96a1d1></path></svg><div data-v-0e96a1d1><p class="text-sm font-medium text-gray-900" data-v-0e96a1d1>LinkedIn</p><p class="text-xs text-gray-500" data-v-0e96a1d1>/in/mushtaq-ahmad-7511421b8</p></div></a></li></ul></div><div class="bg-white rounded-2xl shadow-lg border border-gray-100 p-6" data-v-0e96a1d1><h2 class="text-xl font-semibold text-gray-900" data-v-0e96a1d1>Shop Social</h2><ul class="mt-4 space-y-3" data-v-0e96a1d1><li data-v-0e96a1d1><a href="https://facebook.com/marketplacehub" target="_blank" rel="noopener" class="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 hover:bg-gray-50 hover:shadow-md transition" data-v-0e96a1d1><svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-v-0e96a1d1><path d="M22 12.06C22 6.53 17.52 2.06 12 2.06S2 6.53 2 12.06c0 4.99 3.66 9.13 8.44 9.94v-7.03H7.9v-2.91h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.91h-2.34v7.03C18.34 21.19 22 17.05 22 12.06z" data-v-0e96a1d1></path></svg><div data-v-0e96a1d1><p class="text-sm font-medium text-gray-900" data-v-0e96a1d1>Facebook</p><p class="text-xs text-gray-500" data-v-0e96a1d1>facebook.com/marketplacehub</p></div></a></li><li data-v-0e96a1d1><a href="https://instagram.com/randomstore.shop" target="_blank" rel="noopener" class="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 hover:bg-gray-50 hover:shadow-md transition" data-v-0e96a1d1><svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-v-0e96a1d1><path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3h10zm-5 3.5A5.5 5.5 0 1012 20a5.5 5.5 0 000-11.5zm0 2A3.5 3.5 0 1112 17a3.5 3.5 0 010-7zm5.25-2.25a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z" data-v-0e96a1d1></path></svg><div data-v-0e96a1d1><p class="text-sm font-medium text-gray-900" data-v-0e96a1d1>Instagram</p><p class="text-xs text-gray-500" data-v-0e96a1d1>@randomstore.shop</p></div></a></li></ul></div><div class="bg-white rounded-2xl shadow-lg border border-gray-100 p-6" data-v-0e96a1d1><h2 class="text-xl font-semibold text-gray-900" data-v-0e96a1d1>Store Details</h2><ul class="mt-4 space-y-2 text-sm text-gray-600" data-v-0e96a1d1><li data-v-0e96a1d1><span class="font-medium text-gray-900" data-v-0e96a1d1>Phone:</span> +92 306 2952147</li><li data-v-0e96a1d1><span class="font-medium text-gray-900" data-v-0e96a1d1>Hours:</span> Mon–Fri, 9:00–18:00 (PKT)</li><li data-v-0e96a1d1><span class="font-medium text-gray-900" data-v-0e96a1d1>Location:</span> Pakistan</li></ul></div></aside><section class="lg:col-span-2" data-v-0e96a1d1><div class="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8" data-v-0e96a1d1><h2 class="text-2xl font-semibold text-gray-900" data-v-0e96a1d1>Send us a message</h2><p class="mt-1 text-sm text-gray-500" data-v-0e96a1d1>We aim to reply within 24 hours.</p>`);
      if (status === "success") {
        _push(`<div class="mt-4 rounded-lg border border-green-200 bg-green-50 p-3 text-green-800" data-v-0e96a1d1> Thank you! Your message has been sent. </div>`);
      } else {
        _push(`<!---->`);
      }
      if (status === "error") {
        _push(`<div class="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-red-800" data-v-0e96a1d1> Something went wrong. Please try again or email us at <a href="mailto:mushhtaq16@gmail.com" class="underline" data-v-0e96a1d1>mushhtaq16@gmail.com</a>. </div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<form class="mt-6 grid gap-4" data-v-0e96a1d1><div class="grid md:grid-cols-2 gap-4" data-v-0e96a1d1><div data-v-0e96a1d1><label for="name" class="block text-sm font-medium text-gray-700" data-v-0e96a1d1>Full name</label><input id="name"${ssrRenderAttr("value", unref(form).name)} type="text" autocomplete="name" class="${ssrRenderClass([unref(errors).name && "border-red-400 focus:border-red-500 focus:ring-red-500", "mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-gray-900 focus:ring-1 focus:ring-gray-900"])}" placeholder="John Doe" data-v-0e96a1d1>`);
      if (unref(errors).name) {
        _push(`<p class="mt-1 text-xs text-red-600" data-v-0e96a1d1>${ssrInterpolate(unref(errors).name)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div data-v-0e96a1d1><label for="email" class="block text-sm font-medium text-gray-700" data-v-0e96a1d1>Email</label><input id="email"${ssrRenderAttr("value", unref(form).email)} type="email" autocomplete="email" class="${ssrRenderClass([unref(errors).email && "border-red-400 focus:border-red-500 focus:ring-red-500", "mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-gray-900 focus:ring-1 focus:ring-gray-900"])}" placeholder="you@example.com" data-v-0e96a1d1>`);
      if (unref(errors).email) {
        _push(`<p class="mt-1 text-xs text-red-600" data-v-0e96a1d1>${ssrInterpolate(unref(errors).email)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div data-v-0e96a1d1><label for="subject" class="block text-sm font-medium text-gray-700" data-v-0e96a1d1>Subject</label><input id="subject"${ssrRenderAttr("value", unref(form).subject)} type="text" class="${ssrRenderClass([unref(errors).subject && "border-red-400 focus:border-red-500 focus:ring-red-500", "mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-gray-900 focus:ring-1 focus:ring-gray-900"])}" placeholder="Order inquiry, product question…" data-v-0e96a1d1>`);
      if (unref(errors).subject) {
        _push(`<p class="mt-1 text-xs text-red-600" data-v-0e96a1d1>${ssrInterpolate(unref(errors).subject)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div data-v-0e96a1d1><label for="message" class="block text-sm font-medium text-gray-700" data-v-0e96a1d1>Message</label><textarea id="message" rows="6" class="${ssrRenderClass([unref(errors).message && "border-red-400 focus:border-red-500 focus:ring-red-500", "mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-gray-900 focus:ring-1 focus:ring-gray-900"])}" placeholder="Write your message here…" data-v-0e96a1d1>${ssrInterpolate(unref(form).message)}</textarea>`);
      if (unref(errors).message) {
        _push(`<p class="mt-1 text-xs text-red-600" data-v-0e96a1d1>${ssrInterpolate(unref(errors).message)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="flex items-center justify-between" data-v-0e96a1d1><p class="text-xs text-gray-500" data-v-0e96a1d1>By submitting, you agree to our privacy policy.</p><button type="submit" class="rounded-md bg-gray-900 px-5 py-2.5 text-white font-semibold hover:bg-black hover:shadow-md transition disabled:opacity-50"${ssrIncludeBooleanAttr(unref(loading) || !unref(isValid)) ? " disabled" : ""} data-v-0e96a1d1>`);
      if (!unref(loading)) {
        _push(`<span data-v-0e96a1d1>Send Message</span>`);
      } else {
        _push(`<span data-v-0e96a1d1>Sending…</span>`);
      }
      _push(`</button></div><div class="text-xs text-gray-500" data-v-0e96a1d1> Prefer email? <a href="mailto:mushhtaq16@gmail.com" class="underline" data-v-0e96a1d1>mushhtaq16@gmail.com</a></div></form></div></section></div></section></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/contact.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const contact = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-0e96a1d1"]]);

export { contact as default };
//# sourceMappingURL=contact-DfAX80kz.mjs.map
