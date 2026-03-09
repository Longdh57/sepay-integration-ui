'use client';

import type { OrderFilters, OrderStatus } from '@/types/payment-order';

const STATUS_OPTIONS: OrderStatus[] = ['CREATED', 'PENDING', 'PAID', 'FAILED', 'CANCELED'];
const LIMIT_OPTIONS = [10, 20, 50, 100];

interface Props {
  filters: OrderFilters;
  onChange: (partial: Partial<OrderFilters>) => void;
}

export function PaymentOrderFilters({ filters, onChange }: Props) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
            Status
          </label>
          <select
            value={filters.status ?? ''}
            onChange={e =>
              onChange({ status: (e.target.value as OrderStatus) || undefined })
            }
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All statuses</option>
            {STATUS_OPTIONS.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
            Order Code
          </label>
          <input
            type="text"
            placeholder="e.g. PO_2026 (partial)"
            value={filters.orderCode ?? ''}
            onChange={e => onChange({ orderCode: e.target.value || undefined })}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
            Customer ID
          </label>
          <input
            type="text"
            placeholder="e.g. CUS_001 (exact)"
            value={filters.customerId ?? ''}
            onChange={e => onChange({ customerId: e.target.value || undefined })}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
            Per Page
          </label>
          <select
            value={filters.limit}
            onChange={e => onChange({ limit: Number(e.target.value) })}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {LIMIT_OPTIONS.map(n => (
              <option key={n} value={n}>{n} / page</option>
            ))}
          </select>
        </div>

      </div>
    </div>
  );
}
