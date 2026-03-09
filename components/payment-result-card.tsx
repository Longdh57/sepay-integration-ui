import type { ReactNode } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

export type PaymentResultVariant = 'success' | 'failed' | 'canceled';

export interface PaymentResultOrderInfo {
  orderCode?: string;
  amount?: string;
  status?: string;
  message?: string;
}

interface Props {
  variant: PaymentResultVariant;
  title: string;
  message: string;
  description: string;
  orderInfo?: PaymentResultOrderInfo;
  actions: ReactNode;
}

// ─── Variant config ───────────────────────────────────────────────────────────

const VARIANT_CONFIG = {
  success: {
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  failed: {
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
        <circle cx="12" cy="12" r="10" />
        <path d="m15 9-6 6M9 9l6 6" />
      </svg>
    ),
  },
  canceled: {
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
        <circle cx="12" cy="12" r="10" />
        <path d="M9 12h6" />
      </svg>
    ),
  },
} satisfies Record<PaymentResultVariant, { iconBg: string; iconColor: string; icon: ReactNode }>;

// ─── Order info rows ──────────────────────────────────────────────────────────

const ORDER_INFO_LABELS: Record<keyof PaymentResultOrderInfo, string> = {
  orderCode: 'Order Code',
  amount:    'Amount',
  status:    'Status',
  message:   'Message',
};

const STATUS_STYLES: Record<string, string> = {
  CREATED:  'bg-gray-100 text-gray-700',
  PENDING:  'bg-yellow-100 text-yellow-700',
  PAID:     'bg-green-100 text-green-700',
  FAILED:   'bg-red-100 text-red-700',
  CANCELED: 'bg-orange-100 text-orange-700',
};

function OrderInfoRow({ label, value, isStatus }: { label: string; value: string; isStatus?: boolean }) {
  return (
    <div className="flex items-center justify-between px-4 py-2.5 gap-4">
      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide shrink-0">{label}</span>
      {isStatus ? (
        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[value] ?? 'bg-gray-100 text-gray-700'}`}>
          {value}
        </span>
      ) : (
        <span className="text-sm font-medium text-gray-900 text-right break-all">{value}</span>
      )}
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export function PaymentResultCard({ variant, title, message, description, orderInfo, actions }: Props) {
  const config = VARIANT_CONFIG[variant];

  const hasOrderInfo =
    orderInfo &&
    Object.values(orderInfo).some(v => v !== undefined && v !== '');

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-lg border border-gray-200 w-full max-w-md p-8 text-center shadow-sm">

        {/* Icon */}
        <div className={`mx-auto mb-6 w-16 h-16 rounded-full flex items-center justify-center ${config.iconBg} ${config.iconColor}`}>
          {config.icon}
        </div>

        {/* Text */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{title}</h1>
        <p className="text-base text-gray-700 mb-1">{message}</p>
        <p className="text-sm text-gray-500 mb-6">{description}</p>

        {/* Order info */}
        {hasOrderInfo && (
          <div className="bg-gray-50 rounded-md border border-gray-200 divide-y divide-gray-100 mb-6 text-left">
            {(Object.entries(orderInfo!) as [keyof PaymentResultOrderInfo, string | undefined][])
              .filter(([, value]) => value !== undefined && value !== '')
              .map(([key, value]) => (
                <OrderInfoRow
                  key={key}
                  label={ORDER_INFO_LABELS[key]}
                  value={value!}
                  isStatus={key === 'status'}
                />
              ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {actions}
        </div>

      </div>
    </main>
  );
}
