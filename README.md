# BuatProduct

A web-based platform for users to post and promote their AI tools and SaaS products.

## Core Concept
Curated directory where developers can list free and paid products with featured listings monetization.

## Tech Stack
- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Lucide React
- **Backend:** Firebase (Auth, Firestore, Storage), Stripe
- **Deployment:** Vercel
- **Monitoring:** Vercel Analytics, Sentry

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment Variables
Create a `.env.local` file with the following variables:
- `FIREBASE_API_KEY`
- `FIREBASE_AUTH_DOMAIN`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_STORAGE_BUCKET`
- `FIREBASE_MESSAGING_SENDER_ID`
- `FIREBASE_APP_ID`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `STRIPE_PUBLISHABLE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `RESEND_API_KEY`

## Project Structure
- `app/`: Next.js App Router pages and API routes
- `public/`: Static assets
- `components/`: Reusable UI components (to be created)
- `lib/`: Utility functions and configurations (to be created)
