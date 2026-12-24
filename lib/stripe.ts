import Stripe from "stripe";
import { APP_URL } from "@/lib/site";

let client: Stripe | null = null;

export function getStripe(): Stripe {
  if (!client) {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey) {
      throw new Error("STRIPE_SECRET_KEY is not set.");
    }
    client = new Stripe(secretKey);
  }
  return client;
}

export function getAppUrl(): string {
  return APP_URL;
}
