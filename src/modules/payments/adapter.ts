import Stripe from "stripe";

/**
 * Adaptador de pagos. Sin STRIPE_SECRET_KEY configurada, el sistema
 * funciona en modo de demostración: la reserva se confirma directamente
 * con un pago marcado como `DEMO`, sin procesar ni almacenar ningún dato
 * de tarjeta real. Con clave configurada, se crea una sesión de Stripe
 * Checkout real y la confirmación llega mediante webhook.
 */

export function isStripeConfigured() {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function getStripeClient() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return new Stripe(key);
}

export async function createCheckoutSession(params: {
  amount: number;
  currency: string;
  description: string;
  successUrl: string;
  cancelUrl: string;
  metadata: Record<string, string>;
}) {
  const stripe = getStripeClient();
  if (!stripe) return null;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: params.currency.toLowerCase(),
          unit_amount: Math.round(params.amount * 100),
          product_data: { name: params.description },
        },
        quantity: 1,
      },
    ],
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
    metadata: params.metadata,
  });

  return session;
}
