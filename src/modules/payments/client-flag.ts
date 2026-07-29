/**
 * Indica desde el cliente si hay una clave publicable de Stripe
 * configurada. Se usa únicamente para decidir si mostrar el bloque de
 * "modo de demostración" en el flujo de reserva; la validación real de
 * si se procesa un pago de verdad ocurre siempre en el servidor.
 */
export function isStripeConfiguredClient() {
  return Boolean(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
}
