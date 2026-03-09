export type OrderStatus = 'CREATED' | 'PENDING' | 'PAID' | 'FAILED' | 'CANCELED';

export interface PaymentOrder {
  id: string;
  orderCode: string;
  provider?: string;
  providerOrderId?: string;
  amount: number | string;
  currency: string;
  status: OrderStatus;
  customerId?: string;
  description?: string;
  metadata?: Record<string, unknown>;
  paidAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/**
 * Expected response shape from GET /payment-orders.
 * If the backend returns a different shape (e.g. { items, meta }), adjust normalizeResponse in lib/api.ts.
 */
export interface PaymentOrderListResponse {
  data: PaymentOrder[];
  pagination: PaginationMeta;
}

export interface OrderFilters {
  page: number;
  limit: number;
  status?: OrderStatus;
  orderCode?: string;
  customerId?: string;
}

/**
 * Request body for POST /payment-orders.
 * Source of truth: api-docs.json → CreatePaymentOrderDto
 * Only includes fields the API accepts — server-managed fields (id, status, paidAt, etc.) are intentionally excluded.
 */
export interface CreatePaymentOrderPayload {
  orderCode: string;
  amount: number;
  currency?: string;
  customerId?: string;
  description?: string;
  metadata?: Record<string, unknown>;
}

// ---------------------------------------------------------------------------
// SePay payment init
// Source of truth: api-docs.json → POST /payment-orders/{orderCode}/sepay/init
// ---------------------------------------------------------------------------

/** Payment method supported by SePay */
export type SepayPaymentMethod = 'BANK_TRANSFER' | 'NAPAS_BANK_TRANSFER';

/** Request body for POST /payment-orders/{orderCode}/sepay/init */
export interface InitSepayPaymentPayload {
  paymentMethod?: SepayPaymentMethod;
}

/**
 * Form fields returned by the backend that must be submitted via POST to SePay.
 * The API docs do not enumerate every field, so we allow any string key/value pairs.
 */
export type SepayFormFields = Record<string, string>;

/** Response from POST /payment-orders/{orderCode}/sepay/init */
export interface InitSepayPaymentResponse {
  data: {
    orderCode: string;
    checkoutUrl: string;
    formFields: SepayFormFields;
  };
}

