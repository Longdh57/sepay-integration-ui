import type {
  InitSepayPaymentPayload,
  InitSepayPaymentResponse,
  SepayFormFields,
} from '@/types/payment-order';

/**
 * Calls the backend API to initialise a SePay payment for the given order.
 * Endpoint: POST /payment-orders/{orderCode}/sepay/init
 * Proxied through: /api/orders/{orderCode}/sepay/init
 */
export async function initSepayPayment(
  orderCode: string,
  payload: InitSepayPaymentPayload = {},
): Promise<InitSepayPaymentResponse> {
  const response = await fetch(`/api/orders/${encodeURIComponent(orderCode)}/sepay/init`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const detail =
      Array.isArray(body?.message)
        ? body.message.join(', ')
        : (body?.message ?? body?.error ?? `Lỗi ${response.status}`);
    throw new Error(detail);
  }

  return response.json() as Promise<InitSepayPaymentResponse>;
}

/**
 * Creates a temporary HTML <form> and submits it via POST to SePay's checkout URL.
 * This causes a full-page redirect to the SePay payment page — required because SePay
 * accepts checkout params only via POST, not a plain URL redirect.
 */
export function submitSepayCheckoutForm(
  checkoutUrl: string,
  formFields: SepayFormFields,
): void {
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = checkoutUrl;
  form.style.display = 'none';

  for (const [name, value] of Object.entries(formFields)) {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }

  document.body.appendChild(form);

  if (process.env.NODE_ENV !== 'production') {
    console.debug('[SePay] Submitting checkout form', { checkoutUrl, formFields });
  }

  form.submit();
}
