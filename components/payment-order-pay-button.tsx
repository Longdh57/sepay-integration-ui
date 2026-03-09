'use client';

import { useState } from 'react';
import { initSepayPayment, submitSepayCheckoutForm } from '@/lib/sepay';

interface Props {
  orderCode: string;
}

export function PaymentOrderPayButton({ orderCode }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePay = async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await initSepayPayment(orderCode, { paymentMethod: 'BANK_TRANSFER' });
      const { checkoutUrl, formFields } = result.data;
      submitSepayCheckoutForm(checkoutUrl, formFields);
      // After submit the browser navigates away — no need to setLoading(false)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Không thể khởi tạo thanh toán. Vui lòng thử lại.',
      );
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        onClick={handlePay}
        disabled={loading}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-md hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
      >
        {loading ? (
          <>
            <svg
              className="animate-spin h-3 w-3 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
            Đang chuyển đến SePay…
          </>
        ) : (
          'Thanh toán'
        )}
      </button>

      {error && (
        <p className="text-red-600 text-xs max-w-[200px]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
