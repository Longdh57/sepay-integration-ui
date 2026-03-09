'use client';

import { useState, useCallback, useEffect } from 'react';
import { PaymentOrderFilters } from '@/components/payment-order-filters';
import { PaymentOrderTable } from '@/components/payment-order-table';
import { Pagination } from '@/components/pagination';
import { CreatePaymentOrderPanel } from '@/components/create-payment-order-panel';
import { fetchOrders } from '@/lib/api';
import type { PaymentOrder, PaginationMeta, OrderFilters } from '@/types/payment-order';

const DEFAULT_FILTERS: OrderFilters = { page: 1, limit: 20 };

export default function HomePage() {
  const [filters, setFilters] = useState<OrderFilters>(DEFAULT_FILTERS);
  const [orders, setOrders] = useState<PaymentOrder[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (f: OrderFilters) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchOrders(f);
      setOrders(result.data);
      setPagination(result.pagination);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load payment orders');
      setOrders([]);
      setPagination(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(filters);
  }, [filters, load]);

  const handleFilterChange = (partial: Partial<OrderFilters>) => {
    setFilters(prev => ({ ...prev, ...partial, page: 1 }));
  };

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-screen-xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Payment Orders</h1>
            {pagination && !loading && (
              <p className="text-sm text-gray-500 mt-0.5">
                {pagination.total} order{pagination.total !== 1 ? 's' : ''} total
              </p>
            )}
          </div>
          <button
            onClick={() => load(filters)}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Loading…' : 'Refresh'}
          </button>
        </div>

        {/* Create panel */}
        <div className="mb-4">
          <CreatePaymentOrderPanel onSuccess={() => load(filters)} />
        </div>

        {/* Filters */}
        <PaymentOrderFilters filters={filters} onChange={handleFilterChange} />

        {/* Error */}
        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm">
            <span className="font-medium">Error:</span> {error}
          </div>
        )}

        {/* Table */}
        <div className="mt-4">
          <PaymentOrderTable orders={orders} loading={loading} />
        </div>

        {/* Pagination */}
        {pagination && pagination.total > 0 && (
          <div className="mt-3">
            <Pagination pagination={pagination} onPageChange={handlePageChange} />
          </div>
        )}

      </div>
    </main>
  );
}
