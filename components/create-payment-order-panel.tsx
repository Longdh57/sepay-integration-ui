'use client';

import { useState, useCallback } from 'react';
import { createOrder } from '@/lib/api';
import { generateRandomPaymentOrderPayload } from '@/lib/payment-order-generator';
import type { CreatePaymentOrderPayload, PaymentOrder } from '@/types/payment-order';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface Props {
  /** Called after a successful creation so the parent can refresh the order list. */
  onSuccess?: (order: PaymentOrder) => void;
}

export function CreatePaymentOrderPanel({ onSuccess }: Props) {
  const [status, setStatus] = useState<Status>('idle');
  const [payload, setPayload] = useState<CreatePaymentOrderPayload | null>(null);
  const [result, setResult] = useState<PaymentOrder | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCreate = useCallback(async () => {
    const newPayload = generateRandomPaymentOrderPayload();
    setPayload(newPayload);
    setStatus('submitting');
    setResult(null);
    setErrorMsg(null);

    try {
      const created = await createOrder(newPayload);
      setResult(created);
      setStatus('success');
      onSuccess?.(created);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unknown error');
      setStatus('error');
    }
  }, [onSuccess]);

  const handleRegenerate = useCallback(() => {
    setPayload(generateRandomPaymentOrderPayload());
    setStatus('idle');
    setResult(null);
    setErrorMsg(null);
  }, []);

  const handleDismiss = useCallback(() => {
    setPayload(null);
    setStatus('idle');
    setResult(null);
    setErrorMsg(null);
  }, []);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">

      {/* ── Action row ── */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={handleCreate}
          disabled={status === 'submitting'}
          className="px-4 py-2 bg-green-600 text-white rounded-md text-sm font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {status === 'submitting' ? 'Creating…' : 'Create Random Payment Order'}
        </button>

        {payload && status !== 'submitting' && (
          <button
            onClick={handleRegenerate}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Regenerate
          </button>
        )}

        {payload && status !== 'submitting' && (
          <button
            onClick={handleDismiss}
            className="px-4 py-2 border border-gray-300 text-gray-500 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Dismiss
          </button>
        )}

        {/* Status indicator */}
        {status === 'submitting' && (
          <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
            <span className="w-2 h-2 rounded-full bg-gray-400 inline-block animate-pulse" />
            Sending to <code className="text-xs bg-gray-100 px-1 py-0.5 rounded">POST /payment-orders</code>
          </span>
        )}
        {status === 'success' && (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
            Created successfully
          </span>
        )}
        {status === 'error' && (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-red-700">
            <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
            Failed
          </span>
        )}
      </div>

      {/* ── Generated payload ── */}
      {payload && (
        <div className="mt-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
            Request Payload{' '}
            <span className="normal-case font-normal text-gray-400">
              POST /payment-orders
            </span>
          </p>
          <pre className="bg-gray-50 border border-gray-200 rounded-md px-4 py-3 text-xs font-mono leading-relaxed overflow-x-auto text-gray-800 whitespace-pre-wrap break-all">
            {JSON.stringify(payload, null, 2)}
          </pre>
        </div>
      )}

      {/* ── Success response ── */}
      {status === 'success' && result && (
        <div className="mt-3">
          <p className="text-xs font-semibold text-green-700 uppercase tracking-wide mb-1.5">
            Response{' '}
            <span className="font-normal text-green-600">201 Created</span>
          </p>
          <pre className="bg-green-50 border border-green-200 rounded-md px-4 py-3 text-xs font-mono leading-relaxed overflow-x-auto text-green-900 whitespace-pre-wrap break-all">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}

      {/* ── Error ── */}
      {status === 'error' && errorMsg && (
        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-xs font-semibold text-red-700 uppercase tracking-wide mb-0.5">
            Error
          </p>
          <p className="text-sm text-red-700">{errorMsg}</p>
        </div>
      )}

    </div>
  );
}
