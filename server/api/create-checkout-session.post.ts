// server/api/create-checkout-session.post.ts
import Stripe from 'stripe'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  if (!config.stripeSecretKey) {
    throw createError({ statusCode: 500, statusMessage: 'Stripe secret key missing' })
  }

  const stripe = new Stripe(config.stripeSecretKey, { apiVersion: '2024-06-20' })
  const body = await readBody<{ items: { title: string; price: number; image: string; quantity: number }[]; currency?: string }>(event)
  const currency = (body.currency || 'usd').toLowerCase()
  const origin = getRequestURL(event).origin

  const line_items = (body.items || []).map((item) => {
    const img = item.image?.startsWith('http') ? item.image : `${origin}${item.image}`
    return {
      price_data: {
        currency,
        product_data: { name: item.title, images: [img] },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }
  })

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items,
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/checkout/cancel`,
  })

  return { id: session.id }
})
