import type { CreatePaymentOrderPayload, OrderFilters, PaymentOrder, PaymentOrderListResponse, PaginationMeta } from '@/types/payment-order';

/**
 * Normalize various common paginated response shapes into PaymentOrderListResponse.
 * Adjust this function if your backend returns a different structure.
 *
 * Handled shapes:
 *   { data: [], pagination: { page, limit, total, totalPages } }  — primary
 *   { data: [], meta: { page, take, itemCount, pageCount } }       — nest-paginate
 *   { items: [], total, page, limit, totalPages }                  — flat
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizeResponse(raw: any): PaymentOrderListResponse {
  // Shape: { data, pagination }
  if (Array.isArray(raw?.data) && raw?.pagination) {
    return raw as PaymentOrderListResponse;
  }

  // Shape: { data, meta } — nest-paginate style
  if (Array.isArray(raw?.data) && raw?.meta) {
    const meta = raw.meta;
    const pagination: PaginationMeta = {
      page: meta.page ?? 1,
      limit: meta.take ?? meta.limit ?? 20,
      total: meta.itemCount ?? meta.total ?? 0,
      totalPages: meta.pageCount ?? meta.totalPages ?? 1,
    };
    return { data: raw.data as PaymentOrder[], pagination };
  }

  // Shape: { items, total, page, limit, totalPages }
  if (Array.isArray(raw?.items)) {
    const pagination: PaginationMeta = {
      page: raw.page ?? 1,
      limit: raw.limit ?? 20,
      total: raw.total ?? raw.items.length,
      totalPages: raw.totalPages ?? 1,
    };
    return { data: raw.items as PaymentOrder[], pagination };
  }

  // Fallback: raw array
  if (Array.isArray(raw)) {
    return {
      data: raw as PaymentOrder[],
      pagination: { page: 1, limit: raw.length, total: raw.length, totalPages: 1 },
    };
  }

  // Unknown — return empty
  return { data: [], pagination: { page: 1, limit: 20, total: 0, totalPages: 0 } };
}

export async function createOrder(payload: CreatePaymentOrderPayload): Promise<PaymentOrder> {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    // Surface the most readable error: message array (class-validator), single message, or generic
    const detail = Array.isArray(body?.message)
      ? body.message.join(', ')
      : (body?.message ?? body?.error ?? `Request failed with status ${response.status}`);
    throw new Error(detail);
  }

  return response.json();
}

export async function fetchOrders(filters: OrderFilters): Promise<PaymentOrderListResponse> {
  const params = new URLSearchParams();
  params.set('page', String(filters.page));
  params.set('limit', String(filters.limit));
  if (filters.status) params.set('status', filters.status);
  if (filters.orderCode?.trim()) params.set('orderCode', filters.orderCode.trim());
  if (filters.customerId?.trim()) params.set('customerId', filters.customerId.trim());

  const response = await fetch(`/api/orders?${params.toString()}`);

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body?.error ?? `Request failed with status ${response.status}`);
  }

  const raw = await response.json();
  return normalizeResponse(raw);
}
