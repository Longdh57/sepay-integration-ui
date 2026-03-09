import type { Metadata } from 'next';
import Link from 'next/link';
import { PaymentResultCard } from '@/components/payment-result-card';
import { BackButton } from '@/components/back-button';
import type { PaymentResultOrderInfo } from '@/components/payment-result-card';

export const metadata: Metadata = {
  title: 'Payment Failed — SePay Integration',
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function PaymentFailedPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  const orderInfo: PaymentResultOrderInfo = {
    orderCode: params.orderCode as string | undefined,
    amount:    params.amount    as string | undefined,
    status:    params.status    as string | undefined,
    message:   params.message   as string | undefined,
  };

  return (
    <PaymentResultCard
      variant="failed"
      title="Payment Failed"
      message="Your payment could not be completed."
      description="Please try again or choose a different payment method."
      orderInfo={orderInfo}
      actions={
        <>
          {/* TODO: replace with your payment initiation route once it exists */}
          <BackButton
            label="Try Again"
            className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
          />
          <Link
            href="/"
            className="w-full sm:w-auto px-5 py-2.5 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors text-center"
          >
            Back to Orders
          </Link>
        </>
      }
    />
  );
}
