# Rivaaz waitlist

An editorial wedding waitlist page built with Next.js App Router, TypeScript, Tailwind CSS 4, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. To verify production output, run `npm run lint` and `npm run build`.

## Deploy on Vercel

Import this folder as a Next.js project. Set `NEXT_PUBLIC_SITE_URL` to your final HTTPS domain for canonical Open Graph links. Deploy with the default build command, `npm run build`.

The `/api/waitlist` endpoint validates submissions and sends each one as JSON to `WAITLIST_WEBHOOK_URL` when configured. It optionally sends `Authorization: Bearer <WAITLIST_WEBHOOK_TOKEN>`. Use an HTTPS endpoint such as a Google Apps Script, Supabase Edge Function, Make, or Zapier webhook. A webhook error returns a visible retry message rather than falsely confirming an RSVP.

Without a webhook, submissions are written to server logs so a zero-config deployment works. Vercel logs are **not durable lead storage**; set a webhook before using the page for a real campaign. The endpoint also includes a hidden honeypot field to reduce automated spam.

Edit `app/page.tsx` to change copy, sample chat scenarios, or the footer contact address. The sample hotel, driver, phone number, and wedding names in the simulator are illustrative. Replace `hello@rivaaz.in` with a monitored inbox before launch.
