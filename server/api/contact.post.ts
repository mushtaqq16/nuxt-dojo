// server/api/contact.post.ts
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  // TODO: Send to email service (e.g., Resend, SendGrid) or store in DB
  console.log('Contact form submission:', body)
  return { ok: true }
})
