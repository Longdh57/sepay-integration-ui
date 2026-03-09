import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL ?? 'http://localhost:3000';

/**
 * Proxy for POST /payment-orders/{orderCode}/sepay/init
 * API docs: POST /payment-orders/{orderCode}/sepay/init
 *   - Path param: orderCode
 *   - Body: { paymentMethod?: "BANK_TRANSFER" | "NAPAS_BANK_TRANSFER" }
 *   - 200: checkout fields & URL
 *   - 404: order not found
 *   - 409: order already PAID or CANCELED
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ orderCode: string }> },
): Promise<NextResponse> {
  const { orderCode } = await params;

  let body: unknown = {};
  try {
    const text = await request.text();
    if (text.trim()) body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  try {
    const upstream = await fetch(
      `${API_BASE_URL}/payment-orders/${encodeURIComponent(orderCode)}/sepay/init`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        cache: 'no-store',
      },
    );

    const data = await upstream.json().catch(() => null);
    return NextResponse.json(data ?? {}, { status: upstream.status });
  } catch {
    return NextResponse.json(
      { error: 'Failed to reach backend API. Check that API_BASE_URL is set correctly.' },
      { status: 502 },
    );
  }
}
