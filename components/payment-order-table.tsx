import type { PaymentOrder } from '@/types/payment-order';
import { PaymentOrderPayButton } from '@/components/payment-order-pay-button';

const STATUS_STYLES: Record<string, string> = {
  CREATED:  'bg-gray-100 text-gray-700',
  PENDING:  'bg-yellow-100 text-yellow-700',
  PAID:     'bg-green-100 text-green-700',
  FAILED:   'bg-red-100 text-red-700',
  CANCELED: 'bg-orange-100 text-orange-700',
};

function formatDate(value?: string | null): string {
  if (!value) return '—';
  try {
    return new Date(value).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return value;
  }
}

function formatAmount(amount: number | string, currency: string): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(num)) return `${amount} ${currency}`;
  return `${num.toLocaleString('en-US')} ${currency}`;
}

interface Props {
  orders: PaymentOrder[];
  loading: boolean;
}

export function PaymentOrderTable({ orders, loading }: Props) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-16 text-center text-gray-400 text-sm">
        Loading payment orders…
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-16 text-center text-gray-400 text-sm">
        No payment orders found.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              {[
                'ID',
                'Order Code',
                'Provider',
                'Provider Order ID',
                'Amount',
                'Status',
                'Customer ID',
                'Description',
                'Paid At',
                'Created At',
                'Updated At',
                'Actions',
              ].map(col => (
                <th
                  key={col}
                  className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map(order => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs text-gray-500 whitespace-nowrap">
                  {order.id}
                </td>
                <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                  {order.orderCode}
                </td>
                <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                  {order.provider ?? '—'}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-gray-500 whitespace-nowrap">
                  {order.providerOrderId ?? '—'}
                </td>
                <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                  {formatAmount(order.amount, order.currency)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[order.status] ?? 'bg-gray-100 text-gray-700'}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                  {order.customerId ?? '—'}
                </td>
                <td
                  className="px-4 py-3 text-gray-600 max-w-[180px] truncate"
                  title={order.description ?? undefined}
                >
                  {order.description ?? '—'}
                </td>
                <td className="px-4 py-3 text-gray-500 whitespace-nowrap text-xs">
                  {formatDate(order.paidAt)}
                </td>
                <td className="px-4 py-3 text-gray-500 whitespace-nowrap text-xs">
                  {formatDate(order.createdAt)}
                </td>
                <td className="px-4 py-3 text-gray-500 whitespace-nowrap text-xs">
                  {formatDate(order.updatedAt)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {order.status === 'CREATED' ? (
                    <PaymentOrderPayButton orderCode={order.orderCode} />
                  ) : (
                    <span className="text-xs text-gray-400">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
