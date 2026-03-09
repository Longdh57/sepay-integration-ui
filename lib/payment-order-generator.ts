import type { CreatePaymentOrderPayload } from '@/types/payment-order';

const DESCRIPTIONS = [
  'Random payment order from Next.js UI',
  'Integration test order — auto-generated',
  'QA smoke test payment',
  'Developer debug order',
  'Manual test from UI — do not process',
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randTag(): string {
  return Math.random().toString(36).slice(2, 7).toUpperCase();
}

/**
 * Generates a random but valid payload for POST /payment-orders.
 * Fields are derived from api-docs.json → CreatePaymentOrderDto.
 *
 * Example output:
 * {
 *   orderCode:   "PO_1741510423000_X7K2M",
 *   amount:      247500,
 *   currency:    "VND",
 *   customerId:  "CUS_A3F9TZ",
 *   description: "Random payment order from Next.js UI",
 *   metadata:    { source: "nextjs-ui", generatedAt: "2026-03-09T...", randomSeed: "X7K2M" }
 * }
 */
export function generateRandomPaymentOrderPayload(): CreatePaymentOrderPayload {
  const ts = Date.now();
  const tag = randTag();

  return {
    orderCode: `PO_${ts}_${tag}`,
    amount: randInt(10_000, 500_000),
    currency: 'VND',
    customerId: `CUS_${randTag()}`,
    description: DESCRIPTIONS[randInt(0, DESCRIPTIONS.length - 1)],
    metadata: {
      source: 'nextjs-ui',
      generatedAt: new Date().toISOString(),
      randomSeed: tag,
    },
  };
}
