import type { Metadata } from 'next';
import Link from 'next/link';
import { PaymentResultCard } from '@/components/payment-result-card';
import type { PaymentResultOrderInfo } from '@/components/payment-result-card';

export const metadata: Metadata = {
  title: 'Payment Successful — SePay Integration',
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function PaymentSuccessPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  const orderInfo: PaymentResultOrderInfo = {
    orderCode: params.orderCode as string | undefined,
    amount:    params.amount    as string | undefined,
    status:    params.status    as string | undefined,
    message:   params.message   as string | undefined,
  };

  return (
    <PaymentResultCard
      variant="success"
      title="Payment Successful"
      message="Your payment has been completed successfully."
      description="We have received your payment and will process your order shortly."
      orderInfo={orderInfo}
      actions={
        <Link
          href="/"
          className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors text-center"
        >
          Back to Orders
        </Link>
      }
    />
  );
}
