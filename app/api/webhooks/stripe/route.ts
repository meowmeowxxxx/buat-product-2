import { NextResponse } from "next/server";
import Stripe from "stripe";
// import { adminDb } from "@/lib/firebase-admin";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_dummy", {
  apiVersion: "2024-11-20.acacia" as any,
});

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: Request) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const { productId, type } = session.metadata || {};

    if (type === "featured_listing" && productId) {
      // TODO: Update product in Firestore using firebase-admin
      // await adminDb.collection("products").doc(productId).update({
      //   isFeatured: true,
      //   featuredExpiresAt: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days
      // });
      console.log(`Product ${productId} marked as featured`);
    }
  }

  return NextResponse.json({ received: true });
}
