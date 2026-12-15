This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Stripe Checkout

Set `STRIPE_SECRET_KEY` in `.env.local` to the secret key from your Stripe sandbox and restart the server. The cart opens Stripe-hosted Checkout using the USD prices in `data/artworks.ts`. On localhost the return URLs use the preview port. For a deployment, also set `SITE_URL` to the public HTTPS origin and configure the key in the hosting environment.

To test, add a work, proceed to checkout, and use a [Stripe sandbox test card](https://docs.stripe.com/testing). A successful return displays confirmation after the server verifies the session. Canceling returns to the cart with its items.

Fulfill paid orders manually from the Stripe Dashboard. Catalog availability is static, so the app does not reserve originals or decrement inventory. Checkout collects a shipping address and adds no shipping fee or automatic tax.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
