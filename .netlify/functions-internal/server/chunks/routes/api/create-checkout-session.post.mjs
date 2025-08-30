import { d as defineEventHandler, a as useRuntimeConfig, c as createError, r as readBody, b as getRequestURL } from '../../_/nitro.mjs';
import Stripe from 'stripe';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';

const createCheckoutSession_post = defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  if (!config.stripeSecretKey) {
    throw createError({ statusCode: 500, statusMessage: "Stripe secret key missing" });
  }
  const stripe = new Stripe(config.stripeSecretKey, { apiVersion: "2024-06-20" });
  const body = await readBody(event);
  const currency = (body.currency || "usd").toLowerCase();
  const origin = getRequestURL(event).origin;
  const line_items = (body.items || []).map((item) => {
    var _a;
    const img = ((_a = item.image) == null ? void 0 : _a.startsWith("http")) ? item.image : `${origin}${item.image}`;
    return {
      price_data: {
        currency,
        product_data: { name: item.title, images: [img] },
        unit_amount: Math.round(item.price * 100)
      },
      quantity: item.quantity
    };
  });
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items,
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/checkout/cancel`
  });
  return { id: session.id };
});

export { createCheckoutSession_post as default };
//# sourceMappingURL=create-checkout-session.post.mjs.map
