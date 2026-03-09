import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL ?? 'http://localhost:3000';

export async function POST(request: NextRequest): Promise<NextResponse> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  try {
    const response = await fetch(`${API_BASE_URL}/payment-orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      cache: 'no-store',
    });

    const data = await response.json().catch(() => null);
    return NextResponse.json(data ?? {}, { status: response.status });
  } catch {
    return NextResponse.json(
      { error: 'Failed to reach backend API. Check that API_BASE_URL is set correctly.' },
      { status: 502 },
    );
  }
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const { searchParams } = request.nextUrl;
  const upstreamUrl = new URL(`${API_BASE_URL}/payment-orders`);

  // Forward only documented query params
  const allowed = ['page', 'limit', 'status', 'orderCode', 'customerId'];
  for (const key of allowed) {
    const value = searchParams.get(key);
    if (value !== null) upstreamUrl.searchParams.set(key, value);
  }

  try {
    const response = await fetch(upstreamUrl.toString(), {
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Backend returned ${response.status} ${response.statusText}` },
        { status: response.status },
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: 'Failed to reach backend API. Check that API_BASE_URL is set correctly.' },
      { status: 502 },
    );
  }
}
